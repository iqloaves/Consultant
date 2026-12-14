// Patient case manager: admits randomly chosen conditions into real 3D beds,
// runs a multi-day course (length of stay drawn from the condition's normal
// range), trends vitals with the quality of care, triggers complications and
// explains the real-world timeline when the player gets there faster.
import { ALL_CONDITIONS } from '../data/questions/genClinical.js';
import { FIRST_F, FIRST_M, LAST, mulberry, hashStr, pick, randInt } from '../data/questions/common.js';
import { SKIN_TONES, HAIR_COLORS } from '../world/character.js';

const UNIT_OF = { icu: 'icu', ward: 'ward', er: 'er', maternity: 'maternity', peds: 'peds' };
const ALLERGIES = [null, null, null, 'Penicillin', 'Sulfonamides', 'Morphine', 'NSAIDs', 'Latex', 'Codeine', 'Chlorhexidine', null, 'Iodine contrast', null];
const NORMAL = { hr: 78, sbp: 122, dbp: 76, rr: 16, t: 36.8, spo2: 97 };
export const condById = (id) => ALL_CONDITIONS.find((c) => c.id === id);

export class CaseManager {
  constructor(store, world) {
    this.store = store; this.world = world;
    this.slots = world.hospital.beds.filter((b) => b.unit !== 'skills');
  }
  get S() { return this.store.state; }
  get active() { return this.S.patients.filter((p) => p.status !== 'discharged'); }
  slot(id) { return this.slots.find((s) => s.id === id); }
  capacity() { return Math.min(6, 2 + Math.floor((this.S.rank ? this.S.rank + 2 : 0) / 2)); }

  /** Admit until at capacity; returns newly admitted cases. */
  fill() {
    const out = [];
    let guard = 0;
    while (this.active.length < this.capacity() && guard++ < 12) { const c = this.admit(); if (c) out.push(c); }
    return out;
  }
  admit(condId, opts = {}) {
    const S = this.S; const seed = hashStr(`${S.created}:${S.nextPatientId}:${Date.now()}`); const r = mulberry(seed); // new faces and cases every time
    const used = new Set(this.active.map((p) => p.slotId));
    const recent = S.patients.slice(-12).map((p) => p.condId);
    let cands = ALL_CONDITIONS.filter((c) => this.slots.some((s) => s.unit === UNIT_OF[c.unit] && !used.has(s.id)));
    if (condId) cands = cands.filter((c) => c.id === condId);
    else {
      // pick the ward first (each with a free bed equally likely), then a condition there:
      // ICU, emergency, medical-surgical ward, maternity and paediatrics all get patients
      const units = [...new Set(cands.map((c) => c.unit))];
      const unit = units.length ? units[Math.floor(r() * units.length)] : null;
      if (unit) cands = cands.filter((c) => c.unit === unit);
    }
    const fresh = cands.filter((c) => !recent.includes(c.id));
    const cond = pick(r, fresh.length ? fresh : cands); if (!cond) return null;
    const free = this.slots.filter((s) => s.unit === UNIT_OF[cond.unit] && !used.has(s.id));
    const slot = pick(r, free); if (!slot) return null;
    // match the patient's sex to the case wording ("she has…", "his legs…")
    const said = [cond.cc, ...(cond.hx || []).map((x) => x[1]), cond.pmh].join(' ');
    const textSex = /\b(she|her|hers|herself)\b/i.test(said) ? 'F' : /\b(he|his|him|himself)\b/i.test(said) ? 'M' : null;
    const sex = cond.sex || textSex;
    const female = sex === 'F' ? true : sex === 'M' ? false : r() < 0.5;
    const age = cond.age[1] <= 0 ? 0 : cond.age[1] <= 1 ? 0.5 : randInt(r, cond.age[0], cond.age[1]);
    const name = `${pick(r, female ? FIRST_F : FIRST_M)} ${pick(r, LAST)}`;
    const los = randInt(r, cond.los[0], cond.los[1]);
    let allergy = pick(r, ALLERGIES);
    const p = {
      pid: S.nextPatientId++, condId: cond.id, name, female, age, allergy, slotId: slot.id,
      look: { female, skin: SKIN_TONES[randInt(r, 0, SKIN_TONES.length - 1)], hair: HAIR_COLORS[randInt(r, 0, Math.min(3, HAIR_COLORS.length - 1))], hairStyle: pick(r, female ? ['long', 'bun', 'braids', 'wrap', 'afro'] : ['short', 'buzz', 'bald', 'afro']), height: age < 13 ? 0.6 + age * 0.03 : 0.95 + r() * 0.1 },
      admitDay: S.day, hday: 1, los, progress: 0, status: 'new', // new → admitted → review → ready → discharged
      doneToday: [], lastDay: S.day, score: { ok: 0, total: 0 }, comp: null, compsSeen: [], notes: [], vit: { ...cond.vit }, seed,
    };
    // about half the patients are handed over from the previous shift already
    // admitted, so a shift starts with a mix of reviews, medicines, procedures
    // and the occasional deterioration — not only admission clerking
    if (!condId && opts.handover !== false && r() < (opts.handoverChance ?? 0.5)) {
      p.status = 'review'; p.hday = randInt(r, 2, Math.max(2, Math.min(los, cond.los[1]) - 1)); p.admitDay = S.day - (p.hday - 1);
      p.progress = Math.min(80, (p.hday - 1) * (100 / Math.max(1, cond.los[0])) * (0.45 + r() * 0.3));
      p.handover = true; p.notes.push(`Handed over on hospital day ${p.hday}: admitted with ${cond.name}.`);
      if (cond.comps.length && r() < 0.18) { const i = Math.floor(r() * cond.comps.length); p.comp = { i, rhythm: /fibrillation|cardiac arrest/i.test(cond.comps[i][0]) ? 'vf' : /tachycardia/i.test(cond.comps[i][0]) ? 'vt' : null }; }
    }
    S.patients.push(p);
    if (S.patients.length > 80) S.patients.splice(0, S.patients.length - 80);
    this.place(p);
    if (p.handover) this.trend(p);
    this.store.log(p.handover ? `Handover: ${name} → ${slot.label} (${cond.name}, day ${p.hday}).` : `New admission: ${name} → ${slot.label} (${cond.name}).`, 'admit');
    return p;
  }
  place(p) {
    const slot = this.slot(p.slotId); if (!slot) return;
    this.world.placePatient(slot, p.look);
    slot.call = p.status === 'new' || p.comp ? 'call' : null;
    this.updateMonitor(p);
  }
  placeAll() { for (const s of this.slots) if (s.patient) this.world.removePatient(s); for (const p of this.active) this.place(p); }
  updateMonitor(p) {
    const slot = this.slot(p.slotId); if (!slot?.monitor) return;
    const v = p.vit; const rhythm = p.comp?.rhythm || (p.condId === 'af' && p.progress < 70 ? 'af' : 'sinus');
    slot.monitor.set({ hr: v.hr, sbp: v.sbp, dbp: v.dbp, spo2: v.spo2, rr: v.rr, temp: v.t, rhythm });
  }

