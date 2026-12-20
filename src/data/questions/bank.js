// The question bank: hand-authored cores + deterministic generators.
// Built lazily once; ids are stable across sessions so progress can be saved.
import { CORE1 } from './core1.js';
import { CORE2 } from './core2.js';
import { genPharm } from './genPharm.js';
import { genClinical } from './genClinical.js';
import { genCalc } from './genCalc.js';
import { genInterp } from './genInterp.js';
import { genCases } from './genCases.js';
import { genCore } from './genCore.js';
import { genSpecialty } from './genSpecialty.js';
import { genProfessional } from './genProfessional.js';
import { genPharm2 } from './genPharm2.js';
import { genTherapeutics } from './genTherapeutics.js';
import { genEmergency } from './genEmergency.js';
import { genCarePlans } from './genCarePlans.js';
import { genCoding } from './genCoding.js';
import { genErrorsLabs } from './genErrorsLabs.js';
import { genSyllabus } from './genSyllabus.js';
import { genPatho } from './genPatho.js';
import { genCases2 } from './genCases2.js';
import { genPriority, genCanWait, genDelegation, genABG, genEWS, genIVCalc, genPaedCalc, genMiscCalc, genLabValues, genConditionSATA, genDrugSafety } from './genExam.js';
import { rngFor, shuffle } from './common.js';

export const DIFF = [null, { name: 'Beginner', short: 'B', color: '#4caf7d' }, { name: 'Intermediate', short: 'I', color: '#3d8bfd' }, { name: 'Advanced', short: 'A', color: '#f0a020' }, { name: 'Expert', short: 'E', color: '#e0445a' }];
export const STYLES = { licensure: 'Licensure-style', board: 'Board CBT-style', station: 'Clinical Station-style' };

export const CATEGORIES = {
  'Fundamentals & Safety': { icon: '🛡️', color: '#5fb3b3' },
  'Infection Prevention': { icon: '🧼', color: '#6cc070' },
  'Leadership, Delegation & Prioritisation': { icon: '🧭', color: '#c792ea' },
  'Ethics, Law & Professional Practice': { icon: '⚖️', color: '#b39ddb' },
  'Maternal & Newborn': { icon: '🤰', color: '#f48fb1' },
  'Paediatrics': { icon: '🧸', color: '#ffb74d' },
  'Mental Health': { icon: '🧠', color: '#9fa8da' },
  'Adult Health': { icon: '🫀', color: '#ef6c6c' },
  'Clinical Skills Stations': { icon: '🩺', color: '#4dd0e1' },
  'Pharmacology': { icon: '💊', color: '#ff8a65' },
  'Rationales': { icon: '💡', color: '#ffd54f' },
  'Clinical Reasoning & Diagnosis': { icon: '🔎', color: '#64b5f6' },
  'Management & Prioritisation': { icon: '📋', color: '#81c784' },
  'Situational Judgement': { icon: '🚨', color: '#e57373' },
  'Patient Education': { icon: '🗣️', color: '#aed581' },
  'Dosage Calculation': { icon: '🧮', color: '#ffcc80' },
  'Laboratory & ABG Interpretation': { icon: '🧪', color: '#80cbc4' },
  'ECG & Rhythm Recognition': { icon: '📈', color: '#f06292' },
  'Clinical Scores & Formulas': { icon: '📐', color: '#90caf9' },
  'Unfolding Case Studies': { icon: '🗂️', color: '#ce93d8' },
  'Therapeutics & First-Line Treatment': { icon: '🎯', color: '#ff7043' },
  'Patient Positioning': { icon: '🛏️', color: '#4db6ac' },
  'Basic Medical Sciences': { icon: '🧬', color: '#7986cb' },
  'Pathology & Microbiology': { icon: '🦠', color: '#a1887f' },
  'Community & Public Health': { icon: '🌍', color: '#66bb6a' },
  'Surgery & Medical Specialties': { icon: '🔪', color: '#ba68c8' },
  'Emergencies & Resuscitation': { icon: '🚑', color: '#ef5350' },
  'Contraindications': { icon: '⛔', color: '#ff7043' },
  'Nursing Diagnosis & Care Planning': { icon: '📝', color: '#26a69a' },
  'Clinical Coding & Terminology': { icon: '🏷️', color: '#8d6e63' },
  'Medication & Clinical Error Correction': { icon: '🛑', color: '#e53935' },
  'Conditions & Care Plans': { icon: '🩻', color: '#29b6f6' },
};

