// Fresh licensure-style and board-CBT-style practice items (60,000+). Every
// item is unique (no repeated stem with the same option set), carries a full
// rationale, and is built deterministically so progress saves stay valid.
// Families: prioritisation (see first / can wait), delegation, ABG analysis,
// early warning scores, IV and paediatric calculations, burns and maintenance
// fluids, BMI, MAP, fluid balance, GCS, APGAR, laboratory values, condition
// findings / interventions / teaching (select all that apply), and drug
// safety (contraindications, interactions, monitoring).
import { URGENT, STABLE, DELEGABLE, RN_ONLY, SETTINGS } from '../examData.js';
import { LABS } from '../labs.js';
import { DRUGS } from '../drugs.js';
import { ALL_CONDITIONS, patientIntro } from './genClinical.js';
import { rngFor, mulberry, hashStr, shuffle, pick, sba, sata, num, fmtNum } from './common.js';

const LET = 'ABCDEFGH';
const style = (i) => (i % 2 ? 'board' : 'licensure');
// unique key = stem + the set of options, so the same question frame with a
// different set of clients/tasks counts as a new item, but never a repeat
const uniq = (q) => { if (!q || new Set(q.opts.map((o) => String(o).toLowerCase())).size !== q.opts.length) return null; q.ukey = q.stem + '||' + q.opts.slice().sort().join('|'); return q; };
const dedupe = (a) => [...new Set(a.filter(Boolean))];
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);
// mixed-radix pick: the k-th combination of several word lists (so stems vary)
const vary = (k, ...lists) => lists.map((l) => { const v = l[k % l.length]; k = Math.floor(k / l.length); return v; });
const TIMES = ['At 07:30', 'At 08:15', 'At 10:00', 'At 13:45', 'At 15:20', 'At 19:30', 'At 20:10', 'At 23:00', 'At 02:40', 'At 05:50'];
const ASK_FIRST = ['Which client should the nurse assess FIRST?', 'Which client should the nurse see first?', 'Which client is the nurse’s highest priority?', 'To which client should the nurse go first?'];
const ASK_LAST = ['Which client can the nurse safely attend to LAST?', 'Which client’s findings are expected, so this client can wait?', 'Which client is the LOWEST priority right now?'];

/** Pick k distinct indexes from n using r, skipping sets already used. */
function combos(r, n, k, count, seen = new Set(), tries = count * 6) {
  const out = [];
  while (out.length < count && tries-- > 0) {
    const s = new Set(); while (s.size < k) s.add(Math.floor(r() * n));
    const key = [...s].sort((a, b) => a - b).join(',');
    if (seen.has(key)) continue; seen.add(key); out.push([...s]);
  }
  return out.filter(Boolean);
}

// ------------------------------------------------------------ prioritisation
export function genPriority(part = 0, parts = 1) {
  const out = [];
  URGENT.forEach(([u, why, abc], ui) => {
    if (ui % parts !== part) return;
    const r = rngFor('xp-' + ui);
    combos(r, STABLE.length, 3, 130).forEach((tri, k) => {
      const [time, setting, ask] = vary(k * 7 + ui, TIMES, SETTINGS, ASK_FIRST);
      const opts = [{ t: u, why: `Priority: ${why}.` }, ...tri.map((i) => ({ t: STABLE[i][0], why: `Can wait: ${STABLE[i][1]}.` }))];
      const rat = `See first: ${lc(u)}. ${why}. Use ABCDE (airway, breathing, circulation, disability, exposure) and "actual over potential" problems: this is a ${abc.toLowerCase()} problem. The other clients are stable or have expected findings — ${tri.map((i) => `${lc(STABLE[i][0])}: ${STABLE[i][1].toLowerCase()}`).join('; ')}.`;
      out.push(uniq(sba(`xp-${ui}-${k}`, { cat: k % 3 ? 'Leadership, Delegation & Prioritisation' : 'Management & Prioritisation', sub: 'Prioritisation', d: 3, style: style(k) }, `${time}, a nurse ${setting} receives report on four clients. ${ask}`, opts[0], opts.slice(1), rat)));
    });
  });
  return out.filter(Boolean);
}
export function genCanWait(part = 0, parts = 1) {
  const out = [];
  STABLE.forEach(([s, why], si) => {
    if (si % parts !== part) return;
    const r = rngFor('xw-' + si);
    combos(r, URGENT.length, 3, 66).forEach((tri, k) => {
      const opts = [{ t: s, why: `Expected/stable: ${why}.` }, ...tri.map((i) => ({ t: URGENT[i][0], why: `Needs urgent attention: ${URGENT[i][1]}.` }))];
      const rat = `${s} — ${why.toLowerCase()}. This client can safely be seen later. The others need prompt assessment: ${tri.map((i) => `${lc(URGENT[i][0])} (${URGENT[i][1].toLowerCase()})`).join('; ')}.`;
      out.push(uniq(sba(`xw-${si}-${k}`, { cat: 'Leadership, Delegation & Prioritisation', sub: 'Prioritisation', d: 3, style: style(k + 1) }, (() => { const [time, setting, ask] = vary(k * 5 + si, TIMES, SETTINGS, ASK_LAST); return `${time}, a nurse ${setting} reviews four clients. ${ask}`; })(), opts[0], opts.slice(1), rat)));
    });
  });
  return out.filter(Boolean);
}