  /** Vitals move from admission values toward normal as progress rises (and away with complications). */
  trend(p) {
    const c = condById(p.condId); const r = mulberry(p.seed + p.hday * 31);
    const f = Math.min(1, p.progress / 100);
    const v = {};
    for (const k of Object.keys(NORMAL)) {
      const a = c.vit[k] ?? NORMAL[k];
      const val = a + (NORMAL[k] - a) * f;
      v[k] = k === 't' ? +(val + (r() - 0.5) * 0.3).toFixed(1) : Math.round(val + (r() - 0.5) * (k === 'spo2' ? 1.5 : 5));
    }
    v.spo2 = Math.min(100, v.spo2);
    if (p.comp) { v.hr += 22; v.rr += 6; v.sbp -= 18; v.spo2 = Math.max(82, v.spo2 - 5); }
    p.vit = v; this.updateMonitor(p);
    return v;
  }

  /** Called when the in-game day advances. Returns notable events. */
  newDay() {
    const events = [];
    for (const p of this.active) {
      if (p.lastDay === this.S.day) continue;
      const missed = p.status !== 'new' && !p.doneToday.includes('review') && p.hday > 1;
      p.hday += this.S.day - p.lastDay; p.lastDay = this.S.day; p.doneToday = [];
      if (p.status === 'new') { p.notes.push(`Day ${p.hday}: still awaiting admission clerking.`); }
      // complications: more likely with poor care; at most one active
      const c = condById(p.condId); const r = mulberry(p.seed + p.hday * 97);
      const quality = p.score.total ? p.score.ok / p.score.total : 0.6;
      if (!p.comp && p.status !== 'new' && p.status !== 'ready' && c.comps.length && r() < 0.18 + (1 - quality) * 0.35 + (missed ? 0.2 : 0)) {
        const avail = c.comps.map((x, i) => i).filter((i) => !p.compsSeen.includes(i));
        if (avail.length) { const i = avail[Math.floor(r() * avail.length)]; p.comp = { i, rhythm: /fibrillation|cardiac arrest/i.test(c.comps[i][0]) ? 'vf' : /tachycardia/i.test(c.comps[i][0]) ? 'vt' : null }; events.push({ type: 'comp', p }); }
      }
      if (p.status === 'review' || p.status === 'admitted') {
        if (p.progress >= 100 && p.hday >= c.los[0]) { p.status = 'ready'; events.push({ type: 'ready', p }); }
        else if (p.hday >= p.los + 2 && !p.comp) { p.status = 'ready'; events.push({ type: 'ready', p }); }
      }
      this.trend(p);
      const slot = this.slot(p.slotId); if (slot) slot.call = p.comp || p.status === 'new' ? 'call' : null;
    }
    return events;
  }

