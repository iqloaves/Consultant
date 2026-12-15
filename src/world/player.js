// Third-person controller: pointer-lock mouse look, WASD/arrow movement,
// sprint, collision against the world registry, smart camera that avoids
// walls and ceilings, cinematic camera focus for encounters, touch joystick.
import * as THREE from 'three';
import { pointXY, viewW, viewH } from '../core/viewport.js';
import { heightAt } from './city.js';

export class Player {
  constructor(engine, reg, character, audio) {
    this.engine = engine; this.reg = reg; this.char = character; this.audio = audio;
    this.position = character.root.position;
    this.yaw = Math.PI; this.pitch = 0.22; this.dist = 4.2;
    // drone camera: always looks down from above; height in metres (wheel / pinch zoom)
    this.droneH = 15;
    this.camYaw = Math.PI;
    this.keys = {}; this.enabled = true; this.radius = 0.28;
    this.vel = new THREE.Vector3();
    this.floorY = 0.12; this.indoor = false;
    this.focus = null; // {pos, look}
    this.stepT = 0;
    this.camPos = new THREE.Vector3(); this.camLook = new THREE.Vector3();
    this.joy = { x: 0, y: 0 };
    const dom = engine.renderer.domElement;
    addEventListener('keydown', (e) => {
      this.keys[e.code] = true;
      // movement keys while walking is paused (and nothing is being typed or answered): say why
      if (!e.repeat && (!this.enabled || this.focus) && /^(KeyW|KeyS|Arrow(Up|Down|Left|Right))$/.test(e.code) && !e.target.closest?.('input,textarea') && !document.body.classList.contains('in-enc')) this.onBlocked?.();
    });
    addEventListener('keyup', (e) => { this.keys[e.code] = false; });
    addEventListener('blur', () => { this.keys = {}; });
    dom.addEventListener('click', () => { if (this.enabled && !this.focus && !matchMedia('(pointer: coarse)').matches) dom.requestPointerLock?.(); });
    addEventListener('mousemove', (e) => {
      if (document.pointerLockElement === dom && this.enabled) {
        this.camYaw -= e.movementX * 0.0025 * (this.sensitivity || 1);
        this.pitch = THREE.MathUtils.clamp(this.pitch + e.movementY * 0.002 * (this.sensitivity || 1), -0.35, 1.1);
      } else if (this.dragging) {
        this.camYaw -= (e.clientX - this.dragX) * 0.005; this.pitch = THREE.MathUtils.clamp(this.pitch + (e.clientY - this.dragY) * 0.004, -0.35, 1.1);
        this.dragX = e.clientX; this.dragY = e.clientY;
      }
    });
    dom.addEventListener('mousedown', (e) => { if (e.button === 2) { this.dragging = true; this.dragX = e.clientX; this.dragY = e.clientY; } });
    addEventListener('mouseup', () => { this.dragging = false; });
    dom.addEventListener('contextmenu', (e) => e.preventDefault());
    dom.addEventListener('wheel', (e) => { this.droneH = THREE.MathUtils.clamp(this.droneH + e.deltaY * 0.01, 9, 30); }, { passive: true });
    this.setupTouch(dom);
  }