// Practice modules (shown on the tablet and at study locations). Each draws
// a mix; difficulty is always interleaved from Beginner to Expert.
export const MODULES = [
  { id: 'daily', name: 'Daily Work Prep', where: 'Nurses’ station · start of shift', desc: 'A shift-sized mix of pharmacology, calculations, results and bedside priorities — the knowledge your patients need today.', cats: ['Pharmacology', 'Dosage Calculation', 'Laboratory & ABG Interpretation', 'Management & Prioritisation', 'Fundamentals & Safety', 'Clinical Reasoning & Diagnosis', 'Situational Judgement'], n: 12, timed: false },
  { id: 'home', name: 'Home Reading', where: 'Apartment study desk · City Medical Library', desc: 'Long-form reading sessions across every domain with full rationales. Builds knowledge XP for promotion.', cats: null, n: 20, timed: false },
  { id: 'promo', name: 'Promotional Exam Prep', where: 'Skills lab exam room', desc: 'Adaptive, timed mock exams in licensure, computer-based board and station styles. Difficulty adapts to you, then holds you to the standard.', cats: null, n: 40, timed: true, adaptive: true },
  { id: 'situational', name: 'Situational Demands', where: 'Ward · call bells & emergencies', desc: 'Deterioration, delegation, conflict, ethics and complications — decide under pressure.', cats: ['Situational Judgement', 'Leadership, Delegation & Prioritisation', 'Ethics, Law & Professional Practice', 'Mental Health', 'Management & Prioritisation'], n: 10, timed: true },
  { id: 'pharm', name: 'Pharmacology Lab', where: 'Medication room', desc: 'Classes, adverse effects, interactions, antidotes, checks and teaching for 160+ drugs.', cats: ['Pharmacology'], n: 15 },
  { id: 'rationale', name: 'Rationale Drills', where: 'Anywhere', desc: 'Know WHY. Every action has a reason — prove you know it.', cats: ['Rationales', 'Fundamentals & Safety', 'Patient Education'], n: 12 },
  { id: 'calc', name: 'Dosage Calculation', where: 'Medication room', desc: 'Tablets to titrated vasoactive infusions. Numeric entry; tolerance-checked.', cats: ['Dosage Calculation'], n: 12, numeric: true },
  { id: 'ecg', name: 'ECG & Rhythms', where: 'ICU central monitor', desc: 'Live rhythm strips — identify, then act.', cats: ['ECG & Rhythm Recognition'], n: 10 },
  { id: 'labs', name: 'Labs, ABGs & Scores', where: 'Nurses’ station', desc: 'Interpret values, gases and clinical scores.', cats: ['Laboratory & ABG Interpretation', 'Clinical Scores & Formulas'], n: 12 },
  { id: 'stations', name: 'Clinical Skills Stations', where: 'Skills lab', desc: 'Step-ordering and checklist stations: hand hygiene, injections, cannulation, catheterisation, BLS and more.', cats: ['Clinical Skills Stations', 'Infection Prevention'], n: 8 },
  { id: 'specialty', name: 'Speciality Rotations', where: 'Maternity · Paediatrics · Mental Health', desc: 'Maternal & newborn, paediatrics and mental-health practice.', cats: ['Maternal & Newborn', 'Paediatrics', 'Mental Health', 'Adult Health'], n: 12 },
  { id: 'cases', name: 'Unfolding Case Studies', where: 'Ward round', desc: 'Multi-step cases: recognise cues → analyse → prioritise → act → evaluate.', cats: ['Unfolding Case Studies'], n: 3 },
  { id: 'syllabus', name: 'Med & Nursing School Syllabus', where: 'City Medical Library · Apartment study desk', desc: 'Anatomy, physiology, biochemistry, genetics, microbiology, pathology, pharmacokinetics, nutrition, community health, research, surgery and specialties.', cats: ['Basic Medical Sciences', 'Pathology & Microbiology', 'Community & Public Health', 'Surgery & Medical Specialties'], n: 15 },
  { id: 'therapeutics', name: 'Therapeutics & Positioning', where: 'Medication room · Ward', desc: 'First-line treatments, what to avoid, second-line options, when to hold/continue/stop drugs, side effects of every drug and correct patient positions.', cats: ['Therapeutics & First-Line Treatment', 'Patient Positioning', 'Pharmacology'], n: 15 },
  { id: 'emergency', name: 'Emergencies & Contraindications', where: 'Resus bay · Skills lab', desc: 'Recognise emergencies, first actions, emergency drugs and doses, next steps, pitfalls, and contraindications to procedures, positions and drugs.', cats: ['Emergencies & Resuscitation', 'Contraindications'], n: 12, timed: true },
  { id: 'errors', name: 'Error Correction & Lab Rationales', where: 'Medication room · Nurses’ station', desc: 'Spot and correct prescribing, administration and documentation errors; interpret results in context and explain how they contribute to the patient’s condition.', cats: ['Medication & Clinical Error Correction', 'Laboratory & ABG Interpretation'], n: 12 },
  { id: 'conditions', name: 'Conditions & Care Plans', where: 'Ward round · City Medical Library', desc: 'Every condition from features to discharge: confirm the diagnosis, expected test results against normal values, ruling out differentials, vital-sign patterns, nursing diagnoses, interventions, first-line management and what to do when the patient suddenly deteriorates.', cats: ['Conditions & Care Plans'], n: 14 },
  { id: 'careplan', name: 'Nursing Diagnosis & Coding', where: 'Nurses’ station · Records office', desc: 'Nursing diagnoses (NANDA-I taxonomy style), care planning, outcomes, ICD-11 classification and SNOMED CT terminology.', cats: ['Nursing Diagnosis & Care Planning', 'Clinical Coding & Terminology'], n: 12 },
];

