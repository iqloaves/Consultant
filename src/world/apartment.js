// Harmony Court — the player's apartment block. Glass lobby with mailboxes,
// elevator, third-floor corridor, and the fully furnished unit 3B (living
// room, kitchen, study corner, bedroom) where home reading and rest happen.
import * as THREE from 'three';
import { M, color, boxGeo, mat4, wallWithOpenings, label3D } from './kit.js';
import * as P from './props.js';
import { floorRect, ceilingRect, ceilingLights, walls } from './interior.js';
import * as TX from './textures.js';
import { G } from './hospital.js';

export const APT = { x0: 14, x1: 38, z0: 12, z1: 32, FH: 3.2, floors: 5 };
export const F3 = G + APT.FH * 2;

export function buildApartment(ctx) {
  const { B, reg, lights, scene, engine } = ctx;
  const A = { doors: [], interact: {}, spots: {}, tv: null };
  const { x0, x1, z0, z1, FH, floors } = APT;
  const W = x1 - x0, D = z1 - z0, top = G + FH * floors;
  const fac = TX.facade({ base: [188, 150, 118], glass: [70, 90, 110], cols: 4, rows: 4, frame: [235, 232, 225], seed: 23, litChance: 0.6 });
  const facMat = new THREE.MeshStandardMaterial({ ...fac, roughness: 1, emissive: 0xffffff, emissiveIntensity: 0 });
  engine.nightListeners.push((n) => { facMat.emissiveIntensity = n * 1.0; });

  // Facade skins per floor; special floors get real openings
  for (let f = 0; f < floors; f++) {
    const y = G + f * FH;
    const real = (face) => (f === 0 && face === 'n') || (f === 2 && face === 's');
    const sk = (face, geo, m) => { if (!real(face)) B.add(geo, facMat, m); };
    sk('n', boxGeo(W, FH, 0.2, 12.8), mat4((x0 + x1) / 2, y + FH / 2, z0 - 0.1));
    sk('s', boxGeo(W, FH, 0.2, 12.8), mat4((x0 + x1) / 2, y + FH / 2, z1 + 0.1));
    B.add(boxGeo(0.2, FH, D, 12.8), facMat, mat4(x0 - 0.1, y + FH / 2, (z0 + z1) / 2));
    B.add(boxGeo(0.2, FH, D, 12.8), facMat, mat4(x1 + 0.1, y + FH / 2, (z0 + z1) / 2));
    reg.wall(x0 - 0.2, x0, z0, z1, y - 0.5, y + FH); reg.wall(x1, x1 + 0.2, z0, z1, y - 0.5, y + FH);
    if (!real('s')) reg.wall(x0, x1, z1, z1 + 0.2, y - 0.5, y + FH);
    // balconies on south
    if (f > 0) for (let bx = x0 + 3; bx < x1; bx += 6) {
      B.add(boxGeo(3.2, 0.15, 1.4, 2), M('concrete'), mat4(bx, y + 0.05, z1 + 0.8));
      B.add(boxGeo(3.2, 0.9, 0.05), M('glass'), mat4(bx, y + 0.55, z1 + 1.48), { cast: false });
    }
    B.add(boxGeo(W + 0.5, 0.18, D + 0.5, 2), M('concrete'), mat4((x0 + x1) / 2, y + FH - 0.05, (z0 + z1) / 2), { cast: true });
  }
  // lobby north face (glass) with entrance x=26
  wallWithOpenings(B, reg, M('brickTan'), 'x', z0, x0, x1, G, FH, 0.3, [{ at: 12, width: 12, height: FH }]);
  for (let x = 20; x < 32; x += 2) {
    if (x >= 24 && x < 28) continue;
    B.add(boxGeo(1.95, 2.9, 0.05), M('glass'), mat4(x + 1, G + 1.45, z0), { cast: false });
    B.add(boxGeo(0.1, FH, 0.15), M('darkMetal'), mat4(x, G + FH / 2, z0));
    reg.wall(x, x + 2, z0 - 0.1, z0 + 0.1, G - 0.5, G + 3);
  }
  B.add(boxGeo(12, 0.3, 0.2), M('darkMetal'), mat4(26, G + 3.0, z0));
  B.add(boxGeo(8, 0.25, 3, 2), M('woodDark'), mat4(26, G + 3.1, z0 - 1.5));
  lights.anchor(26, G + 2.9, z0 - 1.5, 0xffd9a0, 8, 8);
  const name = label3D('HARMONY COURT', { bg: 'transparent', fg: '#f6efe2', font: 'bold 120px Georgia, serif', w: 1200, h: 180, mw: 6, mh: 0.9, glow: 0.9 });
  name.position.set(26, G + 3.55, z0 - 0.18); name.rotation.y = Math.PI; scene.add(name);
  // entrance double doors (open with E)
  const eL = new P.HingedDoor({ w: 1.0, h: 2.5, mat: M('glass'), handleSide: -1 });
  const eR = new P.HingedDoor({ w: 1.0, h: 2.5, mat: M('glass'), handleSide: 1 });
  eL.group.position.set(25, G, z0); eR.group.position.set(27, G, z0);
  eL.group.rotation.y = Math.PI; eR.group.rotation.y = Math.PI;
  scene.add(eL.group, eR.group);
  eL.collider = reg.wall(25, 26, z0 - 0.08, z0 + 0.08, G - 0.5, G + 2.6); eR.collider = reg.wall(26, 27, z0 - 0.08, z0 + 0.08, G - 0.5, G + 2.6);
  A.doors.push(eL, eR);
  A.interact.entrance = reg.interact({ pos: new THREE.Vector3(26, G, z0), r: 2.2, floorY: G, label: 'Harmony Court entrance — open doors', id: 'aptEntrance', doors: [eL, eR], toggle: true });
  // glass side panels beside doors
  for (const x of [24.5, 27.5]) { B.add(boxGeo(1, 2.9, 0.05), M('glass'), mat4(x, G + 1.45, z0), { cast: false }); reg.wall(x - 0.5, x + 0.5, z0 - 0.1, z0 + 0.1, G - 0.5, G + 3); }
  for (const s of [-1, 1]) { const pl = P.plant({ big: true }); pl.position.set(26 + s * 4.5, G, z0 - 1.0); P.bake(B, pl); reg.solid(26 + s * 4.5, z0 - 1, 0.6, 0.6, 0, 1); }

  // ---------- lobby ----------
  floorRect(B, 20, 32, z0, 22, G, 'marble', 2.4);
  ceilingRect(B, 20, 32, z0, 22, G + 3.0);
  walls(B, reg, 'wallCream', [['z', 20, z0, 22, []], ['z', 32, z0, 22, []], ['x', 22, 20, 32, []]], G, 3.0);
  ceilingLights(B, lights, 20, 32, z0, 22, G + 3.0, { spacing: 4, every: 2, color: 0xffe2b8, intensity: 12 });
  // mailboxes
  const mb = new THREE.Group();
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) { P.part(mb, boxGeo(0.3, 0.25, 0.3), M('stainless'), c * 0.32, r * 0.27, 0); P.part(mb, boxGeo(0.06, 0.01, 0.01), M('darkMetal'), c * 0.32, r * 0.27 + 0.06, 0.155); }
  mb.position.set(20.3, G + 1.0, 15); mb.rotation.y = Math.PI / 2; P.bake(B, mb);
  const elevator = (x, y, z, ry) => {
    const g = new THREE.Group();
    P.part(g, boxGeo(1.6, 2.4, 0.12), M('stainless'), 0, 1.2, 0);
    P.part(g, boxGeo(0.01, 2.3, 0.13), M('darkMetal'), 0, 1.15, 0);
    P.part(g, boxGeo(2.0, 0.25, 0.16), M('woodDark'), 0, 2.55, 0);
    P.part(g, boxGeo(0.1, 0.22, 0.04), M('screen'), 1.0, 1.25, 0.05);
    g.position.set(x, y, z); g.rotation.y = ry; P.bake(B, g);
  };
  elevator(26, G, 21.85, Math.PI);
  A.interact.lobbyElevator = reg.interact({ pos: new THREE.Vector3(26, G, 20.8), r: 2.0, floorY: G, label: 'Elevator — Floor 3 (Home)', id: 'aptElevator' });
  A.spots.lobbyElevator = new THREE.Vector3(26, G, 20.2);
  const bnc = P.bench(); bnc.position.set(31.3, G, 17); bnc.rotation.y = -Math.PI / 2; P.bake(B, bnc); reg.solid(31.3, 17, 0.6, 1.8, G, 1);
  const rugL = P.rug(4, 2.5, 'carpetBlue'); rugL.position.set(26, G, 16); P.bake(B, rugL);
  reg.zone('Harmony Court · Lobby', 20, 32, z0, 22, G - 1, G + 2.9, { building: 'apartment' });

  // ---------- floor 3: corridor + unit 3B ----------
  const y = F3;
  floorRect(B, x0, x1, 19, 23, y, 'carpetBlue', 1.5);
  ceilingRect(B, x0, x1, 19, 23, y + 2.9);
  walls(B, reg, 'wallCream', [['x', 19, x0, x1, []], ['z', x0 + 0.1, 19, 23, []], ['z', x1 - 0.1, 19, 23, []]], y, 2.9);
  wallWithOpenings(B, reg, M('wallCream'), 'x', 23, x0, x1, y, 2.9, 0.2, [{ at: 6, width: 1.0 }]);
  ceilingLights(B, lights, x0, x1, 19, 23, y + 2.9, { spacing: 4, every: 2, color: 0xffe2b8, intensity: 10 });
  elevator(26, y, 19.1, 0);
  A.interact.floorElevator = reg.interact({ pos: new THREE.Vector3(26, y, 20.2), r: 1.8, floorY: y, label: 'Elevator — Lobby', id: 'aptElevator3' });
  A.spots.floorElevator = new THREE.Vector3(26, y, 20.8);
  for (const [x, label] of [[18, '3A'], [34, '3C']]) {
    const d = new P.HingedDoor({ w: 1.0, h: 2.2, mat: M('woodDark') }); d.group.position.set(x - 0.5, y, 19.05); scene.add(d.group);
    const n = label3D(label, { bg: '#2c2c2c', fg: '#e8d7a8', font: 'bold 120px Georgia', w: 256, h: 160, mw: 0.25, mh: 0.16 }); n.position.set(x, y + 1.6, 19.12); scene.add(n);
  }
  reg.zone('Harmony Court · 3rd Floor', x0, x1, 19, 23, y - 1, y + 2.8, { building: 'apartment' });
  // unit door 3B on south wall of corridor at x=20
  const ud = new P.HingedDoor({ w: 1.0, h: 2.2, mat: M('woodDark'), handleSide: 1 });
  ud.group.position.set(19.5, y, 23); scene.add(ud.group);
  ud.collider = reg.wall(19.5, 20.5, 22.95, 23.05, y - 0.5, y + 2.3);
  A.doors.push(ud);
  const plate = label3D('3B', { bg: '#2c2c2c', fg: '#e8d7a8', font: 'bold 120px Georgia', w: 256, h: 160, mw: 0.25, mh: 0.16 }); plate.position.set(20, y + 1.6, 22.88); plate.rotation.y = Math.PI; scene.add(plate);
  A.interact.unitDoor = reg.interact({ pos: new THREE.Vector3(20, y, 23), r: 1.6, floorY: y, label: 'Apartment 3B — unlock & open door', id: 'unitDoor', doors: [ud], toggle: true });

  // unit interior
  floorRect(B, x0, 31, 23, z1, y, 'wood', 2);
  floorRect(B, 31, x1, 23, z1, y, 'woodDark', 2);
  ceilingRect(B, x0, x1, 23, z1, y + 2.9, 'wallWhite');
  // exterior walls of unit: west/east use inner skin; south has real windows
  wallWithOpenings(B, reg, M('wallSage'), 'z', x0 + 0.1, 23, z1, y, 2.9, 0.1, []);
  wallWithOpenings(B, reg, M('wallCream'), 'z', x1 - 0.1, 23, z1, y, 2.9, 0.1, []);
  const southOps = [{ at: 4, width: 3, height: 2.5, sill: 0.6 }, { at: 11, width: 3, height: 2.5, sill: 0.6 }, { at: 20.5, width: 2.4, height: 2.5, sill: 0.8 }];
  wallWithOpenings(B, reg, M('brickTan'), 'x', z1 + 0.05, x0, x1, y, FH, 0.3, southOps);
  for (const o of southOps) { const cx = x0 + o.at; B.add(boxGeo(o.width, o.height - o.sill, 0.04), M('glass'), mat4(cx, y + (o.height + o.sill) / 2, z1 + 0.05), { cast: false }); B.add(boxGeo(o.width + 0.1, 0.05, 0.35), M('whitePlastic'), mat4(cx, y + o.sill, z1 - 0.05)); B.add(boxGeo(0.05, o.height - o.sill, 0.06), M('whitePlastic'), mat4(cx, y + (o.height + o.sill) / 2, z1 + 0.05)); }
  // curtains beside windows
  for (const o of southOps) for (const s of [-1, 1]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.13, 2.5, 10, 1, true), M('curtain')); c.position.set(x0 + o.at + s * (o.width / 2 + 0.15), y + 1.35, z1 - 0.2); P.bake(B, c); }
  // bedroom partition
  wallWithOpenings(B, reg, M('wallCream'), 'z', 31, 23, z1, y, 2.9, 0.15, [{ at: 4.5, width: 1.0 }]);
  const bd = new P.HingedDoor({ w: 0.95, h: 2.2, mat: M('whitePlastic') }); bd.group.position.set(31, y, 27.05); bd.group.rotation.y = -Math.PI / 2; scene.add(bd.group); bd.toggle(true);
  A.doors.push(bd);
  ceilingLights(B, lights, x0, 31, 23, z1, y + 2.9, { spacing: 4.2, every: 2, mat: 'lightPanel', color: 0xffd8a8, intensity: 9, range: 9 });
  ceilingLights(B, lights, 31, x1, 23, z1, y + 2.9, { spacing: 4, every: 2, mat: 'lightPanel', color: 0xffd0a0, intensity: 7, range: 8 });
  reg.zone('Home · Apartment 3B', x0, x1, 23, z1, y - 1, y + 2.8, { building: 'apartment', home: true, priority: 2 });

  // furniture
  const tv = P.tvUnit(); tv.position.set(x0 + 0.45, y, 28); tv.rotation.y = Math.PI / 2; P.bake(B, tv); reg.solid(x0 + 0.45, 28, 0.5, 1.8, y, 1);
  const sofa = P.sofa(); sofa.position.set(19.6, y, 28); sofa.rotation.y = -Math.PI / 2; P.bake(B, sofa); reg.solid(19.6, 28, 1.0, 2.2, y, 1);
  const ct = P.coffeeTable(); ct.position.set(17.2, y, 28); ct.rotation.y = Math.PI / 2; P.bake(B, ct); reg.solid(17.2, 28, 0.65, 1.1, y, 0.5);
  const rg = P.rug(3, 2.4, 'carpet'); rg.position.set(17.4, y, 28); P.bake(B, rg);
  const kit = P.kitchen(4.2); kit.position.set(25, y, 23.45); kit.rotation.y = Math.PI; P.bake(B, kit); reg.solid(25, 23.45, 4.2, 0.7, y, 1);
  const fr = P.fridge(); fr.position.set(28.2, y, 23.5); fr.rotation.y = Math.PI; P.bake(B, fr); reg.solid(28.2, 23.5, 0.8, 0.75, y, 2);
  const dt = P.desk({ w: 1.4, d: 0.9, mat: 'woodDark', drawers: false }); dt.position.set(24.5, y, 26.6); P.bake(B, dt); reg.solid(24.5, 26.6, 1.4, 0.9, y, 1);
  for (const s of [-1, 1]) { const c = P.chair({ arms: false, fabric: 'sofa' }); c.position.set(24.5 + s * 0.45, y, 26.6 - 0.8); P.bake(B, c); }
  const sd = P.studyDesk(); sd.position.set(28.2, y, 31.2); sd.rotation.y = Math.PI; P.bake(B, sd); reg.solid(28.2, 31.2, 1.5, 0.7, y, 1);
  const oc = P.officeChair(); oc.position.set(28.2, y, 30.4); P.bake(B, oc);
  lights.anchor(28.3, y + 1.3, 31.0, 0xffd090, 5, 4);
  const bs = P.bookshelf(); bs.position.set(30.7, y, 29.5); bs.rotation.y = -Math.PI / 2; P.bake(B, bs); reg.solid(30.7, 29.5, 0.4, 1.0, y, 2);
  for (const [px, pz] of [[15, 31.3], [22.3, 31.3]]) { const pl = P.plant({ big: true }); pl.position.set(px, y, pz); P.bake(B, pl); reg.solid(px, pz, 0.6, 0.6, y, 1); }
  // bedroom
  const bed = P.homeBed(); bed.position.set(36.8, y, 28.5); bed.rotation.y = -Math.PI / 2; P.bake(B, bed); reg.solid(36.8, 28.5, 2.2, 1.7, y, 1);
  const wd = P.cabinet({ w: 1.8, h: 2.2, d: 0.6, glassDoors: false }); wd.position.set(34.5, y, 23.5); P.bake(B, wd); reg.solid(34.5, 23.5, 1.8, 0.6, y, 2);
  const nl = P.bedsideLocker(); nl.position.set(37.6, y, 26.8); P.bake(B, nl);
  const rg2 = P.rug(2, 2.4, 'carpetBlue'); rg2.position.set(35, y, 28.5); P.bake(B, rg2);
  // framed certificate & art
  const cert = label3D('BNSc — Bachelor of Nursing Science', { bg: '#fbf7ea', fg: '#5a4a2a', font: 'italic bold 52px Georgia', sub: 'Conferred with First Class Honours', subFont: '34px Georgia', w: 1024, h: 700, mw: 0.9, mh: 0.62, glow: 0.05 });
  cert.position.set(30.9, y + 1.8, 26.2); cert.rotation.y = -Math.PI / 2; scene.add(cert);
  B.add(boxGeo(0.04, 0.7, 0.98), M('woodDark'), mat4(30.93, y + 1.8, 26.2));
  const art = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.9), new THREE.MeshStandardMaterial({ map: TX.facade({ base: [210, 140, 80], glass: [40, 80, 140], cols: 3, rows: 2, frame: [250, 210, 120], seed: 99, litChance: 0 }).map, roughness: 0.6 }));
  art.position.set(19.6, y + 1.8, 31.88); art.rotation.y = Math.PI; scene.add(art);

  A.interact.study = reg.interact({ pos: new THREE.Vector3(28.2, y, 30.0), r: 1.6, floorY: y, label: 'Study Desk — Home reading & practice modules', id: 'study' });
  A.interact.bed = reg.interact({ pos: new THREE.Vector3(35.3, y, 28.5), r: 1.8, floorY: y, label: 'Bed — sleep until next morning (saves game)', id: 'sleep' });
  A.interact.kitchen = reg.interact({ pos: new THREE.Vector3(25, y, 24.5), r: 1.8, floorY: y, label: 'Kitchen — cook a meal (restore energy)', id: 'eat' });
  A.interact.tv = reg.interact({ pos: new THREE.Vector3(18.4, y, 28), r: 1.6, floorY: y, label: 'Sofa & TV — watch a clinical documentary (relax)', id: 'tv' });
  A.interact.shelf = reg.interact({ pos: new THREE.Vector3(30.0, y, 29.5), r: 1.4, floorY: y, label: 'Bookshelf — Clinical Library (drugs, conditions, guides)', id: 'library' });
  A.spots.home = new THREE.Vector3(22, y, 26);
  A.spots.bedside = new THREE.Vector3(34.8, y, 26.5);
  A.spots.outside = new THREE.Vector3(26, 0.12, 8.5);

  A.update = (dt) => { for (const d of A.doors) d.update(dt); };
  return A;
}