  setupTouch(dom) {
    // Floating joystick: put your thumb down anywhere on the left part of the
    // screen and the stick appears under it; push to walk, push fully to run.
    // The right part of the screen turns the camera.
    let stickId = null, lookId = null, sx = 0, sy = 0, lx = 0, ly = 0;
    const R = 46; // pixels for full deflection
    dom.style.touchAction = 'none';
    const draw = () => this.onJoy?.(stickId === null ? null : { x: sx, y: sy }, this.joy);
    dom.addEventListener('touchstart', (e) => {
      if (!this.enabled || this.focus) this.onBlocked?.();
      for (const t0 of e.changedTouches) { const p = pointXY(t0);
        if (p.x < viewW() * 0.45 && stickId === null) { stickId = t0.identifier; sx = p.x; sy = p.y; this.joy.x = this.joy.y = 0; draw(); }
        else if (lookId === null) { lookId = t0.identifier; lx = p.x; ly = p.y; }
      }
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    dom.addEventListener('touchmove', (e) => {
      for (const t0 of e.changedTouches) { const p = pointXY(t0);
        if (t0.identifier === stickId) {
          let dx = (p.x - sx) / R, dy = (p.y - sy) / R; const m = Math.hypot(dx, dy);
          if (m > 1) { // drag the base along so the stick never "runs out"
            sx += (dx / m) * (m - 1) * R; sy += (dy / m) * (m - 1) * R; dx /= m; dy /= m;
          }
          const dead = m < 0.12 ? 0 : 1; this.joy.x = dx * dead; this.joy.y = dy * dead; draw();
        }
        // right side: drag sideways to turn the view, up/down to zoom the drone
        if (t0.identifier === lookId) { this.camYaw -= (p.x - lx) * 0.006; this.droneH = THREE.MathUtils.clamp(this.droneH + (p.y - ly) * 0.04, 9, 30); lx = p.x; ly = p.y; }
      }
      if (e.cancelable) e.preventDefault();
    }, { passive: false });
    const end = (e) => { for (const t0 of e.changedTouches) { if (t0.identifier === stickId) { stickId = null; this.joy.x = this.joy.y = 0; draw(); } if (t0.identifier === lookId) lookId = null; } };
    dom.addEventListener('touchend', end); dom.addEventListener('touchcancel', end);
  }

  teleport(p, yaw) {
    this.position.copy(p); this.floorY = p.y;
    if (yaw !== undefined) { this.yaw = yaw; this.camYaw = yaw; this.char.root.rotation.y = yaw; }
    this.snapCamera = true;
  }

  collide(nx, nz) {
    const r = this.radius, y = this.position.y;
    const extra = this.extraColliders?.() || [];
    for (const list of [this.reg.colliders, extra]) for (const c of list) {
      if (!c.on || y + 1.6 < c.y0 || y + 0.2 > c.y1) continue;
      const cx = THREE.MathUtils.clamp(nx, c.minX, c.maxX), cz = THREE.MathUtils.clamp(nz, c.minZ, c.maxZ);
      const dx = nx - cx, dz = nz - cz, d2 = dx * dx + dz * dz;
      if (d2 < r * r) {
        if (d2 > 1e-8) { const d = Math.sqrt(d2); nx = cx + dx / d * r; nz = cz + dz / d * r; }
        else { // centre inside box: push out along smallest axis
          const pens = [[nx - c.minX + r, -1, 0], [c.maxX - nx + r, 1, 0], [nz - c.minZ + r, 0, -1], [c.maxZ - nz + r, 0, 1]].sort((a, b) => a[0] - b[0]);
          nx += pens[0][1] * pens[0][0]; nz += pens[0][2] * pens[0][0];
        }
      }
    }
    return [nx, nz];
  }

  update(dt) {
    const ch = this.char;
    let mx = 0, mz = 0;
    if (this.enabled && !this.focus) {
      const k = this.keys;
      if (k.KeyW || k.ArrowUp) mz += 1; if (k.KeyS || k.ArrowDown) mz -= 1;
      if (k.KeyA || k.ArrowLeft) mx += 1; if (k.KeyD || k.ArrowRight) mx -= 1;
      mx -= this.joy.x; mz -= this.joy.y;
    }
    const len = Math.hypot(mx, mz);
    const run = ((this.keys.ShiftLeft || this.keys.ShiftRight) && len > 0) || Math.hypot(this.joy.x, this.joy.y) > 0.92;
    const speed = run ? 6.2 : 2.6;
    if (len > 0.05) {
      mx /= Math.max(1, len); mz /= Math.max(1, len);
      const fwd = new THREE.Vector3(Math.sin(this.camYaw), 0, Math.cos(this.camYaw));
      const right = new THREE.Vector3(fwd.z, 0, -fwd.x);
      const dir = fwd.multiplyScalar(mz).add(right.multiplyScalar(mx));
      const tv = dir.multiplyScalar(speed);
      this.vel.lerp(tv, Math.min(1, dt * 10));
      const targetYaw = Math.atan2(this.vel.x, this.vel.z);
      let dy = targetYaw - this.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
      this.yaw += dy * Math.min(1, dt * 12);
    } else this.vel.multiplyScalar(Math.max(0, 1 - dt * 12));
    const v = this.vel.length();
    if (v > 0.05) {
      // move in small sub-steps so fast movement (or a slow frame) can never
      // carry the nurse through a thin wall, a door or a car
      const n = Math.min(12, Math.ceil((v * dt) / 0.08));
      for (let i = 0; i < n; i++) {
        const [nx, nz] = this.collide(this.position.x + (this.vel.x * dt) / n, this.position.z + (this.vel.z * dt) / n);
        this.position.x = nx; this.position.z = nz;
      }
      ch.setPose(run && v > 3.5 ? 'run' : 'walk');
      this.stepT += dt * v;
      if (this.stepT > (run ? 1.35 : 0.85)) { this.stepT = 0; this.audio?.step(this.indoor); }
    } else if (ch.pose === 'walk' || ch.pose === 'run') ch.setPose('idle');
    // ground height (outdoors follows sidewalk/road)
    if (!this.indoor && this.position.y < 1.5) {
      const h = heightAt(this.position.x, this.position.z);
      this.position.y += (h - this.position.y) * Math.min(1, dt * 12);
    }
    ch.root.rotation.y = this.yaw;
    ch.update(dt, v);
    this.updateCamera(dt);
  }

  updateCamera(dt) {
    const cam = this.engine.camera;
    let pos, look;
    if (this.drone !== false) {
      // Drone view: always from the top, fairly far up, tilted only slightly so
      // "up" on screen is the way the nurse walks. Indoors, everything above
      // head height on this storey is cut away (walls, ceilings, upper floors)
      // so the rooms read like a plan; outdoors the tops of tall buildings are cut.
      const f = this.focus;
      look = f ? f.look.clone() : new THREE.Vector3(this.position.x, this.position.y + 0.9, this.position.z);
      const H = f ? 7.5 : this.droneH * (this.indoor ? 0.9 : 1.15);
      const back = H * 0.2; // ~79° from horizontal
      const yaw = f ? Math.atan2(f.look.x - f.pos.x, f.look.z - f.pos.z) : this.camYaw;
      pos = new THREE.Vector3(look.x - Math.sin(yaw) * back, look.y + H, look.z - Math.cos(yaw) * back);
      const cut = this.indoor || f ? this.position.y + 2.7 : this.position.y + 14;
      if (!this._clip) { this._clip = new THREE.Plane(new THREE.Vector3(0, -1, 0), cut); this.engine.renderer.clippingPlanes = [this._clip]; }
      this._clip.constant += (cut - this._clip.constant) * (this.snapCamera ? 1 : Math.min(1, dt * 6));
    } else if (this.focus) {
      pos = this.focus.pos; look = this.focus.look;
    } else {
      look = new THREE.Vector3(this.position.x, this.position.y + 1.55, this.position.z);
      const d = this.indoor ? Math.min(this.dist, 3.4) : this.dist;
      const dir = new THREE.Vector3(-Math.sin(this.camYaw) * Math.cos(this.pitch), Math.sin(this.pitch), -Math.cos(this.camYaw) * Math.cos(this.pitch));
      // camera collision: march outwards
      let free = d;
      for (let s = 0.3; s <= d; s += 0.15) {
        const p = look.clone().addScaledVector(dir, s);
        if (this.pointBlocked(p)) { free = Math.max(0.35, s - 0.25); break; }
      }
      pos = look.clone().addScaledVector(dir, free);
      if (this.indoor) pos.y = Math.min(pos.y, this.floorY + 3.25);
      pos.y = Math.max(pos.y, this.position.y + 0.3);
      // shoulder offset
      const right = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));
      pos.addScaledVector(right, -0.35 * Math.min(1, free / 2)); look.addScaledVector(right, -0.35 * Math.min(1, free / 2));
    }
    const k = this.snapCamera ? 1 : Math.min(1, dt * (this.focus ? 3 : 14));
    this.camPos.lerp(pos, k); this.camLook.lerp(look, k);
    this.snapCamera = false;
    cam.position.copy(this.camPos); cam.lookAt(this.camLook);
    // during encounters a side panel covers the right of the screen: shift the
    // projection so the framed bedside sits in the visible area
    const W = viewW(), Hh = viewH();
    const target = this.focus && W > 820 ? Math.min(560, W) / 2 : 0;
    this.viewShift = (this.viewShift || 0) + (target - (this.viewShift || 0)) * Math.min(1, dt * 4);
    if (Math.abs(this.viewShift) > 0.5) cam.setViewOffset(W, Hh, this.viewShift, 0, W, Hh);
    else if (cam.view?.enabled) { this.viewShift = 0; cam.clearViewOffset(); }
  }

  pointBlocked(p) {
    for (const c of this.reg.colliders) {
      if (!c.on) continue;
      if (p.x > c.minX - 0.12 && p.x < c.maxX + 0.12 && p.z > c.minZ - 0.12 && p.z < c.maxZ + 0.12 && p.y > c.y0 && p.y < c.y1) return true;
    }
    return false;
  }
}
