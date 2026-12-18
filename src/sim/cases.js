// Patient case manager: admits randomly chosen conditions into real 3D beds,
// runs a multi-day course (length of stay drawn from the condition's normal
// range), trends vitals with the quality of care, triggers complications and
// explains the real-world timeline when the player gets there faster.
import { POOL, condById as poolById } from './pool.js';
import { FIRST_F, FIRST_M, LAST, mulberry, hashStr, pick, randInt } from '../data/questions/common.js';
import { SKIN_TONES, HAIR_COLORS } from '../world/character.js';
import { scenarioFor } from './scenarios.js';
import { dxFor } from '../data/diagnoses.js';
import { findDrug } from '../data/drugs.js';

const UNIT_OF = { icu: 'icu', ward: 'ward', er: 'er', maternity: 'maternity', peds: 'peds' };
const ALLERGIES = [null, null, null, 'Penicillin', 'Sulfonamides', 'Morphine', 'NSAIDs', 'Latex', 'Codeine', 'Chlorhexidine', null, 'Iodine contrast', null];
const NORMAL = { hr: 78, sbp: 122, dbp: 76, rr: 16, t: 36.8, spo2: 97 };
export const condById = poolById;
const GONE = new Set(['discharged', 'transferred', 'handed']);
const SEVERITY = [['mild', 0.6, 0.35], ['moderate', 1, 0.45], ['severe', 1.25, 0.2]]; // [label, how far vitals are from normal, chance]
const COLLEAGUES = ['Nurse Ada', 'Nurse Bisi', 'Nurse Chidi', 'Nurse Femi', 'Nurse Grace', 'Nurse Kemi', 'Nurse Tunde', 'Nurse Zainab'];
/** The vitals a complication's own description gives ("BP 82/50, HR 122…"),
 *  so the monitor, the chart and the story all show the same numbers. */
export function vitalsFromText(text, base) {
  const v = { ...base }; const t = String(text);
  let m;
  if ((m = t.match(/\bBP (\d{2,3})\/(\d{2,3})/i))) { v.sbp = +m[1]; v.dbp = +m[2]; }
  if ((m = t.match(/\b(?:HR|heart rate|pulse)\s*(?:of\s*)?(\d{2,3})/i))) v.hr = +m[1];
  if ((m = t.match(/\b(?:RR|respiratory rate)\s*(?:of\s*)?(\d{1,2})/i))) v.rr = +m[1];
  if ((m = t.match(/SpO\S*\s*(?:of\s*)?(\d{2,3})\s*%/i))) v.spo2 = Math.min(100, +m[1]);
  if ((m = t.match(/(?:temperature|temp|T)\s*(\d{2}\.\d)\s*°?C?/i)) && +m[1] > 34 && +m[1] < 43) v.t = +m[1];
  return v;
}