// ---------------------------------------------------------------- delegation
export function genDelegation(part = 0, parts = 1) {
  const out = [];
  const roles = ['a healthcare assistant', 'a nursing assistant', 'a trained care support worker', 'an assistant practitioner on the ward'];
  DELEGABLE.forEach(([t, why], di) => {
    if (di % parts !== part) return;
    const r = rngFor('xd-' + di);
    combos(r, RN_ONLY.length, 3, 200).forEach((tri, k) => {
      const opts = [{ t, why: `Delegable: ${why}.` }, ...tri.map((i) => ({ t: RN_ONLY[i][0], why: `Registered nurse only: ${RN_ONLY[i][1]}.` }))];
      const rat = `Delegate: "${t}" — ${why.toLowerCase()}. Delegation rules: assistants can carry out routine, predictable tasks for STABLE clients after training; the registered nurse keeps assessment, teaching, evaluation, medicines (especially IV) and care of unstable clients, and stays accountable. Not delegable here: ${tri.map((i) => `${lc(RN_ONLY[i][0])} (${RN_ONLY[i][1].toLowerCase()})`).join('; ')}.`;
      out.push(uniq(sba(`xd-${di}-${k}`, { cat: 'Leadership, Delegation & Prioritisation', sub: 'Delegation', d: 2, style: style(k) }, (() => { const [role, setting, time, ask] = vary(k, roles, SETTINGS, TIMES, ['Which task is appropriate to delegate?', 'Which task can be safely delegated?', 'Which task may the nurse assign to this colleague?']); return `${time}, a registered nurse ${setting} is working with ${role}. ${ask}`; })(), opts[0], opts.slice(1), rat)));
    });
  });
  RN_ONLY.forEach(([t, why], ri) => {
    if (ri % parts !== part) return;
    const r = rngFor('xn-' + ri);
    combos(r, DELEGABLE.length, 3, 150).forEach((tri, k) => {
      const opts = [{ t, why: `Must not be delegated: ${why}.` }, ...tri.map((i) => ({ t: DELEGABLE[i][0], why: `Can be delegated: ${DELEGABLE[i][1]}.` }))];
      const rat = `Keep: "${t}" — ${why.toLowerCase()}. The registered nurse keeps assessment, planning, teaching, evaluation, IV and high-risk medicines and unstable clients. The other tasks are routine care for stable clients that a trained assistant can do: ${tri.map((i) => lc(DELEGABLE[i][0])).join('; ')}.`;
      out.push(uniq(sba(`xn-${ri}-${k}`, { cat: 'Leadership, Delegation & Prioritisation', sub: 'Delegation', d: 2, style: style(k + 1) }, (() => { const [role, setting, time, ask] = vary(k, roles, SETTINGS, TIMES, ['Which task must the registered nurse NOT delegate?', 'Which task should the registered nurse keep?', 'Which task is NOT appropriate to delegate?']); return `${time}, a nurse ${setting} is planning care with ${role}. ${ask}`; })(), opts[0], opts.slice(1), rat)));
    });
  });
  return out.filter(Boolean);
}

// ----------------------------------------------------------------------- ABGs
const ABG_CATS = ['Respiratory acidosis, uncompensated', 'Respiratory acidosis, partially compensated', 'Respiratory acidosis, fully compensated', 'Respiratory alkalosis, uncompensated', 'Respiratory alkalosis, partially compensated', 'Respiratory alkalosis, fully compensated', 'Metabolic acidosis, uncompensated', 'Metabolic acidosis, partially compensated', 'Metabolic acidosis, fully compensated', 'Metabolic alkalosis, uncompensated', 'Metabolic alkalosis, partially compensated', 'Metabolic alkalosis, fully compensated', 'Mixed respiratory and metabolic acidosis', 'Mixed respiratory and metabolic alkalosis', 'Normal acid–base balance'];
const ABG_CTX = {
  'Respiratory acidosis': ['with a COPD exacerbation', 'after an opioid overdose', 'with Guillain–Barré syndrome and a weak cough', 'who is drowsy after sedation', 'with severe obesity hypoventilation', 'with myasthenic crisis'],
  'Respiratory alkalosis': ['having a panic attack', 'with a suspected pulmonary embolism', 'at high altitude', 'with early salicylate toxicity', 'with pain and fast breathing after surgery', 'with early sepsis and tachypnoea'],
  'Metabolic acidosis': ['with diabetic ketoacidosis', 'with septic shock', 'with severe diarrhoea', 'with acute kidney injury', 'after a prolonged seizure', 'with lactic acidosis from poor perfusion'],
  'Metabolic alkalosis': ['with prolonged vomiting', 'on continuous nasogastric suction', 'taking high-dose loop diuretics', 'after excessive antacid use', 'with hypokalaemia from diuretics', 'with pyloric stenosis (an infant)'],
};
function classifyABG(ph, co2, hco3) {
  const acid = ph < 7.35, alk = ph > 7.45; const co2H = co2 > 45, co2L = co2 < 35, hH = hco3 > 26, hL = hco3 < 22;
  if (!acid && !alk) {
    if (!co2H && !co2L && !hH && !hL) return 'Normal acid–base balance';
    if (ph < 7.4) { if (co2H && hH) return 'Respiratory acidosis, fully compensated'; if (hL && co2L) return 'Metabolic acidosis, fully compensated'; }
    else { if (co2L && hL) return 'Respiratory alkalosis, fully compensated'; if (hH && co2H) return 'Metabolic alkalosis, fully compensated'; }
    return null;
  }
  if (acid) {
    if (co2H && hL) return 'Mixed respiratory and metabolic acidosis';
    if (co2H) return hH ? 'Respiratory acidosis, partially compensated' : 'Respiratory acidosis, uncompensated';
    if (hL) return co2L ? 'Metabolic acidosis, partially compensated' : 'Metabolic acidosis, uncompensated';
    return null;
  }
  if (co2L && hH) return 'Mixed respiratory and metabolic alkalosis';
  if (co2L) return hL ? 'Respiratory alkalosis, partially compensated' : 'Respiratory alkalosis, uncompensated';
  if (hH) return co2H ? 'Metabolic alkalosis, partially compensated' : 'Metabolic alkalosis, uncompensated';
  return null;
}
export function genABG() {
  const out = []; let n = 0;
  for (let p = 705; p <= 765; p++) for (let co2 = 18; co2 <= 92; co2++) {
    const ph = p / 100; const hco3 = Math.round(0.03 * co2 * Math.pow(10, ph - 6.1));
    if (hco3 < 8 || hco3 > 48) continue;
    if (Math.abs(6.1 + Math.log10(hco3 / (0.03 * co2)) - ph) > 0.012) continue;
    const cat = classifyABG(ph, co2, hco3); if (!cat) continue;
    const id = `xa-${p}-${co2}`; const r = rngFor(id);
    const base = Object.keys(ABG_CTX).find((k) => cat.startsWith(k));
    const ctx = base ? pick(r, ABG_CTX[base]) : cat.startsWith('Mixed') ? pick(r, ['in cardiac arrest', 'with septic shock and respiratory failure', 'with vomiting who is hyperventilating from pain']) : 'attending a routine pre-operative check';
    const kpa = (co2 * 0.133).toFixed(1);
    const stem = `A client ${ctx} has arterial blood gases: pH ${ph.toFixed(2)}, PaCO₂ ${co2} mmHg (${kpa} kPa), HCO₃⁻ ${hco3} mmol/L. How should the nurse interpret these results?`;
    const wrong = shuffle(r, ABG_CATS.filter((x) => x !== cat && (x.split(',')[0] === cat.split(',')[0] || r() < 0.35))).slice(0, 3);
    const rat = `Step 1 — pH ${ph.toFixed(2)}: ${ph < 7.35 ? 'acidaemia (below 7.35)' : ph > 7.45 ? 'alkalaemia (above 7.45)' : `within 7.35–7.45 (on the ${ph < 7.4 ? 'acid' : 'alkaline'} side of 7.40)`}. Step 2 — PaCO₂ ${co2} mmHg (normal 35–45): ${co2 > 45 ? 'high (respiratory acid)' : co2 < 35 ? 'low (respiratory base)' : 'normal'}. Step 3 — HCO₃⁻ ${hco3} (normal 22–26): ${hco3 > 26 ? 'high (metabolic base)' : hco3 < 22 ? 'low (metabolic acid)' : 'normal'}. Step 4 — the value that matches the pH direction is the cause; if the other value moves the opposite way, compensation is occurring (full if pH is normal). Answer: ${cat}. ${base ? `Typical cause: ${ctx.replace(/^with |^having |^after |^taking |^on |^at /, '')}.` : ''}`;
    out.push(uniq(sba(id, { cat: 'Laboratory & ABG Interpretation', sub: 'ABG analysis', d: /fully|Mixed/.test(cat) ? 4 : 3, style: style(n++) }, stem, cat, wrong, rat)));
  }
  return out.filter(Boolean);
}

