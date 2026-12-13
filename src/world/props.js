// Detailed prop library. Static props are baked into the batcher; dynamic
// ones (monitors, doors, IV drips, vehicles) stay as live objects.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { M, color, boxGeo } from './kit.js';

const V = THREE.Vector3;
export function part(parent, geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z); m.rotation.set(rx, ry, rz);
  m.castShadow = true; m.receiveShadow = true;
  parent.add(m); return m;
}
// rounded boxes are slow to generate and reused a lot (beds, desks, cars…):
// share one geometry per size; the batcher copies before transforming
const RB = new Map();
const rbox = (w, h, d, r = 0.02, s = 2) => {
  const k = `${w},${h},${d},${r},${s}`; let g = RB.get(k);
  if (!g) { g = new RoundedBoxGeometry(w, h, d, s, Math.min(r, w / 2.01, h / 2.01, d / 2.01)); RB.set(k, g); }
  return g;
};
const cyl = (rt, rb, h, s = 16) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, ws = 16, hs = 12) => new THREE.SphereGeometry(r, ws, hs);

// bake a static group into batcher
export function bake(B, obj) {
  obj.updateMatrixWorld(true);
  obj.traverse((o) => {
    if (o.isMesh) B.add(o.geometry, o.material, o.matrixWorld, { cast: o.castShadow, receive: true });
  });
}

// ---------------- HOSPITAL ----------------
export function hospitalBed({ headUp = 0.5, sheet = 'sheetBlue' } = {}) {
  const g = new THREE.Group();
  const frame = M('steel'), white = M('whitePlastic'), grey = M('greyPlastic');
  // base & wheels
  part(g, boxGeo(0.9, 0.08, 2.0), grey, 0, 0.22, 0);
  for (const [x, z] of [[-0.38, -0.88], [0.38, -0.88], [-0.38, 0.88], [0.38, 0.88]]) {
    part(g, cyl(0.02, 0.02, 0.14, 8), frame, x, 0.13, z);
    part(g, cyl(0.055, 0.055, 0.04, 14), M('rubber'), x, 0.06, z, 0, 0, Math.PI / 2);
  }
  part(g, cyl(0.04, 0.05, 0.28, 12), frame, 0, 0.38, -0.5);
  part(g, cyl(0.04, 0.05, 0.28, 12), frame, 0, 0.38, 0.5);
  // deck & mattress (foot section flat, head section raised)
  part(g, boxGeo(0.92, 0.06, 2.02), frame, 0, 0.55, 0);
  const foot = part(g, rbox(0.88, 0.16, 1.2, 0.05), M('mattress'), 0, 0.66, 0.38);
  const headPivot = new THREE.Group(); headPivot.position.set(0, 0.6, -0.22); g.add(headPivot);
  headPivot.rotation.x = -headUp * 0.9;
  part(headPivot, rbox(0.88, 0.16, 0.78, 0.05), M('mattress'), 0, 0.06, -0.39);
  part(headPivot, rbox(0.55, 0.1, 0.3, 0.05, 3), M('paper'), 0, 0.18, -0.58); // pillow
  // sheet/blanket over foot
  part(g, rbox(0.92, 0.04, 1.1, 0.02), M(sheet), 0, 0.75, 0.42);
  // headboard & footboard
  part(g, rbox(0.95, 0.55, 0.05, 0.03), white, 0, 0.82, -1.0);
  part(g, rbox(0.95, 0.45, 0.05, 0.03), white, 0, 0.77, 1.0);
  part(g, boxGeo(0.4, 0.12, 0.01), M('bluePlastic'), 0, 0.92, 1.03);
  // side rails
  for (const s of [-1, 1]) {
    const r = part(g, rbox(0.03, 0.22, 0.75, 0.01), white, s * 0.47, 0.86, -0.45);
    part(g, rbox(0.03, 0.06, 0.2, 0.01), M('bluePlastic'), s * 0.48, 0.92, -0.45);
    part(g, rbox(0.03, 0.18, 0.6, 0.01), white, s * 0.47, 0.82, 0.45);
    r.castShadow = true;
  }
  g.userData.headPivot = headPivot;
  g.userData.surfaceY = 0.76;
  return g;
}

export function ivPole({ bag = true, pump = true } = {}) {
  const g = new THREE.Group();
  const s = M('chrome');
  part(g, cyl(0.012, 0.012, 1.9, 8), s, 0, 1.0, 0);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    part(g, boxGeo(0.3, 0.02, 0.025), s, Math.cos(a) * 0.15, 0.08, Math.sin(a) * 0.15, 0, -a, 0);
    part(g, sph(0.025, 8, 6), M('rubber'), Math.cos(a) * 0.29, 0.03, Math.sin(a) * 0.29);
  }
  part(g, boxGeo(0.3, 0.012, 0.012), s, 0, 1.94, 0);
  if (bag) {
    const bagMat = new THREE.MeshPhysicalMaterial({ color: 0xe8f4ff, roughness: 0.15, transparent: true, opacity: 0.55, envMapIntensity: 1.5 });
    const b = part(g, rbox(0.14, 0.22, 0.04, 0.02), bagMat, 0.12, 1.78, 0);
    part(g, boxGeo(0.12, 0.13, 0.035), new THREE.MeshStandardMaterial({ color: 0xcfe8ff, transparent: true, opacity: 0.7, roughness: 0.1 }), 0.12, 1.73, 0);
    part(g, cyl(0.006, 0.006, 0.08, 6), M('whitePlastic'), 0.12, 1.63, 0);
    part(g, cyl(0.012, 0.012, 0.07, 8), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.5 }), 0.12, 1.56, 0);
    const tube = new THREE.CatmullRomCurve3([new V(0.12, 1.52, 0), new V(0.1, 1.2, 0.02), pump ? new V(0.03, 1.15, 0.08) : new V(0.2, 0.9, 0.2), new V(0.25, 0.9, 0.35), new V(0.5, 0.85, 0.5)]);
    part(g, new THREE.TubeGeometry(tube, 30, 0.004, 5), new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.6 }));
    g.userData.bag = b;
  }
  if (pump) {
    part(g, rbox(0.16, 0.2, 0.12, 0.015), M('whitePlastic'), 0, 1.15, 0.07);
    part(g, boxGeo(0.1, 0.05, 0.005), M('screen'), 0, 1.2, 0.132);
    for (let i = 0; i < 3; i++) part(g, boxGeo(0.025, 0.018, 0.01), M('bluePlastic'), -0.04 + i * 0.04, 1.11, 0.132);
  }
  return g;
}

