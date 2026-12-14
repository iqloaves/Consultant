// Procedural humanoid with a full joint hierarchy, clothing variants and a
// pose/animation system (walk, run, idle, sit, lie, reach, CPR, type, talk).
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const SKIN_TONES = [0x3b2219, 0x5a3825, 0x7a4b30, 0x9a6440, 0xb98258, 0xd8a47e, 0xeac0a0, 0xf3d3bd];
export const HAIR_COLORS = [0x0f0b09, 0x2a1a10, 0x4a2c1a, 0x7a5232, 0xb48a52, 0xd8c08a, 0x8c8c8c];
export const SCRUB_COLORS = { navy: 0x1f3a68, teal: 0x16808a, royal: 0x2456b8, wine: 0x7a2340, green: 0x2f7d52, grey: 0x51606e, black: 0x22262b, ceil: 0x6c93c4 };

const matCache = new Map();
function mat(hex, rough = 0.7, extra = {}) {
  const k = hex + '_' + rough + JSON.stringify(extra);
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshStandardMaterial({ color: hex, roughness: rough, ...extra }));
  return matCache.get(k);
}
function skinMat(hex) {
  const k = 'skin' + hex;
  if (!matCache.has(k)) matCache.set(k, new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.55, sheen: 0.4, sheenColor: new THREE.Color(0xffd0c0), sheenRoughness: 0.6, clearcoat: 0.05 }));
  return matCache.get(k);
}
function gownMat() {
  if (matCache.has('gown')) return matCache.get('gown');
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d'); x.fillStyle = '#cfe4f2'; x.fillRect(0, 0, 128, 128);
  x.fillStyle = '#4f86b8';
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2 === 0) { x.beginPath(); x.arc(i * 16 + 8, j * 16 + 8, 2.6, 0, Math.PI * 2); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshStandardMaterial({ map: t, roughness: 0.9 });
  matCache.set('gown', m); return m;
}

function hairMat(hex) {
  const k = 'hair' + hex;
  if (matCache.has(k)) return matCache.get(k);
  // strand texture: fine streaks in the hair colour give a combed, fibrous look
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const x = c.getContext('2d'); const base = new THREE.Color(hex);
  x.fillStyle = `#${base.getHexString()}`; x.fillRect(0, 0, 64, 256);
  for (let i = 0; i < 380; i++) {
    const l = (Math.random() - 0.5) * 0.35; const col = base.clone().offsetHSL(0, 0, l * 0.5);
    x.strokeStyle = `#${col.getHexString()}`; x.globalAlpha = 0.5; x.lineWidth = 0.6 + Math.random();
    const px = Math.random() * 64; x.beginPath(); x.moveTo(px, 0); x.bezierCurveTo(px + (Math.random() - 0.5) * 8, 90, px + (Math.random() - 0.5) * 8, 170, px + (Math.random() - 0.5) * 6, 256); x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 1); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.MeshPhysicalMaterial({ map: t, roughness: 0.55, sheen: 0.8, sheenColor: base.clone().offsetHSL(0, 0, 0.25), sheenRoughness: 0.35 });
  matCache.set(k, m); return m;
}
function mesh(geo, m, parent, x = 0, y = 0, z = 0) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; parent.add(o); return o;
}
function limb(r1, r2, len, seg = 18) {
  // tapered capsule hanging down from origin, with a soft muscle belly
  const pts = [];
  const N = 8;
  for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + (i / N) * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * r2, -len + Math.sin(a) * r2)); }
  for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI / 2; pts.push(new THREE.Vector2(Math.cos(a) * r1, Math.sin(a) * r1)); }
  pts[0].x = 0.0001; pts[pts.length - 1].x = 0.0001;
  return new THREE.LatheGeometry(pts, seg);
}
function torsoGeo(scaleZ = 0.62, female = false, bulk = 1) {
  const prof = [
    [0.0001, -0.02], [0.15, 0.0], [0.165, 0.08], [0.15, 0.18], [female ? 0.125 : 0.14, 0.26], [0.15, 0.34],
    [female ? 0.165 : 0.175, 0.42], [0.185, 0.48], [0.165, 0.53], [0.08, 0.57], [0.0001, 0.575],
  ].map(([x, y]) => new THREE.Vector2(x * bulk, y));
  const g = new THREE.LatheGeometry(prof, 28);
  g.scale(1, 1, scaleZ);
  if (female) {
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i), z = p.getZ(i), x = p.getX(i);
      if (z > 0.02 && y > 0.34 && y < 0.5) {
        const b = Math.exp(-((y - 0.41) ** 2) / 0.0025) * Math.exp(-((Math.abs(x) - 0.07) ** 2) / 0.004);
        p.setZ(i, z + b * 0.045);
      }
    }
    g.computeVertexNormals();
  }
  return g;
}


