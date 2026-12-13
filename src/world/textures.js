// Procedural PBR-ish texture factory. Every surface in the world is generated
// at runtime (no external assets) — albedo + normal + roughness where useful.
import * as THREE from 'three';

const cache = new Map();
let maxAniso = 8;
export function setAnisotropy(a) { maxAniso = a; }
// Texture resolution scale: phones and Low quality paint at half size, which is
// 4x less work at load and 4x less GPU memory, with the same patterns.
let texScale = 1;
export function setTexScale(k) { texScale = k; }

// ---------- noise helpers ----------
function hash(x, y, s = 0) {
  let h = x * 374761393 + y * 668265263 + s * 2147483647;
  h = (h ^ (h >>> 13)) * 1274126177;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function smooth(t) { return t * t * (3 - 2 * t); }
// wrap into [0, p) — same values as before, without allocating a closure per call
const wrap = (a, p) => (a >= 0 && a < p ? a : ((a % p) + p) % p);
function vnoise(x, y, s, period) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const p = period || 1e9;
  const x0 = wrap(xi, p), x1 = wrap(xi + 1, p), y0 = wrap(yi, p), y1 = wrap(yi + 1, p);
  const a = hash(x0, y0, s), b = hash(x1, y0, s);
  const c = hash(x0, y1, s), d = hash(x1, y1, s);
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, oct = 4, s = 1, period = 0) {
  let amp = 0.5, f = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += amp * vnoise(x * f, y * f, s + i * 17, period ? period * f : 0);
    norm += amp; amp *= 0.5; f *= 2;
  }
  return sum / norm;
}

function canvas(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  return c;
}

// Generic per-pixel painter: fn(u,v,px,py) -> [r,g,b,h] (0..255, h = height 0..1)
function paint(full, fn) {
  const k = full >= 256 ? texScale : 1; const size = Math.round(full * k);
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const height = new Float32Array(size * size);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const r = fn(x / size, y / size, k === 1 ? x : Math.floor(x / k), k === 1 ? y : Math.floor(y / k));
    const i = (y * size + x) * 4;
    img.data[i] = r[0]; img.data[i + 1] = r[1]; img.data[i + 2] = r[2]; img.data[i + 3] = 255;
    height[y * size + x] = r[3] ?? 0.5;
  }
  ctx.putImageData(img, 0, 0);
  return { c, height, size };
}