// Live patient monitor with real waveforms on a canvas.
export class PatientMonitor {
  constructor() {
    this.group = new THREE.Group();
    const c = this.canvas = document.createElement('canvas');
    c.width = 512; c.height = 320;
    this.ctx = c.getContext('2d');
    this.tex = new THREE.CanvasTexture(c); this.tex.colorSpace = THREE.SRGBColorSpace;
    const g = this.group;
    part(g, cyl(0.02, 0.02, 0.55, 8), M('steel'), 0, 0.28, 0);
    part(g, rbox(0.5, 0.36, 0.12, 0.03), M('greyPlastic'), 0, 0.72, 0);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.28), new THREE.MeshBasicMaterial({ map: this.tex, toneMapped: false }));
    scr.position.set(0, 0.73, 0.062); g.add(scr);
    part(g, boxGeo(0.08, 0.02, 0.01), M('red'), 0.16, 0.89, 0.06);
    this.vitals = { hr: 78, sbp: 122, dbp: 78, spo2: 98, rr: 16, temp: 36.8, rhythm: 'sinus' };
    this.t = 0; this.cursor = 0; this.last = 0; this.alarm = false;
    this.draw(true);
  }
  set(v) { Object.assign(this.vitals, v); }
  ecg(phase, rhythm) {
    // returns normalised ECG amplitude for phase 0..1 of a beat
    if (rhythm === 'vf') return Math.sin(phase * 40) * 0.4 + Math.sin(phase * 23) * 0.3;
    if (rhythm === 'asystole') return (Math.random() - 0.5) * 0.03;
    const gauss = (x, m, s, a) => a * Math.exp(-((x - m) ** 2) / (2 * s * s));
    let y = 0;
    if (rhythm !== 'af' && rhythm !== 'vt') y += gauss(phase, 0.12, 0.025, 0.15);
    if (rhythm === 'vt') return Math.sin(phase * Math.PI * 2) * 0.9;
    y += gauss(phase, 0.24, 0.008, -0.12) + gauss(phase, 0.27, 0.012, 1.0) + gauss(phase, 0.3, 0.01, -0.25);
    y += gauss(phase, 0.5, 0.05, 0.28);
    if (rhythm === 'af') y += Math.sin(phase * 60) * 0.04;
    return y;
  }
  update(dt) {
    this.t += dt;
    const v = this.vitals;
    if (this.t - this.last < 0.08) return;
    const step = this.t - this.last; this.last = this.t;
    const ctx = this.ctx, W = 512, H = 320;
    const speed = 140; // px per second
    const prev = this.cursor;
    this.cursor = (this.cursor + step * speed) % 360;
    const beatLen = 60 / Math.max(v.hr, 1);
    const irregular = v.rhythm === 'af';
    ctx.fillStyle = '#000';
    const x0 = prev, x1 = this.cursor < prev ? 360 : this.cursor;
    ctx.fillRect(x0, 0, (x1 - x0) + 8, H);
    if (this.cursor < prev) ctx.fillRect(0, 0, this.cursor + 8, H);
    const drawTrace = (row, colorS, fn) => {
      ctx.strokeStyle = colorS; ctx.lineWidth = 2; ctx.beginPath();
      const xs = Math.floor(prev), xe = Math.floor(this.cursor);
      for (let x = xs, n = 0; x !== xe && n < 361; x = (x + 1) % 360, n++) {
        const tt = this.t - (((this.cursor - x + 360) % 360) / speed);
        const y = row - fn(tt) * 34;
        if (n === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        if (x === 359) { ctx.stroke(); ctx.beginPath(); }
      }
      ctx.stroke();
    };
    drawTrace(70, '#3cff6e', (tt) => {
      let bl = beatLen; if (irregular) bl *= 0.75 + 0.5 * Math.abs(Math.sin(Math.floor(tt / beatLen) * 12.9898));
      return this.ecg((tt % bl) / bl, v.rhythm);
    });
    drawTrace(165, '#39d6ff', (tt) => { const ph = (tt % beatLen) / beatLen; return v.rhythm === 'vf' || v.rhythm === 'asystole' ? 0 : Math.max(0, Math.sin(ph * Math.PI * 1.4)) * 0.9 - 0.3 + Math.exp(-((ph - 0.55) ** 2) / 0.003) * 0.2; });
    drawTrace(255, '#ffe14a', (tt) => Math.sin(tt * Math.PI * 2 * (v.rr / 60)) * 0.6);
    // numbers panel
    ctx.fillStyle = '#000'; ctx.fillRect(362, 0, 150, H);
    ctx.font = 'bold 15px monospace'; ctx.textAlign = 'left';
    const lab = (t, x, y, c) => { ctx.fillStyle = c; ctx.fillText(t, x, y); };
    const hrAlarm = v.hr < 50 || v.hr > 120, spAlarm = v.spo2 < 90, bpAlarm = v.sbp < 90 || v.sbp > 180;
    this.alarm = hrAlarm || spAlarm || bpAlarm || v.rhythm === 'vf' || v.rhythm === 'asystole' || v.rhythm === 'vt';
    const blink = Math.floor(this.t * 3) % 2 === 0;
    lab('HR', 368, 22, '#3cff6e');
    ctx.font = 'bold 44px monospace'; lab(v.rhythm === 'vf' || v.rhythm === 'asystole' ? '---' : String(Math.round(v.hr)), 380, 68, hrAlarm && blink ? '#ff3b3b' : '#3cff6e');
    ctx.font = 'bold 15px monospace'; lab('SpO2', 368, 112, '#39d6ff');
    ctx.font = 'bold 40px monospace'; lab(String(Math.round(v.spo2)), 385, 152, spAlarm && blink ? '#ff3b3b' : '#39d6ff');
    ctx.font = 'bold 15px monospace'; lab('NIBP', 368, 190, '#ffffff');
    ctx.font = 'bold 24px monospace'; lab(`${Math.round(v.sbp)}/${Math.round(v.dbp)}`, 366, 218, bpAlarm && blink ? '#ff3b3b' : '#ffffff');
    ctx.font = 'bold 14px monospace'; lab(`MAP ${Math.round((v.sbp + 2 * v.dbp) / 3)}`, 368, 238, '#cccccc');
    lab('RR', 368, 268, '#ffe14a'); ctx.font = 'bold 26px monospace'; lab(String(Math.round(v.rr)), 410, 272, '#ffe14a');
    ctx.font = 'bold 14px monospace'; lab(`T ${v.temp.toFixed(1)}°C`, 368, 302, '#ff9de0');
    ctx.strokeStyle = '#333'; ctx.beginPath(); ctx.moveTo(361, 0); ctx.lineTo(361, H); ctx.stroke();
    this.tex.needsUpdate = true;
  }
  draw() { this.ctx.fillStyle = '#000'; this.ctx.fillRect(0, 0, 512, 320); }
}

export function ventilator() {
  const g = new THREE.Group();
  part(g, rbox(0.45, 0.9, 0.4, 0.04), M('whitePlastic'), 0, 0.55, 0);
  part(g, boxGeo(0.36, 0.26, 0.01), M('screen'), 0, 0.88, 0.205, -0.15);
  part(g, cyl(0.03, 0.03, 0.1, 10), M('bluePlastic'), -0.12, 0.5, 0.22, Math.PI / 2);
  part(g, cyl(0.03, 0.03, 0.1, 10), M('bluePlastic'), 0.12, 0.5, 0.22, Math.PI / 2);
  for (const [x, z] of [[-0.18, -0.15], [0.18, -0.15], [-0.18, 0.15], [0.18, 0.15]]) part(g, sph(0.04, 8, 6), M('rubber'), x, 0.04, z);
  const tube = new THREE.CatmullRomCurve3([new V(-0.12, 0.5, 0.26), new V(-0.2, 0.8, 0.6), new V(-0.5, 0.9, 0.9), new V(-0.75, 0.9, 0.9)]);
  part(g, new THREE.TubeGeometry(tube, 24, 0.018, 8), color(0x9fd2ee, 0.3));
  return g;
}