export class CaseManager {
  constructor(store, world) {
    this.store = store; this.world = world;
    this.slots = world.hospital.beds.filter((b) => b.unit !== 'skills');
  }
  get S() { return this.store.state; }
  get active() { return this.S.patients.filter((p) => !GONE.has(p.status)); }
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
    let cands = POOL.filter((c) => this.slots.some((s) => s.unit === UNIT_OF[c.unit] && !used.has(s.id)));
    if (condId) cands = cands.filter((c) => c.id === condId);
    else {
      // pick the ward first (each with a free bed equally likely), then a condition there:
      // ICU, emergency, medical-surgical ward, maternity and paediatrics all get patients
      const units = [...new Set(cands.map((c) => c.unit))];
      const unit = units.length ? units[Math.floor(r() * units.length)] : null;
      if (unit) cands = cands.filter((c) => c.unit === unit);
      // then a quarter of the time one of the richly written core cases, otherwise
      // any of the thousands of conditions, spread evenly across the systems
      const core = cands.filter((c) => !c.lite); const lite = cands.filter((c) => c.lite);
      if (core.length && lite.length) {
        if (r() < 0.25) cands = core;
        else { const systems = [...new Set(lite.map((c) => c.sys))]; const sys = systems[Math.floor(r() * systems.length)]; cands = lite.filter((c) => c.sys === sys); }
      }
    }
    const fresh = cands.filter((c) => !recent.includes(c.id));
    const cond = pick(r, fresh.length ? fresh : cands); if (!cond) return null;
    const free = this.slots.filter((s) => s.unit === UNIT_OF[cond.unit] && !used.has(s.id));
    const slot = pick(r, free); if (!slot) return null;
    // match the patient's sex to the case wording ("she has…", "his legs…")
    // the complaint's own words decide first ("He woke up…"), then the history
    const sexOf = (t) => (/\b(she|her|hers|herself|daughter|girl)\b/i.test(t) ? 'F' : /\b(he|his|him|himself|son|boy)\b/i.test(t) ? 'M' : null);
    const textSex = sexOf(cond.cc || '') || sexOf([...(cond.hx || []).map((x) => x[1]), cond.pmh].join(' '));
    const sex = cond.sex === 'F' || cond.sex === 'M' ? cond.sex : textSex; // 'any' defers to the case's own words
    const female = sex === 'F' ? true : sex === 'M' ? false : r() < 0.5;
    const age = cond.age[1] <= 0 ? 0 : cond.age[1] <= 1 ? 0.5 : randInt(r, cond.age[0], cond.age[1]);
    const name = `${pick(r, female ? FIRST_F : FIRST_M)} ${pick(r, LAST)}`;
    // every patient is their own case: how ill they are sets how far their
    // observations are from normal and how long they will need in hospital
    const roll = r(); let acc = 0; const sev = SEVERITY.find((x) => (acc += x[2]) > roll) || SEVERITY[1];
    const span = cond.los[1] - cond.los[0];
    const los = Math.max(1, cond.los[0] + Math.round(span * (sev[0] === 'mild' ? r() * 0.35 : sev[0] === 'moderate' ? 0.3 + r() * 0.4 : 0.7 + r() * 0.3)) + (sev[0] === 'severe' && r() < 0.4 ? 1 : 0));
    const vit0 = {};
    for (const k of Object.keys(NORMAL)) {
      const a = cond.vit[k] ?? NORMAL[k]; const d = (a - NORMAL[k]) * sev[1] * (0.85 + r() * 0.3);
      vit0[k] = k === 't' ? +(NORMAL[k] + d).toFixed(1) : Math.round(NORMAL[k] + d + (r() - 0.5) * (k === 'spo2' ? 1 : 4));
    }
    vit0.spo2 = Math.min(100, vit0.spo2); vit0.dbp = Math.min(vit0.dbp, vit0.sbp - 20);
    const CHRONIC = age < 1 ? [] : age < 16 ? ['Salbutamol', 'Folic acid', 'Ferrous sulfate'] : ['Amlodipine', 'Metformin', 'Atorvastatin', 'Omeprazole', 'Levothyroxine', 'Salbutamol', 'Losartan', 'Tiotropium', 'Allopurinol', 'Sertraline', 'Folic acid', 'Lisinopril'];
    // the scenario: what tipped them over, what else they live with, their circumstances
    const scn = scenarioFor(cond, r, age, female);
    const chronic = scn.meds.filter((n) => findDrug(n)).map((n) => findDrug(n).n);
    if (!chronic.length && scn.bg !== 'no significant background' && age >= 16) chronic.push(...[...CHRONIC].sort(() => r() - 0.5).slice(0, 1 + Math.floor(r() * 2)));
    const stay = los + Math.min(scn.extraDays, Math.max(1, Math.ceil(los * 0.5)));
    const wt = age < 1 ? +(2.8 + r() * 4).toFixed(1) : age < 16 ? Math.round(age * 2.6 + 8 + r() * 6) : Math.round((female ? 54 : 64) + r() * 34);
    let allergy = pick(r, ALLERGIES);
    const p = {
      pid: S.nextPatientId++, condId: cond.id, name, female, age, allergy, slotId: slot.id,
      look: { female, skin: SKIN_TONES[randInt(r, 0, SKIN_TONES.length - 1)], hair: HAIR_COLORS[randInt(r, 0, Math.min(3, HAIR_COLORS.length - 1))], hairStyle: pick(r, female ? ['long', 'bun', 'braids', 'wrap', 'afro'] : ['short', 'buzz', 'bald', 'afro']), height: age < 13 ? 0.6 + age * 0.03 : 0.95 + r() * 0.1 },
      admitDay: S.day, hday: 1, los: stay, sev: sev[0], chronic, scn: { id: scn.id, story: scn.story, watch: scn.watch, bg: scn.bg }, dx: dxFor(cond, r), wt, progress: 0, status: 'new', // new → admitted → review → ready → discharged (or handed / transferred)
      doneToday: [], lastDay: S.day, score: { ok: 0, total: 0 }, comp: null, compsSeen: [], notes: [], vit0, base: { ...vit0 }, baseDay: 1, vit: { ...vit0 }, vh: [], seed,
    };
    // about half the patients are handed over from the previous shift already
    // admitted, so a shift starts with a mix of reviews, medicines, procedures
    // and the occasional deterioration — not only admission clerking
    // after every two patients, the next one is always a new admission for you to clerk
    const mustClerk = (S.sinceNew ?? 0) >= 2;
    if (!condId && !mustClerk && opts.handover !== false && r() < (opts.handoverChance ?? 0.3 + r() * 0.4)) {
      // somewhere in their stay: early, mid-way, due home today, or slower than expected
      const course = r();
      p.status = 'review'; p.handover = true;
      if (course < 0.16 || stay < 3) { p.hday = Math.max(1, stay); p.progress = 90 + r() * 8; p.status = 'ready'; }
      else {
        p.hday = randInt(r, 2, Math.max(2, stay - 1));
        const onTrack = (100 * (p.hday - 1)) / stay;
        p.progress = Math.max(5, Math.min(85, onTrack * (course < 0.3 ? 0.55 + r() * 0.2 : 0.85 + r() * 0.25)));
        if (course < 0.3) p.notes.push('Handover: recovering more slowly than expected — find out why.');
      }
      p.admitDay = S.day - (p.hday - 1);
      p.notes.push(`Handed over on hospital day ${p.hday}: admitted with ${cond.name} (${sev[0]}).`);
      if (p.status !== 'ready' && cond.comps.length && r() < 0.18) { const i = Math.floor(r() * cond.comps.length); p.comp = { i, rhythm: /fibrillation|cardiac arrest/i.test(cond.comps[i][0]) ? 'vf' : /tachycardia/i.test(cond.comps[i][0]) ? 'vt' : null, day: S.day }; }
    }
    S.sinceNew = p.status === 'new' ? 0 : (S.sinceNew ?? 0) + 1;
    S.patients.push(p);
    if (S.patients.length > 80) S.patients.splice(0, S.patients.length - 80);
    this.place(p);
    this.trend(p);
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