function normalFromHeight(height, _size, strength = 2) {
  const size = Math.round(Math.sqrt(height.length));
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  const at = (x, y) => height[((y + size) % size) * size + ((x + size) % size)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
    const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
    const nz = 1 / Math.sqrt(dx * dx + dy * dy + 1);
    const i = (y * size + x) * 4;
    img.data[i] = (-dx * nz * 0.5 + 0.5) * 255;
    img.data[i + 1] = (dy * nz * 0.5 + 0.5) * 255;
    img.data[i + 2] = nz * 255;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function roughFromHeight(height, _size, base = 0.8, varr = 0.2, invert = false) {
  const size = Math.round(Math.sqrt(height.length));
  const c = canvas(size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    let h = height[i]; if (invert) h = 1 - h;
    const r = Math.max(0, Math.min(1, base + (h - 0.5) * varr)) * 255;
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = r; img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function tex(c, repeat = 1, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = maxAniso;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// ---------- persistent cache ----------
// Painting every surface takes a few seconds on a phone. The first visit saves
// the finished images in the browser's Cache Storage; later visits draw them
// straight back, so the world loads far faster. Bump TEX_VER when a recipe changes.
const TEX_VER = 'v1';
const stored = new Map(); // key -> { ch: { img, srgb, rx, ry } }
const toSave = [];
const cacheName = () => `bac-tex-${TEX_VER}-${texScale}`;
const texUrl = (key) => `/__tex/${encodeURIComponent(key)}`;

/** Load previously painted textures (call before building the world). */
export async function preloadTextureCache() {
  if (typeof caches === 'undefined') return 0;
  try {
    const c = await caches.open(cacheName());
    const reqs = await c.keys();
    await Promise.all(reqs.map(async (r) => {
      const res = await c.match(r); if (!res) return;
      const { key, chans } = JSON.parse(decodeURIComponent(res.headers.get('x-meta') || '%7B%7D'));
      if (!key || !chans) return;
      const blob = await res.blob();
      const bmp = await createImageBitmap(blob);
      // one sprite sheet per key: channels laid side by side
      const set = {}; let x = 0;
      for (const ch of chans) {
        const cv = canvas(ch.w); if (ch.h !== ch.w) cv.height = ch.h;
        cv.getContext('2d').drawImage(bmp, x, 0, ch.w, ch.h, 0, 0, ch.w, ch.h); x += ch.w;
        set[ch.name] = { img: cv, srgb: ch.srgb, rx: ch.rx, ry: ch.ry };
      }
      bmp.close?.();
      stored.set(key, set);
    }));
    return stored.size;
  } catch (e) { console.warn('texture cache unavailable', e); return 0; }
}

/** Save textures painted this session (call when the game is idle). */
export const pendingTextureSaves = () => toSave.length;
export async function saveTextureCache() {
  if (typeof caches === 'undefined' || !toSave.length) return 0;
  let n = 0;
  try {
    const c = await caches.open(cacheName());
    while (toSave.length) {
      const [key, set] = toSave.shift();
      const chans = Object.entries(set).filter(([, t]) => t?.image?.getContext).map(([name, t]) => ({ name, w: t.image.width, h: t.image.height, srgb: t.colorSpace === THREE.SRGBColorSpace, rx: t.repeat.x, ry: t.repeat.y, img: t.image }));
      if (!chans.length || chans.length !== Object.keys(set).length) continue;
      const sheet = document.createElement('canvas'); sheet.width = chans.reduce((a, ch) => a + ch.w, 0); sheet.height = Math.max(...chans.map((ch) => ch.h));
      const sx = sheet.getContext('2d'); let x = 0; for (const ch of chans) { sx.drawImage(ch.img, x, 0); x += ch.w; }
      const blob = await new Promise((r) => sheet.toBlob(r, 'image/png'));
      if (!blob) continue;
      const meta = encodeURIComponent(JSON.stringify({ key, chans: chans.map(({ img, ...m }) => m) }));
      await c.put(texUrl(key), new Response(blob, { headers: { 'content-type': 'image/png', 'x-meta': meta } })); n++;
      await new Promise((r) => setTimeout(r, 30)); // stay out of the way of frames
    }
  } catch (e) { console.warn('texture cache save failed', e); }
  return n;
}

function mk(key, builder) {
  if (!cache.has(key)) {
    const st = stored.get(key);
    if (st) {
      const set = {};
      for (const [name, ch] of Object.entries(st)) { const t = tex(ch.img, 1, ch.srgb); t.repeat.set(ch.rx, ch.ry); set[name] = t; }
      cache.set(key, set);
    } else {
      const set = builder(); cache.set(key, set); toSave.push([key, set]);
    }
  }
  return cache.get(key);
}

const cl = (v) => Math.max(0, Math.min(255, v));

// ---------- surface recipes ----------
export function asphalt() {
  return mk('asphalt', () => {
    const S = 512;
    const p = paint(S, (u, v, x, y) => {
      const n = fbm(u * 64, v * 64, 3, 3, 64);
      const speck = hash(x, y, 9) > 0.985 ? 0.25 : 0;
      const crack = Math.abs(fbm(u * 6, v * 6, 4, 7, 6) - 0.5) < 0.006 ? -0.25 : 0;
      const g = 52 + n * 30 + speck * 140 + crack * 60;
      return [cl(g), cl(g), cl(g + 3), n * 0.7 + speck + crack];
    });
    return { map: tex(p.c, 1), normalMap: tex(normalFromHeight(p.height, S, 3), 1, false), roughnessMap: tex(roughFromHeight(p.height, S, 0.92, 0.15), 1, false) };
  });
}

export function sidewalk() {
  return mk('sidewalk', () => {
    const S = 512, tiles = 4;
    const p = paint(S, (u, v, x, y) => {
      const tu = (u * tiles) % 1, tv = (v * tiles) % 1;
      const edge = Math.min(tu, tv, 1 - tu, 1 - tv);
      const groove = edge < 0.025 ? 0 : 1;
      const tileId = hash(Math.floor(u * tiles), Math.floor(v * tiles), 4);
      const n = fbm(u * 40, v * 40, 3, 5, 40);
      const g = (groove ? 128 + tileId * 16 + n * 22 : 92);
      return [cl(g), cl(g - 3), cl(g - 8), groove ? 0.6 + n * 0.3 : 0.1];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 4), 1, false), roughnessMap: tex(roughFromHeight(p.height, S, 0.85, 0.2), 1, false) };
  });
}

export function grass() {
  return mk('grass', () => {
    const S = 512;
    const p = paint(S, (u, v, x, y) => {
      const n = fbm(u * 16, v * 16, 5, 11, 16);
      const blade = hash(x, y, 2);
      const r = 46 + n * 40 + blade * 18, g = 86 + n * 60 + blade * 30, b = 34 + n * 20;
      return [cl(r), cl(g), cl(b), n * 0.6 + blade * 0.4];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 2), 1, false) };
  });
}

export function brick(tint = [150, 72, 52]) {
  return mk('brick' + tint.join(','), () => {
    const S = 512, rows = 16, cols = 8;
    const p = paint(S, (u, v, x, y) => {
      const row = Math.floor(v * rows);
      const off = (row % 2) * 0.5;
      const cu = (u * cols + off) % 1, cv = (v * rows) % 1;
      const mortar = cu < 0.05 || cv < 0.1;
      const id = hash(Math.floor(u * cols + off), row, 3);
      const n = fbm(u * 50, v * 50, 3, 8, 50);
      if (mortar) { const m = 170 + n * 30; return [m, m - 4, m - 10, 0.15]; }
      const k = 0.78 + id * 0.35 + n * 0.18;
      return [cl(tint[0] * k), cl(tint[1] * k), cl(tint[2] * k), 0.7 + n * 0.3];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 3), 1, false), roughnessMap: tex(roughFromHeight(p.height, S, 0.9, 0.1), 1, false) };
  });
}

export function concretePanel(tint = [205, 205, 200]) {
  return mk('panel' + tint.join(','), () => {
    const S = 512;
    const p = paint(S, (u, v) => {
      const n = fbm(u * 24, v * 24, 4, 21, 24);
      const seamU = (u * 2) % 1, seamV = (v * 2) % 1;
      const seam = Math.min(seamU, seamV, 1 - seamU, 1 - seamV) < 0.008;
      const stain = fbm(u * 3, v * 5, 3, 31, 3) * 0.12;
      const k = (seam ? 0.72 : 1) * (0.92 + n * 0.12 - stain);
      return [cl(tint[0] * k), cl(tint[1] * k), cl(tint[2] * k), seam ? 0.2 : 0.5 + n * 0.2];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 2), 1, false), roughnessMap: tex(roughFromHeight(p.height, S, 0.8, 0.2), 1, false) };
  });
}

export function vinylFloor(tint = [214, 220, 222], tiles = 4) {
  return mk('vinyl' + tint.join(',') + tiles, () => {
    const S = 512;
    const p = paint(S, (u, v, x, y) => {
      const tu = (u * tiles) % 1, tv = (v * tiles) % 1;
      const seam = Math.min(tu, tv, 1 - tu, 1 - tv) < 0.006;
      const fleck = hash(x, y, 12);
      const n = fbm(u * 30, v * 30, 2, 13, 30);
      let k = 0.94 + n * 0.08;
      let r = tint[0] * k, g = tint[1] * k, b = tint[2] * k;
      if (fleck > 0.97) { r -= 50; g -= 50; b -= 40; }
      else if (fleck < 0.02) { r += 20; g += 20; b += 20; }
      if (seam) { r *= 0.8; g *= 0.8; b *= 0.8; }
      return [cl(r), cl(g), cl(b), seam ? 0.3 : 0.5];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 1.5), 1, false), roughnessMap: tex(roughFromHeight(p.height, S, 0.35, 0.3), 1, false) };
  });
}