// ------------------------------------------------------ early warning scores
const ews = (v) => {
  const s = {};
  s.rr = v.rr <= 8 ? 3 : v.rr <= 11 ? 1 : v.rr <= 20 ? 0 : v.rr <= 24 ? 2 : 3;
  s.spo2 = v.spo2 <= 91 ? 3 : v.spo2 <= 93 ? 2 : v.spo2 <= 95 ? 1 : 0;
  s.o2 = v.o2 ? 2 : 0;
  s.sbp = v.sbp <= 90 ? 3 : v.sbp <= 100 ? 2 : v.sbp <= 110 ? 1 : v.sbp <= 219 ? 0 : 3;
  s.hr = v.hr <= 40 ? 3 : v.hr <= 50 ? 1 : v.hr <= 90 ? 0 : v.hr <= 110 ? 1 : v.hr <= 130 ? 2 : 3;
  s.acvpu = v.acvpu === 'Alert' ? 0 : 3;
  s.t = v.t <= 35 ? 3 : v.t <= 36 ? 1 : v.t <= 38 ? 0 : v.t <= 39 ? 1 : 2;
  return s;
};
const EWS_RESP = ['Continue routine observations at least every 12 hours', 'Increase observations to at least every 4–6 hours and inform the registered nurse in charge', 'Urgent ward-based review by a clinician; observations at least hourly', 'Urgent response: hourly observations and urgent review by a clinician competent in acute illness', 'Emergency response: continuous monitoring and immediate review by a critical-care-competent team'];
export function genEWS(part = 0, parts = 1) {
  const out = []; const seen = new Set();
  const r = rngFor('xe-' + part); let k = 0;
  const target = Math.ceil(6000 / parts);
  while (out.length < target && k < target * 4) {
    k++;
    const v = { rr: pick(r, [7, 8, 10, 11, 14, 16, 18, 20, 22, 24, 26, 30, 34]), spo2: pick(r, [88, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99]), o2: r() < 0.35, sbp: pick(r, [82, 88, 90, 96, 100, 104, 110, 118, 126, 138, 150, 172, 198, 224]), hr: pick(r, [38, 44, 48, 56, 64, 72, 84, 90, 96, 104, 110, 116, 124, 134, 142]), acvpu: r() < 0.82 ? 'Alert' : pick(r, ['New confusion', 'Responds to voice', 'Responds to pain']), t: pick(r, [34.8, 35.4, 35.9, 36.4, 36.8, 37.2, 37.9, 38.4, 38.9, 39.3, 39.8]) };
    const key = JSON.stringify(v); if (seen.has(key)) continue; seen.add(key);
    const s = ews(v); const total = Object.values(s).reduce((a, b) => a + b, 0);
    const red = Object.values(s).some((x) => x === 3);
    const obs = `RR ${v.rr}/min, SpO₂ ${v.spo2}% on ${v.o2 ? 'oxygen 2 L/min' : 'room air'}, BP ${v.sbp}/${Math.round(v.sbp * 0.6)} mmHg, pulse ${v.hr}/min, ${v.acvpu.toLowerCase()}, temperature ${v.t} °C`;
    const breakdown = `RR ${s.rr} + SpO₂ ${s.spo2} + oxygen ${s.o2} + systolic BP ${s.sbp} + pulse ${s.hr} + consciousness ${s.acvpu} + temperature ${s.t} = ${total}`;
    const id = `xe-${part}-${k}`;
    if (k % 2) {
      out.push(uniq(num(id, { cat: 'Clinical Scores & Formulas', sub: 'Early warning score', d: 2, style: style(k) }, `Calculate the aggregate early warning score (standard SpO₂ scale) for an adult: ${obs}.`, total, 'points', 0, [total - s.o2, total + 1, total - 2, total + 3, Math.max(0, total - s.acvpu)], `${breakdown}. Each parameter scores 0–3; supplemental oxygen adds 2 and any new confusion (or response only to voice/pain/unresponsive) scores 3.`)));
    } else {
      const lvl = total >= 7 ? 4 : total >= 5 ? 3 : red ? 2 : total >= 1 ? 1 : 0;
      out.push(uniq(sba(id, { cat: 'Situational Judgement', sub: 'Early warning score response', d: 3, style: style(k) }, `An adult's observations are: ${obs}. Using the aggregate early warning score, what is the most appropriate response?`, EWS_RESP[lvl], EWS_RESP.filter((_, i) => i !== lvl).slice(0, 3), `Score: ${breakdown}${red ? ' (a single parameter scores 3 — a "red" score)' : ''}. Response: ${EWS_RESP[lvl]}. Thresholds: 0 routine; 1–4 increase frequency and inform the nurse in charge; a 3 in one parameter needs urgent ward-based review; 5–6 urgent response; 7 or more emergency response.`)));
    }
  }
  return out.filter(Boolean);
}