export function bedsideLocker() {
  const g = new THREE.Group();
  part(g, rbox(0.45, 0.8, 0.45, 0.02), M('whitePlastic'), 0, 0.4, 0);
  part(g, boxGeo(0.4, 0.01, 0.4), M('woodLight'), 0, 0.805, 0);
  part(g, boxGeo(0.3, 0.02, 0.01), M('greyPlastic'), 0, 0.6, 0.226);
  part(g, cyl(0.035, 0.03, 0.12, 12), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.4, roughness: 0.05 }), 0.1, 0.87, 0.05);
  part(g, rbox(0.12, 0.05, 0.08, 0.01), M('paper'), -0.1, 0.84, 0);
  return g;
}

export function overbedTable() {
  const g = new THREE.Group();
  part(g, boxGeo(0.06, 0.03, 0.5), M('steel'), 0, 0.05, 0);
  part(g, cyl(0.02, 0.02, 0.8, 8), M('steel'), 0, 0.45, -0.2);
  part(g, rbox(0.8, 0.03, 0.4, 0.01), M('woodLight'), 0.25, 0.86, -0.2);
  part(g, cyl(0.04, 0.04, 0.1, 12), color(0xf3e9d2, 0.4), 0.3, 0.92, -0.2);
  return g;
}

export function chair({ fabric = 'chairFabric', arms = true } = {}) {
  const g = new THREE.Group();
  const m = M('darkMetal');
  for (const [x, z] of [[-0.22, -0.2], [0.22, -0.2], [-0.22, 0.2], [0.22, 0.2]]) part(g, cyl(0.015, 0.015, 0.45, 6), m, x, 0.225, z);
  part(g, rbox(0.5, 0.08, 0.48, 0.03), M(fabric), 0, 0.48, 0);
  part(g, rbox(0.5, 0.5, 0.07, 0.03), M(fabric), 0, 0.78, -0.22, -0.08);
  if (arms) for (const s of [-1, 1]) part(g, rbox(0.05, 0.04, 0.42, 0.01), m, s * 0.26, 0.66, 0);
  return g;
}

export function officeChair() {
  const g = new THREE.Group();
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; part(g, boxGeo(0.3, 0.03, 0.04), M('blackPlastic'), Math.cos(a) * 0.15, 0.07, Math.sin(a) * 0.15, 0, -a); part(g, sph(0.03, 8, 6), M('rubber'), Math.cos(a) * 0.3, 0.03, Math.sin(a) * 0.3); }
  part(g, cyl(0.025, 0.025, 0.35, 8), M('chrome'), 0, 0.25, 0);
  part(g, rbox(0.5, 0.08, 0.48, 0.04), M('blackPlastic'), 0, 0.47, 0);
  part(g, rbox(0.46, 0.55, 0.06, 0.05), M('blackPlastic'), 0, 0.85, -0.24, -0.1);
  return g;
}

export function desk({ w = 1.4, d = 0.7, mat = 'woodLight', drawers = true } = {}) {
  const g = new THREE.Group();
  part(g, rbox(w, 0.04, d, 0.01), M(mat), 0, 0.74, 0);
  for (const s of [-1, 1]) part(g, boxGeo(0.04, 0.72, d - 0.05), M('darkMetal'), s * (w / 2 - 0.04), 0.36, 0);
  part(g, boxGeo(w - 0.1, 0.3, 0.02), M('darkMetal'), 0, 0.55, -d / 2 + 0.05);
  if (drawers) { part(g, rbox(0.4, 0.55, d - 0.08, 0.01), M('whitePlastic'), w / 2 - 0.3, 0.42, 0); for (let i = 0; i < 3; i++) part(g, boxGeo(0.14, 0.015, 0.01), M('chrome'), w / 2 - 0.3, 0.6 - i * 0.17, d / 2 - 0.03); }
  return g;
}

export function computer({ glow = true } = {}) {
  const g = new THREE.Group();
  part(g, boxGeo(0.2, 0.01, 0.15), M('blackPlastic'), 0, 0.005, 0);
  part(g, boxGeo(0.04, 0.3, 0.03), M('blackPlastic'), 0, 0.15, -0.03);
  part(g, rbox(0.56, 0.34, 0.03, 0.01), M('blackPlastic'), 0, 0.36, 0);
  const scr = part(g, boxGeo(0.52, 0.3, 0.005), glow ? M('screen') : M('blackPlastic'), 0, 0.36, 0.016);
  part(g, rbox(0.44, 0.02, 0.14, 0.005), M('greyPlastic'), 0, 0.01, 0.25);
  part(g, rbox(0.06, 0.02, 0.1, 0.02), M('greyPlastic'), 0.32, 0.01, 0.25);
  g.userData.screen = scr;
  return g;
}

export function medCart() {
  const g = new THREE.Group();
  part(g, rbox(0.7, 0.95, 0.5, 0.03), M('bluePlastic'), 0, 0.55, 0);
  for (let i = 0; i < 5; i++) { part(g, boxGeo(0.64, 0.005, 0.005), M('darkMetal'), 0, 0.25 + i * 0.16, 0.252); part(g, boxGeo(0.18, 0.02, 0.02), M('chrome'), 0, 0.31 + i * 0.16, 0.26); }
  part(g, rbox(0.72, 0.04, 0.52, 0.01), M('whitePlastic'), 0, 1.04, 0);
  part(g, rbox(0.25, 0.3, 0.2, 0.02), M('yellowPlastic'), -0.18, 1.2, 0.05); // sharps
  part(g, rbox(0.12, 0.08, 0.08, 0.01), M('red'), -0.18, 1.38, 0.05);
  part(g, boxGeo(0.25, 0.18, 0.015), M('screen'), 0.18, 1.2, -0.1, -0.3);
  for (const [x, z] of [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.2], [0.3, 0.2]]) part(g, sph(0.04, 8, 6), M('rubber'), x, 0.04, z);
  return g;
}

