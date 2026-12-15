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

const _cv = new THREE.Vector3();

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
    const T = {}; let t0 = performance.now(); const lap = (k) => { const t = performance.now(); T[k] = Math.round(t - t0); t0 = t; };
    const B = new Batcher();
    const ctx = { B, reg: this.reg, lights: this.lights, scene: this.scene, engine: this.engine };
    progress(0.1, 'Paving the streets of Lakeview…');
    await tick();
    this.city = buildCity(ctx); lap('city');
    progress(0.35, 'Raising Unity Teaching Hospital…');
    await tick();
    this.hospital = buildHospital(ctx); lap('hospital');
    progress(0.6, 'Furnishing your apartment at Harmony Court…');
    await tick();
    this.apartment = buildApartment(ctx); lap('apartment');
    progress(0.75, 'Baking geometry & lighting…');
    await tick();
    B.build(this.scene); lap('batch');
    progress(0.85, 'Staffing the wards…');
    await tick();
    this.spawnStaff();
    this.spawnMDT(); lap('staff');
    progress(0.95, 'Compiling shaders…');
    await tick();
    await (this.engine.renderer.compileAsync?.(this.scene, this.engine.camera) ?? this.engine.renderer.compile(this.scene, this.engine.camera)); lap('compile');
    this.buildTimes = T;
  }

  createPlayer(look) {
    const ch = new Character({
      female: look.female, skin: SKIN_TONES[look.skin ?? 3], hair: HAIR_COLORS[look.hair ?? 0], hairStyle: look.hairStyle || 'short',
      outfit: 'scrubs', outfitColor: SCRUB_COLORS[look.scrubs || 'navy'], stethoscope: true, height: look.height ?? 1, bulk: look.bulk ?? 1,
    });
    this.scene.add(ch.root);
    this.player = new Player(this.engine, this.reg, ch, this.audio);
    this.player.extraColliders = () => (this.player.indoor ? null : this.city?.carBoxes?.());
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

  // Multidisciplinary team on scene: therapists, pharmacists, doctors,
  // scientists, support staff and visitors. Each can be spoken to (id 'mdt')
  // for a short discipline-specific drill. Men and women in every role.
  spawnMDT() {
    const H = this.hospital;
    const bed = (id) => H.beds.find((b) => b.id === id);
    const foot = (id, dx = 0) => { const b = bed(id); const p = b.pos.clone().addScaledVector(b.fwd, 1.5); p.x += dx; return { at: p, ry: b.ry + Math.PI, y: b.y }; };
    const CASUAL = (c, o = {}) => ({ outfit: 'casual', outfitColor: c, ...o });
    const roster = [
      { ...foot('W2'), role: 'Physiotherapist', name: 'Physiotherapist Kemi', icon: '🦵', opts: CASUAL(0x00897b, { female: true, hairStyle: 'braids', skin: SKIN_TONES[5], pants: 0x263238 }), pose: 'talk', re: /position|mobil|falls?\b|ambulat|transfer|range of motion|chest physio|exercise/i, about: 'Restores movement and breathing function — mobilisation, chest physiotherapy, falls prevention and walking aids.', line: 'I’m getting Mrs. Adeyemi up with a frame after her hip replacement. Positioning and early mobilisation prevent pneumonia, clots and pressure injury.' },
      { ...foot('W4'), role: 'Dietitian', name: 'Dietitian Arjun', icon: '🥗', opts: CASUAL(0x5c6bc0, { hairStyle: 'short', skin: SKIN_TONES[2], glasses: true }), pose: 'talk', re: /nutrition|feed|diet|refeeding|vitamin|malnutrition|parenteral|enteral|weight loss|BMI/i, about: 'Assesses nutritional status and plans oral, enteral and parenteral nutrition.', line: 'This patient has lost 8% of his weight. We’ll start supplements — and watch phosphate closely for refeeding syndrome.' },
      { ...foot('W5'), role: 'Diabetes Specialist Nurse', name: 'Diabetes Specialist Nurse Hope', icon: '🩸', opts: { outfit: 'scrubs', outfitColor: 0x1565c0, female: true, hairStyle: 'afro', skin: SKIN_TONES[6] }, pose: 'talk', re: /diabet|insulin|glucose|HbA1c|hypoglyc|ketoacid|ketone/i, about: 'Supports insulin management, hypoglycaemia prevention, sick-day rules and education.', line: 'Never stop basal insulin in type 1 diabetes — not even when nil by mouth.' },
      { ...foot('W7'), role: 'Speech & Language Therapist', name: 'Speech & Language Therapist Leah', icon: '🗣️', opts: CASUAL(0xad1457, { female: true, hairStyle: 'long', skin: SKIN_TONES[0] }), pose: 'talk', re: /swallow|aphasia|dysphagia|aspiration|communication|dysarthria/i, about: 'Assesses swallowing and communication after stroke, head injury and neurological disease.', line: 'He failed his swallow screen — keep him nil by mouth until I’ve assessed him, and sit him upright for mouth care.' },
      { ...foot('W9'), role: 'Junior Doctor', name: 'Dr. Sipho (Foundation Doctor)', icon: '🩺', opts: { outfit: 'coat', female: false, hairStyle: 'buzz', skin: SKIN_TONES[6], stethoscope: true }, pose: 'talk', cats: ['Clinical Reasoning & Diagnosis', 'Laboratory & ABG Interpretation'], about: 'Clerks admissions, reviews unwell patients and prescribes — and relies on good nursing escalation.', line: 'Thanks for the SBAR. Talk me through those bloods — what do you think is going on?' },
      { at: new THREE.Vector3(4.55, G, -52.6), ry: Math.PI / 2, y: G, role: 'Ward Pharmacist', name: 'Pharmacist Kofi', icon: '💊', opts: { outfit: 'coat', female: false, hairStyle: 'short', skin: SKIN_TONES[4], glasses: true }, pose: 'reach', cats: ['Medication & Clinical Error Correction', 'Pharmacology'], about: 'Reviews prescriptions for errors, interactions, renal dosing and monitoring; advises on formulations.', line: 'I’ve flagged two prescriptions today — a trailing zero and a daily methotrexate. Can you spot errors like these?' },
      { at: new THREE.Vector3(2.2, G, -36.7), ry: Math.PI, y: G, role: 'Social Worker', name: 'Social Worker Esther', icon: '🤝', opts: CASUAL(0x6d4c41, { female: true, hairStyle: 'wrap', skin: SKIN_TONES[3], longSleeve: true }), pose: 'talk', cats: ['Ethics, Law & Professional Practice', 'Community & Public Health'], about: 'Plans safe discharge, safeguarding, carers’ support and access to community services.', line: 'I need your nursing assessment for the safeguarding referral and the discharge plan.' },
      { ...foot('ICU1'), role: 'ICU Consultant Anaesthetist', name: 'Dr. Mei (Consultant Anaesthetist)', icon: '😷', opts: { outfit: 'scrubs', outfitColor: 0x2e7d32, female: true, hairStyle: 'bun', skin: SKIN_TONES[1], cap: true }, pose: 'procedure', re: /ABG|arrest|ventilat|airway|sepsis|shock|resus|lactate|PaCO2|intubat/i, about: 'Leads airway, ventilation and critical-care resuscitation.', line: 'Look at this gas with me — is it respiratory or metabolic, and is it compensated?' },
      { ...foot('ICU3'), role: 'Critical Care Physiotherapist', name: 'Physiotherapist Felix', icon: '🫁', opts: CASUAL(0x00897b, { hairStyle: 'short', skin: SKIN_TONES[0], pants: 0x263238 }), pose: 'procedure', re: /secretion|airway clearance|prone|position|chest|suction|cough/i, about: 'Clears secretions, optimises ventilation and starts early rehabilitation in ICU.', line: 'I’ll check his position and suction before starting chest physio. Positioning is half the battle.' },
      { ...foot('ER1', 0.5), role: 'Radiographer', name: 'Radiographer Rosa', icon: '🩻', opts: { outfit: 'scrubs', outfitColor: 0x283593, female: true, hairStyle: 'long', skin: SKIN_TONES[2] }, pose: 'talk', re: /MRI|X-ray|CT\b|imaging|contrast|scan|radiograph|ultrasound/i, about: 'Performs X-ray, CT and MRI safely — screening for pregnancy, implants and contrast reactions.', line: 'Before the MRI: does she have a pacemaker or any metal fragments? I need the safety checklist.' },
      { ...foot('ER3', 0.5), role: 'Paramedic', name: 'Paramedic Jide', icon: '🚑', opts: CASUAL(0x1b5e20, { hairStyle: 'buzz', skin: SKIN_TONES[5], pants: 0x1b5e20, longSleeve: true }), pose: 'talk', cats: ['Emergencies & Resuscitation'], about: 'Delivers pre-hospital emergency care and hands over to the emergency department.', line: 'Handover: 54-year-old, collapsed, ROSC after two shocks. Ready for the details?' },
      { at: new THREE.Vector3(29.8, G, -27.3), ry: Math.PI - 0.6, y: G, role: 'Mental Health Liaison Nurse', name: 'Mental Health Liaison Nurse Omar', icon: '🧠', opts: { outfit: 'casual', outfitColor: 0x455a64, female: false, hairStyle: 'short', skin: SKIN_TONES[4], longSleeve: true }, pose: 'idle', cats: ['Mental Health'], about: 'Assesses self-harm, suicide risk, capacity and acute mental illness in the emergency department.', line: 'Ask directly about suicidal thoughts — it does not put the idea in someone’s head.' },
      { at: new THREE.Vector3(-26.9, G, -22), ry: Math.PI / 2, y: G, role: 'Occupational Therapist', name: 'Occupational Therapist Siobhan', icon: '🧩', opts: CASUAL(0x8e24aa, { female: true, hairStyle: 'bun', skin: SKIN_TONES[0] }), pose: 'sit', re: /self-care|bathing|dressing|discharge|independen|daily living|cognit|memory/i, about: 'Restores independence in daily activities and adapts homes for safe discharge.', line: 'Coffee break — then a kitchen assessment before Mr. Brown goes home.' },
      { at: new THREE.Vector3(-25.1, G, -22), ry: -Math.PI / 2, y: G, role: 'Clinical Coder', name: 'Clinical Coder Ben', icon: '🏷️', opts: CASUAL(0x37474f, { hairStyle: 'short', skin: SKIN_TONES[2], glasses: true, longSleeve: true }), pose: 'sit', cats: ['Clinical Coding & Terminology', 'Nursing Diagnosis & Care Planning'], about: 'Translates documentation into ICD-11 codes; clinical terminologies like SNOMED CT feed the record.', line: 'If it’s not documented, I can’t code it — pressure ulcers and falls included.' },
      { ...foot('LD1'), role: 'Obstetrician', name: 'Dr. Hassan (Obstetrician)', icon: '🤰', opts: { outfit: 'coat', female: false, hairStyle: 'short', skin: SKIN_TONES[5], stethoscope: true }, pose: 'talk', cats: ['Maternal & Newborn'], about: 'Manages high-risk pregnancy, labour complications and operative birth.', line: 'Her BP is 162/110 with proteinuria — magnesium sulfate is ready. What are you monitoring?' },
      { ...foot('LD2'), role: 'Obstetric Anaesthetist', name: 'Dr. Chen (Obstetric Anaesthetist)', icon: '💉', opts: { outfit: 'scrubs', outfitColor: 0x2e7d32, female: false, hairStyle: 'short', skin: SKIN_TONES[1], cap: true }, pose: 'procedure', re: /epidural|labour|anaesth|caesarean|spinal|Entonox/i, about: 'Provides labour analgesia and anaesthesia for operative birth.', line: 'When was her last dose of LMWH? I need that before siting an epidural.' },
      { at: new THREE.Vector3(21.3, F2, -58.7), ry: Math.PI, y: F2, role: 'Paediatrician', name: 'Dr. Zainab (Paediatrician)', icon: '🧸', opts: { outfit: 'coat', female: true, hairStyle: 'wrap', skin: SKIN_TONES[4], stethoscope: true }, pose: 'talk', cats: ['Paediatrics'], about: 'Cares for sick children, from neonates to adolescents.', line: 'Weight-based dosing, every time. What’s this toddler’s maintenance fluid rate?' },
    ];
    const walkers = [
      { pts: [[-28, -42], [-12, -42], [-12, -56], [-28, -56]], role: 'Phlebotomist', name: 'Phlebotomist Wei', icon: '🧪', opts: { outfit: 'scrubs', outfitColor: 0x78909c, female: false, hairStyle: 'short', skin: SKIN_TONES[1] }, cats: ['Laboratory & ABG Interpretation'], about: 'Takes blood samples safely and labels them at the bedside.', line: 'Label at the bedside, never in batches. What do these results mean for the patient?' },
      { pts: [[-26, -40.5], [-11, -40.5]], role: 'Healthcare Assistant', name: 'Healthcare Assistant Bisi', icon: '🧺', opts: { outfit: 'scrubs', outfitColor: 0x8e24aa, female: true, hairStyle: 'braids', skin: SKIN_TONES[6] }, cats: ['Fundamentals & Safety', 'Leadership, Delegation & Prioritisation'], about: 'Provides personal care and routine observations under the delegation of registered nurses.', line: 'Bed 3’s NEWS just went up to 5 — I told you straight away. What should we do?' },
      { pts: [[-30, -32.5], [30, -32.5]], role: 'Porter', name: 'Porter Segun', icon: '🛏️', opts: CASUAL(0x1e3a5f, { hairStyle: 'bald', skin: SKIN_TONES[5], longSleeve: true }), re: /handling|transfer|hoist|slide sheet|falls?\b|spinal/i, about: 'Moves patients, equipment and samples safely around the hospital.', line: 'Slide sheet and four people for this transfer — no dragging under the arms.' },
      { pts: [[-27, -58], [-27, -40], [-20, -40], [-20, -58]], role: 'Housekeeper', name: 'Housekeeper Tara', icon: '🧽', opts: CASUAL(0x00695c, { female: true, hairStyle: 'bun', skin: SKIN_TONES[3] }), cats: ['Infection Prevention'], about: 'Keeps clinical areas clean — the frontline of infection prevention.', line: 'Chlorine clean for side room 2 — it’s C. difficile. Soap and water for hands, not gel.' },
      { pts: [[28, -34], [-6, -34]], role: 'Surgeon', name: 'Mr. Liam (Consultant Surgeon)', icon: '🔪', opts: { outfit: 'scrubs', outfitColor: 0x1b5e20, female: false, hairStyle: 'short', skin: SKIN_TONES[0], cap: true }, cats: ['Surgery & Medical Specialties', 'Contraindications'], about: 'Operates and leads peri-operative care with the surgical team.', line: 'Fasting status, consent, site marking and anticoagulants — have they all been checked?' },
      { pts: [[-8, -19.5], [8, -19.5]], role: 'Chaplain', name: 'Chaplain Ruth', icon: '🕊️', opts: CASUAL(0x4a148c, { female: true, hairStyle: 'long', skin: SKIN_TONES[4], longSleeve: true }), re: /spiritual|grie|dying|end of life|end-of-life|palliative|bereave|death/i, about: 'Offers spiritual and pastoral care to patients, families and staff of all faiths and none.', line: 'Sometimes the most important intervention is to sit and listen.' },
      { pts: [[8, -46], [19, -46]], role: 'Biomedical Scientist', name: 'Biomedical Scientist Daniel', icon: '🔬', opts: { outfit: 'coat', female: false, hairStyle: 'buzz', skin: SKIN_TONES[3], glasses: true }, re: /culture|organism|bacteria|virus|gram|CSF|sputum|swab|urine|microbio/i, about: 'Analyses blood, tissue and microbiology samples in the laboratory.', line: 'Blood cultures before antibiotics — but never delay antibiotics in sepsis to get them.' },
    ];
    this.mdt = [];
    const add = (r, c, it) => { this.mdt.push(r); this.npcs.push(it); this.reg.interact({ pos: c.root.position, r: 1.3, floorY: r.y ?? G, label: `Talk to ${r.name} — ${r.role}`, id: 'mdt', mdt: r }); };
    for (const r of roster) {
      const c = new Character({ ...r.opts, badge: true });
      c.root.position.copy(r.at); c.root.rotation.y = r.ry; c.setPose(r.pose);
      this.scene.add(c.root);
      add(r, c, { ch: c, static: true, name: r.name });
    }
    for (const r of walkers) {
      const c = new Character({ ...r.opts, badge: true });
      const y = r.y ?? G; r.y = y;
      const pts = r.pts.map(([x, z]) => new THREE.Vector3(x, y, z));
      c.root.position.copy(pts[0]); c.setPose('walk');
      this.scene.add(c.root);
      add(r, c, { ch: c, pts, i: 1, wait: 0, name: r.name });
    }
  }

  /** Cull characters the player cannot see: other floors while indoors, and
   *  anything far away; far characters also drop their small detail parts. */
  cullCharacters(cam, player, far = 40) {
    const pp = player.position; const own = player.char;
    for (const ch of Character.all) {
      if (ch === own) continue;
      let top = ch.root; while (top.parent) top = top.parent;
      if (top !== this.scene) continue; // e.g. the character-creator preview
      const wp = ch.root.getWorldPosition(_cv);
      const d = wp.distanceTo(cam);
      const otherFloor = player.indoor && Math.abs(wp.y - pp.y) > 2.6;
      ch.setCulled(otherFloor || d > far || d < 0.9); // never let a passer-by's head fill the camera
      ch.setDetail(d < 11);
    }
  }

  updateNPCs(dt) {
    const pp = this.player?.position;
    for (const n of this.npcs) {
      const d = pp ? n.ch.root.position.distanceTo(pp) : 0;
      if (d > 45 || n.ch.culled) { n.ch.root.visible = false; continue; }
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
    // hospital sheet over the patient from the feet to the waist, for dignity
    // (the character's feet are at its root; the body lies toward -z)
    const sc = slot.cot ? 0.48 : (look.height ?? 1);
    const feet = root.position.z + 0.12, waist = root.position.z - 0.98 * sc;
    const sheet = new THREE.Mesh(sheetGeo(), sheetMat());
    sheet.scale.set(0.72 * sc + 0.14, 0.27 * sc, feet - waist);
    sheet.position.set(root.position.x, root.position.y - 0.05 * sc, (feet + waist) / 2);
    sheet.receiveShadow = true; holder.add(sheet);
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
// a draped sheet: a soft rounded block whose base sits on the mattress
let SHEET_G = null, SHEET_M = null;
function sheetGeo() {
  if (SHEET_G) return SHEET_G;
  const g = new THREE.CylinderGeometry(0.5, 0.5, 1, 20, 1, false, -Math.PI / 2, Math.PI);
  g.rotateX(-Math.PI / 2); // half-cylinder lying along z with its dome up (base at y = 0)
  g.scale(1, 2, 1);
  return (SHEET_G = g);
}
function sheetMat() { return SHEET_M || (SHEET_M = new THREE.MeshStandardMaterial({ color: 0xeef3f8, roughness: 0.95, side: THREE.DoubleSide })); }
export { G, F2, F3 };
