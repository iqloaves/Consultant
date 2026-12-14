// The city of Lakeview: avenue grid, sidewalks, intersections with working
// traffic lights, live traffic, pedestrians, parking, park, shops, library,
// skyline and night lighting.
import * as THREE from 'three';
import { M, color, boxGeo, planeGeo, mat4, label3D } from './kit.js';
import * as P from './props.js';
import * as TX from './textures.js';
import { randomPerson } from './character.js';
import { G } from './hospital.js';

export const ROADS = [
  { x0: -400, x1: 400, z0: -7, z1: 7, axis: 'x' },      // Unity Avenue
  { x0: 44, x1: 56, z0: -400, z1: 400, axis: 'z' },      // Harmony Street
  { x0: -66, x1: -54, z0: -400, z1: 400, axis: 'z' },    // Wellness Road
  { x0: -400, x1: 400, z0: -100, z1: -88, axis: 'x' },   // North Ring
  { x0: -400, x1: 400, z0: 82, z1: 94, axis: 'x' },      // South Ring
];
export const LOTS = [
  { x0: -53, x1: -35, z0: -60, z1: -15 },                // hospital parking
  { x0: 33, x1: 43, z0: -34, z1: -12 },                  // ambulance bay
];
export function heightAt(x, z) {
  for (const r of ROADS) if (x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1) return 0.0;
  return G;
}