// ---------------------------------------------------------------- calculations
const FLUIDS = ['0.9% sodium chloride', 'compound sodium lactate (Hartmann’s)', '5% glucose', '4% glucose with 0.18% sodium chloride'];
export function genIVCalc() {
  const out = []; let n = 0;
  const vols = [100, 250, 500, 750, 1000, 1500, 2000, 3000];
  for (const v of vols) for (let h = 1; h <= 24; h++) for (const f of FLUIDS.slice(0, 3)) {
    const ans = v / h; if (ans < 4) continue;
    out.push(uniq(num(`xi-${v}-${h}-${f.length}`, { cat: 'Dosage Calculation', sub: 'IV infusion rate', d: 1, style: style(n++) }, `${v} mL of ${f} is prescribed over ${h} hour${h > 1 ? 's' : ''} using a volumetric pump. At what rate (mL/h) should the pump be set?`, ans, 'mL/h', 0, [v / (h * 60), (v / h) * 1.1, v * h, ans / 2], `Rate (mL/h) = volume ÷ time in hours = ${v} ÷ ${h} = ${fmtNum(ans, 0)} mL/h.`)));
  }
  const times = [0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 24];
  for (const v of vols) for (const h of times) for (const df of [10, 15, 20, 60]) for (const f of FLUIDS) {
    const ans = (v * df) / (h * 60); if (ans < 3 || ans > 250) continue;
    out.push(uniq(num(`xg-${v}-${h}-${df}-${f.length}`, { cat: 'Dosage Calculation', sub: 'Gravity drip rate', d: 2, style: style(n++) }, `Infuse ${v} mL of ${f} over ${h * 60 >= 120 ? `${h} hours` : `${h * 60} minutes`} by gravity using a giving set that delivers ${df} drops/mL. How many drops per minute?`, ans, 'drops/min', 0, [v / (h * 60), (v * df) / h, ans * 1.5, (v * 20) / (h * 60)], `Drops/min = (volume × drop factor) ÷ time in minutes = (${v} × ${df}) ÷ ${h * 60} = ${fmtNum(ans, 1)}, round to ${fmtNum(ans, 0)} drops/min.`)));
  }
  for (const left of [50, 100, 150, 200, 250, 300, 400, 500, 600, 750, 900, 1000]) for (const rate of [25, 40, 50, 60, 75, 80, 100, 120, 125, 150, 167, 200, 250]) {
    const hrs = left / rate; if (hrs > 30 || hrs < 0.25) continue;
    out.push(uniq(num(`xt-${left}-${rate}`, { cat: 'Dosage Calculation', sub: 'Infusion time remaining', d: 2, style: style(n++) }, `An infusion has ${left} mL remaining and is running at ${rate} mL/h. How many hours until it finishes? (to 1 decimal place)`, hrs, 'hours', 1, [rate / left, left / rate * 60, hrs + 1, hrs / 2], `Time = volume ÷ rate = ${left} ÷ ${rate} = ${fmtNum(hrs, 2)} hours (${Math.floor(hrs)} h ${Math.round((hrs % 1) * 60)} min).`)));
  }
  // heparin infusion
  for (const [units, ml] of [[25000, 50], [25000, 250], [25000, 500], [20000, 500], [10000, 100]]) for (let uh = 400; uh <= 2000; uh += 50) {
    const rate = (uh * ml) / units; if (rate > 200) continue;
    out.push(uniq(num(`xh-${units}-${ml}-${uh}`, { cat: 'Dosage Calculation', sub: 'High-alert infusions', d: 3, style: style(n++) }, `Heparin ${units.toLocaleString('en-GB')} units in ${ml} mL is prescribed at ${uh} units/hour. What rate (mL/h) should the pump be set to? (1 decimal place)`, rate, 'mL/h', 1, [uh / units * 100, units / uh / ml, rate * 10, rate / 10], `Concentration = ${units} ÷ ${ml} = ${fmtNum(units / ml, 1)} units/mL. Rate = ${uh} ÷ ${fmtNum(units / ml, 1)} = ${fmtNum(rate, 1)} mL/h. Heparin is a high-alert medicine: independent double check and APTT/anti-Xa monitoring.`)));
  }
  // vasoactive mcg/kg/min
  for (const [drug, mg, ml, doses] of [['Noradrenaline (norepinephrine)', 4, 50, [0.02, 0.05, 0.08, 0.1, 0.15, 0.2, 0.25, 0.3]], ['Noradrenaline (norepinephrine)', 8, 50, [0.05, 0.1, 0.15, 0.2, 0.3, 0.4]], ['Dobutamine', 250, 50, [2.5, 5, 7.5, 10, 15]], ['Dopamine', 200, 50, [2, 3, 5, 8, 10]]]) for (let w = 40; w <= 130; w += 5) for (const dose of doses) {
    const conc = (mg * 1000) / ml; const rate = (dose * w * 60) / conc; if (rate < 0.3 || rate > 60) continue;
    out.push(uniq(num(`xv-${drug.length}-${mg}-${w}-${dose}`, { cat: 'Dosage Calculation', sub: 'Vasoactive infusions', d: 4, style: style(n++) }, `${drug} ${mg} mg in ${ml} mL is prescribed at ${dose} micrograms/kg/min for a ${w} kg client. What rate (mL/h)? (1 decimal place)`, rate, 'mL/h', 1, [(dose * w) / conc, (dose * w * 60) / (mg * 1000), rate * 1000 / 1000 * 60, rate * 2], `Concentration = ${mg * 1000} mcg ÷ ${ml} mL = ${fmtNum(conc, 1)} mcg/mL. Dose per hour = ${dose} × ${w} × 60 = ${fmtNum(dose * w * 60, 1)} mcg/h. Rate = ${fmtNum(dose * w * 60, 1)} ÷ ${fmtNum(conc, 1)} = ${fmtNum(rate, 1)} mL/h.`)));
  }
  return out.filter(Boolean);
}
// paediatric weight-based doses: [drug, mg/kg, max mg, concentration mg/mL, form, note]
const PAED = [
  ['Paracetamol', 15, 1000, 24, 'oral suspension 120 mg/5 mL', 'up to 4 doses in 24 hours'],
  ['Ibuprofen', 10, 400, 20, 'oral suspension 100 mg/5 mL', 'give with food; avoid in dehydration'],
  ['Amoxicillin', 30, 1000, 50, 'oral suspension 250 mg/5 mL', 'three times daily'],
  ['Flucloxacillin', 25, 1000, 25, 'oral solution 125 mg/5 mL', 'four times daily, on an empty stomach'],
  ['Azithromycin', 10, 500, 40, 'oral suspension 200 mg/5 mL', 'once daily'],
  ['Cefalexin', 25, 1000, 50, 'oral suspension 250 mg/5 mL', 'twice or three times daily'],
  ['Prednisolone', 1, 40, 1, 'oral solution 1 mg/mL', 'once daily with food'],
  ['Dexamethasone', 0.15, 10, 0.4, 'oral solution 2 mg/5 mL', 'single dose for croup'],
  ['Ondansetron', 0.15, 4, 0.8, 'oral solution 4 mg/5 mL', 'for vomiting'],
  ['Gentamicin', 7, 560, 40, 'injection 40 mg/mL', 'once daily; check levels'],
  ['Ceftriaxone', 80, 4000, 100, 'reconstituted injection 100 mg/mL', 'once daily (not with calcium in neonates)'],
  ['Furosemide', 1, 40, 10, 'injection 10 mg/mL', 'monitor potassium and urine output'],
  ['Midazolam (buccal)', 0.3, 10, 5, 'oromucosal solution 5 mg/mL', 'for a seizure lasting 5 minutes or more'],
  ['Adrenaline (epinephrine) 1:1000 IM', 0.01, 0.5, 1, 'injection 1 mg/mL', 'anterolateral thigh for anaphylaxis'],
  ['Naloxone', 0.1, 2, 0.4, 'injection 400 micrograms/mL', 'repeat if needed; watch for re-sedation'],
  ['Morphine (oral)', 0.2, 10, 2, 'oral solution 10 mg/5 mL', 'monitor sedation and breathing'],
  ['Artesunate (IV)', 3, 400, 10, 'reconstituted 60 mg in 6 mL (10 mg/mL)', '3 mg/kg if under 20 kg; 2.4 mg/kg if 20 kg or more'],
];
export function genPaedCalc() {
  const out = []; let n = 0;
  for (const [drug, mgkg, max, conc, form, note] of PAED) for (let w2 = 6; w2 <= 100; w2++) {
    const w = w2 / 2; let perKg = mgkg;
    if (drug.startsWith('Artesunate') && w >= 20) perKg = 2.4;
    const raw = perKg * w; const dose = Math.min(raw, max); const capped = raw > max;
    const dp = dose < 1 ? 2 : dose < 10 ? 1 : 0;
    const meta = { cat: 'Dosage Calculation', sub: 'Paediatric weight-based dosing', d: 3, style: style(n++), sys: 'peds' };
    const rat1 = `Dose = ${perKg} mg/kg × ${w} kg = ${fmtNum(raw, 2)} mg${capped ? `, which exceeds the maximum single dose of ${max} mg — so give ${max} mg` : ''}. ${drug}: ${note}. Always check the local children's formulary and a second checker.`;
    out.push(uniq(num(`xk-${drug.length}-${mgkg}-${w2}`, meta, `A child weighing ${w} kg is prescribed ${drug} ${perKg} mg/kg${capped ? '' : ''} (maximum ${max} mg per dose). What dose in mg should be given?`, dose, 'mg', dp, [raw * 10, raw / 10, perKg * w * 2, dose * 1.5], rat1)));
    const vol = dose / conc; const dpv = vol < 1 ? 2 : 1;
    out.push(uniq(num(`xm-${drug.length}-${mgkg}-${w2}`, { ...meta, d: 3 }, `A ${w} kg child needs ${drug} ${perKg} mg/kg (maximum ${max} mg). The product available is ${form}. What volume in mL should be given?`, vol, 'mL', dpv, [raw / conc * 10, dose * conc, vol * 5, vol / 2], `${rat1} Volume = dose ÷ concentration = ${fmtNum(dose, 2)} mg ÷ ${conc} mg/mL = ${fmtNum(vol, 2)} mL.`)));
  }
  // weight-based fluids
  for (let w = 3; w <= 60; w++) {
    const daily = w <= 10 ? w * 100 : w <= 20 ? 1000 + (w - 10) * 50 : 1500 + (w - 20) * 20; const hourly = daily / 24;
    const m = { cat: 'Dosage Calculation', sub: 'Paediatric fluids', d: 2, style: style(n++), sys: 'peds' };
    const why = `Holliday–Segar: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg, 20 mL/kg/day for each kg above 20. For ${w} kg = ${fmtNum(daily, 0)} mL/day = ${fmtNum(hourly, 1)} mL/h.`;
    out.push(uniq(num(`xf-d-${w}`, m, `Calculate the daily maintenance fluid requirement for a child weighing ${w} kg.`, daily, 'mL/day', 0, [w * 100, w * 50, daily * 1.5, w * 24], why)));
    out.push(uniq(num(`xf-h-${w}`, m, `What hourly maintenance fluid rate is required for a child weighing ${w} kg? (1 decimal place)`, hourly, 'mL/h', 1, [daily, w * 4, hourly * 2, w * 100 / 24], why)));
    for (const [what, mlkg, txt] of [['bolus', 10, '0.9% sodium chloride 10 mL/kg fluid bolus for shock'], ['glucose', 2, '10% glucose 2 mL/kg for hypoglycaemia'], ['blood', 15, 'packed red cells 15 mL/kg']]) {
      out.push(uniq(num(`xf-${what}-${w}`, m, `A ${w} kg child is prescribed ${txt}. What volume (mL)?`, w * mlkg, 'mL', 0, [w * mlkg * 10, w + mlkg, w * mlkg / 2, w * (mlkg + 10)], `${mlkg} mL/kg × ${w} kg = ${w * mlkg} mL. Reassess after each bolus.`)));
    }
  }
  return out.filter(Boolean);
}
export function genMiscCalc() {
  const out = []; let n = 0;
  // Parkland
  for (let w = 40; w <= 130; w += 2) for (let tb = 15; tb <= 70; tb += 5) {
    const total = 4 * w * tb; const first8 = total / 2 / 8;
    const why = `Parkland formula: 4 mL × weight (kg) × %TBSA = 4 × ${w} × ${tb} = ${total} mL of compound sodium lactate over 24 hours, from the time of the burn. Half (${total / 2} mL) in the first 8 hours = ${fmtNum(first8, 0)} mL/h; the rest over the next 16 hours. Titrate to urine output 0.5 mL/kg/h.`;
    const m = { cat: 'Dosage Calculation', sub: 'Burns fluid resuscitation', d: 3, style: style(n++) };
    out.push(uniq(num(`xb-t-${w}-${tb}`, m, `A ${w} kg adult has ${tb}% total body surface area burns. Using the Parkland formula, what is the total fluid for the first 24 hours (mL)?`, total, 'mL', 0, [2 * w * tb, total / 2, w * tb, total * 2], why)));
    out.push(uniq(num(`xb-r-${w}-${tb}`, m, `A ${w} kg adult with ${tb}% TBSA burns: at what rate (mL/h) should fluid run for the first 8 hours (Parkland)?`, first8, 'mL/h', 0, [total / 24, total / 8, first8 * 2, total / 16 / 2], why)));
  }
  // BMI
  for (let w = 40; w <= 160; w += 2) for (let hcm = 145; hcm <= 200; hcm += 5) {
    const bmi = w / Math.pow(hcm / 100, 2);
    const band = bmi < 18.5 ? 'underweight' : bmi < 25 ? 'healthy weight' : bmi < 30 ? 'overweight' : bmi < 40 ? 'obese' : 'severely obese';
    out.push(uniq(num(`xq-${w}-${hcm}`, { cat: 'Clinical Scores & Formulas', sub: 'BMI', d: 1, style: style(n++) }, `Calculate the body mass index of an adult who weighs ${w} kg and is ${hcm} cm tall. (1 decimal place)`, bmi, 'kg/m²', 1, [w / (hcm / 100), w / hcm * 100, bmi * 1.2, (w / Math.pow(hcm, 2)) * 1000], `BMI = weight (kg) ÷ height (m)² = ${w} ÷ ${(hcm / 100).toFixed(2)}² = ${fmtNum(bmi, 1)} kg/m² (${band}).`)));
  }
  // MAP
  for (let s = 70; s <= 220; s += 4) for (let d = 36; d <= 130; d += 4) {
    if (d >= s - 20) continue;
    const map = (s + 2 * d) / 3;
    out.push(uniq(num(`xmap-${s}-${d}`, { cat: 'Clinical Scores & Formulas', sub: 'Mean arterial pressure', d: 2, style: style(n++) }, `A client's blood pressure is ${s}/${d} mmHg. Calculate the mean arterial pressure (whole number).`, map, 'mmHg', 0, [(s + d) / 2, (2 * s + d) / 3, s - d, map + 10], `MAP = (systolic + 2 × diastolic) ÷ 3 = (${s} + 2 × ${d}) ÷ 3 = ${fmtNum(map, 0)} mmHg. A MAP of at least 65 mmHg is needed to perfuse the organs.${map < 65 ? ' This MAP is too low — escalate.' : ''}`)));
  }
  // fluid balance
  const r = rngFor('xfb');
  const ins = [['oral fluids', [150, 200, 250, 300, 400]], ['IV infusion', [500, 750, 1000, 1250]], ['IV antibiotic', [50, 100]], ['nasogastric feed', [300, 600, 900]], ['IV flush', [10, 20]]];
  const outs = [['urine', [300, 450, 600, 850, 1200, 1500]], ['vomit', [100, 200, 350]], ['wound drain', [40, 80, 150]], ['nasogastric aspirate', [100, 250, 400]], ['stoma output', [200, 350, 500]]];
  const seenFB = new Set();
  for (let k = 0; out.length < 99999 && k < 9000; k++) {
    const i = shuffle(r, ins).slice(0, 2 + Math.floor(r() * 3)).map(([n2, v]) => [n2, pick(r, v)]);
    const o = shuffle(r, outs).slice(0, 1 + Math.floor(r() * 3)).map(([n2, v]) => [n2, pick(r, v)]);
    const key = JSON.stringify([i, o]); if (seenFB.has(key)) continue; seenFB.add(key);
    const I = i.reduce((a, b) => a + b[1], 0), O = o.reduce((a, b) => a + b[1], 0), bal = I - O;
    if (seenFB.size > 2600) break;
    out.push(uniq(num(`xfb-${k}`, { cat: 'Dosage Calculation', sub: 'Fluid balance', d: 2, style: style(n++) }, `Over 12 hours a client's intake is: ${i.map(([a, b]) => `${a} ${b} mL`).join(', ')}. Output is: ${o.map(([a, b]) => `${a} ${b} mL`).join(', ')}. What is the fluid balance (mL)? (Use a minus sign for a negative balance.)`, bal, 'mL', 0, [I + O, -bal, I, bal + 500], `Intake ${I} mL − output ${O} mL = ${bal > 0 ? '+' : ''}${bal} mL (${bal >= 0 ? 'positive' : 'negative'} balance). Include every route: oral, IV, flushes and feeds in; urine, vomit, drains, aspirates and stoma out.`)));
  }
  // GCS
  const E = ['does not open eyes', 'opens eyes to pressure', 'opens eyes to sound', 'opens eyes spontaneously'];
  const Vb = ['makes no sounds', 'makes sounds (groans) only', 'says inappropriate words', 'is confused in conversation', 'is orientated'];
  const M = ['makes no movement', 'extends limbs to pain (abnormal extension)', 'flexes abnormally to pain', 'withdraws from pain (normal flexion)', 'localises to pain', 'obeys commands'];
  const ctxs = ['after a fall', 'with a head injury', 'after a seizure', 'with suspected meningitis', 'after an overdose', 'with a stroke', 'with hepatic encephalopathy', 'after a road traffic collision'];
  let gi = 0;
  for (let e = 0; e < 4; e++) for (let v = 0; v < 5; v++) for (let mm = 0; mm < 6; mm++) for (const cx of ctxs) {
    if ((e + v + mm + gi++) % 2) continue;
    const t = e + v + mm + 3;
    out.push(uniq(num(`xgcs-${e}${v}${mm}-${cx.length}`, { cat: 'Clinical Scores & Formulas', sub: 'Glasgow Coma Scale', d: 2, style: style(n++) }, `A client ${cx} ${E[e]}, ${Vb[v]} and ${M[mm]}. What is the Glasgow Coma Scale score?`, t, '/15', 0, [t + 1, t - 1, e + v + mm, t + 2], `Eyes ${e + 1} + verbal ${v + 1} + motor ${mm + 1} = ${t}/15.${t <= 8 ? ' A GCS of 8 or less means the airway is at risk — call for anaesthetic support.' : ''}`)));
  }
  // APGAR
  const AP = [['heart rate absent', 'heart rate below 100/min', 'heart rate 100/min or more'], ['no breathing', 'weak, irregular cry', 'strong cry'], ['limp', 'some flexion of the limbs', 'active movement'], ['no response to stimulation', 'grimaces', 'cries or pulls away'], ['blue or pale all over', 'body pink, hands and feet blue', 'pink all over']];
  for (let a = 0; a < 243; a++) {
    const s = [0, 1, 2, 3, 4].map((i) => Math.floor(a / Math.pow(3, i)) % 3); const t = s.reduce((x, y) => x + y, 0);
    for (const when of [1, 5]) out.push(uniq(num(`xap-${a}-${when}`, { cat: 'Clinical Scores & Formulas', sub: 'APGAR', d: 2, style: style(n++), sys: 'maternal' }, `At ${when} minute${when > 1 ? 's' : ''} after birth a baby has a ${AP[0][s[0]]}, ${AP[1][s[1]]}, is ${AP[2][s[2]].replace(/^some/, 'showing some')}, ${AP[3][s[3]]} and is ${AP[4][s[4]]}. What is the APGAR score?`, t, '/10', 0, [t + 1, t - 1, t + 2, 10 - t], `Heart rate ${s[0]} + breathing ${s[1]} + tone ${s[2]} + reflex response ${s[3]} + colour ${s[4]} = ${t}/10. ${t >= 7 ? '7–10 is reassuring.' : t >= 4 ? '4–6: the baby needs some help (stimulation, airway support).' : '0–3: start newborn resuscitation.'}`)));
  }
  return out.filter(Boolean);
}

