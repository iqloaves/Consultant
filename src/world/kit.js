// Construction kit: shared materials, a static geometry batcher (merges
// thousands of boxes into a handful of draw calls), colliders and helpers.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import * as TX from './textures.js';

// ---------- materials ----------
const mats = new Map();
// Floors and large matte surfaces reflect the generic studio environment map far
// more than the real room would; keep their image-based specular subtle.
const LOW_ENV = /^(marble|vinyl|wood|sidewalk|asphalt|concrete|bathTile|tiles|paving|plaza|ceiling|wall|carpet)/;
function std(key, params) {
  if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial(LOW_ENV.test(key) && params.envMapIntensity === undefined ? { envMapIntensity: 0.45, ...params } : params));
  return mats.get(key);
}
function phys(key, params) {
  if (!mats.has(key)) mats.set(key, new THREE.MeshPhysicalMaterial(params));
  return mats.get(key);
}
export function M(name) {
  switch (name) {
    case 'asphalt': return std(name, { ...TX.asphalt(), roughness: 1, color: 0xffffff });
    case 'sidewalk': return std(name, { ...TX.sidewalk(), roughness: 1 });
    case 'grass': return std(name, { ...TX.grass(), roughness: 0.95 });
    case 'brick': return std(name, { ...TX.brick(), roughness: 1 });
    case 'brickTan': return std(name, { ...TX.brick([186, 150, 110]), roughness: 1 });
    case 'concrete': return std(name, { ...TX.concretePanel(), roughness: 1 });
    case 'concreteDark': return std(name, { ...TX.concretePanel([140, 142, 145]), roughness: 1 });
    case 'hospitalWall': return std(name, { ...TX.concretePanel([232, 236, 238]), roughness: 1 });
    case 'vinyl': return std(name, { ...TX.vinylFloor(), roughness: 1, metalness: 0 });
    case 'vinylBlue': return std(name, { ...TX.vinylFloor([170, 200, 214]), roughness: 1 });
    case 'vinylGreen': return std(name, { ...TX.vinylFloor([186, 214, 196]), roughness: 1 });
    case 'vinylPeach': return std(name, { ...TX.vinylFloor([236, 214, 196]), roughness: 1 });
    case 'marble': return std(name, { ...TX.marble(), roughness: 1, metalness: 0 });
    case 'wood': return std(name, { ...TX.woodFloor(), roughness: 1 });
    case 'woodDark': return std(name, { ...TX.woodFloor([92, 60, 40]), roughness: 1 });
    case 'woodLight': return std(name, { ...TX.woodFloor([196, 160, 118]), roughness: 1 });
    case 'ceiling': return std(name, { ...TX.ceilingTiles(), roughness: 0.95 });
    case 'wallWhite': return std(name, { ...TX.paintedWall(), roughness: 0.9 });
    case 'wallMint': return std(name, { ...TX.paintedWall([200, 228, 218]), roughness: 0.9 });
    case 'wallBlue': return std(name, { ...TX.paintedWall([196, 214, 232]), roughness: 0.9 });
    case 'wallCream': return std(name, { ...TX.paintedWall([240, 230, 210]), roughness: 0.9 });
    case 'wallSage': return std(name, { ...TX.paintedWall([176, 190, 160]), roughness: 0.9 });
    case 'wallTerracotta': return std(name, { ...TX.paintedWall([200, 130, 100]), roughness: 0.9 });
    case 'bathTile': return std(name, { ...TX.tilesBath(), roughness: 1 });
    case 'glass': return phys(name, { color: 0x7fa4b8, roughness: 0.16, metalness: 0, transmission: 0, transparent: true, opacity: 0.16, envMapIntensity: 0.3, specularIntensity: 0.3, depthWrite: false, side: THREE.DoubleSide });
    case 'glassDark': return phys(name, { color: 0x30485a, roughness: 0.05, metalness: 0.3, envMapIntensity: 2.2 });
    case 'chrome': return std(name, { color: 0xdfe4ea, roughness: 0.18, metalness: 1 });
    case 'steel': return std(name, { color: 0xa9b0b8, roughness: 0.38, metalness: 0.85 });
    case 'darkMetal': return std(name, { color: 0x33373d, roughness: 0.45, metalness: 0.7 });
    case 'whitePlastic': return std(name, { color: 0xf2f4f5, roughness: 0.35 });
    case 'greyPlastic': return std(name, { color: 0x8c949c, roughness: 0.45 });
    case 'blackPlastic': return std(name, { color: 0x1d2024, roughness: 0.4 });
    case 'bluePlastic': return std(name, { color: 0x2f7fc1, roughness: 0.4 });
    case 'redPlastic': return std(name, { color: 0xc8312c, roughness: 0.4 });
    case 'yellowPlastic': return std(name, { color: 0xf3c623, roughness: 0.45 });
    case 'greenPlastic': return std(name, { color: 0x2f9e6a, roughness: 0.45 });
    case 'mattress': return std(name, { ...TX.fabric([228, 236, 242]), roughness: 0.95 });
    case 'sheetBlue': return std(name, { ...TX.fabric([168, 200, 228]), roughness: 0.95 });
    case 'curtain': return std(name, { ...TX.fabric([120, 176, 190]), roughness: 0.95, side: THREE.DoubleSide });
    case 'curtainPink': return std(name, { ...TX.fabric([210, 160, 176]), roughness: 0.95, side: THREE.DoubleSide });
    case 'sofa': return std(name, { ...TX.fabric([70, 82, 100]), roughness: 0.95 });
    case 'chairFabric': return std(name, { ...TX.fabric([40, 110, 140]), roughness: 0.95 });
    case 'carpet': return std(name, { ...TX.carpet(), roughness: 1 });
    case 'carpetBlue': return std(name, { ...TX.carpet([50, 70, 110]), roughness: 1 });
    case 'leaf': return std(name, { color: 0x3f7a35, roughness: 0.8 });
    case 'leafDark': return std(name, { color: 0x2c5a2a, roughness: 0.8 });
    case 'bark': return std(name, { color: 0x5a4030, roughness: 1 });
    case 'soil': return std(name, { color: 0x3a2a1e, roughness: 1 });
    case 'screen': return std(name, { color: 0x0a0f14, roughness: 0.2, metalness: 0.2, emissive: 0x1b4f7a, emissiveIntensity: 0.6 });
    case 'lightPanel': return std(name, { color: 0xffffff, emissive: 0xfff6e8, emissiveIntensity: 2.2, roughness: 0.5 });
    case 'lightPanelCool': return std(name, { color: 0xffffff, emissive: 0xeaf4ff, emissiveIntensity: 2.4, roughness: 0.5 });
    case 'streetLamp': return std(name, { color: 0xffffff, emissive: 0xffc070, emissiveIntensity: 0, roughness: 0.4 });
    case 'paintWhite': return std(name, { color: 0xf5f5f0, roughness: 0.6 });
    case 'paintYellow': return std(name, { color: 0xf2c230, roughness: 0.6 });
    case 'kerb': return std(name, { color: 0xa8a8a2, roughness: 0.9 });
    case 'roof': return std(name, { color: 0x4a4e52, roughness: 0.95 });
    case 'rubber': return std(name, { color: 0x151515, roughness: 0.9 });
    case 'paper': return std(name, { color: 0xf8f6ef, roughness: 0.9 });
    case 'red': return std(name, { color: 0xd22f2f, roughness: 0.5 });
    case 'counter': return std(name, { color: 0xe8e4dc, roughness: 0.25, metalness: 0.05 });
    case 'counterDark': return std(name, { color: 0x30343a, roughness: 0.2, metalness: 0.1 });
    case 'stainless': return std(name, { color: 0xc5cbd2, roughness: 0.28, metalness: 0.9 });
    case 'water': return phys(name, { color: 0x6aa8c8, roughness: 0.05, transparent: true, opacity: 0.8 });
    default: return std('fallback', { color: 0xff00ff });
  }
}
export function color(hex, rough = 0.6, metal = 0, emissive) {
  const key = `c${hex}_${rough}_${metal}_${emissive ?? ''}`;
  return std(key, { color: hex, roughness: rough, metalness: metal, ...(emissive ? { emissive, emissiveIntensity: 1.5 } : {}) });
}
export function allMaterials() { return mats; }

