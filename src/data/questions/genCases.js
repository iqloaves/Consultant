// Unfolding case studies (6-step clinical-judgement model):
// recognise cues → analyse cues → prioritise hypotheses → generate solutions
// → take action → evaluate outcomes. Built from the condition database.
import { ALL_CONDITIONS, patientIntro, vitalsText } from './genClinical.js';
import { rngFor, distract, sba, sata, shuffle, notGeneric } from './common.js';

const BLAND = ['Wears reading glasses', 'Asks for the television remote', 'Daughter is visiting this afternoon', 'Enjoys gardening at weekends', 'Prefers tea to coffee', 'Bowels opened normally yesterday', 'Has a hearing aid in the left ear', 'Is right-handed', 'Lives with a partner', 'Requests a vegetarian menu', 'Asked for an extra pillow for comfort', 'Last tetanus booster 4 years ago'];

function abnormalVitals(v) {
  const a = [];
  if (v.hr > 100) a.push(`Heart rate ${v.hr}/min`); if (v.hr && v.hr < 55) a.push(`Heart rate ${v.hr}/min`);
  if (v.rr > 20) a.push(`Respiratory rate ${v.rr}/min`); if (v.rr && v.rr < 10) a.push(`Respiratory rate ${v.rr}/min`);
  if (v.spo2 < 94) a.push(`SpO₂ ${v.spo2}%`);
  if (v.sbp < 95 || v.sbp > 160) a.push(`Blood pressure ${v.sbp}/${v.dbp} mmHg`);
  if (v.t >= 38 || v.t < 36) a.push(`Temperature ${v.t} °C`);
  return a;
}
function improved(v) {
  const o = [];
  if (v.hr > 100 || v.hr < 55) o.push(`Heart rate ${v.hr > 100 ? 88 : 68}/min`);
  if (v.rr > 20 || v.rr < 10) o.push('Respiratory rate 17/min');
  if (v.spo2 < 94) o.push('SpO₂ 96% on reduced oxygen');
  if (v.sbp < 95) o.push('Blood pressure 112/70 mmHg'); else if (v.sbp > 160) o.push('Blood pressure 138/84 mmHg');
  if (v.t >= 38 || v.t < 36) o.push('Temperature 37.1 °C');
  o.push('Patient reports feeling better and is more alert', 'Urine output 0.8 mL/kg/h');
  return o;
}
function worse(v) {
  return [`Heart rate ${Math.max(118, (v.hr || 90) + 22)}/min`, `Respiratory rate ${Math.max(28, (v.rr || 18) + 8)}/min`, `SpO₂ ${Math.min(88, (v.spo2 || 96) - 5)}% on current oxygen`, 'New confusion and drowsiness', 'Urine output 10 mL/h for 2 hours', `Blood pressure ${Math.min(86, (v.sbp || 120) - 30)}/48 mmHg`];
}

export function genCases() {
  const out = [];
  for (const c of ALL_CONDITIONS) {
    for (let n = 0; n < 2; n++) {
      const id = `case-${c.id}-${n}`; const r = rngFor(id);
      const pt = patientIntro(c, r);
      const meta = { cat: 'Unfolding Case Studies', sub: 'Clinical judgement', d: n === 0 ? 3 : 4, style: 'licensure', cond: c.id, sys: c.sys };
      const otherSys = ALL_CONDITIONS.filter((o) => o.sys !== c.sys);
      const ab = abnormalVitals(c.vit);
      const exam = shuffle(r, c.exam).slice(0, 2).map((e) => `${e[0]}: ${e[1]}`);
      const NORMALISH = /\b(clear|normal|unremarkable|nil|none|soft, non-tender)\b|^no\b|: no\b/i;
      const abExam = c.exam.map((e) => `${e[0]}: ${e[1]}`).filter((t) => !NORMALISH.test(t));
      const hx = shuffle(r, c.hx).slice(0, 2).map((h) => h[1]);
      const intro = `${pt.text} is admitted. They say: "${c.cc}" ${hx.join(' ')} Background: ${c.pmh}. Nurse’s notes: ${exam.join('; ')}. Observations: ${vitalsText(c.vit)}.`;
      const cues = shuffle(r, [...ab, ...abExam]).slice(0, 4);
      const parts = [];
      if (cues.length >= 2) parts.push(sata(`${id}-1`, { ...meta, d: 3 }, 'Step 1 — Recognise cues. Which findings require immediate follow-up?', cues.map((t) => ({ t, why: 'Clinically significant cue.' })), shuffle(r, BLAND).slice(0, 6 - cues.length).map((t) => ({ t, why: 'Not clinically urgent.' })), `Significant cues: ${cues.join('; ')}.`));
      parts.push(sba(`${id}-2`, meta, 'Step 2 — Analyse cues. The findings are most consistent with which condition?', c.name, distract(r, c.ddx, [c.name], 3), `Key clue: ${c.clue}.`));
      if (c.comps.length) parts.push(sba(`${id}-3`, meta, 'Step 3 — Prioritise hypotheses. Which complication is this patient at greatest risk of developing in the next 24–48 hours?', c.comps[0][0], distract(r, otherSys.flatMap((o) => o.comps.map((x) => ({ t: x[0], why: `Seen in ${o.name}.` }))), c.comps.map((x) => x[0]), 3), `${c.comps[0][0]} — ${c.comps[0][1]}`));
      const sol = shuffle(r, [...c.nursing.slice(0, 4), ...c.mx.slice(0, 3)]).slice(0, 3);
      parts.push(sata(`${id}-4`, meta, 'Step 4 — Generate solutions. Which interventions belong in this patient’s plan of care?', sol.map((t) => ({ t, why: 'Indicated.' })), distract(r, otherSys.flatMap((o) => [...o.nursing, ...o.mx].map((t) => ({ t, why: `Belongs to ${o.name}.` }))).filter(notGeneric), [...c.nursing, ...c.mx], 3, 0.25), `Plan: ${sol.join('; ')}.`));
      parts.push(sba(`${id}-5`, meta, 'Step 5 — Take action. What should the nurse do FIRST?', c.priority, distract(r, otherSys.map((o) => ({ t: o.priority, why: `Priority for ${o.name}.` })), [c.priority, ...c.nursing], 3, 0.3), c.priority));
      const good = shuffle(r, improved(c.vit)).slice(0, 3); const bad = shuffle(r, worse(c.vit)).slice(0, 3);
      parts.push(sata(`${id}-6`, meta, 'Step 6 — Evaluate outcomes. After treatment, which findings indicate the patient is improving?', good.map((t) => ({ t, why: 'Improvement.' })), bad.map((t) => ({ t, why: 'Deterioration — escalate.' })), `Improvement: ${good.join('; ')}. Expected course: ${c.timeline}`));
      const ok = parts.filter(Boolean);
      if (ok.length >= 4) out.push({ id, type: 'case', ...meta, stem: intro, parts: ok, rat: `Expected course: ${c.timeline}`, tags: [c.name] });
    }
  }
  return out;
}
