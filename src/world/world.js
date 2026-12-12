// Assembles the whole 3D world and exposes a small API used by the game.
import * as THREE from 'three';
import { Engine } from './engine.js';
import { Batcher, WorldRegistry } from './kit.js';
import { LightPool } from './interior.js';
import { buildCity } from './city.js';
import { buildHospital, G, F2 } from './hospital.js';
import { buildApartment, F3 } from './apartment.js';
import { Character, SCRUB_COLORS, SKIN_TONES, HAIR_COLORS, randomPerson } from './character.js';
import { Player } from './player.js';

export class World {
  constructor(container, opts = {}) {
    this.engine = new Engine(container, opts.quality || 'high');
    this.scene = this.engine.scene;
    this.reg = new WorldRegistry();
    this.lights = new LightPool(this.scene, opts.lightPool || 10);
    this.audio = opts.audio;
    this.npcs = [];
    this.patients = new Map();
  }

  async build(progress = () => {}) {
    const B = new Batcher();
    const ctx = { B, reg: this.reg, lights: this.lights, scene: this.scene, engine: this.engine };
    progress(0.1, 'Paving the streets of Lakeview…');
    await tick();
    this.city = buildCity(ctx);
    progress(0.35, 'Raising Unity Teaching Hospital…');
    await tick();
    this.hospital = buildHospital(ctx);
    progress(0.6, 'Furnishing your apartment at Harmony Court…');
    await tick();
    this.apartment = buildApartment(ctx);
    progress(0.75, 'Baking geometry & lighting…');
    await tick();
    B.build(this.scene);
    progress(0.85, 'Staffing the wards…');
    await tick();
    this.spawnStaff();
    progress(0.95, 'Compiling shaders…');
    await tick();
    this.engine.renderer.compile(this.scene, this.engine.camera);
  }

  createPlayer(look) {
    const ch = new Character({
      female: look.female, skin: SKIN_TONES[look.skin ?? 3], hair: HAIR_COLORS[look.hair ?? 0], hairStyle: look.hairStyle || 'short',
      outfit: 'scrubs', outfitColor: SCRUB_COLORS[look.scrubs || 'navy'], stethoscope: true, height: look.height ?? 1, bulk: look.bulk ?? 1,
    });
    this.scene.add(ch.root);
    this.player = new Player(this.engine, this.reg, ch, this.audio);
    return this.player;
  }