  /** Today's observations: they move from the admission values toward normal
   *  as recovery goes on, and are set once per hospital day — the same numbers
   *  on the monitor, the chart and every question until tomorrow. */
  trend(p) {
    const c = condById(p.condId); const r = mulberry(p.seed + p.hday * 31);
    const v0 = p.vit0 || p.vit || c.vit;
    const f = Math.min(1, p.progress / 100);
    const v = {};
    for (const k of Object.keys(NORMAL)) {
      const a = v0[k] ?? NORMAL[k];
      const val = a + (NORMAL[k] - a) * f;
      v[k] = k === 't' ? +(val + (r() - 0.5) * 0.3).toFixed(1) : Math.round(val + (r() - 0.5) * (k === 'spo2' ? 1.5 : 5));
    }
    v.spo2 = Math.min(100, v.spo2);
    if (p.base && p.baseDay !== p.hday) { (p.vh ||= []).push({ d: p.baseDay ?? p.hday - 1, v: p.base }); if (p.vh.length > 6) p.vh.shift(); }
    p.base = v; p.baseDay = p.hday;
    return this.refresh(p);
  }
  /** Observations right now: today's, or the complication's while it lasts. */
  refresh(p) {
    const base = p.base || p.vit; let v = { ...base };
    if (p.comp) {
      const c = condById(p.condId); const x = c?.comps[p.comp.i];
      const told = x ? vitalsFromText(x[1], base) : base;
      const same = ['hr', 'sbp', 'rr', 'spo2'].every((k) => told[k] === base[k]);
      v = same ? { ...base, hr: base.hr + 22, rr: base.rr + 6, sbp: base.sbp - 18, spo2: Math.max(82, base.spo2 - 5) } : told;
      if (/cardiac arrest|unresponsive|fibrillation/i.test(x?.[1] || '') && p.comp.rhythm === 'vf') v = { ...v, sbp: 0, dbp: 0, spo2: 0, rr: 0, hr: 0 };
    }
    p.vit = v; this.updateMonitor(p);
    return v;
  }