  /** Today's to-do list for a patient. */
  tasks(p) {
    if (p.status === 'new') return [{ id: 'admit', label: 'Admission: clerk, examine, diagnose, plan, first medications' }];
    const t = [];
    if (p.comp) t.push({ id: 'comp', label: 'URGENT: patient deteriorating — assess and act', urgent: true });
    if (p.medsDue && p.status !== 'ready') t.push({ id: 'meds', label: `💊 Medicines due now (${p.medsDue} round) — check and give`, due: true });
    if (p.status === 'ready') t.push({ id: 'discharge', label: 'Discharge: teaching, medicines reconciliation, follow-up' });
    else {
      if (!p.doneToday.includes('review')) t.push({ id: 'review', label: `Daily review (hospital day ${p.hday}): observations, results, ward-round decisions` });
      if (!p.doneToday.includes('meds') && !p.medsDue) t.push({ id: 'meds', label: 'Medication round with safety checks' });
      if (!p.doneToday.includes('proc')) t.push({ id: 'proc', label: 'Nursing procedure due' });
    }
    return t;
  }

  /** Apply the outcome of a task. quality 0–1. Returns progress gain. */
  complete(p, task, quality, extra = false) {
    const c = condById(p.condId);
    p.score.total++; if (quality >= 0.7) p.score.ok++;
    if (!extra) p.doneToday.push(task);
    // progress per day so that perfect care reaches 100 around the lower bound of the normal stay
    const perDay = 100 / Math.max(1, c.los[0]);
    const gain = { admit: 0.55, review: 0.45, meds: 0.3, proc: 0.25, comp: 0 }[task] ?? 0.2;
    let delta = perDay * gain * (0.4 + quality * 0.9) * (extra ? 0.6 : 1);
    if (task === 'admit') { p.status = 'admitted'; p.doneToday.push('review', 'meds'); }
    if (task === 'meds' || task === 'admit') p.medsDue = null;
    if (task === 'comp') { if (quality >= 0.6) { p.compsSeen.push(p.comp.i); p.comp = null; } else { delta = -perDay * 0.3; } }
    if (task === 'review' && p.status === 'admitted') p.status = 'review';
    p.progress = Math.max(0, Math.min(100, p.progress + delta));
    if (p.progress >= 100 && p.status !== 'ready' && !p.comp) {
      p.status = 'ready';
      p.early = p.hday < c.los[0];
    }
    this.trend(p);
    const slot = this.slot(p.slotId); if (slot) slot.call = p.comp || p.medsDue ? 'call' : null;
    return delta;
  }
  discharge(p) {
    const c = condById(p.condId);
    p.status = 'discharged'; p.dischargeDay = this.S.day;
    const slot = this.slot(p.slotId); if (slot) { this.world.removePatient(slot); slot.call = null; }
    this.S.stats.discharged++;
    if (p.hday < c.los[0]) this.S.stats.earlyDischarges++;
    this.store.log(`Discharged ${p.name} after ${p.hday} day(s) (${c.name}).`, 'good');
    return { early: p.hday < c.los[0], c };
  }
  /** Real-world timeline explanation when the player is faster than normal. */
  timelineNote(p) {
    const c = condById(p.condId);
    if (p.hday >= c.los[0]) return `Hospital day ${p.hday} — within the normal range of ${c.los[0]}–${c.los[1]} days for ${c.name}.`;
    return `You reached the discharge milestones on hospital day ${p.hday}. In real practice, uncomplicated ${c.name} usually needs ${c.los[0]}–${c.los[1]} days in hospital. ${c.timeline} Time in hospital is needed for treatment to take effect, for monitoring to confirm stability (observations, repeat results, response to therapy) and for safe discharge planning. In the game, your efficient, accurate care sped this up.`;
  }
  /** A timed medication round: every admitted patient on medicines needs them now. */
  medRound(label) {
    const due = [];
    for (const p of this.active) {
      if (p.status === 'new' || p.status === 'ready' || !condById(p.condId)?.orders?.length) continue;
      p.medsDue = label; due.push(p);
      const slot = this.slot(p.slotId); if (slot) slot.call = 'call';
    }
    return due;
  }
  allTasks() {
    const out = [];
    for (const p of this.active) for (const t of this.tasks(p)) out.push({ p, t, slot: this.slot(p.slotId) });
    // urgent first; otherwise a different order each day so the shift is never the same
    const key = (x) => hashStr(`${this.S.day}:${x.p.pid}:${x.t.id}:${this.S.created}`);
    const pri = (x) => (x.t.urgent ? 2 : x.t.due ? 1 : 0);
    return out.sort((a, b) => pri(b) - pri(a) || key(a) - key(b));
  }
}