// ---------- UV-correct box ----------
// Scales each face's UVs by its world dimensions so tiled textures keep
// a constant texel density (texScale metres per repeat).
export function boxGeo(w, h, d, texScale = 2) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv;
  const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
  for (let f = 0; f < 6; f++) for (let i = 0; i < 4; i++) {
    const k = f * 4 + i;
    uv.setXY(k, uv.getX(k) * dims[f][0] / texScale, uv.getY(k) * dims[f][1] / texScale);
  }
  return g;
}
export function planeGeo(w, d, texScale = 2) {
  const g = new THREE.PlaneGeometry(w, d);
  g.rotateX(-Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * w / texScale, uv.getY(i) * d / texScale);
  return g;
}

// ---------- static batcher ----------
export class Batcher {
  constructor() { this.groups = new Map(); }
  add(geo, material, matrix, { cast = true, receive = true } = {}) {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (matrix) g.applyMatrix4(matrix);
    // normalise attributes so merging never fails
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    g.clearGroups();
    const key = material.uuid + (cast ? 'c' : '') + (receive ? 'r' : '');
    if (!this.groups.has(key)) this.groups.set(key, { material, geos: [], cast, receive });
    this.groups.get(key).geos.push(g);
  }
  build(parent) {
    for (const { material, geos, cast, receive } of this.groups.values()) {
      for (let i = 0; i < geos.length; i += 800) {
        const merged = mergeGeometries(geos.slice(i, i + 800), false);
        if (!merged) continue;
        merged.computeBoundingSphere();
        const mesh = new THREE.Mesh(merged, material);
        mesh.castShadow = cast; mesh.receiveShadow = receive;
        mesh.matrixAutoUpdate = false;
        parent.add(mesh);
      }
    }
    this.groups.clear();
  }
}

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(1, 1, 1), _p = new THREE.Vector3();
export function mat4(x, y, z, ry = 0, rx = 0, rz = 0, sx = 1, sy = 1, sz = 1) {
  _e.set(rx, ry, rz); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(sx, sy, sz);
  return _m.clone().compose(_p, _q, _s);
}