  /** Called when the in-game day advances. Returns notable events.
   *  Discharge follows the illness, not the clock speed: a patient is ready
   *  only once they have had the hospital days their condition and severity
   *  need AND recovery is on target with no active complication. A patient who
   *  is not improving stays longer, gets a senior review and, if still not
   *  improving, moves to a higher level of care. */
  newDay() {
    const events = [];
    for (const p of this.active) {
      if (p.lastDay === this.S.day) continue;
      const c = condById(p.condId); const r = mulberry(p.seed + p.hday * 97);
      const missed = p.status !== 'new' && !p.doneToday.includes('review') && p.hday > 1;
      // care you did not get to was done by a colleague — kept going, but less well
      if (missed && p.status !== 'ready') {
        const who = pick(r, COLLEAGUES); p.progress = Math.min(this.cap(p), p.progress + (100 / Math.max(1, p.los)) * 0.55);
        p.notes.push(`Day ${p.hday}: ${who} covered the review you missed.`); events.push({ type: 'cover', p, who });
      }
      if (p.comp) p.compDays = (p.compDays || 0) + 1;
      const quality = p.score.total ? p.score.ok / p.score.total : 0.6;
      // the day that just ended was the planned last day, but the patient is
      // not well enough: the stay is extended, with a reason
      if ((p.status === 'review' || p.status === 'admitted') && p.hday >= p.los && (p.progress < 88 || p.comp)) {
        const add = p.comp ? 2 : 1; p.los += add; p.ext = (p.ext || 0) + add;
        const why = p.comp ? `${c.comps[p.comp.i][0].toLowerCase()} still active` : quality < 0.6 ? 'care has been patchy — doses, reviews or checks missed' : 'recovery is slower than expected';
        p.slow = why;
        p.notes.push(`Day ${p.hday}: not yet meeting discharge criteria (recovery ${Math.round(p.progress)}%, ${why}). Stay extended to day ${p.los}; senior review requested.`);
        events.push({ type: 'slow', p, why });
      }
      p.hday += this.S.day - p.lastDay; p.lastDay = this.S.day; p.doneToday = [];
      if (p.status === 'new') { p.notes.push(`Day ${p.hday}: still awaiting admission clerking.`); }
      // complications: more likely with poor care; at most one active
      if (!p.comp && p.status !== 'new' && p.status !== 'ready' && c.comps.length && r() < 0.12 + (1 - quality) * 0.35 + (missed ? 0.15 : 0)) {
        const avail = c.comps.map((x, i) => i).filter((i) => !p.compsSeen.includes(i));
        if (avail.length) { const i = avail[Math.floor(r() * avail.length)]; p.comp = { i, rhythm: /fibrillation|cardiac arrest/i.test(c.comps[i][0]) ? 'vf' : /tachycardia/i.test(c.comps[i][0]) ? 'vt' : null, day: this.S.day }; p.compDays = 0; events.push({ type: 'comp', p }); }
      }
      if ((p.status === 'review' || p.status === 'admitted') && p.hday >= p.los && p.progress >= 88 && !p.comp) { p.status = 'ready'; events.push({ type: 'ready', p }); }
      // still not improving, or a complication left untreated for two days:
      // moved to a higher level of care (another team takes over)
      if (p.status !== 'new' && this.S.attending?.pid !== p.pid && ((p.compDays || 0) >= 2 || (p.ext || 0) >= 4)) {
        const to = c.unit === 'icu' ? 'a specialist team on the high-dependency unit' : 'intensive care';
        p.status = 'transferred'; p.transferTo = to; this.S.stats.transfers = (this.S.stats.transfers || 0) + 1;
        p.notes.push(`Day ${p.hday}: transferred to ${to} — ${(p.compDays || 0) >= 2 ? 'a complication was not brought under control' : 'no improvement despite an extended stay'}.`);
        const slot = this.slot(p.slotId); if (slot) { this.world.removePatient(slot); slot.call = null; }
        this.store.log(`${p.name} transferred to ${to}.`, 'bad'); events.push({ type: 'transfer', p, to });
        continue;
      }
      this.trend(p);
      const slot = this.slot(p.slotId); if (slot) slot.call = p.comp || p.status === 'new' ? 'call' : null;
    }
    return events;
  }
  /** How far recovery can have got by today: illness takes its time, so extra
   *  care cannot make a 6-day stay last 2 days. */
  cap(p) { return Math.min(100, (100 * p.hday) / Math.max(1, p.los) + 6); }
  /** When the patient should be ready to go home (hospital day). */
  expectedDay(p) { return p.los; }