  spawnStaff() {
    const H = this.hospital;
    const staff = [
      { at: new THREE.Vector3(0, G, -27.6), ry: 0, opts: { female: true, outfit: 'casual', outfitColor: 0x1f6fb2, hairStyle: 'wrap', skin: SKIN_TONES[1] }, pose: 'type', name: 'Receptionist Amaka' },
      { at: new THREE.Vector3(-3, G, -39.2), ry: 0, opts: { female: true, outfit: 'scrubs', outfitColor: SCRUB_COLORS.teal, hairStyle: 'bun', skin: SKIN_TONES[4] }, pose: 'type', name: 'Charge Nurse Grace' },
      { at: new THREE.Vector3(3, G, -39.2), ry: 0, opts: { female: false, outfit: 'scrubs', outfitColor: SCRUB_COLORS.royal, hairStyle: 'short', skin: SKIN_TONES[6] }, pose: 'type', name: 'Nurse Daniel' },
      { at: new THREE.Vector3(13, G, -41.1), ry: 0, opts: { female: false, outfit: 'scrubs', outfitColor: SCRUB_COLORS.wine, hairStyle: 'buzz', skin: SKIN_TONES[2] }, pose: 'type', name: 'ICU Nurse Tunde' },
      { at: new THREE.Vector3(28, G, -29.4), ry: 0, opts: { female: true, outfit: 'scrubs', outfitColor: SCRUB_COLORS.green, hairStyle: 'braids', skin: SKIN_TONES[0] }, pose: 'type', name: 'Triage Nurse Ife' },
      { at: new THREE.Vector3(0, F2, -39.2), ry: 0, opts: { female: true, outfit: 'scrubs', outfitColor: 0xb0507a, hairStyle: 'bun', skin: SKIN_TONES[3] }, pose: 'type', name: 'Midwife Ngozi' },
    ];
    for (const s of staff) {
      const c = new Character({ ...s.opts, badge: true });
      c.root.position.copy(s.at); c.root.rotation.y = s.ry; c.setPose(s.pose);
      this.scene.add(c.root); this.npcs.push({ ch: c, static: true, name: s.name });
    }
    // exam hall: fellow candidates (men and women alike) sitting promotion
    // exams at the terminals — two desks stay free for the player
    const cands = [
      { c: 0, r: 0, opts: { female: false, outfitColor: SCRUB_COLORS.royal, hairStyle: 'short', skin: SKIN_TONES[5] }, name: 'Candidate Emeka (Staff Nurse)' },
      { c: 1, r: 0, opts: { female: true, outfitColor: SCRUB_COLORS.wine, hairStyle: 'braids', skin: SKIN_TONES[4] }, name: 'Candidate Chioma (Nursing Officer)' },
      { c: 0, r: 2, opts: { female: true, outfitColor: SCRUB_COLORS.ceil, hairStyle: 'long', skin: SKIN_TONES[1], glasses: true }, name: 'Candidate Priya (Staff Nurse)' },
      { c: 1, r: 1, opts: { female: false, outfitColor: SCRUB_COLORS.green, hairStyle: 'buzz', skin: SKIN_TONES[2] }, name: 'Candidate James (Senior Staff Nurse)' },
    ];
    for (const k of cands) {
      const x = 23.2 + k.c * 5.4, z = -53 + k.r * 4.6;
      const c = new Character({ outfit: 'scrubs', ...k.opts, badge: true });
      c.root.position.set(x, G, z + 0.72); c.root.rotation.y = Math.PI; c.setPose('type');
      this.scene.add(c.root); this.npcs.push({ ch: c, static: true, name: k.name });
    }
    { // clinical educator demonstrating on the simulation manikin
      const c = new Character({ female: true, outfit: 'scrubs', outfitColor: SCRUB_COLORS.navy, hairStyle: 'wrap', skin: SKIN_TONES[3], stethoscope: true, badge: true });
      c.root.position.set(24.95, G, -59.1); c.root.rotation.y = Math.PI / 2; c.setPose('procedure');
      this.scene.add(c.root); this.npcs.push({ ch: c, static: true, name: 'Clinical Educator Folake' });
    }
    { // the simulation manikin itself (vinyl skin, no hair) lying on the skills bed
      const slot = H.beds.find((b) => b.isManikin);
      if (slot) this.placePatient(slot, { female: false, skin: 0xd9c2ad, hair: 0x000000, hairStyle: 'bald', height: 1, bulk: 1 });
    }
    // walking doctors & nurses on patrol routes
    const routes = [
      { pts: [[-28, -33], [28, -33]], opts: { outfit: 'coat', female: false, stethoscope: true, hairStyle: 'short', skin: SKIN_TONES[1], glasses: true }, name: 'Dr. Okafor (Consultant Physician)' },
      { pts: [[-25, -48], [-12, -48], [-12, -55], [-25, -55]], opts: { outfit: 'scrubs', outfitColor: SCRUB_COLORS.ceil, female: true, hairStyle: 'long', skin: SKIN_TONES[5] }, name: 'Nurse Sarah' },
      { pts: [[8, -45], [18, -45], [18, -52], [8, -52]], opts: { outfit: 'coat', female: true, hairStyle: 'bun', skin: SKIN_TONES[2], stethoscope: true }, name: 'Dr. Adeyemi (Intensivist)' },
      { pts: [[12, -26], [30, -26]], opts: { outfit: 'scrubs', outfitColor: SCRUB_COLORS.green, female: false, hairStyle: 'bald', skin: SKIN_TONES[0], cap: true }, name: 'ER Physician Dr. Musa' },
      { pts: [[-8, -21], [8, -21], [8, -24], [-8, -24]], opts: { outfit: 'casual', outfitColor: 0x7d3c98, female: true, hairStyle: 'afro', skin: SKIN_TONES[1] }, name: 'Visitor' },
      { pts: [[26, -54.5], [26, -42.5]], opts: { outfit: 'scrubs', outfitColor: SCRUB_COLORS.teal, female: false, hairStyle: 'short', skin: SKIN_TONES[0], glasses: true }, name: 'Exam Invigilator Mr. Bello (Nurse Educator)' },
      { pts: [[-28, -33], [28, -33]], y: F2, opts: { outfit: 'scrubs', outfitColor: 0xb0507a, female: true, hairStyle: 'wrap', skin: SKIN_TONES[2] }, name: 'Midwife Halima' },
    ];
    for (const r of routes) {
      const c = new Character({ ...r.opts, badge: true });
      const y = r.y ?? G;
      const pts = r.pts.map(([x, z]) => new THREE.Vector3(x, y, z));
      c.root.position.copy(pts[0]); c.setPose('walk');
      this.scene.add(c.root);
      this.npcs.push({ ch: c, pts, i: 1, wait: 0, name: r.name });
    }
  }