// ---- Pathway scope ---------------------------------------------------------
// Nurse Plus: the full bank — everything a medical doctor studies (basic
// sciences, pathology, microbiology, diagnosis, first-line therapeutics,
// surgery and specialties, coding) on top of all nursing domains.
// Nurse Lite: every domain any licensure, board or promotion exam tests, without
// the deepest medical-school material (Expert-tier basic science, pathology,
// specialty medicine and therapeutics; memorising code/concept numbers).
export const PATHWAY_SCOPE = {
  nurse: { name: 'Nurse Plus', desc: 'Full nursing and medical-doctor depth' },
  nurselite: { name: 'Nurse Lite', desc: 'Everything exams test, without the deepest medical-school content' },
};
const LITE_DEEP_CATS = new Set(['Basic Medical Sciences', 'Pathology & Microbiology', 'Surgery & Medical Specialties', 'Therapeutics & First-Line Treatment', 'Clinical Coding & Terminology']);
const LITE_SKIP_SUBS = new Set(['SNOMED CT concepts', 'ICD-11 codes']);
let SCOPE = 'nurse';
export function setScope(career) { SCOPE = PATHWAY_SCOPE[career] ? career : 'nurse'; }
export function getScope() { return SCOPE; }
export function inScope(q, scope = SCOPE) {
  if (scope !== 'nurselite') return true;
  if (LITE_SKIP_SUBS.has(q.sub)) return false;
  if (LITE_DEEP_CATS.has(q.cat) && q.d >= 4) return false;
  return true;
}