export function crashCart() {
  const g = new THREE.Group();
  part(g, rbox(0.75, 1.0, 0.55, 0.03), M('redPlastic'), 0, 0.58, 0);
  for (let i = 0; i < 5; i++) part(g, boxGeo(0.68, 0.006, 0.006), M('darkMetal'), 0, 0.25 + i * 0.17, 0.277);
  part(g, rbox(0.42, 0.22, 0.32, 0.02), M('yellowPlastic'), 0.05, 1.2, 0); // defibrillator
  part(g, boxGeo(0.18, 0.12, 0.01), M('screen'), 0.05, 1.24, 0.165);
  part(g, rbox(0.1, 0.07, 0.14, 0.02), M('blackPlastic'), -0.24, 1.14, 0.08);
  part(g, rbox(0.1, 0.07, 0.14, 0.02), M('blackPlastic'), -0.24, 1.14, -0.08);
  part(g, cyl(0.07, 0.07, 0.55, 14), color(0x2e9b52, 0.4), 0.45, 0.6, 0); // O2 cylinder
  for (const [x, z] of [[-0.3, -0.22], [0.3, -0.22], [-0.3, 0.22], [0.3, 0.22]]) part(g, sph(0.045, 8, 6), M('rubber'), x, 0.045, z);
  return g;
}

export function cabinet({ w = 1.0, h = 1.9, d = 0.45, glassDoors = true } = {}) {
  const g = new THREE.Group();
  part(g, boxGeo(w, h, d), M('whitePlastic'), 0, h / 2, 0);
  if (glassDoors) {
    const gm = M('glass');
    part(g, boxGeo(w / 2 - 0.02, h * 0.5, 0.01), gm, -w / 4, h * 0.7, d / 2 + 0.005);
    part(g, boxGeo(w / 2 - 0.02, h * 0.5, 0.01), gm, w / 4, h * 0.7, d / 2 + 0.005);
    const boxCols = [0xffffff, 0x8ecae6, 0xffb703, 0xfb8500, 0xd9ed92, 0xe0aaff];
    for (let sh = 0; sh < 3; sh++) {
      part(g, boxGeo(w - 0.06, 0.015, d - 0.06), M('whitePlastic'), 0, h * 0.48 + sh * h * 0.16, 0);
      for (let i = 0; i < 6; i++) part(g, boxGeo(w / 8, 0.1 + ((i * 7 + sh) % 3) * 0.03, 0.18), color(boxCols[(i + sh) % 6], 0.6), -w / 2 + 0.1 + i * (w / 6.5), h * 0.48 + sh * h * 0.16 + 0.07, 0);
    }
  }
  for (let i = 0; i < 2; i++) part(g, boxGeo(0.015, 0.12, 0.02), M('chrome'), (i ? 1 : -1) * 0.05, h * 0.28, d / 2 + 0.01);
  return g;
}

export function sink() {
  const g = new THREE.Group();
  part(g, rbox(0.6, 0.85, 0.5, 0.02), M('whitePlastic'), 0, 0.425, 0);
  part(g, rbox(0.65, 0.05, 0.55, 0.01), M('counter'), 0, 0.875, 0);
  part(g, rbox(0.42, 0.04, 0.32, 0.02), M('stainless'), 0, 0.89, 0.02);
  part(g, cyl(0.015, 0.015, 0.25, 8), M('chrome'), 0, 1.0, -0.18);
  part(g, cyl(0.012, 0.012, 0.15, 8), M('chrome'), 0, 1.11, -0.11, Math.PI / 2);
  part(g, rbox(0.12, 0.22, 0.08, 0.01), M('whitePlastic'), 0.35, 1.35, -0.22); // soap dispenser
  part(g, rbox(0.3, 0.38, 0.1, 0.02), M('greyPlastic'), -0.15, 1.5, -0.22); // paper towels
  return g;
}

export function sanitizer() {
  const g = new THREE.Group();
  part(g, rbox(0.12, 0.25, 0.1, 0.02), M('whitePlastic'), 0, 0, 0);
  part(g, boxGeo(0.08, 0.04, 0.02), M('bluePlastic'), 0, -0.07, 0.05);
  return g;
}

export function wheelchair() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) {
    part(g, new THREE.TorusGeometry(0.3, 0.02, 8, 24), M('rubber'), s * 0.3, 0.32, 0, 0, Math.PI / 2);
    part(g, new THREE.TorusGeometry(0.26, 0.008, 6, 24), M('chrome'), s * 0.33, 0.32, 0, 0, Math.PI / 2);
    part(g, sph(0.05, 8, 6), M('rubber'), s * 0.22, 0.05, 0.4);
    part(g, boxGeo(0.02, 0.5, 0.02), M('chrome'), s * 0.23, 0.75, -0.15);
  }
  part(g, rbox(0.45, 0.05, 0.42, 0.02), M('blackPlastic'), 0, 0.5, 0.05);
  part(g, rbox(0.45, 0.4, 0.03, 0.02), M('blackPlastic'), 0, 0.75, -0.16);
  part(g, boxGeo(0.4, 0.02, 0.15), M('darkMetal'), 0, 0.12, 0.42);
  return g;
}

export function stretcher() {
  const g = new THREE.Group();
  part(g, boxGeo(0.65, 0.06, 1.9), M('steel'), 0, 0.3, 0);
  part(g, boxGeo(0.05, 0.4, 0.05), M('steel'), 0, 0.5, -0.6);
  part(g, boxGeo(0.05, 0.4, 0.05), M('steel'), 0, 0.5, 0.6);
  part(g, boxGeo(0.7, 0.04, 1.95), M('steel'), 0, 0.72, 0);
  part(g, rbox(0.62, 0.1, 1.85, 0.04), M('mattress'), 0, 0.79, 0);
  part(g, rbox(0.45, 0.08, 0.28, 0.04), M('paper'), 0, 0.87, -0.72);
  for (const [x, z] of [[-0.25, -0.85], [0.25, -0.85], [-0.25, 0.85], [0.25, 0.85]]) part(g, sph(0.05, 8, 6), M('rubber'), x, 0.05, z);
  for (const s of [-1, 1]) part(g, boxGeo(0.02, 0.12, 1.2), M('chrome'), s * 0.36, 0.84, 0);
  g.userData.surfaceY = 0.84;
  return g;
}

export function curtainRail(length = 2.6, width = 2.4, open = 0.35, mat = 'curtain') {
  const g = new THREE.Group();
  const s = M('chrome');
  part(g, boxGeo(width, 0.03, 0.03), s, 0, 2.75, -length / 2);
  part(g, boxGeo(width, 0.03, 0.03), s, 0, 2.75, length / 2);
  part(g, boxGeo(0.03, 0.03, length), s, -width / 2, 2.75, 0);
  // gathered curtain at side
  const folds = new THREE.CylinderGeometry(0.12, 0.14, 2.1, 12, 1, true);
  part(g, folds, M(mat), -width / 2, 1.68, length / 2 - 0.2);
  part(g, folds, M(mat), -width / 2, 1.68, -length / 2 + 0.2);
  // partially drawn curtain panel along the side
  const panelLen = length * (1 - open);
  if (panelLen > 0.3) {
    const pg = new THREE.PlaneGeometry(panelLen, 2.1, 24, 1);
    const p = pg.attributes.position;
    for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) * 18) * 0.04);
    pg.computeVertexNormals();
    part(g, pg, M(mat), -width / 2, 1.68, -length / 2 + panelLen / 2 + 0.3, 0, Math.PI / 2);
  }
  return g;
}