  updateNPCs(dt) {
    const pp = this.player?.position;
    for (const n of this.npcs) {
      const d = pp ? n.ch.root.position.distanceTo(pp) : 0;
      if (d > 45) { n.ch.root.visible = false; continue; }
      n.ch.root.visible = true;
      if (n.static) {
        if (pp && d < 3.5) { // turn head toward player
          const dx = pp.x - n.ch.root.position.x, dz = pp.z - n.ch.root.position.z;
          let a = Math.atan2(dx, dz) - n.ch.root.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a));
          n.ch.lookYaw = THREE.MathUtils.clamp(a, -1, 1);
        } else n.ch.lookYaw = 0;
        n.ch.update(dt, 0); continue;
      }
      if (n.wait > 0) { n.wait -= dt; n.ch.setPose('idle'); n.ch.update(dt, 0); continue; }
      const tgt = n.pts[n.i];
      const p = n.ch.root.position;
      const dx = tgt.x - p.x, dz = tgt.z - p.z, dist = Math.hypot(dx, dz);
      // pause politely if player blocks the way
      if (pp && pp.distanceTo(p) < 1.0) { n.ch.setPose('idle'); n.ch.update(dt, 0); continue; }
      if (dist < 0.2) { n.i = (n.i + 1) % n.pts.length; n.wait = 1 + Math.random() * 3; continue; }
      const sp = 1.3;
      p.x += dx / dist * sp * dt; p.z += dz / dist * sp * dt;
      let a = Math.atan2(dx, dz) - n.ch.root.rotation.y; a = Math.atan2(Math.sin(a), Math.cos(a));
      n.ch.root.rotation.y += a * Math.min(1, dt * 8);
      n.ch.setPose('walk'); n.ch.update(dt, sp);
    }
  }

  // Place a patient character on a bed slot
  placePatient(slot, look) {
    this.removePatient(slot);
    const ch = new Character({ ...look, outfit: 'gown', badge: false, stethoscope: false, height: slot.cot ? 0.48 : (look.height ?? 1) });
    const root = ch.root;
    ch.setPose('lie');
    for (let i = 0; i < 30; i++) ch.update(0.05, 0);
    const holder = new THREE.Group();
    holder.add(root);
    root.rotation.x = -Math.PI / 2;
    if (slot.cot) { root.position.set(0, 0.92, 0.25); }
    else if (slot.stretcher) { root.position.set(0, 0.95, 0.86); }
    else { root.position.set(0, 0.86, 0.85); root.rotation.x = -Math.PI / 2 + 0.08; }
    holder.position.copy(slot.pos); holder.rotation.y = slot.ry;
    this.scene.add(holder);
    slot.patient = { ch, holder };
    return ch;
  }
  removePatient(slot) {
    if (slot.patient) { this.scene.remove(slot.patient.holder); slot.patient = null; }
  }

  zoneAt(p) { return this.reg.zoneAt(p); }
}

const tick = () => new Promise((r) => setTimeout(r, 0));
export { G, F2, F3 };