let BANK = null;
// The bank is built in steps (one generator each) so the game can show its
// menu at once and finish the bank in the background; getBank() completes any
// remaining steps synchronously if a question is needed sooner.
const STEPS = [
  () => { add(CORE1, 'core1'); add(CORE2, 'core2'); },
  () => add(genPharm()),
  () => add(genClinical()),
  () => add(genCalc()),
  () => add(genInterp()),
  () => add(genCases()),
  () => add(genCore()),
  () => add(genSpecialty()),
  () => add(genProfessional()),
  () => add(genPharm2()),
  () => add(genTherapeutics()),
  () => add(genSyllabus()),
  () => add(genEmergency()),
  () => add(genCoding()),
  () => add(genErrorsLabs()),
  () => add(genCarePlans()),
  () => add(genPatho()),
  // licensure-style and board-CBT-style exam families (prioritisation,
  // delegation, gases, early warning scores, calculations, labs, SATA, drug safety)
  ...[0, 1].map((i) => () => add(genPriority(i, 2))),
  () => add(genCanWait()),
  ...[0, 1].map((i) => () => add(genDelegation(i, 2))),
  () => add(genABG()),
  () => add(genEWS()),
  () => { add(genIVCalc()); add(genPaedCalc()); },
  () => { add(genMiscCalc()); add(genLabValues()); },
  ...[0, 1, 2].map((i) => () => add(genConditionSATA(i, 3))),
  ...[0, 1, 2, 3].map((i) => () => add(genDrugSafety(i, 4))),
  // 5,000+ more unfolding case studies
  ...[0, 1, 2, 3].map((i) => () => add(genCases2(i))),
];
let stepI = 0; const items = [];
const add = (arr, prefix) => arr.forEach((q, i) => { if (q) items.push(q.id ? q : { ...q, id: `${prefix}-${i}`, style: q.style || (q.cat === 'Clinical Skills Stations' ? 'station' : i % 3 === 0 ? 'board' : 'licensure'), sub: q.sub || 'Core', why: q.why || null }); });
function finish() {
  // de-duplicate by id, and by stem + keyed answer (the same question format may
  // recur with a different correct scenario, but never as an exact repeat)
  const byId = new Map(); const keys = new Set();
  const list = [];
  const keyOf = (q) => q.stem + '||' + (q.type === 'case' ? '' : Array.isArray(q.ans) ? q.ans.map((a) => q.opts[a]).sort().join('|') : q.opts?.[q.ans] ?? '');
  for (const q of items) {
    const k = keyOf(q);
    if (byId.has(q.id) || keys.has(k)) continue;
    if (!validate(q)) continue;
    byId.set(q.id, q); keys.add(k); list.push(q);
  }
  items.length = 0;
  const stats = { total: list.length, byCat: {}, byDiff: [0, 0, 0, 0, 0], byType: {} };
  for (const q of list) {
    stats.byCat[q.cat] = (stats.byCat[q.cat] || 0) + 1; stats.byDiff[q.d]++; stats.byType[q.type] = (stats.byType[q.type] || 0) + 1;
  }
  BANK = { items: list, byId, stats };
  try { localStorage.setItem('bac_bank_total', String(list.length)); localStorage.setItem('bac_bank_cases', String(stats.byType.case || 0)); } catch { /* ignore */ }
  for (const fn of bankWaiters) fn(BANK);
  bankWaiters.length = 0;
}
const bankWaiters = [];
let hurry = false;
/** Build the rest of the bank as fast as possible (a question is waiting). */
export const hurryBank = () => { hurry = true; };
export const bankReady = () => !!BANK;
/** Last known size of the bank (for the menu before it has finished building). */
export const bankTotalHint = () => { try { return +localStorage.getItem('bac_bank_total') || 101000; } catch { return 101000; } };
/** Last known number of unfolding case studies in the bank. */
export const bankCasesHint = () => { try { return +localStorage.getItem('bac_bank_cases') || 0; } catch { return 0; } };
/** Called with the bank once it has finished building. */
export const onBankReady = (fn) => (BANK ? fn(BANK) : bankWaiters.push(fn));
export function getBank() {
  if (BANK) return BANK;
  while (stepI < STEPS.length) STEPS[stepI++]();
  finish();
  return BANK;
}
/** Build the bank a step at a time without blocking frames; resolves with it. */
export function buildBankInBackground() {
  if (BANK) return Promise.resolve(BANK);
  return new Promise((resolve) => {
    bankWaiters.push(resolve);
    // normally only in idle time; when a question is waiting (hurryBank), in
    // quick bursts so the "Please wait" card keeps animating
    const slowIdle = window.requestIdleCallback || ((f) => setTimeout(() => f({ timeRemaining: () => 8 }), 16));
    const idle = (f, o) => (hurry ? setTimeout(() => { const t0 = performance.now(); f({ timeRemaining: () => 60 - (performance.now() - t0) }); }, 0) : slowIdle(f, o));
    const run = (dl) => {
      if (BANK) return;
      do { if (stepI < STEPS.length) STEPS[stepI++](); else { finish(); return; } } while (dl.timeRemaining() > 6);
      idle(run, { timeout: 200 });
    };
    idle(run, { timeout: 200 });
  });
}

function validate(q) {
  if (!q.stem || !q.cat || !(q.d >= 1 && q.d <= 4)) return false;
  if (q.type === 'case') return Array.isArray(q.parts) && q.parts.length >= 3;
  if (!Array.isArray(q.opts) || q.opts.length < 2) return false;
  if (new Set(q.opts.map((o) => String(o).toLowerCase())).size !== q.opts.length) return false;
  if (q.type === 'sata') return Array.isArray(q.ans) && q.ans.length >= 1;
  if (q.type === 'order') return true;
  return Number.isInteger(q.ans) && q.ans >= 0 && q.ans < q.opts.length;
}