/** Merge the static meshes attached to each joint by material: a character
 * keeps its full skeleton for animation but draws with a handful of calls. */
function consolidate(root) {
  const groups = [];
  root.traverse((o) => { if (!o.isMesh) groups.push(o); });
  for (const g of groups) {
    const byMat = new Map();
    for (const c of g.children) if (c.isMesh && c.children.length === 0) { if (!byMat.has(c.material)) byMat.set(c.material, []); byMat.get(c.material).push(c); }
    for (const [m, list] of byMat) {
      if (list.length < 2) continue;
      const geos = list.map((c) => { c.updateMatrix(); let geo = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone(); geo.applyMatrix4(c.matrix);
        for (const k of Object.keys(geo.attributes)) if (!['position', 'normal', 'uv'].includes(k)) geo.deleteAttribute(k);
        if (!geo.attributes.uv) geo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count * 2), 2));
        return geo; });
      const merged = mergeGeometries(geos, false); if (!merged) continue;
      const cast = list.some((c) => c.castShadow);
      list.forEach((c) => { g.remove(c); c.geometry.dispose(); });
      const mm = new THREE.Mesh(merged, m); mm.castShadow = cast; mm.receiveShadow = true; g.add(mm);
    }
  }
}

export class Character {
  /** every character in the world, for distance/floor culling and detail levels */
  static all = new Set();
  constructor(opts = {}) {
    Character.all.add(this);
    const o = this.opts = {
      skin: SKIN_TONES[3], hair: HAIR_COLORS[0], hairStyle: 'short', female: false,
      outfit: 'scrubs', outfitColor: SCRUB_COLORS.navy, height: 1.0, bulk: 1, stethoscope: false, cap: false, badge: true, glasses: false, ...opts,
    };
    this.root = new THREE.Group();
    this.root.scale.setScalar(o.height);
    const skin = skinMat(o.skin);
    let top, bottom, sleeveLong = false;
    if (o.outfit === 'scrubs') { top = mat(o.outfitColor, 0.85); bottom = top; }
    else if (o.outfit === 'coat') { top = mat(0xf7f7f5, 0.75); bottom = mat(0x2d3440, 0.8); sleeveLong = true; }
    else if (o.outfit === 'gown') { top = gownMat(); bottom = mat(0x8fa9c6, 0.92); } // gown over hospital pyjama trousers: always covered
    else { top = mat(o.outfitColor, 0.85); bottom = mat(o.pants ?? 0x2b3a55, 0.8); sleeveLong = !!o.longSleeve; }
    const shoeM = mat(o.outfit === 'scrubs' ? 0xf0f0f0 : 0x2a2522, 0.5);

    const hips = this.hips = new THREE.Group(); hips.position.y = 0.94; this.root.add(hips);
    mesh(new THREE.SphereGeometry(0.16 * o.bulk, 16, 10).scale(1, 0.55, 0.7), bottom, hips, 0, 0.0, 0);
    const spine = this.spine = new THREE.Group(); spine.position.y = 0.02; hips.add(spine);
    mesh(torsoGeo(0.62, o.female, o.bulk), top, spine, 0, 0, 0);
    if (o.outfit === 'scrubs') { // V-neck & pocket
      // V-neckline: contrast piping and a skin-coloured opening that follow the chest
      const pipe = mat(new THREE.Color(o.outfitColor).multiplyScalar(0.7).getHex(), 0.8);
      for (const sx of [-1, 1]) { const b = mesh(new THREE.BoxGeometry(0.012, 0.085, 0.01), pipe, spine, 0.021 * sx, 0.515, 0.104 * o.bulk); b.rotation.z = 0.42 * sx; b.rotation.x = -0.25; }
      const vg = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0.036, 0.0, 0), new THREE.Vector3(-0.036, 0.0, 0), new THREE.Vector3(0, -0.072, 0.012)]); vg.computeVertexNormals();
      const v = new THREE.Mesh(vg, skin); v.position.set(0, 0.552, 0.094 * o.bulk); v.rotation.x = -0.25; spine.add(v);
      mesh(new THREE.BoxGeometry(0.08, 0.07, 0.005), mat(new THREE.Color(o.outfitColor).multiplyScalar(0.85).getHex(), 0.8), spine, -0.09, 0.41, 0.117 * o.bulk);
    }
    // trapezius/shoulder yoke so the neck flows into sloped shoulders
    const yoke = mesh(new THREE.SphereGeometry(0.2 * o.bulk, 20, 12), top, spine, 0, 0.5, -0.005); yoke.scale.set(1.08, 0.3, 0.5);
    if (o.outfit === 'scrubs' || o.outfit === 'casual') { // tunic hem overlapping the trousers
      const hem = new THREE.CylinderGeometry(0.165 * o.bulk, 0.175 * o.bulk, 0.12, 28, 1, true); hem.scale(1, 1, 0.66);
      const hm = mesh(hem, mat(o.outfitColor, 0.85, { side: THREE.DoubleSide }), spine, 0, 0.0, 0); hm.castShadow = false;
    }
    if (o.outfit === 'coat') {
      const coat = new THREE.CylinderGeometry(0.19 * o.bulk, 0.22 * o.bulk, 0.6, 18, 1, true); coat.scale(1, 1, 0.7);
      mesh(coat, top, spine, 0, 0.0, 0).material = mat(0xf7f7f5, 0.75, { side: THREE.DoubleSide });
      mesh(new THREE.BoxGeometry(0.06, 0.25, 0.005), mat(0x3d6fa8, 0.7), spine, 0.0, 0.36, 0.115 * o.bulk); // shirt
    }
    if (o.badge) {
      mesh(new THREE.BoxGeometry(0.05, 0.07, 0.004), mat(0xffffff, 0.4), spine, 0.08, 0.42, 0.118 * o.bulk);
      mesh(new THREE.BoxGeometry(0.044, 0.014, 0.005), mat(0x1c6fb5, 0.4), spine, 0.08, 0.445, 0.119 * o.bulk);
    }
    const neck = this.neck = new THREE.Group(); neck.position.y = 0.56; spine.add(neck);
    mesh(new THREE.CylinderGeometry(0.054, 0.064, 0.1, 16), skin, neck, 0, 0.03, 0);
    const head = this.head = new THREE.Group(); head.position.y = 0.075; neck.add(head);
    this.buildHead(head, skin);
    if (o.stethoscope) {
      const tube = new THREE.TorusGeometry(0.11, 0.008, 6, 24, Math.PI * 1.25);
      const s = mesh(tube, mat(0x202428, 0.4), spine, 0, 0.5, 0.02); s.rotation.set(Math.PI / 2 + 0.3, 0, Math.PI * 1.37);
      mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.01, 12), mat(0xc0c6cc, 0.2, { metalness: 1 }), spine, 0.07, 0.36, 0.115).rotation.x = Math.PI / 2;
    }

    // arms
    this.arms = [];
    for (const s of [-1, 1]) {
      const sh = new THREE.Group(); sh.position.set(0.2 * s * o.bulk, 0.5, 0); spine.add(sh);
      mesh(new THREE.SphereGeometry(0.06 * o.bulk, 12, 8), top, sh, 0, 0, 0);
      mesh(limb(0.052 * o.bulk, 0.042, 0.27), sleeveLong ? top : skin, sh, 0, 0, 0);
      if (!sleeveLong) mesh(limb(0.062 * o.bulk, 0.056, 0.11), top, sh, 0, 0.0, 0);
      const el = new THREE.Group(); el.position.y = -0.28; sh.add(el);
      mesh(new THREE.SphereGeometry(0.043, 12, 8), sleeveLong ? top : skin, el, 0, 0, 0); // elbow
      mesh(limb(0.042, 0.032, 0.24), sleeveLong ? top : skin, el, 0, 0, 0);
      if (sleeveLong) mesh(new THREE.SphereGeometry(0.036, 8, 6), skin, el, 0, -0.25, 0);
      const hand = new THREE.Group(); hand.position.y = -0.26; el.add(hand);
      const handMat = o.gloves ? mat(0x7fb3e8, 0.4) : skin;
      this.handMat = handMat;
      mesh(new THREE.SphereGeometry(0.034, 12, 8), handMat, hand, 0, 0.0, 0).scale.set(1, 0.8, 0.75); // wrist
      const palm = mesh(new RoundedBoxGeometry(0.068, 0.085, 0.028, 3, 0.012), handMat, hand, 0, -0.045, 0);
      // four articulated fingers with a relaxed curl
      const fingers = new THREE.Group(); fingers.position.set(0, -0.088, 0.002); hand.add(fingers);
      [[-0.024, 0.05], [-0.008, 0.056], [0.008, 0.054], [0.024, 0.046]].forEach(([fx, fl]) => {
        const f = mesh(limb(0.0085, 0.0075, fl, 8), handMat, fingers, fx, 0, 0); f.rotation.x = 0.28;
      });
      const thumb = mesh(limb(0.011, 0.009, 0.045, 8), handMat, hand, -0.036 * s, -0.03, 0.012); thumb.rotation.z = 0.6 * s; thumb.rotation.x = 0.4;
      this.arms.push({ sh, el, hand, palm, fingers, thumb, side: s });
    }
    // legs
    this.legs = [];
    for (const s of [-1, 1]) {
      const hp = new THREE.Group(); hp.position.set(0.09 * s * o.bulk, -0.02, 0); hips.add(hp);
      mesh(limb(0.082 * o.bulk, 0.058, 0.42), bottom, hp, 0, 0, 0);
      if (o.outfit === 'gown') mesh(limb(0.1 * o.bulk, 0.09, 0.22), top, hp, 0, 0, 0);
      const kn = new THREE.Group(); kn.position.y = -0.43; hp.add(kn);
      const legM = bottom;
      mesh(new THREE.SphereGeometry(0.058, 12, 8), legM, kn, 0, 0, 0); // knee
      mesh(limb(0.056, 0.042, 0.42), legM, kn, 0, 0, 0);
      if (o.outfit === 'scrubs') { const cuff = new THREE.CylinderGeometry(0.05, 0.058, 0.07, 18, 1, true); mesh(cuff, mat(o.outfitColor, 0.85, { side: THREE.DoubleSide }), kn, 0, -0.4, 0); }
      const ft = new THREE.Group(); ft.position.y = -0.45; kn.add(ft);
      const shoe = o.outfit === 'gown' ? mat(0x9ab0c8, 0.9) : shoeM;
      mesh(new RoundedBoxGeometry(0.092, 0.075, 0.245, 3, 0.034), shoe, ft, 0, -0.015, 0.05);
      mesh(new RoundedBoxGeometry(0.1, 0.022, 0.255, 2, 0.01), mat(o.outfit === 'scrubs' ? 0xb8bcc2 : 0x1a1614, 0.8), ft, 0, -0.055, 0.05); // sole
      this.legs.push({ hp, kn, ft, side: s });
    }
    consolidate(this.root);
    this.root.traverse((m) => { if (m.isMesh) m.userData.character = this; });
    this.phase = 0; this.pose = 'idle'; this.speed = 0; this.t = Math.random() * 10;
    this.reachTarget = null; this.blend = 0; this.talking = false;
  }

  buildHead(head, skin) {
    const o = this.opts;
    const skull = new THREE.SphereGeometry(0.105, 24, 18);
    const p = skull.attributes.position;
    for (let i = 0; i < p.count; i++) {
      let x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      if (y < 0) { const k = 1 + y * 1.6; x *= Math.max(0.72, k + 0.12); z *= 1 + (z > 0 ? -y * 0.25 : 0); } // jaw taper, chin forward
      y *= 1.18;
      p.setXYZ(i, x * 0.92, y, z);
    }
    skull.computeVertexNormals();
    mesh(skull, skin, head, 0, 0.11, 0);
    // eyes
    const white = mat(0xf4f2ee, 0.2), iris = mat(0x2a1a0e, 0.2), brow = mat(o.hair, 0.9);
    for (const s of [-1, 1]) {
      mesh(new THREE.SphereGeometry(0.014, 12, 8), white, head, 0.036 * s, 0.13, 0.087);
      mesh(new THREE.SphereGeometry(0.008, 10, 6), iris, head, 0.036 * s, 0.13, 0.099);
      const b = mesh(new RoundedBoxGeometry(0.035, 0.006, 0.01, 1, 0.003), brow, head, 0.037 * s, 0.153, 0.092); b.rotation.z = -0.12 * s;
      const ear = mesh(new THREE.SphereGeometry(0.022, 10, 8), skin, head, 0.096 * s, 0.115, -0.005); ear.scale.set(0.45, 1, 0.8);
    }
    // eyelids (upper) give the eyes a natural, relaxed shape
    for (const s of [-1, 1]) { const lid = mesh(new THREE.SphereGeometry(0.0155, 12, 6, 0, Math.PI * 2, 0, Math.PI * 0.42), skin, head, 0.036 * s, 0.131, 0.088); lid.rotation.x = 0.5; }
    const nose = new THREE.ConeGeometry(0.016, 0.045, 12); nose.rotateX(-Math.PI / 2 + 0.35);
    mesh(nose, skin, head, 0, 0.105, 0.1);
    mesh(new THREE.SphereGeometry(0.012, 10, 8), skin, head, 0, 0.091, 0.106);
    for (const s of [-1, 1]) mesh(new THREE.SphereGeometry(0.008, 8, 6), skin, head, 0.012 * s, 0.089, 0.102); // nostril wings
    for (const s of [-1, 1]) { const ch = mesh(new THREE.SphereGeometry(0.03, 12, 8), skin, head, 0.05 * s, 0.098, 0.06); ch.scale.set(1, 0.8, 0.6); } // cheeks
    const lipM = mat(new THREE.Color(o.skin).lerp(new THREE.Color(0x9a4a4a), 0.35).multiplyScalar(0.85).getHex(), 0.4);
    const lips = new THREE.Group(); lips.position.set(0, 0.066, 0.089); head.add(lips);
    const ul = mesh(new THREE.SphereGeometry(0.021, 14, 6), lipM, lips, 0, 0.005, 0); ul.scale.set(1, 0.22, 0.45);
    const ll = mesh(new THREE.SphereGeometry(0.019, 14, 6), lipM, lips, 0, -0.005, 0); ll.scale.set(1, 0.26, 0.48);
    this.mouth = lips;
    if (o.glasses) {
      const gm = mat(0x111111, 0.3);
      for (const s of [-1, 1]) { const r = mesh(new THREE.TorusGeometry(0.02, 0.003, 6, 16), gm, head, 0.036 * s, 0.13, 0.1); }
      mesh(new THREE.BoxGeometry(0.02, 0.003, 0.003), gm, head, 0, 0.133, 0.105);
    }
    // hair
    const hm = hairMat(o.hair);
    const st = o.hairStyle;
    if (st !== 'bald' && st !== 'afro') {
      const cap = new THREE.SphereGeometry(0.113, 24, 14, 0, Math.PI * 2, 0, st === 'buzz' ? Math.PI * 0.42 : Math.PI * 0.55);
      const c = mesh(cap, hm, head, 0, 0.138, -0.01); c.scale.set(0.95, 1.12, 1.05); c.rotation.x = -0.45; // hairline above the brow
    }
    if (st === 'bun') mesh(new THREE.SphereGeometry(0.05, 14, 10), hm, head, 0, 0.24, -0.08);
    if (st === 'long') { const b = mesh(new RoundedBoxGeometry(0.2, 0.26, 0.08, 2, 0.04), hm, head, 0, 0.04, -0.07); }
    if (st === 'afro') {
      // rounded, slightly irregular volume that frames the face with a curved hairline
      const g = new THREE.SphereGeometry(0.145, 32, 22, 0, Math.PI * 2, 0, Math.PI * 0.72); const pp = g.attributes.position;
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i); const n = 1 + 0.035 * Math.sin(x * 90) * Math.sin(y * 80 + z * 70); pp.setXYZ(i, x * n, y * n, z * n); }
      g.computeVertexNormals();
      const a = mesh(g, hm, head, 0, 0.165, -0.03); a.scale.set(1, 0.95, 1.02); a.rotation.x = -0.55;
    }
    if (st === 'braids') { for (let i = 0; i < 9; i++) { const a = (i / 8 - 0.5) * 2.2; mesh(new THREE.CylinderGeometry(0.009, 0.007, 0.28, 6), hm, head, Math.sin(a) * 0.1, 0.0, -Math.cos(a) * 0.08 - 0.02); } }
    if (st === 'wrap') { const w = mesh(new THREE.SphereGeometry(0.13, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(this.opts.wrapColor ?? 0xb8326a, 0.8), head, 0, 0.14, -0.02); w.scale.set(1, 1.25, 1.1); }
    if (o.cap) { const cp = mesh(new THREE.SphereGeometry(0.118, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), mat(o.outfitColor, 0.85), head, 0, 0.14, -0.01); cp.scale.set(1, 1.05, 1.08); }
    if (o.mask) { const mk = mesh(new THREE.SphereGeometry(0.08, 16, 8, -Math.PI * 0.4, Math.PI * 0.8, Math.PI * 0.4, Math.PI * 0.35), mat(0x8fc8e8, 0.8, { side: THREE.DoubleSide }), head, 0, 0.12, 0.03); }
  }

  /** Hide small parts (eyes, buttons, piping, badge…) when far away: a
   *  character is ~35 draw calls up close and about half that at a distance. */
  setDetail(on) {
    if (this._detailOn === on) return; this._detailOn = on;
    if (!this._detail) {
      this._detail = [];
      this.root.traverse((o) => { if (!o.isMesh) return; const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const sc = Math.max(o.scale.x, o.scale.y, o.scale.z); if (g.boundingSphere.radius * sc < 0.045) this._detail.push(o); });
    }
    for (const o of this._detail) o.visible = on;
  }
  /** Culled characters skip drawing (hips hold the whole body). */
  setCulled(c) { this.culled = c; this.hips.visible = !c; }
  dispose() { Character.all.delete(this); }

  setPose(p) { if (p !== this.pose) { this.pose = p; this.blend = 0; } }

  // Smoothly approach target angles
  _lerp(obj, axis, target, k) { obj.rotation[axis] += (target - obj.rotation[axis]) * k; }

  update(dt, speed = 0) {
    this.t += dt;
    const k = Math.min(1, dt * 10);
    const [L, R] = this.legs, [AL, AR] = this.arms;
    const pose = this.pose;
    let hipY = 0.94, spineX = 0, headX = 0, headY = 0;
    const set = (o, x = 0, y = 0, z = 0) => { this._lerp(o, 'x', x, k); this._lerp(o, 'y', y, k); this._lerp(o, 'z', z, k); };
    if (pose === 'walk' || pose === 'run') {
      const run = pose === 'run';
      this.phase += dt * (run ? 11 : 7.2) * Math.max(0.5, Math.min(speed / (run ? 6 : 2.2), 1.4));
      const ph = this.phase, sw = run ? 0.85 : 0.55;
      set(L.hp, Math.sin(ph) * sw); set(R.hp, -Math.sin(ph) * sw);
      set(L.kn, Math.max(0, -Math.cos(ph)) * (run ? 1.4 : 0.9)); set(R.kn, Math.max(0, Math.cos(ph)) * (run ? 1.4 : 0.9));
      set(L.ft, -Math.sin(ph) * 0.2); set(R.ft, Math.sin(ph) * 0.2);
      set(AL.sh, -Math.sin(ph) * sw * 0.8, 0, -0.08); set(AR.sh, Math.sin(ph) * sw * 0.8, 0, 0.08);
      set(AL.el, -(run ? 1.3 : 0.35) - Math.max(0, Math.sin(ph)) * 0.3); set(AR.el, -(run ? 1.3 : 0.35) - Math.max(0, -Math.sin(ph)) * 0.3);
      hipY = 0.94 + Math.abs(Math.cos(ph)) * (run ? 0.05 : 0.025) - (run ? 0.03 : 0);
      spineX = run ? 0.18 : 0.04;
      this.spine.rotation.y = Math.sin(ph) * 0.08;
    } else if (pose === 'sit') {
      set(L.hp, -1.5, 0, 0.05); set(R.hp, -1.5, 0, -0.05); set(L.kn, 1.5); set(R.kn, 1.5); set(L.ft, 0); set(R.ft, 0);
      set(AL.sh, -0.5, 0, -0.1); set(AR.sh, -0.5, 0, 0.1); set(AL.el, -0.6); set(AR.el, -0.6);
      hipY = 0.5; spineX = -0.05;
    } else if (pose === 'lie') {
      set(L.hp, 0); set(R.hp, 0); set(L.kn, 0.05); set(R.kn, 0.05); set(L.ft, -0.6); set(R.ft, -0.6);
      set(AL.sh, 0, 0, -0.15); set(AR.sh, 0, 0, 0.15); set(AL.el, -0.15); set(AR.el, -0.15);
      hipY = 0.94; spineX = 0;
      // breathing
      this.spine.scale.z = 1 + Math.sin(this.t * (this.rr || 16) / 60 * Math.PI * 2) * 0.03;
    } else if (pose === 'cpr') {
      const c = Math.sin(this.t * Math.PI * 2 * (110 / 60));
      set(L.hp, -1.4, 0, 0.2); set(R.hp, -1.4, 0, -0.2); set(L.kn, 1.9); set(R.kn, 1.9);
      AL.sh.rotation.set(-1.2 - c * 0.08, 0, 0.25); AR.sh.rotation.set(-1.2 - c * 0.08, 0, -0.25); set(AL.el, 0); set(AR.el, 0);
      hipY = 0.5; spineX = 0.55 + c * 0.06;
    } else if (pose === 'type') {
      set(L.hp, -1.5); set(R.hp, -1.5); set(L.kn, 1.5); set(R.kn, 1.5);
      set(AL.sh, -0.7 + Math.sin(this.t * 18) * 0.03, 0, 0.15); set(AR.sh, -0.7 + Math.cos(this.t * 16) * 0.03, 0, -0.15); set(AL.el, -0.9); set(AR.el, -0.9);
      hipY = 0.5; spineX = 0.08;
    } else if (pose === 'reach' || pose === 'procedure') {
      set(L.hp, 0); set(R.hp, 0); set(L.kn, 0.1); set(R.kn, 0.1);
      const sw = Math.sin(this.t * 2.2) * 0.05;
      set(AR.sh, -1.1 + sw, 0, -0.25); set(AR.el, -0.5 + sw);
      set(AL.sh, -0.8 - sw, 0, 0.3); set(AL.el, -0.7);
      spineX = 0.35; headX = 0.35;
    } else if (pose === 'wave') {
      set(AR.sh, 0, 0, 2.6); set(AR.el, -0.3 + Math.sin(this.t * 8) * 0.4); set(AL.sh, 0, 0, -0.06); set(AL.el, -0.1);
      set(L.hp, 0); set(R.hp, 0); set(L.kn, 0); set(R.kn, 0);
    } else { // idle
      const b = Math.sin(this.t * 1.6);
      set(L.hp, 0, 0, 0.02); set(R.hp, 0, 0, -0.02); set(L.kn, 0.03); set(R.kn, 0.03); set(L.ft, 0); set(R.ft, 0);
      set(AL.sh, 0.04 + b * 0.02, 0, -0.07); set(AR.sh, 0.04 + b * 0.02, 0, 0.07); set(AL.el, -0.15); set(AR.el, -0.15);
      hipY = 0.94 + b * 0.004; this.spine.rotation.y *= 0.9;
      if (pose === 'talk') { set(AR.sh, -0.4 + Math.sin(this.t * 3) * 0.15, 0, 0.1); set(AR.el, -1.0 + Math.sin(this.t * 4) * 0.2); }
    }
    this.hips.position.y += (hipY - this.hips.position.y) * k;
    this._lerp(this.spine, 'x', spineX, k);
    this._lerp(this.head, 'x', headX + (this.lookPitch || 0), k);
    this._lerp(this.head, 'y', headY + (this.lookYaw || 0), k);
    // mouth when talking
    if (this.mouth) this.mouth.scale.y = this.talking ? 1 + Math.abs(Math.sin(this.t * 14)) * 1.4 : 1;
  }
}

// Random NPC factory
export function randomPerson(rng = Math.random, overrides = {}) {
  const female = rng() < 0.5;
  const styles = female ? ['bun', 'long', 'braids', 'afro', 'wrap', 'short'] : ['short', 'buzz', 'bald', 'afro', 'short'];
  return new Character({
    female, skin: SKIN_TONES[Math.floor(rng() * SKIN_TONES.length)], hair: HAIR_COLORS[Math.floor(rng() * 5)],
    hairStyle: styles[Math.floor(rng() * styles.length)], height: 0.94 + rng() * 0.12, bulk: 0.92 + rng() * 0.2,
    outfit: 'casual', outfitColor: [0xb03a2e, 0x2e86c1, 0x239b56, 0xd4ac0d, 0x7d3c98, 0xe67e22, 0xecf0f1, 0x34495e][Math.floor(rng() * 8)],
    pants: [0x1c2833, 0x2e4053, 0x5d4037, 0x212f3d, 0x6d6d6d][Math.floor(rng() * 5)], longSleeve: rng() < 0.3, badge: false,
    ...overrides,
  });
}