// ---------- world registry: colliders, interactables, doors ----------
export class WorldRegistry {
  constructor() {
    this.colliders = [];     // {minX,maxX,minZ,maxZ,y0,y1,on}
    this.interactables = []; // {pos,r,label,floor,action,enabled}
    this.updaters = [];
    this.floors = [];        // walkable floor heights, {minX,maxX,minZ,maxZ,y}
    this.lights = [];
    this.zones = [];         // named areas {name,minX,maxX,minZ,maxZ,y0,y1,indoor}
  }
  wall(minX, maxX, minZ, maxZ, y0 = 0, y1 = 3) {
    const c = { minX: Math.min(minX, maxX), maxX: Math.max(minX, maxX), minZ: Math.min(minZ, maxZ), maxZ: Math.max(minZ, maxZ), y0, y1, on: true };
    this.colliders.push(c); return c;
  }
  // collider from centre + size
  solid(x, z, w, d, y0 = 0, h = 3) { return this.wall(x - w / 2, x + w / 2, z - d / 2, z + d / 2, y0, y0 + h); }
  interact(o) { const it = { enabled: true, r: 1.6, floorY: 0, ...o }; this.interactables.push(it); return it; }
  zone(name, minX, maxX, minZ, maxZ, y0 = -1, y1 = 4, extra = {}) { const z = { name, minX, maxX, minZ, maxZ, y0, y1, indoor: true, ...extra }; this.zones.push(z); return z; }
  zoneAt(p) {
    let best = null;
    for (const z of this.zones) if (p.x >= z.minX && p.x <= z.maxX && p.z >= z.minZ && p.z <= z.maxZ && p.y >= z.y0 && p.y <= z.y1) { if (!best || (z.priority || 0) > (best.priority || 0)) best = z; }
    return best;
  }
}

// Builds a wall segment with optional door openings along X or Z axis.
// openings: [{at, width, height}] measured along the wall from its start.
export function wallWithOpenings(B, reg, mat, axis, fixed, from, to, y0, height, thick, openings = [], collide = true) {
  const segs = [];
  let cur = from;
  const ops = [...openings].sort((a, b) => a.at - b.at);
  for (const o of ops) {
    const s = from + o.at - o.width / 2, e = from + o.at + o.width / 2;
    if (s > cur) segs.push([cur, s, 0, height]);
    if ((o.height ?? 2.3) < height) segs.push([s, e, o.height ?? 2.3, height]);
    if (o.sill) segs.push([s, e, 0, o.sill]);
    cur = e;
  }
  if (cur < to) segs.push([cur, to, 0, height]);
  for (const [a, b, h0, h1] of segs) {
    const len = b - a, mid = (a + b) / 2, hh = h1 - h0;
    if (len <= 0.001 || hh <= 0.001) continue;
    if (axis === 'x') {
      B.add(boxGeo(len, hh, thick), mat, mat4(mid, y0 + h0 + hh / 2, fixed));
      if (collide && h0 < 1.8) reg.wall(a, b, fixed - thick / 2, fixed + thick / 2, y0 - 0.5, y0 + h1);
    } else {
      B.add(boxGeo(thick, hh, len), mat, mat4(fixed, y0 + h0 + hh / 2, mid));
      if (collide && h0 < 1.8) reg.wall(fixed - thick / 2, fixed + thick / 2, a, b, y0 - 0.5, y0 + h1);
    }
  }
}

export function label3D(text, opts = {}) {
  const t = TX.signTexture(text, opts);
  const w = opts.mw ?? 2, h = opts.mh ?? 0.5;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.5, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: opts.glow ?? 0.35, transparent: opts.bg === 'transparent' }));
  return m;
}