// ----------------------------------------------------------- laboratory values
export function genLabValues() {
  const out = []; let n = 0;
  const ctx = ['on a loop diuretic', 'with chronic kidney disease', 'after major surgery', 'with vomiting and diarrhoea', 'on an insulin infusion', 'with heart failure', 'receiving IV fluids', 'with liver disease', 'admitted with confusion', 'attending clinic for a check-up'];
  LABS.forEach(([name, unit, lo, hi, step, lowM, highM, action, , dp], li) => {
    const span = hi - lo; const vals = new Set();
    for (let k = 0; k < 40; k++) { const v = lo - span * 1.2 + (k / 39) * span * 3.4; const q = Math.round(v / step) * step; if (q > 0) vals.add(+q.toFixed(dp ?? 1)); }
    [...vals].forEach((v, vi) => {
      const state = v < lo ? 'low' : v > hi ? 'high' : 'normal';
      const correct = state === 'low' ? lowM : state === 'high' ? highM : `Within the normal range (${lo}–${hi} ${unit})`;
      const opts = [`Within the normal range (${lo}–${hi} ${unit})`, lowM, highM].filter((x) => x !== correct);
      let oi = (li + 7 + vi) % LABS.length; if (oi === li) oi = (oi + 1) % LABS.length; const other = LABS[oi]; opts.push(other[5] === correct ? other[6] : other[5]);
      const c = ctx[(li + vi) % ctx.length];
      out.push(uniq(sba(`xl-${li}-${vi}`, { cat: 'Laboratory & ABG Interpretation', sub: 'Laboratory values', d: state === 'normal' ? 1 : 2, style: style(n++) }, `A client ${c} has a ${name.toLowerCase()} of ${v} ${unit}. Which interpretation is correct?`, correct, opts.slice(0, 3), `Normal ${name.toLowerCase()}: ${lo}–${hi} ${unit}. ${v} ${unit} is ${state}. ${state === 'normal' ? 'No action needed for this value.' : `${correct}. Nursing: ${action}.`}`)));
    });
  });
  return out.filter(Boolean);
}