export function marble() {
  return mk('marble', () => {
    const S = 512;
    const p = paint(S, (u, v) => {
      const tu = (u * 2) % 1, tv = (v * 2) % 1;
      const seam = Math.min(tu, tv, 1 - tu, 1 - tv) < 0.004;
      const n = fbm(u * 4, v * 4, 6, 41, 4);
      const vein = Math.pow(Math.abs(Math.sin((u * 6 + n * 7) * Math.PI)), 12);
      let k = 232 - vein * 70 - n * 20;
      if (seam) k -= 40;
      return [cl(k), cl(k - 3), cl(k - 6), 0.5];
    });
    return { map: tex(p.c), roughnessMap: tex(roughFromHeight(p.height, S, 0.42, 0.1), 1, false) };
  });
}

export function woodFloor(tint = [150, 100, 62]) {
  return mk('wood' + tint.join(','), () => {
    const S = 512, planks = 6;
    const p = paint(S, (u, v) => {
      const pi = Math.floor(u * planks);
      const pu = (u * planks) % 1;
      const off = hash(pi, 0, 5);
      const pv = (v + off) % 1;
      const gap = pu < 0.02 || ((pv * 2) % 1) < 0.006;
      const grain = fbm(u * 6 + pi * 3, v * 80, 4, 6 + pi, 0);
      const ring = Math.sin((grain * 12 + pu * 2) * Math.PI) * 0.5 + 0.5;
      const k = 0.75 + hash(pi, Math.floor(pv * 2), 7) * 0.3 + ring * 0.12;
      const r = tint[0] * k, g = tint[1] * k, b = tint[2] * k;
      return gap ? [r * 0.45, g * 0.45, b * 0.45, 0.1] : [cl(r), cl(g), cl(b), 0.5 + ring * 0.2];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 2.5), 1, false), roughnessMap: tex(roughFromHeight(p.height, S, 0.55, 0.3), 1, false) };
  });
}