export function oxygenPanel() {
  const g = new THREE.Group();
  part(g, rbox(1.8, 0.25, 0.08, 0.02), M('whitePlastic'), 0, 0, 0);
  part(g, cyl(0.03, 0.03, 0.06, 10), color(0x2e9b52, 0.4), -0.5, 0, 0.06, Math.PI / 2);
  part(g, cyl(0.03, 0.03, 0.06, 10), color(0xf5f5f5, 0.4), -0.35, 0, 0.06, Math.PI / 2);
  part(g, cyl(0.03, 0.03, 0.06, 10), color(0xf2c230, 0.4), -0.2, 0, 0.06, Math.PI / 2);
  part(g, cyl(0.04, 0.03, 0.18, 10), new THREE.MeshPhysicalMaterial({ color: 0xccffee, transparent: true, opacity: 0.5 }), -0.5, -0.15, 0.1);
  for (let i = 0; i < 4; i++) part(g, boxGeo(0.07, 0.09, 0.02), M('greyPlastic'), 0.3 + i * 0.12, 0, 0.05);
  const lamp = part(g, boxGeo(1.6, 0.04, 0.02), M('lightPanel'), 0, 0.12, 0.04);
  lamp.castShadow = false;
  return g;
}

export function wallClock() {
  const g = new THREE.Group();
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(new THREE.CircleGeometry(0.17, 32), new THREE.MeshStandardMaterial({ map: t, roughness: 0.4 }));
  face.position.z = 0.025; g.add(face);
  part(g, cyl(0.19, 0.19, 0.04, 32), M('blackPlastic'), 0, 0, 0, Math.PI / 2);
  g.userData.setTime = (h, m) => {
    const x = c.getContext('2d');
    x.fillStyle = '#fafafa'; x.fillRect(0, 0, 128, 128);
    x.strokeStyle = '#222'; x.lineCap = 'round';
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; x.lineWidth = 3; x.beginPath(); x.moveTo(64 + Math.sin(a) * 52, 64 - Math.cos(a) * 52); x.lineTo(64 + Math.sin(a) * 60, 64 - Math.cos(a) * 60); x.stroke(); }
    const ha = ((h % 12) + m / 60) / 12 * Math.PI * 2, ma = m / 60 * Math.PI * 2;
    x.lineWidth = 6; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.sin(ha) * 32, 64 - Math.cos(ha) * 32); x.stroke();
    x.lineWidth = 4; x.beginPath(); x.moveTo(64, 64); x.lineTo(64 + Math.sin(ma) * 48, 64 - Math.cos(ma) * 48); x.stroke();
    t.needsUpdate = true;
  };
  g.userData.setTime(7, 0);
  return g;
}

export function plant({ big = false } = {}) {
  const g = new THREE.Group();
  const s = big ? 1.5 : 1;
  part(g, cyl(0.2 * s, 0.15 * s, 0.4 * s, 16), color(0xe8e2d6, 0.7), 0, 0.2 * s, 0);
  part(g, cyl(0.18 * s, 0.18 * s, 0.02, 16), M('soil'), 0, 0.39 * s, 0);
  for (let i = 0; i < 14; i++) {
    const a = i * 2.4, r = 0.05 + (i % 4) * 0.04;
    const leaf = new THREE.SphereGeometry(0.12 * s, 8, 6); leaf.scale(0.45, 1.3, 0.12);
    part(g, leaf, i % 2 ? M('leaf') : M('leafDark'), Math.cos(a) * r * s, (0.6 + (i % 5) * 0.09) * s, Math.sin(a) * r * s, Math.cos(a) * 0.5, a, Math.sin(a) * 0.5);
  }
  return g;
}

export function receptionDesk(w = 5) {
  const g = new THREE.Group();
  const front = new THREE.Shape();
  part(g, rbox(w, 1.1, 0.8, 0.05), M('woodLight'), 0, 0.55, 0);
  part(g, rbox(w + 0.1, 0.05, 0.5, 0.02), M('counter'), 0, 1.13, 0.2);
  part(g, rbox(w - 0.2, 0.04, 0.7, 0.02), M('counterDark'), 0, 0.76, -0.4);
  part(g, boxGeo(w - 0.4, 0.15, 0.02), M('lightPanelCool'), 0, 0.2, 0.41);
  return g;
}

export function waitingChairs(n = 4) {
  const g = new THREE.Group();
  part(g, boxGeo(n * 0.6, 0.06, 0.08), M('steel'), 0, 0.4, 0);
  for (const s of [-1, 1]) part(g, boxGeo(0.05, 0.4, 0.5), M('steel'), s * (n * 0.3 - 0.1), 0.2, 0);
  for (let i = 0; i < n; i++) {
    const x = -n * 0.3 + 0.3 + i * 0.6;
    part(g, rbox(0.52, 0.06, 0.46, 0.03), M('chairFabric'), x, 0.46, 0);
    part(g, rbox(0.52, 0.48, 0.05, 0.03), M('chairFabric'), x, 0.74, -0.22, -0.12);
  }
  return g;
}

export function sharps() { const g = new THREE.Group(); part(g, rbox(0.22, 0.28, 0.16, 0.02), M('yellowPlastic'), 0, 0, 0); part(g, boxGeo(0.2, 0.05, 0.14), M('redPlastic'), 0, 0.16, 0); return g; }

export function fetalMonitor() {
  const g = new THREE.Group();
  part(g, rbox(0.5, 0.75, 0.4, 0.03), M('whitePlastic'), 0, 0.5, 0);
  part(g, boxGeo(0.38, 0.22, 0.01), M('screen'), 0, 0.98, 0.15, -0.2);
  part(g, boxGeo(0.3, 0.005, 0.25), M('paper'), 0, 0.88, 0.05);
  for (const [x, z] of [[-0.2, -0.15], [0.2, -0.15], [-0.2, 0.15], [0.2, 0.15]]) part(g, sph(0.04, 8, 6), M('rubber'), x, 0.04, z);
  return g;
}

export function cot() {
  const g = new THREE.Group();
  part(g, rbox(0.7, 0.08, 1.2, 0.02), M('mattress'), 0, 0.8, 0);
  part(g, boxGeo(0.72, 0.04, 1.22), M('whitePlastic'), 0, 0.74, 0);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 10; i++) part(g, cyl(0.008, 0.008, 0.4, 6), M('whitePlastic'), s * 0.35, 1.0, -0.55 + i * 0.122);
    part(g, boxGeo(0.03, 0.03, 1.22), M('whitePlastic'), s * 0.35, 1.2, 0);
  }
  for (const s of [-1, 1]) part(g, rbox(0.72, 0.5, 0.03, 0.02), color(0x9ad1f0, 0.5), 0, 0.97, s * 0.6);
  for (const [x, z] of [[-0.3, -0.55], [0.3, -0.55], [-0.3, 0.55], [0.3, 0.55]]) { part(g, cyl(0.02, 0.02, 0.7, 6), M('steel'), x, 0.38, z); part(g, sph(0.04, 8, 6), M('rubber'), x, 0.04, z); }
  return g;
}

