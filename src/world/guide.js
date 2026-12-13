// Guidance: where to go next. A 3D arrow at the player's feet and a light
// beacon over the destination; the HUD shows a compass arrow, the place and
// the distance. Destinations on another floor or in another building are
// routed through the right door or elevator first.
import * as THREE from 'three';

export class Guide {
  constructor(scene) {
    const mat = new THREE.MeshBasicMaterial({ color: 0x2bd3c0, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide, fog: false });
    // flat chevron arrow lying on the floor, pointing along +z
    const sh = new THREE.Shape();
    sh.moveTo(0, 0.55); sh.lineTo(0.38, 0.05); sh.lineTo(0.15, 0.05); sh.lineTo(0.15, -0.35); sh.lineTo(-0.15, -0.35); sh.lineTo(-0.15, 0.05); sh.lineTo(-0.38, 0.05); sh.closePath();
    const geo = new THREE.ShapeGeometry(sh); geo.rotateX(-Math.PI / 2); geo.scale(1.3, 1, -1.3);
    this.arrow = new THREE.Mesh(geo, mat); this.arrow.renderOrder = 999; this.arrow.frustumCulled = false;
    // destination beacon: a soft column of light with a bobbing marker
    const bm = new THREE.MeshBasicMaterial({ color: 0x2bd3c0, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, fog: false });
    this.beacon = new THREE.Group();
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 6, 20, 1, true), bm); col.position.y = 3; this.beacon.add(col);
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.45, 0.7, 32), new THREE.MeshBasicMaterial({ color: 0x2bd3c0, transparent: true, opacity: 0.7, depthWrite: false, side: THREE.DoubleSide, fog: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; this.beacon.add(ring); this.ring = ring;
    const pin = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 16), new THREE.MeshBasicMaterial({ color: 0x7dffe9, fog: false })); pin.rotation.x = Math.PI; pin.position.y = 2.4; this.beacon.add(pin); this.pin = pin;
    scene.add(this.arrow, this.beacon);
    this.t = 0; this.show(false);
  }
  show(v) { this.arrow.visible = v; this.beacon.visible = v; }
  /** step = { pos: Vector3, final: bool } */
  update(dt, player, step) {
    this.t += dt;
    if (!step) return this.show(false);
    const p = player.position; const d = Math.hypot(step.pos.x - p.x, step.pos.z - p.z);
    this.beacon.visible = true; this.beacon.position.copy(step.pos);
    this.pin.position.y = 2.3 + Math.sin(this.t * 3) * 0.18; this.pin.rotation.y += dt * 2;
    this.ring.scale.setScalar(1 + (this.t * 0.8 % 1) * 0.6); this.ring.material.opacity = 0.7 * (1 - (this.t * 0.8 % 1));
    // the floor arrow hides once you are there (the action prompt takes over)
    this.arrow.visible = d > 2.2;
    const a = Math.atan2(step.pos.x - p.x, step.pos.z - p.z);
    const lead = 1.7 + Math.sin(this.t * 4) * 0.15;
    this.arrow.position.set(p.x + Math.sin(a) * lead, p.y + 0.1, p.z + Math.cos(a) * lead);
    this.arrow.rotation.y = a;
  }
}