export function ceilingTiles() {
  return mk('ceiling', () => {
    const S = 256, tiles = 2;
    const p = paint(S, (u, v, x, y) => {
      const tu = (u * tiles) % 1, tv = (v * tiles) % 1;
      const grid = Math.min(tu, tv, 1 - tu, 1 - tv) < 0.02;
      const pore = hash(x, y, 77) > 0.93 ? -18 : 0;
      const k = grid ? 200 : 238 + pore;
      return [k, k, k - 2, grid ? 0.2 : 0.6];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 1), 1, false) };
  });
}

export function paintedWall(tint = [232, 236, 232]) {
  return mk('wall' + tint.join(','), () => {
    const S = 256;
    const p = paint(S, (u, v) => {
      const n = fbm(u * 40, v * 40, 3, 61, 40);
      const k = 0.96 + n * 0.06;
      return [cl(tint[0] * k), cl(tint[1] * k), cl(tint[2] * k), n];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 0.6), 1, false) };
  });
}

export function fabric(tint = [80, 110, 160]) {
  return mk('fabric' + tint.join(','), () => {
    const S = 256;
    const p = paint(S, (u, v, x, y) => {
      const weave = ((x % 4 < 2) ^ (y % 4 < 2)) ? 1 : 0;
      const n = fbm(u * 20, v * 20, 3, 71, 20);
      const k = 0.86 + weave * 0.1 + n * 0.08;
      return [cl(tint[0] * k), cl(tint[1] * k), cl(tint[2] * k), weave * 0.5 + n * 0.5];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 1.2), 1, false) };
  });
}

export function carpet(tint = [120, 60, 50]) {
  return mk('carpet' + tint.join(','), () => {
    const S = 256;
    const p = paint(S, (u, v, x, y) => {
      const n = fbm(u * 10, v * 10, 4, 81, 10);
      const pile = hash(x, y, 13);
      const border = Math.min(u, v, 1 - u, 1 - v) < 0.08 ? 0.6 : 1;
      const k = (0.8 + n * 0.25 + pile * 0.1) * border;
      return [cl(tint[0] * k), cl(tint[1] * k), cl(tint[2] * k), pile];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 1.5), 1, false) };
  });
}