// Practice difficulty mix chosen by the player (Settings). Weights for
// Beginner, Intermediate, Advanced, Expert. Each question's tier is drawn at
// random from these weights, so the order is never a fixed cycle. Promotion
// exams and adaptive mocks ignore this and hold everyone to the same standard.
export const DIFF_MIXES = {
  easy: { name: 'Easy only', desc: 'Beginner and Intermediate only', w: [0, 0.6, 0.4, 0, 0] },
  leaneasy: { name: 'Lean easy', desc: 'Mostly easier questions, with some hard ones', w: [0, 0.45, 0.3, 0.17, 0.08] },
  random: { name: 'Random', desc: 'Every tier, in random order', w: [0, 0.25, 0.25, 0.25, 0.25] },
  leanhard: { name: 'Lean hard', desc: 'Mostly Advanced and Expert', w: [0, 0.08, 0.17, 0.35, 0.4] },
  hard: { name: 'Hard only', desc: 'Advanced and Expert only', w: [0, 0, 0, 0.5, 0.5] },
};
let DIFF_MIX = 'random';
export function setDiffMix(k) { DIFF_MIX = DIFF_MIXES[k] ? k : 'random'; }
export function getDiffMix() { return DIFF_MIX; }

/** Practice selection: each item's difficulty tier is drawn at random from the
 * player's mix (every tier by default — nobody is spared). Spreads categories
 * and prefers unseen items. Pass `weights` to override the mix. */
export function selectItems({ cats = null, subs = null, sys = null, cond = null, n = 10, seed = 'x', seen = null, types = null, minD = 1, maxD = 4, weights = null } = {}) {
  const { items } = getBank();
  const r = rngFor('sel' + seed + ':' + Math.random());
  let pool = items.filter((q) => inScope(q) && (!cats || cats.includes(q.cat)) && (!subs || subs.includes(q.sub)) && (!sys || q.sys === sys) && (!cond || q.cond === cond) && (!types || types.includes(q.type)) && q.d >= minD && q.d <= maxD);
  const tiers = [[], [], [], [], []];
  for (const q of shuffle(r, pool)) tiers[q.d].push(q);
  // unseen first inside each tier
  if (seen) for (let t = 1; t <= 4; t++) tiers[t].sort((a, b) => (seen.has(a.id) ? 1 : 0) - (seen.has(b.id) ? 1 : 0));
  // also spread categories: round-robin by category within a tier
  for (let t = 1; t <= 4; t++) tiers[t] = spread(tiers[t]);
  const w = weights || DIFF_MIXES[DIFF_MIX].w;
  const out = []; let guard = 0;
  while (out.length < n && guard++ < n * 10) {
    const avail = [1, 2, 3, 4].filter((t) => tiers[t].length && w[t] > 0);
    const any = avail.length ? avail : [1, 2, 3, 4].filter((t) => tiers[t].length);
    if (!any.length) break;
    const tot = any.reduce((a, t) => a + (avail.length ? w[t] : 1), 0);
    let x = r() * tot; let tt = any[any.length - 1];
    for (const t of any) { if ((x -= avail.length ? w[t] : 1) < 0) { tt = t; break; } }
    out.push(tiers[tt].shift());
  }
  return out;
}
function spread(arr) {
  const groups = new Map();
  for (const q of arr) { const k = q.cat + '|' + (q.sub || ''); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(q); }
  const gs = [...groups.values()]; const out = [];
  let any = true;
  while (any) { any = false; for (const g of gs) if (g.length) { out.push(g.shift()); any = true; } }
  return out;
}

