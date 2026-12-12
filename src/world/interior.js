// Interior construction helpers + a pooled dynamic light system that keeps
// the number of real-time lights constant (no shader recompiles) while the
// lights nearest the player are always active.
import * as THREE from 'three';
import { M, boxGeo, planeGeo, mat4, wallWithOpenings } from './kit.js';

export function floorRect(B, x0, x1, z0, z1, y, mat, texScale = 2) {
  const w = x1 - x0, d = z1 - z0;
  B.add(planeGeo(w, d, texScale), M(mat), mat4((x0 + x1) / 2, y + 0.002, (z0 + z1) / 2), { cast: false });
}
export function ceilingRect(B, x0, x1, z0, z1, y, mat = 'ceiling') {
  const w = x1 - x0, d = z1 - z0;
  const g = planeGeo(w, d, 1.2); g.rotateX(Math.PI);
  B.add(g, M(mat), mat4((x0 + x1) / 2, y, (z0 + z1) / 2), { cast: false });
  // slab above ceiling so the sun can't leak in
  B.add(boxGeo(w, 0.25, d, 4), M('concreteDark'), mat4((x0 + x1) / 2, y + 0.4, (z0 + z1) / 2), { cast: true });
}
// Grid of emissive ceiling panels; registers light anchors
export function ceilingLights(B, lights, x0, x1, z0, z1, y, { spacing = 3, mat = 'lightPanel', color = 0xfff3e2, intensity = 11, range = 11, every = 2 } = {}) {
  let i = 0;
  for (let x = x0 + spacing / 2; x < x1; x += spacing) {
    for (let z = z0 + spacing / 2; z < z1; z += spacing) {
      B.add(boxGeo(0.6, 0.03, 1.2, 1), M(mat), mat4(x, y - 0.015, z), { cast: false });
      // the point light hangs well below the panel so the ceiling itself is not over-lit
      if (i++ % every === 0) lights.anchor(x, y - 1.3, z, color, intensity * 0.55, range);
    }
  }
}
export function walls(B, reg, mat, segs, y0, h = 3.6, thick = 0.2) {
  // segs: [axis, fixed, from, to, openings]
  for (const [axis, fixed, from, to, openings] of segs) wallWithOpenings(B, reg, M(mat), axis, fixed, from, to, y0, h, thick, openings || []);
}
export function skirting(B, axis, fixed, from, to, y0, side = 1) {
  const len = to - from;
  if (axis === 'x') B.add(boxGeo(len, 0.12, 0.03, 1), M('greyPlastic'), mat4((from + to) / 2, y0 + 0.06, fixed + side * 0.115), { cast: false });
  else B.add(boxGeo(0.03, 0.12, len, 1), M('greyPlastic'), mat4(fixed + side * 0.115, y0 + 0.06, (from + to) / 2), { cast: false });
}
// handrail / bumper strip along a hospital corridor
export function handrail(B, axis, fixed, from, to, y0, side = 1) {
  const len = to - from;
  if (axis === 'x') B.add(boxGeo(len, 0.12, 0.05, 1), M('woodLight'), mat4((from + to) / 2, y0 + 0.9, fixed + side * 0.13), { cast: false });
  else B.add(boxGeo(0.05, 0.12, len, 1), M('woodLight'), mat4(fixed + side * 0.13, y0 + 0.9, (from + to) / 2), { cast: false });
}

export class LightPool {
  constructor(scene, size = 10) {
    this.anchors = [];
    this.pool = [];
    for (let i = 0; i < size; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 10, 1.6);
      l.castShadow = false;
      scene.add(l); this.pool.push(l);
    }
    this.timer = 0;
    this.global = 1;
  }
  anchor(x, y, z, color = 0xfff3e2, intensity = 14, range = 11) {
    const a = { pos: new THREE.Vector3(x, y, z), color: new THREE.Color(color), intensity, range, on: true };
    this.anchors.push(a); return a;
  }
  update(dt, p, nightFactor = 0) {
    this.timer -= dt;
    if (this.timer > 0) { this.fade(dt); return; }
    this.timer = 0.25;
    // a light belongs to the storey the viewer stands on: ceiling fittings sit up to ~3.4 m above the floor,
    // street lamps (night anchors) up to ~6 m
    const sorted = this.anchors.filter((a) => { if (!a.on || (a.night && nightFactor <= 0.4)) return false; const dy = a.pos.y - p.y; return a.night ? dy > -1 && dy < 7 : dy > -0.5 && dy < 3.7; })
      .map((a) => [a, a.pos.distanceToSquared(p)]).sort((x, y) => x[1] - y[1]);
    for (let i = 0; i < this.pool.length; i++) {
      const l = this.pool[i];
      const pair = sorted[i];
      if (pair && pair[1] < 900) {
        const a = pair[0];
        if (l.userData.anchor !== a) { l.userData.anchor = a; l.position.copy(a.pos); l.color.copy(a.color); l.distance = a.range; l.intensity = 0; }
        l.userData.target = a.intensity * this.global;
      } else { l.userData.target = 0; }
    }
    this.fade(dt);
  }
  fade(dt) {
    for (const l of this.pool) { const t = l.userData.target ?? 0; l.intensity += (t - l.intensity) * Math.min(1, dt * 6); }
  }
}