export function infantWarmer() {
  const g = new THREE.Group();
  part(g, rbox(0.7, 0.1, 0.6, 0.02), M('mattress'), 0, 0.92, 0);
  part(g, rbox(0.75, 0.82, 0.6, 0.02), M('whitePlastic'), 0, 0.45, 0);
  part(g, boxGeo(0.06, 1.2, 0.06), M('whitePlastic'), 0, 1.5, -0.3);
  part(g, rbox(0.7, 0.1, 0.4, 0.03), M('whitePlastic'), 0, 2.1, -0.1);
  const h = part(g, boxGeo(0.6, 0.02, 0.3), color(0xffffff, 0.5, 0, 0xff6030), 0, 2.04, -0.1); h.castShadow = false;
  return g;
}

// ---------------- HOME ----------------
export function sofa() {
  const g = new THREE.Group();
  part(g, rbox(2.1, 0.42, 0.9, 0.06), M('sofa'), 0, 0.25, 0);
  part(g, rbox(2.1, 0.55, 0.22, 0.08), M('sofa'), 0, 0.62, -0.36);
  for (const s of [-1, 1]) part(g, rbox(0.22, 0.6, 0.9, 0.08), M('sofa'), s * 1.0, 0.35, 0);
  for (let i = 0; i < 3; i++) part(g, rbox(0.62, 0.14, 0.62, 0.06, 3), M('sofa'), -0.65 + i * 0.65, 0.52, 0.06);
  part(g, rbox(0.4, 0.35, 0.12, 0.08, 3), color(0xd98f4e, 0.9), -0.65, 0.72, -0.18, -0.2, 0.3);
  return g;
}
export function coffeeTable() {
  const g = new THREE.Group();
  part(g, rbox(1.1, 0.05, 0.6, 0.02), M('woodDark'), 0, 0.42, 0);
  for (const [x, z] of [[-0.48, -0.25], [0.48, -0.25], [-0.48, 0.25], [0.48, 0.25]]) part(g, cyl(0.025, 0.02, 0.4, 8), M('woodDark'), x, 0.2, z);
  part(g, rbox(0.25, 0.04, 0.18, 0.01), color(0x2b4c7e), 0.2, 0.46, 0);
  part(g, cyl(0.05, 0.04, 0.1, 12), color(0xffffff, 0.3), -0.25, 0.49, 0.05);
  return g;
}
export function tvUnit() {
  const g = new THREE.Group();
  part(g, rbox(1.8, 0.45, 0.42, 0.02), M('woodDark'), 0, 0.23, 0);
  part(g, boxGeo(1.4, 0.8, 0.05), M('blackPlastic'), 0, 1.0, -0.05);
  const scr = part(g, boxGeo(1.36, 0.76, 0.005), M('screen'), 0, 1.0, -0.022);
  g.userData.screen = scr;
  return g;
}
export function bookshelf() {
  const g = new THREE.Group();
  part(g, boxGeo(1.0, 2.0, 0.35), M('woodDark'), 0, 1.0, 0);
  const cols = [0xa23b2a, 0x2a5a8a, 0x2a7a4a, 0xd8a030, 0x6a3a8a, 0xeeeeee, 0x333333, 0x8a5a2a];
  for (let s = 0; s < 5; s++) {
    part(g, boxGeo(0.94, 0.02, 0.3), M('woodLight'), 0, 0.1 + s * 0.4, 0.04);
    let x = -0.44;
    let i = s * 3;
    while (x < 0.4) {
      const w = 0.03 + ((i * 7) % 5) * 0.008, h = 0.24 + ((i * 3) % 4) * 0.025;
      part(g, boxGeo(w, h, 0.22), color(cols[i % cols.length], 0.7), x + w / 2, 0.11 + s * 0.4 + h / 2, 0.05);
      x += w + 0.004; i++;
    }
  }
  return g;
}
export function homeBed() {
  const g = new THREE.Group();
  part(g, rbox(1.6, 0.3, 2.1, 0.03), M('woodDark'), 0, 0.2, 0);
  part(g, rbox(1.52, 0.22, 2.0, 0.08), M('mattress'), 0, 0.46, 0);
  part(g, rbox(1.56, 0.08, 1.4, 0.04), color(0x34557a, 0.95), 0, 0.6, 0.3);
  part(g, rbox(1.7, 1.0, 0.08, 0.03), M('woodDark'), 0, 0.7, -1.05);
  for (const s of [-1, 1]) part(g, rbox(0.6, 0.14, 0.35, 0.07, 3), M('paper'), s * 0.38, 0.64, -0.75);
  return g;
}
export function studyDesk() {
  const g = desk({ w: 1.5, d: 0.7, mat: 'woodLight' });
  // laptop
  part(g, rbox(0.36, 0.02, 0.25, 0.005), M('steel'), 0, 0.77, 0.05);
  const lid = part(g, rbox(0.36, 0.24, 0.012, 0.005), M('steel'), 0, 0.89, -0.08, -0.25);
  part(g, boxGeo(0.33, 0.21, 0.002), M('screen'), 0, 0.89, -0.073, -0.25);
  // books stack + open textbook + lamp + mug
  const bc = [0x9b2226, 0x005f73, 0xee9b00, 0x3a5a40];
  for (let i = 0; i < 4; i++) part(g, boxGeo(0.24, 0.045, 0.32), color(bc[i], 0.7), -0.52, 0.785 + i * 0.047, -0.05, 0, i * 0.08);
  part(g, boxGeo(0.4, 0.015, 0.28), M('paper'), 0.45, 0.77, 0.1, 0, 0.1);
  part(g, cyl(0.07, 0.08, 0.02, 16), M('blackPlastic'), 0.6, 0.77, -0.22);
  part(g, cyl(0.01, 0.01, 0.4, 8), M('blackPlastic'), 0.6, 0.97, -0.22, 0.2);
  const shade = part(g, cyl(0.05, 0.1, 0.12, 16, 1), color(0x222222, 0.5), 0.56, 1.15, -0.15, -0.6);
  part(g, cyl(0.04, 0.035, 0.09, 12), color(0xffffff, 0.3), 0.3, 0.8, -0.2);
  return g;
}
export function kitchen(len = 3) {
  const g = new THREE.Group();
  part(g, rbox(len, 0.88, 0.6, 0.01), M('woodLight'), 0, 0.44, 0);
  part(g, rbox(len + 0.05, 0.04, 0.64, 0.01), M('counterDark'), 0, 0.9, 0);
  for (let i = 0; i < Math.floor(len / 0.6); i++) part(g, boxGeo(0.12, 0.015, 0.015), M('chrome'), -len / 2 + 0.3 + i * 0.6, 0.75, 0.31);
  part(g, rbox(len, 0.7, 0.35, 0.01), M('woodLight'), 0, 1.95, -0.12);
  part(g, rbox(0.5, 0.03, 0.4, 0.01), M('stainless'), -0.6, 0.92, 0);
  part(g, cyl(0.012, 0.012, 0.3, 8), M('chrome'), -0.6, 1.05, -0.22);
  for (let i = 0; i < 4; i++) part(g, cyl(0.09, 0.09, 0.01, 16), M('blackPlastic'), 0.5 + (i % 2) * 0.25, 0.925, -0.12 + Math.floor(i / 2) * 0.25);
  return g;
}
export function fridge() {
  const g = new THREE.Group();
  part(g, rbox(0.75, 1.85, 0.7, 0.04), M('stainless'), 0, 0.925, 0);
  part(g, boxGeo(0.72, 0.01, 0.01), M('darkMetal'), 0, 1.25, 0.351);
  part(g, boxGeo(0.03, 0.5, 0.04), M('chrome'), 0.3, 1.55, 0.37);
  part(g, boxGeo(0.03, 0.4, 0.04), M('chrome'), 0.3, 0.9, 0.37);
  return g;
}
export function rug(w = 2.4, d = 1.6, mat = 'carpet') {
  const g = new THREE.Group();
  part(g, boxGeo(w, 0.012, d, 1), M(mat), 0, 0.006, 0);
  return g;
}