/** Computer-adaptive step: choose next difficulty from running ability. */
// Exam blueprint: share of a full-domain adaptive exam drawn from each category,
// modelled on international licensure test plans (safety, management of care,
// pharmacology, physiological adaptation, reduction of risk, psychosocial…).
export const EXAM_BLUEPRINT = [
  ['Management & Prioritisation', 10], ['Fundamentals & Safety', 8], ['Pharmacology', 12], ['Clinical Reasoning & Diagnosis', 10],
  ['Situational Judgement', 6], ['Leadership, Delegation & Prioritisation', 6], ['Infection Prevention', 4], ['Ethics, Law & Professional Practice', 4],
  ['Adult Health', 6], ['Maternal & Newborn', 4], ['Paediatrics', 4], ['Mental Health', 4], ['Patient Education', 5],
  ['Dosage Calculation', 5], ['Laboratory & ABG Interpretation', 5], ['ECG & Rhythm Recognition', 3], ['Clinical Scores & Formulas', 2],
  ['Rationales', 4], ['Clinical Skills Stations', 3], ['Unfolding Case Studies', 3],
  ['Therapeutics & First-Line Treatment', 5], ['Patient Positioning', 2], ['Basic Medical Sciences', 3], ['Pathology & Microbiology', 3], ['Community & Public Health', 2], ['Surgery & Medical Specialties', 3],
  ['Emergencies & Resuscitation', 5], ['Contraindications', 3], ['Nursing Diagnosis & Care Planning', 4], ['Clinical Coding & Terminology', 1], ['Medication & Clinical Error Correction', 4],
  ['Conditions & Care Plans', 7],
];
// Nurse Plus exams weight the medical-doctor domains more heavily; Nurse Lite
// weights them less (but never drops a domain any exam may test).
const PLUS_BOOST = { 'Clinical Reasoning & Diagnosis': 1.5, 'Therapeutics & First-Line Treatment': 1.6, 'Basic Medical Sciences': 1.7, 'Pathology & Microbiology': 1.7, 'Surgery & Medical Specialties': 1.7, 'Laboratory & ABG Interpretation': 1.3, 'Emergencies & Resuscitation': 1.2, 'Conditions & Care Plans': 1.2 };
const LITE_DAMP = { 'Basic Medical Sciences': 0.5, 'Pathology & Microbiology': 0.5, 'Surgery & Medical Specialties': 0.5, 'Therapeutics & First-Line Treatment': 0.7, 'Clinical Coding & Terminology': 0.5 };
export function blueprint(scope = SCOPE) {
  const f = scope === 'nurselite' ? LITE_DAMP : PLUS_BOOST;
  return EXAM_BLUEPRINT.map(([c, w]) => [c, w * (f[c] || 1)]);
}
function blueprintCat(seed, k) {
  const bp = blueprint();
  const total = bp.reduce((a, [, w]) => a + w, 0);
  let x = rngFor(`${seed}|bp|${k}`)() * total;
  for (const [c, w] of bp) { if ((x -= w) < 0) return c; }
  return bp[0][0];
}
export function nextAdaptive(state, opts) {
  // state: {theta (1–4 float), asked:Set}
  const target = Math.max(1, Math.min(4, Math.round(state.theta)));
  const k = state.asked.size;
  const tries = [];
  if (!opts.cats) { const c = blueprintCat(opts.seed, k); tries.push({ cats: [c], minD: target, maxD: target }, { cats: [c], minD: Math.max(1, target - 1), maxD: Math.min(4, target + 1) }); }
  tries.push({ minD: target, maxD: target }, {});
  for (const t of tries) {
    const pool = selectItems({ ...opts, ...t, n: 3, seed: `${opts.seed}:${k}:${tries.indexOf(t)}`, seen: state.asked, weights: [0, 1, 1, 1, 1] });
    const q = pool.find((x) => !state.asked.has(x.id));
    if (q) return q;
  }
  return null;
}
export function updateTheta(state, d, correct) {
  const step = 0.6 / Math.sqrt(1 + state.asked.size * 0.15);
  state.theta = Math.max(1, Math.min(4.4, state.theta + (correct ? step * (d >= state.theta ? 1 : 0.5) : -step * (d <= state.theta ? 1 : 0.5))));
}

/** Score an answer. Returns {correct, partial (0–1)}. */
export function scoreAnswer(q, resp) {
  if (q.type === 'num') {
    if (resp && typeof resp === 'object' && 'idx' in resp) return { correct: resp.idx === q.ans, partial: resp.idx === q.ans ? 1 : 0 };
    const v = parseFloat(String(resp).replace(/[^0-9.\-]/g, ''));
    const ok = isFinite(v) && Math.abs(v - q.value) <= Math.max(q.tol, Math.abs(q.value) * 0.005);
    return { correct: ok, partial: ok ? 1 : 0 };
  }
  if (q.type === 'sata') {
    const set = new Set(resp || []); const ans = new Set(q.ans);
    let plus = 0, minus = 0; for (const i of set) (ans.has(i) ? plus++ : minus++);
    const partial = Math.max(0, (plus - minus) / ans.size);
    return { correct: plus === ans.size && minus === 0, partial };
  }
  if (q.type === 'order') {
    const seq = resp || []; let ok = 0; for (let i = 0; i < q.ans.length; i++) if (seq[i] === q.ans[i]) ok++;
    return { correct: ok === q.ans.length, partial: ok / q.ans.length };
  }
  return { correct: resp === q.ans, partial: resp === q.ans ? 1 : 0 };
}