// --------------------------------------------- condition findings / care / teaching
export function genConditionSATA(part = 0, parts = 1) {
  const out = []; let n = 0;
  ALL_CONDITIONS.forEach((c, ci) => {
    if (ci % parts !== part) return;
    const others = ALL_CONDITIONS.filter((o) => o.sys !== c.sys);
    const cat = c.unit === 'maternity' ? 'Maternal & Newborn' : c.unit === 'peds' ? 'Paediatrics' : /psych|mdd/.test(c.id) ? 'Mental Health' : 'Adult Health';
    const short = c.name.split(' (')[0].split(' —')[0];
    const fam = [
      ['f', 'Which findings would the nurse expect when assessing', dedupe([...c.exam.map((e) => e[1]), ...c.ix.map((x) => `${x[0]}: ${x[1]}`)]).filter((x) => x.length > 12), (o) => [...o.exam.map((e) => e[1]), ...o.ix.map((x) => `${x[0]}: ${x[1]}`)].filter((x) => x.length > 12), 'Expected findings', 60],
      ['i', 'Which nursing interventions are appropriate for', c.nursing, (o) => o.nursing, 'Nursing interventions', 45],
      ['t', 'Which statements should be included in the discharge teaching for', c.teach, () => c.wrongTeach, 'Discharge teaching', 45],
      ['m', 'Which belong in the management plan for', c.mx, (o) => o.mx, 'Management', 40],
    ];
    for (const [key, q, rights, wrongOf, sub, count] of fam) {
      if (!rights || rights.length < 3) continue;
      const wrongPool = dedupe(key === 't' ? (c.wrongTeach || []) : others.flatMap(wrongOf)).filter((x) => !rights.includes(x));
      if (wrongPool.length < 2) continue;
      const r = rngFor(`xc-${c.id}-${key}`); const seen = new Set();
      for (let k = 0, made = 0; made < count && k < count * 5; k++) {
        const nr = Math.min(rights.length, 2 + Math.floor(r() * 3)); const nw = Math.min(wrongPool.length, 2 + Math.floor(r() * 2));
        const R = shuffle(r, rights).slice(0, nr), W = shuffle(r, wrongPool).slice(0, nw);
        const sig = [...R, '#', ...W].sort().join('|'); if (seen.has(sig)) continue; seen.add(sig);
        const pt = patientIntro(c, r);
        const item = sata(`xc-${c.id}-${key}-${k}`, { cat, sub, d: 3, style: style(n++), cond: c.id, sys: c.sys }, `${pt.text} is diagnosed with ${short.toLowerCase()}. ${q} this client?`, R.map((t) => ({ t, why: 'Correct for this condition.' })), W.map((t) => ({ t, why: key === 't' ? 'A misconception — this is unsafe or untrue.' : 'Belongs to a different condition.' })), `${sub} for ${c.name}: ${rights.join('; ')}. Key clue: ${c.clue}.`);
        if (item) { out.push(uniq(item)); made++; }
      }
    }
  });
  return out.filter(Boolean);
}