export function tilesBath() {
  return mk('bathtile', () => {
    const S = 256, tiles = 8;
    const p = paint(S, (u, v) => {
      const tu = (u * tiles) % 1, tv = (v * tiles) % 1;
      const grout = Math.min(tu, tv, 1 - tu, 1 - tv) < 0.05;
      return grout ? [180, 180, 175, 0.1] : [236, 242, 245, 0.6];
    });
    return { map: tex(p.c), normalMap: tex(normalFromHeight(p.height, S, 2), 1, false), roughnessMap: tex(roughFromHeight(p.height, S, 0.2, 0.5, true), 1, false) };
  });
}

// Text signage texture
export function signTexture(text, opts = {}) {
  const { w = 1024, h = 256, bg = '#0b5f8a', fg = '#ffffff', font = 'bold 120px Segoe UI, Arial', sub = '', subFont = '48px Segoe UI, Arial', icon = '' } = opts;
  const key = 'sign' + text + bg + fg + sub + icon + w + h;
  return mk(key, () => {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const ctx = c.getContext('2d');
    if (bg !== 'transparent') {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, bg); g.addColorStop(1, shade(bg, -25));
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    }
    ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    let x = w / 2;
    if (icon) {
      ctx.font = `bold ${h * 0.55}px Arial`;
      ctx.fillText(icon, h * 0.45, h / 2);
      x = w / 2 + h * 0.25;
    }
    ctx.font = font;
    ctx.fillText(text, x, sub ? h * 0.4 : h / 2);
    if (sub) { ctx.font = subFont; ctx.globalAlpha = 0.85; ctx.fillText(sub, x, h * 0.78); }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = maxAniso;
    return t;
  });
}

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const r = cl((n >> 16) + amt), g = cl(((n >> 8) & 255) + amt), b = cl((n & 255) + amt);
  return `rgb(${r},${g},${b})`;
}

// Building facade with window grid: returns albedo + emissive (lit windows at night)
export function facade(opts = {}) {
  const { base = [200, 196, 188], glass = [70, 95, 120], cols = 4, rows = 4, frame = [60, 64, 70], seed = 1, litChance = 0.45 } = opts;
  const key = 'facade' + JSON.stringify(opts);
  return mk(key, () => {
    const S = 512;
    const emiss = canvas(S), ectx = emiss.getContext('2d');
    ectx.fillStyle = '#000'; ectx.fillRect(0, 0, S, S);
    const p = paint(S, (u, v) => {
      const cu = (u * cols) % 1, cv = (v * rows) % 1;
      const ci = Math.floor(u * cols), ri = Math.floor(v * rows);
      const inWin = cu > 0.18 && cu < 0.82 && cv > 0.2 && cv < 0.78;
      const inFrame = cu > 0.15 && cu < 0.85 && cv > 0.17 && cv < 0.81;
      const n = fbm(u * 30, v * 30, 3, 90 + seed, 30);
      if (inWin) {
        const refl = (1 - cv) * 0.5 + hash(ci, ri, seed) * 0.3;
        const mullion = Math.abs(cu - 0.5) < 0.01;
        if (mullion) return [frame[0], frame[1], frame[2], 0.5];
        return [cl(glass[0] + refl * 70), cl(glass[1] + refl * 70), cl(glass[2] + refl * 60), 0.2];
      }
      if (inFrame) return [frame[0], frame[1], frame[2], 0.6];
      const k = 0.92 + n * 0.12;
      return [cl(base[0] * k), cl(base[1] * k), cl(base[2] * k), 0.8 + n * 0.2];
    });
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      if (hash(c, r, seed + 500) < litChance) {
        const warm = hash(c, r, seed + 900) > 0.3;
        ectx.fillStyle = warm ? '#ffd9a0' : '#cfe6ff';
        ectx.fillRect((c + 0.18) / cols * S, (r + 0.2) / rows * S, 0.64 / cols * S, 0.58 / rows * S);
      }
    }
    return {
      map: tex(p.c),
      emissiveMap: tex(emiss),
      normalMap: tex(normalFromHeight(p.height, S, 2.5), 1, false),
      roughnessMap: tex(roughFromHeight(p.height, S, 0.6, 0.6), 1, false),
    };
  });
}

export function cloneTex(set, rx, ry) {
  const out = {};
  for (const k in set) {
    const t = set[k].clone();
    t.needsUpdate = true;
    t.repeat.set(rx, ry ?? rx);
    out[k] = t;
  }
  return out;
}