  /** A fresh allocation: every patient you are not in the middle of caring
   *  for is handed to a colleague, then new patients fill your list — a
   *  different mix of wards, illnesses, severities and hospital days. */
  reallocate(keepPid = null, admit = true) {
    const handed = [];
    for (const p of this.active) {
      if (p.pid === keepPid) continue;
      p.status = 'handed'; p.handedTo = pick(Math.random, COLLEAGUES);
      p.notes.push(`Handed over to ${p.handedTo}.`);
      const slot = this.slot(p.slotId); if (slot) { this.world.removePatient(slot); slot.call = null; }
      handed.push(p);
    }
    return { handed, admitted: admit ? this.fill() : [] };
  }
  /** A colleague finishes care you started but could not get back to. */
  coverTask(p, task) {
    const who = pick(Math.random, COLLEAGUES);
    if (task === 'admit') p.handover = true; // a colleague clerked them: you will get the story first
    if (task !== 'discharge') this.complete(p, task, 0.65, false);
    else this.discharge(p, true);
    p.notes.push(`${who} finished the ${task === 'admit' ? 'admission' : task === 'meds' ? 'medicine round' : task === 'proc' ? 'procedure' : task === 'comp' ? 'emergency care' : task} you started.`);
    return who;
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
    const perDay = 100 / Math.max(1, p.los);
    const gain = { admit: 0.7, review: 0.6, meds: 0.4, proc: 0.3, comp: 0 }[task] ?? 0.25;
    let delta = perDay * gain * (0.4 + quality * 0.9) * (extra ? 0.6 : 1);
    if (task === 'admit') { p.status = 'admitted'; p.doneToday.push('review', 'meds'); }
    if (task === 'meds' || task === 'admit') p.medsDue = null;
    if (task === 'comp') { if (quality >= 0.6) { p.compsSeen.push(p.comp.i); p.comp = null; p.compDays = 0; } else { delta = -perDay * 0.3; } }
    if (task === 'review' && p.status === 'admitted') p.status = 'review';
    const before = p.progress;
    p.progress = Math.max(0, Math.min(this.cap(p), p.progress + delta));
    if (delta > 0 && p.progress < before) p.progress = before;
    delta = p.progress - before;
    if (p.progress >= 88 && p.hday >= p.los && p.status !== 'ready' && p.status !== 'new' && !p.comp) p.status = 'ready';
    this.refresh(p); void c;
    const slot = this.slot(p.slotId); if (slot) slot.call = p.comp || p.medsDue ? 'call' : null;
    return delta;
  }
  discharge(p, byColleague = false) {
    const c = condById(p.condId); void byColleague;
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
    if (p.ext) return `Home on hospital day ${p.hday}. Usual stay for ${c.name} is ${c.los[0]}–${c.los[1]} days; this ${p.sev || ''} case needed ${p.ext} extra day(s) because ${p.slow || 'recovery was slower'}. When a patient is not improving as expected, look for the reason: is the diagnosis right, is the treatment working (cultures, drug levels, response), were doses missed, is there a complication? Then escalate for senior review.`;
    if (p.hday >= c.los[0]) return `Home on hospital day ${p.hday} — within the normal range of ${c.los[0]}–${c.los[1]} days for ${c.name}${p.sev ? ` (${p.sev} case)` : ''}. ${c.timeline}`;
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