// ---------------------------------------------------------------- drug safety
export function genDrugSafety(part = 0, parts = 1) {
  const out = []; let n = 0;
  const byName = new Map(DRUGS.map((d) => [d.n.toLowerCase(), d]));
  DRUGS.forEach((d, di) => {
    if (di % parts !== part) return;
    const r = rngFor('xs-' + di);
    const diff = DRUGS.filter((x) => x.c !== d.c && x.s !== d.s);
    const meta = (cat, sub, dd) => ({ cat, sub, d: dd, style: style(n++), drug: d.n });
    // contraindications
    if (d.ci && !/^no absolute/i.test(d.ci)) for (let k = 0; k < 12; k++) {
      const w = shuffle(r, dedupe(diff.map((x) => x.ci)).filter((x) => !/^no absolute/i.test(x) && x !== d.ci)).slice(0, 3);
      if (w.length < 3) break;
      out.push(uniq(sba(`xs-ci-${di}-${k}`, meta('Contraindications', 'Drug contraindications', 3), `${vary(k, ['A client', 'An older client', 'A client on the ward', 'A client in clinic', 'A client being admitted', 'A client in the day unit', 'A client at home visited by the nurse', 'A client in the emergency department', 'A client after surgery', 'A client on the medical ward', 'A client on the surgical ward', 'A client in the community clinic'])[0]} is prescribed ${d.n} (${d.c.toLowerCase()}) for ${lc(d.ind.split(/[,;]/)[0])}. Which finding in the client's history should make the nurse withhold the dose and contact the prescriber?`, d.ci, w, `${d.n}: contraindicated or used with great caution in — ${d.ci}. Side effects: ${d.ae}. Check before giving: ${d.pre}.`)));
    }
    // monitoring
    if (d.mon) for (let k = 0; k < 10; k++) {
      const w = shuffle(r, dedupe(diff.map((x) => x.mon)).filter((x) => x !== d.mon)).slice(0, 3);
      out.push(uniq(sba(`xs-mon-${di}-${k}`, meta('Pharmacology', 'Drug monitoring', 2), (() => { const [a, b, c2] = vary(k, ['has just started', 'is taking regular', 'is being discharged on', 'has been prescribed', 'is restarted on'], ['', 'long-term '], ['assessment', 'monitoring check']); return `A client ${a} ${b}${d.n} (${d.c.toLowerCase()}). Which ${c2} is MOST important?`; })(), d.mon, w, `${d.n} (${d.c}): monitor ${d.mon}. Why: adverse effects include ${d.ae}. Teach: ${d.teach}.`)));
    }
    // interactions: which newly prescribed medicine should the nurse question?
    for (const [xName, why] of d.int || []) {
      const x = byName.get(xName.toLowerCase()); if (!x) continue;
      const safe = DRUGS.filter((y) => y !== d && y !== x && !(d.int || []).some(([z]) => z.toLowerCase() === y.n.toLowerCase()) && !(y.int || []).some(([z]) => z.toLowerCase() === d.n.toLowerCase()));
      for (let k = 0; k < 10; k++) {
        const w = shuffle(r, safe).slice(0, 3).map((y) => y.n);
        const [who, ask] = vary(k, ['A client', 'An older client', 'A client with several conditions', 'A client admitted from home', 'A client in clinic'], ['Which one should the nurse query with the prescriber before giving?', 'Which new medicine is unsafe to give without checking?']);
        out.push(uniq(sba(`xs-int-${di}-${hashStr(xName)}-${k}`, meta('Pharmacology', 'Drug interactions', 3), `${who} who takes ${d.n} regularly has four new prescriptions. ${ask}`, x.n, w, `${d.n} + ${x.n}: ${why}. The other medicines have no important interaction with ${d.n}. Always check the current medicines list against every new prescription.`)));
      }
    }
  });
  return out.filter(Boolean);
}