// ---------------- STREET ----------------
export function tree(seed = 1, scale = 1) {
  const g = new THREE.Group();
  const h = (2.8 + (seed % 5) * 0.4) * scale;
  const trunk = new THREE.CylinderGeometry(0.12 * scale, 0.22 * scale, h, 8);
  part(g, trunk, M('bark'), 0, h / 2, 0);
  const cnt = 6 + (seed % 4);
  for (let i = 0; i < cnt; i++) {
    const a = i * 2.39 + seed, r = (0.4 + (i % 3) * 0.35) * scale;
    const geo = new THREE.IcosahedronGeometry((0.9 + ((i * seed) % 3) * 0.25) * scale, 1);
    const p = geo.attributes.position;
    for (let k = 0; k < p.count; k++) { const f = 1 + Math.sin(p.getX(k) * 5 + seed) * 0.08 + Math.cos(p.getY(k) * 4 + i) * 0.08; p.setXYZ(k, p.getX(k) * f, p.getY(k) * f, p.getZ(k) * f); }
    geo.computeVertexNormals();
    part(g, geo, i % 2 ? M('leaf') : M('leafDark'), Math.cos(a) * r, h + (i % 3) * 0.5 * scale - 0.2, Math.sin(a) * r);
  }
  return g;
}
export function streetLamp() {
  const g = new THREE.Group();
  part(g, cyl(0.07, 0.1, 6, 10), M('darkMetal'), 0, 3, 0);
  part(g, boxGeo(0.08, 0.08, 1.4), M('darkMetal'), 0, 5.95, 0.65);
  part(g, rbox(0.3, 0.12, 0.6, 0.03), M('darkMetal'), 0, 5.88, 1.25);
  const bulb = part(g, boxGeo(0.24, 0.02, 0.5), M('streetLamp'), 0, 5.81, 1.25);
  bulb.castShadow = false;
  return g;
}
export function bench() {
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) part(g, boxGeo(1.8, 0.04, 0.1), M('woodLight'), 0, 0.45, -0.18 + i * 0.12);
  for (let i = 0; i < 3; i++) part(g, boxGeo(1.8, 0.1, 0.04), M('woodLight'), 0, 0.62 + i * 0.13, -0.26, -0.15);
  for (const s of [-1, 1]) { part(g, boxGeo(0.06, 0.45, 0.5), M('darkMetal'), s * 0.8, 0.22, -0.05); part(g, boxGeo(0.06, 0.45, 0.05), M('darkMetal'), s * 0.8, 0.7, -0.28, -0.15); }
  return g;
}
export function trafficLight() {
  const g = new THREE.Group();
  part(g, cyl(0.06, 0.08, 3.4, 10), M('darkMetal'), 0, 1.7, 0);
  part(g, rbox(0.3, 0.85, 0.25, 0.04), M('blackPlastic'), 0, 3.6, 0);
  const lights = [0xff2a2a, 0xffb020, 0x30ff70].map((c, i) => {
    const m = new THREE.MeshStandardMaterial({ color: 0x111111, emissive: c, emissiveIntensity: 0.05 });
    const l = part(g, new THREE.CircleGeometry(0.08, 16), m, 0, 3.85 - i * 0.25, 0.126); l.castShadow = false;
    return m;
  });
  g.userData.lights = lights;
  return g;
}
export function hydrant() { const g = new THREE.Group(); part(g, cyl(0.12, 0.14, 0.6, 12), M('redPlastic'), 0, 0.3, 0); part(g, sph(0.13, 12, 8), M('redPlastic'), 0, 0.62, 0); part(g, cyl(0.05, 0.05, 0.35, 8), M('redPlastic'), 0, 0.4, 0, 0, 0, Math.PI / 2); return g; }
export function bin() { const g = new THREE.Group(); part(g, cyl(0.25, 0.22, 0.9, 14), color(0x2f5d3a, 0.5, 0.3), 0, 0.45, 0); part(g, cyl(0.27, 0.27, 0.05, 14), M('darkMetal'), 0, 0.92, 0); return g; }
export function busStop() {
  const g = new THREE.Group();
  for (const s of [-1, 1]) part(g, boxGeo(0.08, 2.5, 0.08), M('darkMetal'), s * 1.6, 1.25, -0.6);
  part(g, boxGeo(3.4, 0.08, 1.5), M('darkMetal'), 0, 2.5, 0);
  part(g, boxGeo(3.2, 2.0, 0.03), M('glass'), 0, 1.35, -0.65);
  part(g, boxGeo(2.6, 0.06, 0.4), M('woodLight'), 0, 0.5, -0.4);
  return g;
}