export function buildCity(ctx) {
  const { B, reg, lights, scene, engine } = ctx;
  const C = { cars: [], peds: [], signals: [], lampMats: [], update: null };
  const rnd = mulberry(1337);

  // ground (grass) and paving base
  const grass = new THREE.Mesh(planeGeo(1600, 1600, 6), M('grass'));
  grass.position.y = -0.02; grass.receiveShadow = true; scene.add(grass);
  const pave = (x0, x1, z0, z1, mat = 'sidewalk', h = G, ts = 3) => {
    B.add(boxGeo(x1 - x0, h, z1 - z0, ts), M(mat), mat4((x0 + x1) / 2, h / 2 - 0.001, (z0 + z1) / 2), { cast: false });
  };
  // roads
  for (const r of ROADS) {
    const w = r.x1 - r.x0, d = r.z1 - r.z0;
    B.add(planeGeo(w, d, 8), M('asphalt'), mat4((r.x0 + r.x1) / 2, 0.0, (r.z0 + r.z1) / 2), { cast: false });
  }
  // lane markings
  const dash = (x, z, len, wid, ry, mat = 'paintWhite') => B.add(boxGeo(len, 0.01, wid, 1), M(mat), mat4(x, 0.012, z, ry), { cast: false, receive: true });
  const isInter = (x, z) => ROADS.some((r) => r.axis === 'z' && x > r.x0 - 4 && x < r.x1 + 4 && z > -400) && ROADS.some((r) => r.axis === 'x' && z > r.z0 - 4 && z < r.z1 + 4);
  for (const r of ROADS) {
    if (r.axis === 'x') {
      const zc = (r.z0 + r.z1) / 2;
      for (let x = r.x0; x < r.x1; x += 6) { if (isInter(x, zc)) continue; dash(x + 1.5, zc - 0.12, 3, 0.12, 0, 'paintYellow'); dash(x + 1.5, zc + 0.12, 3, 0.12, 0, 'paintYellow'); dash(x + 1.5, zc - 3.5, 2.5, 0.12, 0); dash(x + 1.5, zc + 3.5, 2.5, 0.12, 0); }
    } else {
      const xc = (r.x0 + r.x1) / 2;
      for (let z = r.z0; z < r.z1; z += 6) { if (isInter(xc, z)) continue; dash(xc, z + 1.5, 3, 0.12, Math.PI / 2, 'paintYellow'); dash(xc - 3, z + 1.5, 2.5, 0.12, Math.PI / 2); dash(xc + 3, z + 1.5, 2.5, 0.12, Math.PI / 2); }
    }
  }
  // zebra crossings at intersections of the avenue
  for (const xc of [50, -60]) {
    for (const zs of [-1, 1]) for (let i = -5; i <= 5; i++) dash(xc + i * 1.1, zs * 9.5, 0.6, 3.2, Math.PI / 2 * 0 + 0, 'paintWhite');
    for (const xs of [-1, 1]) for (let i = -5; i <= 5; i++) dash(xc + xs * 8.5, i * 1.15, 3.2, 0.6, 0, 'paintWhite');
  }
  // parking bay lines
  for (let z = -58; z < -17; z += 3.25) { B.add(boxGeo(5, 0.01, 0.1, 1), M('paintWhite'), mat4(-50, G + 0.012, z), { cast: false }); B.add(boxGeo(5, 0.01, 0.1, 1), M('paintWhite'), mat4(-38, G + 0.012, z), { cast: false }); }

  // sidewalks/blocks: paved everywhere that isn't road (blocks between roads)
  const xs = [-400, -66, -54, 44, 56, 400], zs = [-400, -100, -88, -7, 7, 82, 94, 400];
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < zs.length - 1; j++) {
    const x0 = xs[i], x1 = xs[i + 1], z0 = zs[j], z1 = zs[j + 1];
    const isRoad = ROADS.some((r) => x0 >= r.x0 && x1 <= r.x1 && z0 >= r.z0 && z1 <= r.z1);
    if (isRoad) continue;
    // ring of sidewalk 5m wide around the block, inner area grass/paving
    pave(x0, x1, z0, z1, 'sidewalk', G, 3);
    // kerbs
    for (const [a, b, c, d] of [[x0, x1, z0, z0 + 0.2], [x0, x1, z1 - 0.2, z1], [x0, x0 + 0.2, z0, z1], [x1 - 0.2, x1, z0, z1]]) B.add(boxGeo(b - a, G + 0.02, d - c, 1), M('kerb'), mat4((a + b) / 2, (G + 0.02) / 2, (c + d) / 2), { cast: false });
  }
  // grass beds inside plazas
  const bed = (x0, x1, z0, z1) => B.add(boxGeo(x1 - x0, 0.06, z1 - z0, 4), M('grass'), mat4((x0 + x1) / 2, G + 0.03, (z0 + z1) / 2), { cast: false });
  bed(-30, -14, -16.5, -12); bed(14, 30, -16.5, -12);
  // lots (lower) edges
  for (const r of LOTS) {
    // re-cut: draw asphalt slightly above paving
    B.add(planeGeo(r.x1 - r.x0, r.z1 - r.z0, 8), M('asphalt'), mat4((r.x0 + r.x1) / 2, G + 0.004, (r.z0 + r.z1) / 2), { cast: false });
  }

  // ---------- park (south-west block) ----------
  B.add(boxGeo(56, 0.05, 60, 4), M('grass'), mat4(-24, G + 0.02, 46), { cast: false });
  for (let i = 0; i < 26; i++) {
    const x = -50 + rnd() * 50, z = 18 + rnd() * 58;
    if (x > -8 && z < 40) continue;
    const t = P.tree(i * 7 + 3, 0.9 + rnd() * 0.5); t.position.set(x, G, z); P.bake(B, t); reg.solid(x, z, 0.5, 0.5, 0, 3);
  }
  for (let i = 0; i < 6; i++) { const b = P.bench(); b.position.set(-44 + i * 7, G, 16.5); P.bake(B, b); }
  // fountain
  const fnt = new THREE.Group();
  P.part(fnt, new THREE.CylinderGeometry(4, 4.3, 0.6, 40), M('concrete'), 0, 0.3, 0);
  P.part(fnt, new THREE.CylinderGeometry(3.7, 3.7, 0.1, 40), M('water'), 0, 0.5, 0);
  P.part(fnt, new THREE.CylinderGeometry(0.5, 0.8, 1.6, 20), M('concrete'), 0, 1.0, 0);
  P.part(fnt, new THREE.CylinderGeometry(1.4, 1.0, 0.3, 30), M('concrete'), 0, 1.8, 0);
  fnt.position.set(-24, G, 46); P.bake(B, fnt); reg.solid(-24, 46, 8, 8, 0, 1);
  const jet = new THREE.Mesh(new THREE.ConeGeometry(0.6, 2.2, 16, 1, true), new THREE.MeshPhysicalMaterial({ color: 0xbfe6ff, transparent: true, opacity: 0.45, roughness: 0.05, side: THREE.DoubleSide }));
  jet.position.set(-24, G + 3.0, 46); jet.rotation.x = Math.PI; scene.add(jet);
  C.jet = jet;

  // ---------- trees along avenue ----------
  for (let x = -150; x < 160; x += 14) {
    for (const z of [-9.8, 9.8]) {
      if ((x > -34 && x < 34 && z < 0) || (x > 12 && x < 40 && z > 0) || Math.abs(x - 50) < 10 || Math.abs(x + 60) < 10) continue;
      const t = P.tree(Math.abs(x) + (z > 0 ? 5 : 0), 0.8); t.position.set(x, G, z); P.bake(B, t); reg.solid(x, z, 0.4, 0.4, 0, 3);
    }
  }
  // street lamps
  for (let x = -140; x < 150; x += 22) for (const [z, ry] of [[-10.6, 0], [10.6, Math.PI]]) {
    if (Math.abs(x - 50) < 8 || Math.abs(x + 60) < 8) continue;
    const l = P.streetLamp(); l.position.set(x, G, z); l.rotation.y = ry; P.bake(B, l); reg.solid(x, z, 0.25, 0.25, 0, 5);
    const a = lights.anchor(x, 5.6, z + (ry ? -1.25 : 1.25), 0xffc070, 22, 18); a.night = true;
  }
  engine.nightListeners.push((n) => { M('streetLamp').emissiveIntensity = n > 0.35 ? 3 : 0; });

  // ---------- traffic lights ----------
  for (const xc of [50, -60]) {
    for (const [dx, dz, ry, axis] of [[-7, -8, Math.PI, 'x'], [7, 8, 0, 'x'], [7, -8, Math.PI / 2, 'z'], [-7, 8, -Math.PI / 2, 'z']]) {
      const t = P.trafficLight(); t.position.set(xc + dx, G, dz); t.rotation.y = ry; scene.add(t);
      reg.solid(xc + dx, dz, 0.3, 0.3, 0, 4);
      C.signals.push({ obj: t, axis, xc });
    }
  }
  C.signalPhase = 0;

  // ---------- generic buildings ----------
  const facades = [
    TX.facade({ base: [214, 208, 196], glass: [56, 84, 110], cols: 4, rows: 4, seed: 1 }),
    TX.facade({ base: [120, 130, 140], glass: [40, 70, 100], cols: 3, rows: 4, frame: [30, 30, 34], seed: 2 }),
    TX.facade({ base: [176, 110, 82], glass: [60, 80, 100], cols: 4, rows: 4, frame: [240, 236, 228], seed: 3 }),
    TX.facade({ base: [232, 226, 204], glass: [80, 120, 150], cols: 5, rows: 4, seed: 4 }),
    TX.facade({ base: [70, 90, 110], glass: [120, 170, 210], cols: 6, rows: 6, frame: [200, 210, 220], seed: 5 }),
  ];
  const facMats = facades.map((f) => new THREE.MeshStandardMaterial({ ...f, roughness: 1, emissive: 0xffffff, emissiveIntensity: 0 }));
  engine.nightListeners.push((n) => facMats.forEach((m) => (m.emissiveIntensity = n * 0.9)));
  const shopNames = [['PHARMACY', '#127a3a', '✚'], ['CAFÉ AROMA', '#6b3e26', '☕'], ['FRESH MART', '#c0392b', ''], ['BOOKS & SCRUBS', '#1f4e79', ''], ['LAB DIAGNOSTICS', '#5b2c6f', ''], ['BAKERY', '#b9770e', ''], ['FITNESS', '#212f3d', ''], ['BANK', '#0e6655', '']];
  let shopIdx = 0;
  const building = (x, z, w, d, floors, faceRy = 0, opts = {}) => {
    const h = floors * 3.6 + 1.5;
    const fm = facMats[opts.fac ?? Math.floor(rnd() * facMats.length)];
    B.add(boxGeo(w, h - 4.5, d, 14.4), fm, mat4(x, 4.5 + (h - 4.5) / 2, z));
    B.add(boxGeo(w, 4.5, d, 3), M(opts.base || 'concreteDark'), mat4(x, 2.25, z));
    B.add(boxGeo(w + 0.4, 0.6, d + 0.4, 2), M('concrete'), mat4(x, h + 0.3, z));
    B.add(boxGeo(w * 0.3, 1.5, d * 0.3, 2), M('steel'), mat4(x + w * 0.15, h + 1.1, z - d * 0.1));
    reg.solid(x, z, w, d, -1, h);
    // shop front on the facing side
    if (opts.shop !== false) {
      const n = shopNames[shopIdx++ % shopNames.length];
      const fwd = new THREE.Vector3(Math.sin(faceRy), 0, Math.cos(faceRy));
      const off = (faceRy === 0 || faceRy === Math.PI) ? d / 2 : w / 2;
      const px = x + fwd.x * (off + 0.05), pz = z + fwd.z * (off + 0.05);
      const glassW = Math.min(w, d, 14) - 2;
      const gl = new THREE.Mesh(boxGeo(glassW, 3, 0.05), M('glassDark')); gl.position.set(px, G + 1.6, pz); gl.rotation.y = faceRy; scene.add(gl);
      const s = label3D(opts.name || n[0], { bg: opts.color || n[1], fg: '#fff', icon: n[2], font: 'bold 110px Segoe UI, Arial', w: 1024, h: 200, mw: Math.min(glassW, 7), mh: 1.2, glow: 0.8 });
      s.position.set(px + fwd.x * 0.1, G + 3.7, pz + fwd.z * 0.1); s.rotation.y = faceRy; scene.add(s);
      const aw = new THREE.Mesh(boxGeo(glassW, 0.1, 1.6), color(new THREE.Color(opts.color || n[1]).getHex(), 0.7));
      aw.position.set(px + fwd.x * 0.8, G + 3.1, pz + fwd.z * 0.8); aw.rotation.y = faceRy; aw.castShadow = true; scene.add(aw);
      lights.anchor(px + fwd.x * 1.5, G + 2.8, pz + fwd.z * 1.5, 0xffe0b0, 6, 8).night = true;
      return { door: new THREE.Vector3(px + fwd.x * 1.2, G, pz + fwd.z * 1.2) };
    }
    return {};
  };
  // north of avenue, east of Harmony St
  building(72, -30, 22, 30, 7, -Math.PI / 2 * 0 + 0, { fac: 0 });
  building(100, -30, 24, 30, 10, 0, { fac: 4 });
  building(130, -40, 26, 40, 6, 0, { fac: 2 });
  // south of avenue, east of Harmony St
  const lib = building(78, 30, 30, 34, 4, Math.PI, { fac: 3, name: 'CITY MEDICAL LIBRARY', color: '#2c3e50' });
  building(110, 26, 24, 26, 8, Math.PI, { fac: 1 });
  building(136, 30, 20, 30, 12, Math.PI, { fac: 4 });
  // west of Wellness Rd
  building(-85, -32, 26, 34, 6, 0, { fac: 2 });
  building(-115, -32, 22, 34, 9, 0, { fac: 0 });
  building(-88, 32, 30, 34, 5, Math.PI, { fac: 3 });
  building(-120, 28, 24, 26, 7, Math.PI, { fac: 1 });
  // block between hospital and Harmony St (north) — pharmacy
  const pharm = building(38 + 0, -76, 14, 18, 3, Math.PI, { fac: 3, name: 'PHARMACY', color: '#127a3a' });
  // south block filling (behind apartment so windows have a view)
  building(26, 58, 30, 26, 9, 0, { fac: 4, shop: false });
  building(-2, 60, 18, 22, 6, 0, { fac: 0, shop: false });
  building(78, 64, 26, 22, 14, Math.PI, { fac: 1, shop: false });
  building(-90, 64, 30, 22, 11, Math.PI, { fac: 4, shop: false });
  // north block behind hospital
  building(0, -76, 40, 16, 4, 0, { fac: 1, shop: false });
  building(-40, -76, 22, 16, 5, 0, { fac: 2, shop: false });
  building(80, -70, 30, 26, 16, 0, { fac: 4, shop: false });
  building(-100, -70, 40, 26, 13, 0, { fac: 0, shop: false });
  // far skyline ring
  for (let i = 0; i < 70; i++) {
    const a = (i / 70) * Math.PI * 2, r = 230 + rnd() * 120;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    const w = 20 + rnd() * 25, d = 20 + rnd() * 25, f = 6 + Math.floor(rnd() * 22);
    B.add(boxGeo(w, f * 3.6, d, 14.4), facMats[i % facMats.length], mat4(x, f * 1.8, z, a));
  }
  if (lib.door) C.libraryDoor = lib.door;
  if (pharm.door) C.pharmacyDoor = pharm.door;

  // street furniture
  const bs = P.busStop(); bs.position.set(0, G, 9.8); bs.rotation.y = Math.PI; P.bake(B, bs); reg.solid(0, 10.4, 3.4, 0.3, 0, 3);
  const bsl = label3D('BUS · Routes 12, 31 · Unity Teaching Hospital', { bg: '#1b4f72', fg: '#fff', font: 'bold 48px Arial', w: 1024, h: 128, mw: 3, mh: 0.38 }); bsl.position.set(0, G + 2.35, 10.39); bsl.rotation.y = Math.PI; scene.add(bsl);
  for (const [x, z] of [[-40, -9.5], [30, 9.5], [64, -9.5], [-72, 9.5]]) { const h = P.hydrant(); h.position.set(x, G, z); P.bake(B, h); }
  for (const [x, z] of [[-12, -10.5], [12, -10.5], [40, 10.5], [-50, 10.5]]) { const b = P.bin(); b.position.set(x, G, z); P.bake(B, b); reg.solid(x, z, 0.5, 0.5, 0, 1); }
  // hospital sign monolith
  const mono = new THREE.Group(); P.part(mono, boxGeo(6, 2.2, 0.6), M('concrete'), 0, 1.1, 0);
  mono.position.set(-20, G, -13.5); P.bake(B, mono); reg.solid(-20, -13.5, 6, 0.6, 0, 2);
  const ml = label3D('UNITY TEACHING HOSPITAL', { bg: '#0b4f7a', fg: '#fff', font: 'bold 80px Segoe UI', sub: 'Emergency → East entrance', subFont: '44px Segoe UI', w: 1400, h: 300, mw: 5.6, mh: 1.4, glow: 0.6 });
  ml.position.set(-20, G + 1.2, -13.18); scene.add(ml);
  // apartment garden
  for (const x of [16, 36]) { const t = P.tree(x, 0.7); t.position.set(x, G, 9.6); P.bake(B, t); }

  // ---------- parked cars ----------
  const carColors = [0x8a1f1f, 0x1f3a8a, 0xdedede, 0x222222, 0x6b6b6b, 0x2f6b3a, 0xc9a227, 0x5a2a6a, 0xa0a8b0, 0x0d4d6b];
  for (let i = 0; i < 12; i++) {
    if (rnd() < 0.3) continue;
    const side = i % 2, z = -56 + Math.floor(i / 2) * 6.5;
    const c = P.car({ body: carColors[Math.floor(rnd() * carColors.length)], kind: rnd() < 0.3 ? 'suv' : 'sedan' });
    c.position.set(side ? -38.5 : -49.5, G + 0.004, z); c.rotation.y = side ? Math.PI : 0; P.bake(B, c);
    reg.solid(c.position.x, z, 4.8, 2.1, 0, 1.6);
  }
  const amb = P.ambulance(); amb.position.set(38, G + 0.004, -20); amb.rotation.y = Math.PI / 2; scene.add(amb);
  reg.solid(38, -20, 2.2, 5.8, 0, 2.5);
  C.ambulance = amb;

  // ---------- moving traffic ----------
  const lanes = [
    { axis: 'x', c: 5.25, dir: 1 }, { axis: 'x', c: 1.75, dir: 1 }, { axis: 'x', c: -1.75, dir: -1 }, { axis: 'x', c: -5.25, dir: -1 },
    { axis: 'z', c: 47.25, dir: 1 }, { axis: 'z', c: 52.75, dir: -1 }, { axis: 'z', c: -62.75, dir: 1 }, { axis: 'z', c: -57.25, dir: -1 },
  ];
  for (let i = 0; i < 22; i++) {
    const lane = lanes[i % lanes.length];
    const c = P.car({ body: carColors[Math.floor(rnd() * carColors.length)], kind: ['sedan', 'sedan', 'suv', 'van'][Math.floor(rnd() * 4)] });
    const s = -300 + rnd() * 600;
    c.userData.lane = lane; c.userData.s = s; c.userData.speed = 9 + rnd() * 5; c.userData.v = c.userData.speed;
    c.rotation.y = lane.axis === 'x' ? (lane.dir > 0 ? 0 : Math.PI) : (lane.dir > 0 ? -Math.PI / 2 : Math.PI / 2);
    c.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    scene.add(c); C.cars.push(c);
  }

  // ---------- pedestrians ----------
  for (let i = 0; i < 16; i++) {
    const ch = randomPerson(rnd);
    const z = (rnd() < 0.5 ? -1 : 1) * (8.6 + rnd() * 1.6);
    const x = -120 + rnd() * 240;
    ch.root.position.set(x, G, z);
    ch.userData = { dir: rnd() < 0.5 ? 1 : -1, speed: 1.1 + rnd() * 0.5, z };
    ch.setPose('walk');
    scene.add(ch.root); C.peds.push(ch);
  }

  const tmp = new THREE.Vector3();
  C.carBoxes = () => C.cars.map((c) => c.userData.box).filter(Boolean);
  C.update = (dt, time, player) => {
    // traffic signal cycle: 0-14s avenue green, 14-17 amber, 17-31 cross green, 31-34 amber
    C.signalPhase = (C.signalPhase + dt) % 34;
    const ph = C.signalPhase;
    const avenue = ph < 14 ? 'g' : ph < 17 ? 'a' : 'r';
    const cross = ph < 17 ? 'r' : ph < 31 ? 'g' : 'a';
    for (const s of C.signals) {
      const st = s.axis === 'x' ? avenue : cross;
      const L = s.obj.userData.lights;
      L[0].emissiveIntensity = st === 'r' ? 3 : 0.05; L[1].emissiveIntensity = st === 'a' ? 3 : 0.05; L[2].emissiveIntensity = st === 'g' ? 3 : 0.05;
    }
    // cars
    for (const c of C.cars) {
      const u = c.userData, lane = u.lane;
      let target = u.speed;
      const stopLines = lane.axis === 'x' ? [50, -60] : [0];
      const green = lane.axis === 'x' ? avenue === 'g' : cross === 'g';
      for (const sl of stopLines) {
        const stopAt = lane.axis === 'x' ? sl - lane.dir * 10 : sl - lane.dir * 11;
        const dist = (stopAt - u.s) * lane.dir;
        if (!green && dist > 0 && dist < 14) target = Math.min(target, Math.max(0, (dist - 1) * 1.2));
      }
      // car ahead
      for (const o of C.cars) {
        if (o === c || o.userData.lane !== lane) continue;
        const gap = (o.userData.s - u.s) * lane.dir;
        if (gap > 0 && gap < 12) target = Math.min(target, Math.max(0, (gap - 6) * 1.5));
      }
      // player in front
      const px = player.position.x, pz = player.position.z;
      const lat = lane.axis === 'x' ? Math.abs(pz - lane.c) : Math.abs(px - lane.c);
      const lon = ((lane.axis === 'x' ? px : pz) - u.s) * lane.dir;
      if (lat < 2 && lon > 0 && lon < 14) target = Math.min(target, Math.max(0, (lon - 4) * 1.2));
      u.v += (target - u.v) * Math.min(1, dt * 2);
      u.s += u.v * lane.dir * dt;
      if (u.s > 320) u.s = -320; if (u.s < -320) u.s = 320;
      if (lane.axis === 'x') c.position.set(u.s, 0, lane.c); else c.position.set(lane.c, 0, u.s);
      // solid box for the player to bump into (cars are about 4.8 m by 2.1 m)
      const b = u.box || (u.box = { on: true, y0: -0.5, y1: 1.8 }); const hl = 2.45, hw = 1.1;
      if (lane.axis === 'x') { b.minX = u.s - hl; b.maxX = u.s + hl; b.minZ = lane.c - hw; b.maxZ = lane.c + hw; }
      else { b.minX = lane.c - hw; b.maxX = lane.c + hw; b.minZ = u.s - hl; b.maxZ = u.s + hl; }
    }
    // pedestrians
    for (const p of C.peds) {
      const u = p.userData;
      p.root.position.x += u.dir * u.speed * dt;
      if (p.root.position.x > 140 || p.root.position.x < -140) u.dir *= -1;
      // avoid player
      tmp.copy(p.root.position).sub(player.position); tmp.y = 0;
      const d = tmp.length();
      if (d < 1.2) { p.root.position.z += (tmp.z >= 0 ? 1 : -1) * dt * 1.5; }
      else p.root.position.z += (u.z - p.root.position.z) * dt * 0.5;
      p.root.rotation.y = u.dir > 0 ? Math.PI / 2 : -Math.PI / 2;
      p.root.position.y = heightAt(p.root.position.x, p.root.position.z);
      // pedestrians are outdoors: hidden while the player is inside a building
      const vis = !player.indoor && d < 70;
      if (vis && d < 55) p.update(dt, u.speed);
      p.root.visible = vis;
    }
    if (C.jet) C.jet.scale.y = 1 + Math.sin(time * 3) * 0.05;
    if (C.ambulance) C.ambulance.userData.bar.material.emissiveIntensity = Math.sin(time * 10) > 0 ? 2 : 0.2;
  };
  reg.zone('Lakeview · Unity Avenue', -400, 400, -12, 12, -1, 3, { indoor: false });
  reg.zone('Unity Teaching Hospital · Forecourt', -54, 44, -18, -12, -1, 3, { indoor: false });
  return C;
}

export function mulberry(a) {
  return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
