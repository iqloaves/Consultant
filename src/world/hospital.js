// Unity Teaching Hospital — a fully walkable multi-unit hospital.
// Ground floor: lobby, reception, emergency department, staff room, elevator
// hall, medical-surgical ward, nurses' station, medication room, ICU and the
// skills lab / exam hall. Floor 2: labour & delivery and paediatrics.
import * as THREE from 'three';
import { M, color, boxGeo, mat4, wallWithOpenings, label3D } from './kit.js';
import * as P from './props.js';
import { floorRect, ceilingRect, ceilingLights, walls, handrail } from './interior.js';
import * as TX from './textures.js';

export const G = 0.12;            // ground floor level
export const F2 = G + 4.2;        // floor 2 level
export const HOSP = { x0: -32, x1: 32, z0: -62, z1: -18 };

const at = (o, x, y, z) => { o.position.set(x, y, z); return o; };

export function buildHospital(ctx) {
  const { B, reg, lights, scene, engine } = ctx;
  const H = { beds: [], monitors: [], doors: [], sliding: [], interact: {}, clocks: [], board: null, spots: {} };
  const { x0, x1, z0, z1 } = HOSP;
  const W = x1 - x0, D = z1 - z0;
  const floors = 6, FH = 4.2;

  // ---------- exterior shell ----------
  const fac = TX.facade({ base: [226, 228, 230], glass: [60, 96, 128], cols: 4, rows: 4, frame: [180, 186, 192], seed: 7, litChance: 0.55 });
  const facMat = new THREE.MeshStandardMaterial({ ...fac, color: 0xffffff, roughness: 1, emissive: 0xffffff, emissiveIntensity: 0 });
  engine.nightListeners.push((n) => { facMat.emissiveIntensity = n * 0.9; });
  const top = G + FH * floors;
  // upper floors facade (from floor 2 up). Thin outer skin so interiors stay clean.
  const yA = G + FH - 0.3, hUp = top - yA;
  B.add(boxGeo(W + 0.4, hUp, 0.2, 16.4), facMat, mat4(0, yA + hUp / 2, z1 + 0.1));
  B.add(boxGeo(W + 0.4, hUp, 0.2, 16.4), facMat, mat4(0, yA + hUp / 2, z0 - 0.1));
  B.add(boxGeo(0.2, hUp, D, 16.4), facMat, mat4(x0 - 0.1, yA + hUp / 2, (z0 + z1) / 2));
  B.add(boxGeo(0.2, hUp, D, 16.4), facMat, mat4(x1 + 0.1, yA + hUp / 2, (z0 + z1) / 2));
  // floor bands
  for (let f = 1; f <= floors; f++) {
    const y = G + f * FH - 0.15;
    B.add(boxGeo(W + 0.7, 0.3, 0.35, 2), M('concrete'), mat4(0, y, z1 + 0.18));
    B.add(boxGeo(W + 0.7, 0.3, 0.35, 2), M('concrete'), mat4(0, y, z0 - 0.18));
    B.add(boxGeo(0.35, 0.3, D + 0.7, 2), M('concrete'), mat4(x0 - 0.18, y, (z0 + z1) / 2));
    B.add(boxGeo(0.35, 0.3, D + 0.7, 2), M('concrete'), mat4(x1 + 0.18, y, (z0 + z1) / 2));
  }
  // roof + parapet + plant + helipad
  B.add(boxGeo(W + 0.6, 0.4, D + 0.6, 4), M('roof'), mat4(0, top + 0.2, (z0 + z1) / 2));
  for (const [w, d, x, z] of [[W + 0.6, 0.3, 0, z1 + 0.15], [W + 0.6, 0.3, 0, z0 - 0.15], [0.3, D + 0.6, x0 - 0.15, (z0 + z1) / 2], [0.3, D + 0.6, x1 + 0.15, (z0 + z1) / 2]]) B.add(boxGeo(w, 1.1, d, 2), M('concrete'), mat4(x, top + 0.95, z));
  for (let i = 0; i < 3; i++) B.add(boxGeo(4, 2.2, 3, 2), M('steel'), mat4(-20 + i * 6, top + 1.5, -55));
  const heli = new THREE.Mesh(new THREE.CircleGeometry(7, 40), new THREE.MeshStandardMaterial({ color: 0x3b4046, roughness: 0.9 }));
  heli.rotation.x = -Math.PI / 2; heli.position.set(12, top + 0.42, -40); heli.receiveShadow = true; scene.add(heli);
  const hl = label3D('H', { bg: 'transparent', fg: '#f2c230', font: 'bold 220px Arial', w: 256, h: 256, mw: 7, mh: 7, glow: 0.2 });
  hl.rotation.x = -Math.PI / 2; hl.position.set(12, top + 0.44, -40); scene.add(hl);
  // big hospital sign + red cross
  const sign = label3D('UNITY TEACHING HOSPITAL', { bg: '#0b4f7a', fg: '#ffffff', font: 'bold 96px Segoe UI, Arial', sub: 'Centre for Clinical Excellence', subFont: '44px Segoe UI, Arial', w: 1600, h: 256, mw: 26, mh: 4.1, glow: 0.6 });
  sign.position.set(0, G + FH * 1.62, z1 + 0.25); scene.add(sign);
  const crossM = new THREE.MeshStandardMaterial({ color: 0xe02020, emissive: 0xff2020, emissiveIntensity: 1.2 });
  for (const [w, h] of [[3, 0.9], [0.9, 3]]) { const c = new THREE.Mesh(boxGeo(w, h, 0.3), crossM); c.position.set(x1 - 4, top - 3, z1 + 0.25); scene.add(c); }

  // ---------- ground floor exterior walls (two skins: concrete out, paint in) ----------
  const gH = FH;
  const ext = (axis, fixed, from, to, ops, outSide) => {
    wallWithOpenings(B, reg, M('concrete'), axis, fixed + outSide * 0.1, from, to, G, gH, 0.2, ops, true);
    wallWithOpenings(B, reg, M('wallWhite'), axis, fixed - outSide * 0.06, from, to, G, 3.6, 0.08, ops, false);
    for (const o of ops) if (o.sill) {
      const c = from + o.at, h = o.height - o.sill;
      const g = axis === 'x' ? boxGeo(o.width, h, 0.04) : boxGeo(0.04, h, o.width);
      B.add(g, M('glass'), axis === 'x' ? mat4(c, G + o.sill + h / 2, fixed) : mat4(fixed, G + o.sill + h / 2, c), { cast: false });
      const sillG = axis === 'x' ? boxGeo(o.width + 0.1, 0.06, 0.4) : boxGeo(0.4, 0.06, o.width + 0.1);
      B.add(sillG, M('whitePlastic'), axis === 'x' ? mat4(c, G + o.sill, fixed) : mat4(fixed, G + o.sill, c));
    }
  };
  const winOps = (from, to, every, skip = []) => {
    const out = []; for (let a = every / 2; a < to - from; a += every) { const x = from + a; if (!skip.some(([s, e]) => x > s && x < e)) out.push({ at: a, width: every * 0.6, height: 2.7, sill: 0.95 }); }
    return out;
  };
  // south face: glass lobby (x -10..10) + windowed wings
  ext('x', z1, x0, -10, winOps(x0, -10, 4, [[-20.5, -9]]), 1);
  ext('x', z1, 10, x1, winOps(10, x1, 4), 1);
  // lobby curtain wall
  for (let x = -10; x < 10; x += 2.5) {
    if (x >= -2.5 && x < 2.5) continue;
    B.add(boxGeo(2.4, 3.9, 0.06), M('glass'), mat4(x + 1.25, G + 1.95, z1));
    reg.wall(x, x + 2.5, z1 - 0.1, z1 + 0.1, G - 0.5, G + 4);
  }
  for (let x = -10; x <= 10; x += 2.5) B.add(boxGeo(0.12, 4.2, 0.2), M('darkMetal'), mat4(x, G + 2.1, z1));
  B.add(boxGeo(20, 0.25, 0.25), M('darkMetal'), mat4(0, G + 4.0, z1));
  // main entrance sliding doors
  const mainDoor = new P.SlidingDoor({ w: 4.8, h: 2.9 });
  mainDoor.group.position.set(0, G, z1); scene.add(mainDoor.group);
  mainDoor.collider = reg.wall(-2.5, 2.5, z1 - 0.1, z1 + 0.1, G - 0.5, G + 3);
  mainDoor.center = new THREE.Vector3(0, G, z1);
  H.sliding.push(mainDoor);
  // canopy
  B.add(boxGeo(16, 0.35, 7, 2), M('concrete'), mat4(0, G + 4.05, z1 + 3.5));
  B.add(boxGeo(15.6, 0.05, 6.6, 2), M('lightPanelCool'), mat4(0, G + 3.86, z1 + 3.5), { cast: false });
  for (const x of [-7.5, 7.5]) { B.add(boxGeo(0.4, 4, 0.4, 2), M('steel'), mat4(x, G + 2, z1 + 6.6)); reg.solid(x, z1 + 6.6, 0.4, 0.4, 0, 4); }
  lights.anchor(0, G + 3.5, z1 + 3.5, 0xeaf4ff, 10, 12);
  // north, west faces
  ext('x', z0, x0, x1, winOps(x0, x1, 4, [[-33, 20.5]]), -1);
  ext('z', x0, z0, z1, winOps(z0, z1, 4, [[-30.5, -17]]), -1);
  // east face with ambulance entrance at z -24
  ext('z', x1, z0, z1, [...winOps(z0, -26, 4), { at: -24 - z0, width: 3.4, height: 3.0 }], 1);
  const erDoor = new P.SlidingDoor({ w: 3.2, h: 2.8 });
  erDoor.group.rotation.y = Math.PI / 2; erDoor.group.position.set(x1, G, -24); scene.add(erDoor.group);
  erDoor.collider = reg.wall(x1 - 0.1, x1 + 0.1, -25.7, -22.3, G - 0.5, G + 3);
  erDoor.center = new THREE.Vector3(x1, G, -24); H.sliding.push(erDoor);
  const erSign = label3D('EMERGENCY', { bg: '#c0141c', fg: '#fff', font: 'bold 110px Arial', w: 1024, h: 200, mw: 5, mh: 1, glow: 1.2 });
  erSign.rotation.y = Math.PI / 2; erSign.position.set(x1 + 0.25, G + 3.4, -24); scene.add(erSign);
  B.add(boxGeo(6, 0.3, 5, 2), M('concrete'), mat4(x1 + 2.5, G + 3.9, -24));

  // ---------- ground floor slab / ceiling ----------
  ceilingRect(B, x0, x1, z0, z1, G + 3.6);
  // interior floor
  floorRect(B, x0, x1, -36, -30, G, 'vinyl');               // corridor
  floorRect(B, -10, 10, -30, z1, G, 'marble', 2.4);         // lobby
  floorRect(B, x0, -20, -30, z1, G, 'wood');                // staff room
  floorRect(B, -20, -10, -30, z1, G, 'vinyl');              // elevator hall
  floorRect(B, 10, x1, -30, z1, G, 'vinyl');                // ER
  floorRect(B, x0, -6, z0, -36, G, 'vinylBlue');            // ward
  floorRect(B, -6, 6, -44, -36, G, 'vinyl');                // station
  floorRect(B, -6, 6, z0, -44, G, 'vinyl');                 // med room
  floorRect(B, 6, 20, z0, -36, G, 'vinylGreen');            // ICU
  floorRect(B, 20, x1, z0, -36, G, 'vinylPeach');           // skills lab

  // ---------- interior partitions ----------
  walls(B, reg, 'wallWhite', [
    ['x', -30, x0, x1, [{ at: 6, width: 1.2 }, { at: 17, width: 9.6, height: 3.6 }, { at: 32, width: 19.6, height: 3.6 }, { at: 53, width: 2.4 }]],
    ['x', -36, x0, x1, [{ at: 13, width: 2.4 }, { at: 32, width: 12, height: 3.6 }, { at: 45, width: 2.4 }, { at: 58, width: 1.6 }]],
    ['z', -6, z0, -36, []], ['z', 6, z0, -36, []], ['z', 20, z0, -36, []],
    ['x', -44, -6, 6, [{ at: 6, width: 1.1 }]],
    ['z', -20, -30, z1, []], ['z', 10, -30, z1, []],
  ], G);
  for (const [a, f, s, e] of [['x', -30, x0, x1], ['x', -36, x0, x1]]) { handrail(B, a, f, s, e, G, 1); handrail(B, a, f, s, e, G, -1); }

  // signage
  const sg = (t, x, z, ry, bg = '#0b5f8a', y = G + 2.75) => { const s = label3D(t, { bg, fg: '#fff', font: 'bold 90px Segoe UI, Arial', w: 1024, h: 180, mw: 2.4, mh: 0.42 }); s.position.set(x, y, z); s.rotation.y = ry; scene.add(s); };
  sg('MEDICAL–SURGICAL WARD', -19, -35.88, 0); sg('INTENSIVE CARE UNIT', 13, -35.88, 0, '#7a1f2b');
  sg('SKILLS LAB · EXAM HALL', 26, -35.88, 0, '#2f6a3a'); sg('NURSES\' STATION', 0, -35.88, 0, '#455a64', G + 3.1);
  sg('STAFF ROOM', -26, -30.12, Math.PI); sg('ELEVATORS', -15, -30.12, Math.PI); sg('EMERGENCY DEPT.', 21, -30.12, Math.PI, '#c0141c');
  sg('MEDICATION ROOM', 0, -44.12, Math.PI, '#5d4037');

  // ---------- doors (swing) ----------
  const swing = (x, z, w, ry, label) => {
    const d = new P.HingedDoor({ w: w / 2, h: 2.25, mat: color(0xc9d6df, 0.5), windowPane: true, handleSide: 1 });
    d.group.position.set(x - w / 2, G, z); d.group.rotation.y = ry; scene.add(d.group);
    const d2 = new P.HingedDoor({ w: w / 2, h: 2.25, mat: color(0xc9d6df, 0.5), windowPane: true, handleSide: -1 });
    d2.group.position.set(x + w / 2, G, z); d2.group.rotation.y = ry; scene.add(d2.group);
    const auto = { doors: [d, d2], center: new THREE.Vector3(x, G, z), w };
    d.collider = reg.wall(x - w / 2, x, z - 0.05, z + 0.05, G - 0.5, G + 2.3); d2.collider = reg.wall(x, x + w / 2, z - 0.05, z + 0.05, G - 0.5, G + 2.3);
    H.doors.push(auto);
  };
  swing(-19, -36, 2.4); swing(13, -36, 2.4); swing(21, -30, 2.4);
  const single = (x, z, w, ry, mat) => {
    const d = new P.HingedDoor({ w, h: 2.2, mat: mat || M('woodLight'), handleSide: 1 });
    d.group.position.set(x - w / 2, G, z); d.group.rotation.y = ry; scene.add(d.group);
    d.collider = reg.wall(x - w / 2, x + w / 2, z - 0.05, z + 0.05, G - 0.5, G + 2.3);
    H.doors.push({ doors: [d], center: new THREE.Vector3(x, G, z), w });
  };
  single(-26, -30, 1.2); single(0, -44, 1.1); single(26, -36, 1.6);

  // ---------- lights ----------
  ceilingLights(B, lights, x0, x1, -36, -30, G + 3.6, { spacing: 4, every: 2 });
  ceilingLights(B, lights, -10, 10, -30, z1, G + 3.6, { spacing: 4, every: 2, mat: 'lightPanelCool', color: 0xeef6ff, intensity: 18 });
  ceilingLights(B, lights, x0, -6, z0, -36, G + 3.6, { spacing: 4.3, every: 3, intensity: 18, range: 13 });
  ceilingLights(B, lights, -6, 6, -44, -36, G + 3.6, { spacing: 4, every: 3 });
  ceilingLights(B, lights, -6, 6, z0, -44, G + 3.6, { spacing: 5, every: 3 });
  ceilingLights(B, lights, 6, 20, z0, -36, G + 3.6, { spacing: 4.6, every: 3, mat: 'lightPanelCool', color: 0xeaf4ff, intensity: 18 });
  ceilingLights(B, lights, 20, x1, z0, -36, G + 3.6, { spacing: 4, every: 3 });
  ceilingLights(B, lights, x0, -20, -30, z1, G + 3.6, { spacing: 4, every: 3, color: 0xffe6c8 });
  ceilingLights(B, lights, -20, -10, -30, z1, G + 3.6, { spacing: 5, every: 4 });
  ceilingLights(B, lights, 10, x1, -30, z1, G + 3.6, { spacing: 4, every: 3, mat: 'lightPanelCool', color: 0xeef6ff, intensity: 18 });

  // zones
  reg.zone('Hospital · Main Corridor', x0, x1, -36, -30, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Main Lobby', -10, 10, -30, z1, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Staff Room', x0, -20, -30, z1, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Elevator Hall', -20, -10, -30, z1, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Emergency Department', 10, x1, -30, z1, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Medical–Surgical Ward', x0, -6, z0, -36, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Nurses\' Station', -6, 6, -44, -36, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Medication Room', -6, 6, z0, -44, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Intensive Care Unit', 6, 20, z0, -36, G - 1, G + 3.5, { building: 'hospital' });
  reg.zone('Hospital · Skills Lab & Exam Hall', 20, x1, z0, -36, G - 1, G + 3.5, { building: 'hospital' });

  // ---------- beds ----------
  const addBed = (id, unit, label, x, z, ry, y, opts = {}) => {
    const bed = P.hospitalBed({ headUp: 0.28, sheet: opts.sheet || 'sheetBlue' });
    bed.position.set(x, y, z); bed.rotation.y = ry; scene.add(bed);
    reg.solid(x, z, ry % Math.PI === 0 ? 1.0 : 2.1, ry % Math.PI === 0 ? 2.1 : 1.0, y, 1);
    const fwd = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); // toward foot
    const side = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
    const head = new THREE.Vector3(x, y, z).addScaledVector(fwd, -1.0);
    if (opts.curtain !== false) { const c = P.curtainRail(2.7, 2.5, 0.25 + Math.random() * 0.3, opts.curtainMat); c.position.set(x, y, z); c.rotation.y = ry; P.bake(B, c); }
    const loc = P.bedsideLocker(); loc.position.copy(head).addScaledVector(fwd, 0.35).addScaledVector(side, 0.85); loc.rotation.y = ry; P.bake(B, loc);
    reg.solid(loc.position.x, loc.position.z, 0.5, 0.5, y, 1);
    const ox = P.oxygenPanel(); ox.position.copy(head).addScaledVector(fwd, -0.12); ox.position.y = y + 1.55; ox.rotation.y = ry; P.bake(B, ox);
    const iv = P.ivPole({ pump: opts.pump !== false }); iv.position.copy(head).addScaledVector(fwd, 0.4).addScaledVector(side, -0.75); iv.rotation.y = ry + Math.PI / 2; scene.add(iv);
    let monitor = null;
    if (opts.monitor) {
      monitor = new P.PatientMonitor();
      monitor.group.position.copy(head).addScaledVector(fwd, 0.2).addScaledVector(side, -0.75); monitor.group.position.y = y + 0.65;
      monitor.group.rotation.y = ry + Math.PI * 0.82; scene.add(monitor.group);
      H.monitors.push(monitor);
    }
    if (opts.vent) { const v = P.ventilator(); v.position.copy(head).addScaledVector(fwd, 0.6).addScaledVector(side, 1.05); v.position.y = y; v.rotation.y = ry - Math.PI / 2; P.bake(B, v); }
    const nursePos = new THREE.Vector3(x, y, z).addScaledVector(side, 1.0).addScaledVector(fwd, -0.2);
    const slot = { id, unit, label, pos: new THREE.Vector3(x, y, z), ry, y, bed, monitor, iv, nursePos, head, fwd, side, patient: null, call: null };
    H.beds.push(slot);
    return slot;
  };
  const wardX = [-28.8, -24.2, -19.6, -15, -10.4];
  wardX.forEach((x, i) => addBed('W' + (i + 1), 'ward', 'Ward Bed ' + (i + 1), x, -60.4, 0, G, { monitor: i % 2 === 0 }));
  [-28.8, -24.2, -15, -10.4].forEach((x, i) => addBed('W' + (i + 6), 'ward', 'Ward Bed ' + (i + 6), x, -37.6 - 0.2, Math.PI, G, { monitor: i % 2 === 1 }));
  [9.2, 13, 16.8].forEach((x, i) => addBed('ICU' + (i + 1), 'icu', 'ICU Bed ' + (i + 1), x, -60.4, 0, G, { monitor: true, vent: i !== 1, curtain: false }));
  // ICU glass partitions between beds
  for (const x of [11.1, 14.9]) { B.add(boxGeo(0.06, 2.2, 3.4), M('glass'), mat4(x, G + 1.1, -60.2)); reg.solid(x, -60.2, 0.1, 3.4, G, 2.2); }
  // ICU crash cart + central monitoring desk
  const cc = P.crashCart(); cc.position.set(18.6, G, -40); cc.rotation.y = -Math.PI / 2; P.bake(B, cc); reg.solid(18.6, -40, 0.7, 0.9, G, 1.2);
  const icuDesk = P.desk({ w: 3, d: 0.8, mat: 'counter', drawers: false }); icuDesk.position.set(13, G, -40); P.bake(B, icuDesk); reg.solid(13, -40, 3, 0.8, G, 1);
  for (const x of [12, 14]) { const c = P.computer(); c.position.set(x, G + 0.76, -40.1); c.rotation.y = Math.PI; P.bake(B, c); }

  // ---------- nurses' station ----------
  const desk = P.receptionDesk(9); desk.position.set(0, G, -37.6); P.bake(B, desk); reg.solid(0, -37.6, 9.2, 0.9, G, 1.2);
  for (const x of [-3, 0, 3]) { const c = P.computer(); c.position.set(x, G + 0.78, -38.05); c.rotation.y = Math.PI; P.bake(B, c); }
  for (const x of [-3, 3]) { const oc = P.officeChair(); oc.position.set(x, G, -39.2); P.bake(B, oc); }
  const clock = P.wallClock(); clock.position.set(-3.5, G + 2.6, -43.85); scene.add(clock); H.clocks.push(clock);
  // patient status board (live canvas)
  const bc = document.createElement('canvas'); bc.width = 1024; bc.height = 512;
  const bt = new THREE.CanvasTexture(bc); bt.colorSpace = THREE.SRGBColorSpace;
  const board = new THREE.Mesh(new THREE.PlaneGeometry(4, 2), new THREE.MeshStandardMaterial({ map: bt, emissive: 0xffffff, emissiveMap: bt, emissiveIntensity: 0.5, roughness: 0.4 }));
  board.position.set(1.5, G + 1.9, -43.88); scene.add(board);
  B.add(boxGeo(4.15, 2.15, 0.05), M('darkMetal'), mat4(1.5, G + 1.9, -43.92));
  H.board = { canvas: bc, tex: bt };
  H.spots.station = new THREE.Vector3(0, G, -39.4);
  H.interact.station = reg.interact({ pos: new THREE.Vector3(0, G, -38.9), r: 2.2, floorY: G, label: 'Clinical Workstation — patients, orders, daily prep', id: 'station' });
  H.interact.board = reg.interact({ pos: new THREE.Vector3(1.5, G, -42.6), r: 1.6, floorY: G, label: 'Patient Status Board', id: 'board' });
  P.bake(B, at(P.sanitizer(), -5.85, G + 1.3, -40));

  // ---------- medication room ----------
  for (let i = 0; i < 4; i++) { const c = P.cabinet({ w: 1.6 }); c.position.set(-4.6 + i * 3.05, G, -61.55); P.bake(B, c); reg.solid(-4.6 + i * 3.05, -61.55, 1.6, 0.5, G, 2); }
  const mc = P.medCart(); mc.position.set(-3.5, G, -50); mc.rotation.y = Math.PI / 2; P.bake(B, mc); reg.solid(-3.5, -50, 0.6, 0.8, G, 1.3);
  const mc2 = P.medCart(); mc2.position.set(-3.5, G, -47); mc2.rotation.y = Math.PI / 2; P.bake(B, mc2); reg.solid(-3.5, -47, 0.6, 0.8, G, 1.3);
  const counter = P.kitchen(5); counter.position.set(5.3, G, -52); counter.rotation.y = -Math.PI / 2; P.bake(B, counter); reg.solid(5.4, -52, 0.7, 5, G, 1);
  const pf = P.fridge(); pf.position.set(5.2, G, -57); pf.rotation.y = -Math.PI / 2; P.bake(B, pf); reg.solid(5.2, -57, 0.8, 0.8, G, 2);
  const adc = new THREE.Group(); P.part(adc, boxGeo(1.4, 1.6, 0.7), M('whitePlastic'), 0, 0.8, 0); P.part(adc, boxGeo(0.4, 0.3, 0.02), M('screen'), 0, 1.3, 0.36);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) P.part(adc, boxGeo(0.38, 0.2, 0.02), color([0x2f7fc1, 0x5aa0d0, 0x7fb5e0][c], 0.4), -0.42 + c * 0.42, 0.25 + r * 0.24, 0.36);
  adc.position.set(0, G, -47); adc.rotation.y = 0; P.bake(B, adc); reg.solid(0, -47, 1.4, 0.7, G, 1.6);
  const ms = P.sink(); ms.position.set(-5.6, G, -56); ms.rotation.y = Math.PI / 2; P.bake(B, ms); reg.solid(-5.6, -56, 0.55, 0.65, G, 1);
  H.interact.medroom = reg.interact({ pos: new THREE.Vector3(0, G, -48.5), r: 2.2, floorY: G, label: 'Automated Dispensing Cabinet — pharmacology & medication drills', id: 'medroom' });

  // ---------- skills lab / exam hall ----------
  const manikinBed = addBed('SKL', 'skills', 'Skills Lab Manikin', 26, -59.6, 0, G, { monitor: true, curtain: false });
  for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
    const x = 23.2 + c * 5.4, z = -53 + r * 4.6;
    const d = P.desk({ w: 1.8, d: 0.75, drawers: false }); d.position.set(x, G, z); P.bake(B, d); reg.solid(x, z, 1.8, 0.75, G, 1);
    const cpu = P.computer(); cpu.position.set(x, G + 0.76, z - 0.15); P.bake(B, cpu);
    const oc = P.officeChair(); oc.position.set(x, G, z + 0.8); oc.rotation.y = Math.PI; P.bake(B, oc);
  }
  const wb = label3D('Clinical Skills · Promotion Exams', { bg: '#f4f6f6', fg: '#1d3b2a', font: 'bold 70px Segoe UI, Arial', sub: 'Stations · Simulation · Computer-adaptive testing', subFont: '40px Segoe UI', w: 1400, h: 400, mw: 5, mh: 1.45, glow: 0.2 });
  wb.position.set(31.85, G + 1.8, -47); wb.rotation.y = -Math.PI / 2; scene.add(wb);
  H.interact.exam = reg.interact({ pos: new THREE.Vector3(26, G, -48.4), r: 3.2, floorY: G, label: 'Exam Terminals — promotion exams, practice modules', id: 'exam' });
  H.interact.skills = reg.interact({ pos: manikinBed.nursePos.clone(), r: 1.8, floorY: G, label: 'Simulation Manikin — clinical skills stations & procedures', id: 'skills' });
  manikinBed.isManikin = true;

  // ---------- lobby ----------
  const rd = P.receptionDesk(6); rd.position.set(0, G, -26.5); P.bake(B, rd); reg.solid(0, -26.5, 6.2, 0.9, G, 1.2);
  for (const x of [-1.5, 1.5]) { const c = P.computer(); c.position.set(x, G + 0.78, -26.9); c.rotation.y = Math.PI; P.bake(B, c); }
  for (const [x, z] of [[-6.5, -21.5], [6.5, -21.5], [-6.5, -24], [6.5, -24]]) { const w = P.waitingChairs(5); w.position.set(x, G, z); P.bake(B, w); reg.solid(x, z, 3, 0.6, G, 1); }
  for (const [x, z] of [[-9.2, -19], [9.2, -19], [-9.2, -29], [9.2, -29]]) { const pl = P.plant({ big: true }); pl.position.set(x, G, z); P.bake(B, pl); reg.solid(x, z, 0.6, 0.6, G, 1); }
  const dir = label3D('WELCOME · Ward ← · ICU ↑ · ER → · Elevators ←', { bg: '#0b4f7a', fg: '#fff', font: 'bold 54px Segoe UI, Arial', w: 1600, h: 160, mw: 6, mh: 0.6 });
  dir.position.set(0, G + 3.0, -29.88); scene.add(dir);
  H.interact.reception = reg.interact({ pos: new THREE.Vector3(0, G, -25.4), r: 2, floorY: G, label: 'Reception — hospital information & today\'s orientation', id: 'reception' });
  H.spots.reception = new THREE.Vector3(0, G, -27.6);

  // ---------- staff room ----------
  for (let i = 0; i < 8; i++) {
    const lk = new THREE.Group(); P.part(lk, boxGeo(0.5, 1.9, 0.5), color([0x3a6ea5, 0x4a7eb5][i % 2], 0.5, 0.3), 0, 0.95, 0);
    P.part(lk, boxGeo(0.02, 0.15, 0.02), M('chrome'), 0.18, 1.1, 0.26); for (let s = 0; s < 3; s++) P.part(lk, boxGeo(0.3, 0.01, 0.01), M('darkMetal'), 0, 1.7 + s * 0.04, 0.255);
    lk.position.set(-31.6, G, -28.6 + i * 0.55); lk.rotation.y = Math.PI / 2; P.bake(B, lk);
  }
  reg.solid(-31.6, -26.7, 0.6, 4.6, G, 2);
  const tbl = P.desk({ w: 1.6, d: 1.0, mat: 'woodDark', drawers: false }); tbl.position.set(-26, G, -22); P.bake(B, tbl); reg.solid(-26, -22, 1.6, 1, G, 1);
  for (const [x, z, r] of [[-26.9, -22, Math.PI / 2], [-25.1, -22, -Math.PI / 2]]) { const c = P.chair({ arms: false }); c.position.set(x, G, z); c.rotation.y = r; P.bake(B, c); }
  const so = P.sofa(); so.position.set(-23, G, -19.0); so.rotation.y = Math.PI; P.bake(B, so); reg.solid(-23, -19, 2.2, 0.9, G, 1);
  const kc = P.kitchen(2.4); kc.position.set(-21, G, -29.4); P.bake(B, kc); reg.solid(-21, -29.4, 2.4, 0.6, G, 1);
  const clock2 = P.wallClock(); clock2.position.set(-26, G + 2.6, -29.85); scene.add(clock2); H.clocks.push(clock2);
  H.interact.locker = reg.interact({ pos: new THREE.Vector3(-30.6, G, -26.7), r: 2, floorY: G, label: 'Staff Locker — clock in / clock out of shift', id: 'locker' });

  // ---------- elevator hall ----------
  const elevator = (x, y, z, ry) => {
    const g = new THREE.Group();
    P.part(g, boxGeo(2.0, 2.6, 0.12), M('stainless'), 0, 1.3, 0);
    P.part(g, boxGeo(0.01, 2.4, 0.13), M('darkMetal'), 0, 1.2, 0);
    P.part(g, boxGeo(2.4, 0.3, 0.16), M('darkMetal'), 0, 2.75, 0);
    P.part(g, boxGeo(0.15, 0.3, 0.04), M('screen'), 1.3, 1.3, 0.05);
    g.position.set(x, y, z); g.rotation.y = ry; P.bake(B, g);
  };
  elevator(-17, G, -18.25, Math.PI); elevator(-13, G, -18.25, Math.PI);
  H.interact.elevator = reg.interact({ pos: new THREE.Vector3(-15, G, -19.6), r: 2.4, floorY: G, label: 'Elevator — choose floor', id: 'elevator' });
  H.spots.elevatorG = new THREE.Vector3(-15, G, -20.4);

  // ---------- emergency department ----------
  const erSlots = [];
  [13.5, 17.5, 21.5].forEach((x, i) => {
    const s = P.stretcher(); s.position.set(x, G, -20.3); s.rotation.y = Math.PI; scene.add(s); reg.solid(x, -20.3, 0.8, 2, G, 1);
    const c = P.curtainRail(2.6, 2.6, 0.4); c.position.set(x, G, -20.3); c.rotation.y = Math.PI; P.bake(B, c);
    const iv = P.ivPole({ pump: false }); iv.position.set(x - 0.7, G, -19.6); scene.add(iv);
    const m = new P.PatientMonitor(); m.group.position.set(x + 0.75, G + 0.6, -19.2); m.group.rotation.y = Math.PI * 1.15; scene.add(m.group); H.monitors.push(m);
    const fwd = new THREE.Vector3(0, 0, -1), side = new THREE.Vector3(-1, 0, 0);
    const slot = { id: 'ER' + (i + 1), unit: 'er', label: 'ER Bay ' + (i + 1), pos: new THREE.Vector3(x, G, -20.3), ry: Math.PI, y: G, bed: s, monitor: m, iv, nursePos: new THREE.Vector3(x - 0.9, G, -21.2), head: new THREE.Vector3(x, G, -19.3), fwd, side, patient: null, stretcher: true };
    H.beds.push(slot); erSlots.push(slot);
  });
  const resus = P.crashCart(); resus.position.set(27.5, G, -19.2); resus.rotation.y = Math.PI; P.bake(B, resus); reg.solid(27.5, -19.2, 0.8, 0.6, G, 1.3);
  const triage = P.desk({ w: 2, d: 0.8, mat: 'counter' }); triage.position.set(28, G, -28.5); P.bake(B, triage); reg.solid(28, -28.5, 2, 0.8, G, 1);
  const tc = P.computer(); tc.position.set(28, G + 0.76, -28.6); P.bake(B, tc);
  const wc = P.wheelchair(); wc.position.set(30.8, G, -20); wc.rotation.y = -Math.PI / 2; P.bake(B, wc);
  H.interact.triage = reg.interact({ pos: new THREE.Vector3(28, G, -27.4), r: 1.8, floorY: G, label: 'Triage Desk — emergency case roulette', id: 'triage' });

  // ward extras
  const wardStation = P.desk({ w: 2.2, d: 0.8, mat: 'counter' }); wardStation.position.set(-8, G, -48); wardStation.rotation.y = -Math.PI / 2; P.bake(B, wardStation); reg.solid(-8, -48, 0.8, 2.2, G, 1);
  const wsc = P.computer(); wsc.position.set(-7.85, G + 0.76, -48); wsc.rotation.y = -Math.PI / 2; P.bake(B, wsc);
  const wmc = P.medCart(); wmc.position.set(-8, G, -44.5); P.bake(B, wmc); reg.solid(-8, -44.5, 0.75, 0.55, G, 1.2);
  const wch = P.wheelchair(); wch.position.set(-30.5, G, -48); wch.rotation.y = Math.PI / 2; P.bake(B, wch);
  P.bake(B, at(P.sanitizer(), -18, G + 1.3, -36.15));
  P.bake(B, at(P.sanitizer(), 13, G + 1.3, -36.15));
  const cc2 = P.crashCart(); cc2.position.set(-30.8, G, -44); cc2.rotation.y = Math.PI / 2; P.bake(B, cc2); reg.solid(-30.8, -44, 0.6, 0.8, G, 1.3);
  const wclock = P.wallClock(); wclock.position.set(-19, G + 2.9, -61.85); scene.add(wclock); H.clocks.push(wclock);

  // corridor details
  for (const x of [-26, -12, 4, 17, 29]) { const pl = P.plant(); pl.position.set(x, G, -30.6); P.bake(B, pl); }
  for (const x of [-24, 8]) { const w = P.waitingChairs(3); w.position.set(x, G, -30.55); w.rotation.y = Math.PI; P.bake(B, w); reg.solid(x, -30.55, 1.8, 0.6, G, 1); }

  // ================= FLOOR 2: maternity & paediatrics =================
  const y2 = F2;
  floorRect(B, x0, x1, -36, -30, y2, 'vinyl');
  floorRect(B, x0, -6, z0, -36, y2, 'vinylPeach');
  floorRect(B, -6, 6, z0, -36, y2, 'vinyl');
  floorRect(B, 6, x1, z0, -36, y2, 'vinylGreen');
  floorRect(B, -20, -10, -30, z1, y2, 'vinyl');
  ceilingRect(B, x0, x1, z0, z1, y2 + 3.6);
  // floor 2 inner skin of outer walls (windows painted on facade)
  for (const [a, f, s, e] of [['x', z1 - 0.15, x0, x1], ['x', z0 + 0.15, x0, x1], ['z', x0 + 0.15, z0, z1], ['z', x1 - 0.15, z0, z1]]) wallWithOpenings(B, reg, M('wallCream'), a, f, s, e, y2, 3.6, 0.1, [], true);
  walls(B, reg, 'wallCream', [
    ['x', -30, x0, x1, [{ at: 17, width: 9.6, height: 3.6 }]],
    ['x', -36, x0, x1, [{ at: 13, width: 2.4, height: 3.6 }, { at: 32, width: 12, height: 3.6 }, { at: 45, width: 2.4, height: 3.6 }]],
    ['z', -6, z0, -36, []], ['z', 6, z0, -36, []],
    ['z', -20, -30, z1, []], ['z', -10, -30, z1, []],
  ], y2);
  ceilingLights(B, lights, x0, x1, -36, -30, y2 + 3.6, { spacing: 4, every: 2 });
  ceilingLights(B, lights, x0, -6, z0, -36, y2 + 3.6, { spacing: 4.3, every: 3, color: 0xffeedd, intensity: 16, range: 13 });
  ceilingLights(B, lights, 6, x1, z0, -36, y2 + 3.6, { spacing: 4.3, every: 3, color: 0xf4fff4, intensity: 16, range: 13 });
  ceilingLights(B, lights, -6, 6, z0, -36, y2 + 3.6, { spacing: 4, every: 3 });
  ceilingLights(B, lights, -20, -10, -30, z1, y2 + 3.6, { spacing: 5, every: 4 });
  sg('LABOUR & DELIVERY', -19, -35.88, 0, '#8e3b62', y2 + 2.75); sg('PAEDIATRICS', 19, -35.88, 0, '#2a7a5a', y2 + 2.75);
  sg('POSTNATAL WARD', 0, -30.12, Math.PI, '#8e3b62', y2 + 2.75); sg('NEONATAL UNIT', 21, -30.12, Math.PI, '#2a7a5a', y2 + 2.75);
  reg.zone('Floor 2 · Corridor', x0, x1, -36, -30, y2 - 1, y2 + 3.5, { building: 'hospital' });
  reg.zone('Floor 2 · Labour & Delivery', x0, -6, z0, -36, y2 - 1, y2 + 3.5, { building: 'hospital' });
  reg.zone('Floor 2 · Midwives\' Station', -6, 6, z0, -36, y2 - 1, y2 + 3.5, { building: 'hospital' });
  reg.zone('Floor 2 · Paediatrics', 6, x1, z0, -36, y2 - 1, y2 + 3.5, { building: 'hospital' });
  reg.zone('Floor 2 · Elevator Hall', -20, -10, -30, z1, y2 - 1, y2 + 3.5, { building: 'hospital' });
  for (const [x, i] of [[-26, 1], [-13, 2]]) {
    const s = addBed('LD' + i, 'maternity', 'Delivery Room ' + i, x, -60.4, 0, y2, { monitor: false, sheet: 'curtainPink', curtainMat: 'curtainPink' });
    const fm = P.fetalMonitor(); fm.position.set(x - 1.2, y2, -59.4); fm.rotation.y = Math.PI / 2; P.bake(B, fm);
    const iw = P.infantWarmer(); iw.position.set(x + 2.2, y2, -58.5); iw.rotation.y = -Math.PI / 2; P.bake(B, iw); reg.solid(x + 2.2, -58.5, 0.7, 0.8, y2, 2);
  }
  [10, 16, 22, 28].forEach((x, i) => {
    const c = P.cot(); c.position.set(x, y2, -60); scene.add(c); reg.solid(x, -60, 0.8, 1.3, y2, 1.2);
    const ch = P.chair({ fabric: 'sofa' }); ch.position.set(x + 1.1, y2, -58.6); ch.rotation.y = -Math.PI / 2; P.bake(B, ch);
    const m = new P.PatientMonitor(); m.group.position.set(x - 0.9, y2 + 0.6, -60.2); m.group.rotation.y = Math.PI * 0.2; scene.add(m.group); H.monitors.push(m);
    const slot = { id: 'P' + (i + 1), unit: 'peds', label: 'Paediatric Cot ' + (i + 1), pos: new THREE.Vector3(x, y2, -60), ry: 0, y: y2, bed: c, monitor: m, nursePos: new THREE.Vector3(x + 0.2, y2, -58.6), head: new THREE.Vector3(x, y2, -60.6), fwd: new THREE.Vector3(0, 0, 1), side: new THREE.Vector3(1, 0, 0), patient: null, cot: true };
    H.beds.push(slot);
  });
  // paediatric murals
  for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.5 + (i % 3) * 0.2, 24), color([0xffb703, 0x8ecae6, 0xfb8500, 0x90be6d, 0xf28482][i], 0.8)); s.position.set(8 + i * 5, y2 + 2.2 + (i % 2) * 0.5, -61.82); scene.add(s); }
  const d2 = P.receptionDesk(8); d2.position.set(0, y2, -37.6); P.bake(B, d2); reg.solid(0, -37.6, 8.2, 0.9, y2, 1.2);
  const c2 = P.computer(); c2.position.set(0, y2 + 0.78, -38.05); c2.rotation.y = Math.PI; P.bake(B, c2);
  elevator(-17, y2, -18.25, Math.PI); elevator(-13, y2, -18.25, Math.PI);
  H.interact.elevator2 = reg.interact({ pos: new THREE.Vector3(-15, y2, -19.6), r: 2.4, floorY: y2, label: 'Elevator — choose floor', id: 'elevator' });
  H.interact.station2 = reg.interact({ pos: new THREE.Vector3(0, y2, -38.9), r: 2.2, floorY: y2, label: 'Midwives\' Station — maternal & child health practice', id: 'station2' });
  H.spots.elevator2 = new THREE.Vector3(-15, y2, -20.4);
  // seal unused south rooms on F2 visually: doors
  for (const x of [-26, 0, 21]) { const dd = new P.HingedDoor({ w: 1.2, h: 2.2, mat: color(0xd8c3a5, 0.6) }); dd.group.position.set(x - 0.6, y2, -30); scene.add(dd.group); }

  // collision for outside of building (back faces) are covered by exterior walls.
  H.update = (dt, player) => {
    for (const s of H.sliding) s.update(dt, player.position.distanceTo(s.center) < 4.2 && Math.abs(player.position.y - s.center.y) < 2);
    for (const a of H.doors) {
      const near = Math.abs(player.position.y - a.center.y) < 2 && player.position.distanceTo(a.center) < 2.2;
      for (const d of a.doors) { if (near !== d.open) d.toggle(near); d.update(dt); }
    }
  };
  return H;
}