// Car builder with real silhouette (lofted body via ExtrudeGeometry)
export function car({ body = 0x8a1f1f, kind = 'sedan' } = {}) {
  const g = new THREE.Group();
  const paint = new THREE.MeshPhysicalMaterial({ color: body, metalness: 0.6, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.08 });
  const glassM = M('glassDark');
  const L = kind === 'suv' ? 4.7 : kind === 'van' ? 5.6 : 4.5, W = kind === 'van' ? 2.0 : 1.82;
  const s = new THREE.Shape();
  const hb = kind === 'suv' ? 0.95 : kind === 'van' ? 1.2 : 0.78;
  s.moveTo(-L / 2, 0.32); s.lineTo(-L / 2, hb - 0.05); s.quadraticCurveTo(-L / 2 + 0.05, hb, -L / 2 + 0.35, hb);
  s.lineTo(L / 2 - 0.4, hb); s.quadraticCurveTo(L / 2, hb - 0.08, L / 2, hb - 0.25); s.lineTo(L / 2, 0.32); s.lineTo(-L / 2, 0.32);
  const bodyGeo = new THREE.ExtrudeGeometry(s, { depth: W, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 3 });
  bodyGeo.translate(0, 0, -W / 2);
  part(g, bodyGeo, paint);
  // cabin
  const c = new THREE.Shape();
  const ch = kind === 'suv' ? 1.75 : kind === 'van' ? 2.3 : 1.42;
  const cf = kind === 'van' ? L / 2 - 0.9 : L * 0.18, cb = kind === 'van' ? -L / 2 + 0.1 : -L * 0.3;
  c.moveTo(cb, hb); c.lineTo(cb + 0.25, ch); c.lineTo(cf - 0.4, ch); c.lineTo(cf + 0.35, hb); c.lineTo(cb, hb);
  const cabGeo = new THREE.ExtrudeGeometry(c, { depth: W - 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 });
  cabGeo.translate(0, 0, -(W - 0.22) / 2);
  part(g, cabGeo, glassM);
  part(g, boxGeo(cf - cb - 0.6, 0.05, W - 0.15), paint, (cf + cb) / 2 - 0.05, ch + 0.02, 0);
  for (const [x, z] of [[L / 2 - 0.85, W / 2], [L / 2 - 0.85, -W / 2], [-L / 2 + 0.85, W / 2], [-L / 2 + 0.85, -W / 2]]) {
    part(g, cyl(0.34, 0.34, 0.24, 20), M('rubber'), x, 0.34, z * 0.98, Math.PI / 2);
    part(g, cyl(0.22, 0.22, 0.25, 12), M('chrome'), x, 0.34, z * 0.99, Math.PI / 2);
  }
  for (const z of [-W / 2 + 0.25, W / 2 - 0.25]) {
    const hl = part(g, boxGeo(0.05, 0.12, 0.35), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff4d0, emissiveIntensity: 0.6 }), L / 2 + 0.07, hb - 0.2, z); hl.castShadow = false;
    const tl = part(g, boxGeo(0.05, 0.12, 0.35), new THREE.MeshStandardMaterial({ color: 0x550000, emissive: 0xff1010, emissiveIntensity: 0.8 }), -L / 2 - 0.07, hb - 0.2, z); tl.castShadow = false;
  }
  part(g, boxGeo(0.1, 0.18, W - 0.1), M('darkMetal'), L / 2 + 0.06, 0.42, 0);
  part(g, boxGeo(0.1, 0.18, W - 0.1), M('darkMetal'), -L / 2 - 0.06, 0.42, 0);
  g.userData.length = L;
  return g;
}

export function ambulance() {
  const g = car({ body: 0xf4f4f0, kind: 'van' });
  const stripe = new THREE.MeshStandardMaterial({ color: 0xe02020, roughness: 0.4 });
  part(g, boxGeo(5.0, 0.22, 2.12), stripe, -0.2, 0.9, 0);
  part(g, boxGeo(5.0, 0.08, 2.12), M('yellowPlastic'), -0.2, 1.1, 0);
  const bar = part(g, boxGeo(0.25, 0.12, 1.2), new THREE.MeshStandardMaterial({ color: 0x2244ff, emissive: 0x2244ff, emissiveIntensity: 1.5 }), 1.5, 2.42, 0);
  bar.castShadow = false;
  // red cross
  const cx = new THREE.MeshStandardMaterial({ color: 0xd01010 });
  for (const z of [-1.07, 1.07]) { part(g, boxGeo(0.6, 0.18, 0.01), cx, -0.8, 1.6, z); part(g, boxGeo(0.18, 0.6, 0.01), cx, -0.8, 1.6, z); }
  g.userData.bar = bar;
  return g;
}

// Hinged / sliding door objects ----------------------------------------
export class HingedDoor {
  constructor({ w = 1.0, h = 2.2, mat = M('woodLight'), handleSide = 1, label = '', windowPane = false } = {}) {
    this.group = new THREE.Group();
    this.pivot = new THREE.Group();
    this.group.add(this.pivot);
    const leaf = new THREE.Mesh(boxGeo(w, h, 0.05, 1), mat);
    leaf.position.set(w / 2 * handleSide, h / 2, 0); leaf.castShadow = true; leaf.receiveShadow = true;
    this.pivot.add(leaf);
    if (windowPane) { const p = new THREE.Mesh(boxGeo(w * 0.35, h * 0.3, 0.06), M('glass')); p.position.set(w / 2 * handleSide, h * 0.68, 0); this.pivot.add(p); }
    for (const z of [-0.04, 0.04]) {
      const hd = new THREE.Mesh(boxGeo(0.14, 0.025, 0.025), M('chrome'));
      hd.position.set((w - 0.12) * handleSide, 1.02, z); this.pivot.add(hd);
    }
    // frame
    const fm = M('whitePlastic');
    const f1 = new THREE.Mesh(boxGeo(0.06, h + 0.06, 0.14), fm); f1.position.set(-0.03 * handleSide, h / 2, 0);
    const f2 = new THREE.Mesh(boxGeo(0.06, h + 0.06, 0.14), fm); f2.position.set((w + 0.03) * handleSide, h / 2, 0);
    const f3 = new THREE.Mesh(boxGeo(w + 0.12, 0.06, 0.14), fm); f3.position.set(w / 2 * handleSide, h + 0.03, 0);
    this.group.add(f1, f2, f3);
    this.w = w; this.side = handleSide;
    this.target = 0; this.angle = 0; this.open = false;
  }
  toggle(force) { this.open = force ?? !this.open; this.target = this.open ? -Math.PI * 0.55 * this.side : 0; }
  update(dt) {
    this.angle += (this.target - this.angle) * Math.min(1, dt * 4);
    this.pivot.rotation.y = this.angle;
    if (this.collider) this.collider.on = Math.abs(this.angle) < 0.35;
  }
}

export class SlidingDoor {
  constructor({ w = 3.0, h = 2.6 } = {}) {
    this.group = new THREE.Group();
    this.l = new THREE.Mesh(boxGeo(w / 2, h, 0.04), M('glass'));
    this.r = new THREE.Mesh(boxGeo(w / 2, h, 0.04), M('glass'));
    const fr = M('darkMetal');
    for (const leaf of [this.l, this.r]) {
      const e1 = new THREE.Mesh(boxGeo(0.05, h, 0.06), fr); e1.position.x = -w / 4 + 0.025; leaf.add(e1);
      const e2 = new THREE.Mesh(boxGeo(0.05, h, 0.06), fr); e2.position.x = w / 4 - 0.025; leaf.add(e2);
      const e3 = new THREE.Mesh(boxGeo(w / 2, 0.06, 0.06), fr); e3.position.y = -h / 2 + 0.03; leaf.add(e3);
    }
    this.l.position.set(-w / 4, h / 2, 0); this.r.position.set(w / 4, h / 2, 0);
    const header = new THREE.Mesh(boxGeo(w + 0.4, 0.3, 0.25), fr); header.position.y = h + 0.15;
    this.group.add(this.l, this.r, header);
    this.w = w; this.amount = 0; this.target = 0;
  }
  update(dt, near) {
    this.target = near ? 1 : 0;
    this.amount += (this.target - this.amount) * Math.min(1, dt * 3.5);
    this.l.position.x = -this.w / 4 - this.amount * this.w * 0.46;
    this.r.position.x = this.w / 4 + this.amount * this.w * 0.46;
    if (this.collider) this.collider.on = this.amount < 0.6;
  }
}
