// More unfolding case studies (6-step clinical-judgement model), 5,000+ fresh
// cases: every simulated ward condition and every care-plan catalogue entry
// appears as many different patients — a new name, age, set of observations,
// history and examination clues, and a different route through the six steps
// (which complication to watch, which action, which evaluation) each time.
import { ALL_CONDITIONS, vitalsText } from './genClinical.js';
import { CAREPLANS, CP_SYSTEMS } from '../careplans/index.js';
import { rngFor, distract, sba, sata, shuffle, pick, randInt, notGeneric, similar, clampD, FIRST_F, FIRST_M, LAST } from './common.js';

const CAT = 'Unfolding Case Studies';
const STYLES = ['licensure', 'board', 'station'];
const lc = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. |[A-Z][a-z]+’s)/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const BLAND = ['Wears reading glasses', 'Asks for the television remote', 'A relative is visiting this afternoon', 'Enjoys reading at weekends', 'Prefers tea to coffee', 'Bowels opened normally yesterday', 'Has a hearing aid in the left ear', 'Is right-handed', 'Lives with a partner', 'Requests a vegetarian menu', 'Asked for an extra pillow for comfort', 'Last tetanus booster 4 years ago', 'Has a mobile phone charger at the bedside', 'Works as a teacher', 'Slept for 6 hours last night', 'Would like a shower later'];
const WHERE = ['is admitted to the ward', 'arrives in the emergency department', 'is transferred from the admissions unit', 'is reviewed on the evening shift', 'is handed over to you at the start of the night shift', 'is seen at the start of the early shift', 'is brought in by family', 'is referred in by the community nurse'];
const WHEN = ['', 'Two hours later, ', 'On your next round, ', 'At the 04:00 observations, ', 'Shortly after handover, '];

/** jitter observations a little so every patient reads differently */
function jitter(v, r) {
  const j = (x, a) => (x == null ? x : x + randInt(r, -a, a));
  const o = { ...v, hr: j(v.hr, 7), sbp: j(v.sbp, 9), rr: j(v.rr, 2), spo2: v.spo2 == null ? null : Math.min(100, j(v.spo2, 1)) };
  o.dbp = v.dbp == null ? null : Math.max(30, v.dbp + randInt(r, -6, 6));
  o.t = v.t == null ? null : Math.round((v.t + (randInt(r, -3, 3) / 10)) * 10) / 10;
  return o;
}
function abnormal(v) {
  const a = [];
  if (v.hr > 100 || (v.hr && v.hr < 55)) a.push(`Heart rate ${v.hr}/min`);
  if (v.rr > 20 || (v.rr && v.rr < 10)) a.push(`Respiratory rate ${v.rr}/min`);
  if (v.spo2 < 94) a.push(`SpO₂ ${v.spo2}%`);
  if (v.sbp < 95 || v.sbp > 160) a.push(`Blood pressure ${v.sbp}/${v.dbp} mmHg`);
  if (v.t >= 38 || (v.t != null && v.t < 36)) a.push(`Temperature ${v.t} °C`);
  return a;
}
function improved(v) {
  const o = [];
  if (v.hr > 100 || v.hr < 55) o.push(`Heart rate ${v.hr > 100 ? 86 : 70}/min`);
  if (v.rr > 20 || v.rr < 10) o.push('Respiratory rate 16/min');
  if (v.spo2 < 94) o.push('SpO₂ 96% on less oxygen');
  if (v.sbp < 95) o.push('Blood pressure 114/72 mmHg'); else if (v.sbp > 160) o.push('Blood pressure 136/82 mmHg');
  if (v.t >= 38 || v.t < 36) o.push('Temperature 37.0 °C');
  o.push('Patient says they feel better and is more alert', 'Urine output 0.8 mL/kg/h', 'Pain score down from 7 to 2', 'Eating and drinking again');
  return o;
}
function worse(v) {
  return [`Heart rate ${Math.max(120, (v.hr || 90) + 24)}/min`, `Respiratory rate ${Math.max(28, (v.rr || 18) + 9)}/min`, `SpO₂ ${Math.min(88, (v.spo2 || 96) - 6)}% on current oxygen`, 'New confusion and drowsiness', 'Urine output 10 mL/h for 2 hours', `Blood pressure ${Math.min(84, (v.sbp || 120) - 32)}/46 mmHg`, 'Capillary refill 4 seconds with mottled knees'];
}
function person(r, age, sex) {
  const female = sex === 'F' ? true : sex === 'M' ? false : r() < 0.5;
  const name = `${pick(r, female ? FIRST_F : FIRST_M)} ${pick(r, LAST)}`;
  const [a0, a1] = age;
  if (a1 <= 0) return { female, text: `A ${randInt(r, 1, 6)}-day-old newborn (${name.split(' ')[0]})` };
  if (a1 <= 1) return { female, text: `A ${randInt(r, 2, 11)}-month-old infant (${name.split(' ')[0]})` };
  const a = randInt(r, a0, a1);
  if (a1 <= 12 || a < 13) return { female, text: `${name.split(' ')[0]}, a ${a}-year-old ${female ? 'girl' : 'boy'},` };
  return { female, text: `${name}, a ${a}-year-old ${female ? 'woman' : 'man'},` };
}

// -------------------------------------------------------------- ward conditions
function wardCases(VAR, part, parts) {
  const out = [];
  for (const c of ALL_CONDITIONS.filter((_, i) => i % parts === part)) {
    const otherSys = ALL_CONDITIONS.filter((o) => o.sys !== c.sys);
    const compPool = otherSys.flatMap((o) => o.comps.map((x) => ({ t: x[0], why: `Seen in ${o.name}.` })));
    const planPool = otherSys.flatMap((o) => [...o.nursing, ...o.mx].map((t) => ({ t, why: `Belongs to ${o.name}.` }))).filter((x) => notGeneric(x.t));
    const prioPool = otherSys.map((o) => ({ t: o.priority, why: `Priority for ${o.name}.` }));
    const NORMALISH = /\b(clear|normal|unremarkable|nil|none|soft, non-tender)\b|^no\b|: no\b/i;
    const abExam = c.exam.map((e) => `${e[0]}: ${e[1]}`).filter((t) => !NORMALISH.test(t));
    for (let n = 0; n < VAR; n++) {
      const id = `case2-${c.id}-${n}`; const r = rngFor(id);
      const meta = { cat: CAT, sub: 'Clinical judgement', d: clampD(3 + (n % 3 === 2 ? 1 : 0)), style: STYLES[n % 3], cond: c.id, sys: c.sys };
      const v = jitter(c.vit, r); const pt = person(r, c.age, c.sex);
      const hx = shuffle(r, c.hx).slice(0, randInt(r, 1, 3)).map((x) => x[1]);
      const exam = shuffle(r, c.exam).slice(0, randInt(r, 1, 2)).map((e) => `${e[0]}: ${e[1]}`);
      const stem = `${pt.text} ${pick(r, WHERE)}. They say: "${c.cc}" ${hx.join(' ')} Background: ${c.pmh}. Nurse’s notes: ${exam.join('; ')}. Observations: ${vitalsText(v)}.`;
      const parts = [];
      const cues = shuffle(r, [...abnormal(v), ...abExam]).slice(0, randInt(r, 2, 4));
      if (cues.length >= 2) parts.push(sata(`${id}-1`, meta, 'Step 1 — Recognise cues. Which findings need immediate follow-up?', cues.map((t) => ({ t, why: 'Clinically significant cue.' })), shuffle(r, BLAND).slice(0, 6 - cues.length).map((t) => ({ t, why: 'Not clinically urgent.' })), `Significant cues: ${cues.join('; ')}.`));
      parts.push(sba(`${id}-2`, meta, 'Step 2 — Analyse cues. The findings are most consistent with which condition?', c.name, distract(r, c.ddx, [c.name], 3), `Key clue: ${c.clue}.`));
      if (c.comps.length) {
        const comp = c.comps[n % c.comps.length];
        parts.push(n % 2
          ? sba(`${id}-3`, meta, `Step 3 — Prioritise hypotheses. ${pick(r, WHEN)}the patient develops this: ${comp[1]} What is the most likely explanation?`, comp[0], distract(r, compPool, c.comps.map((x) => x[0]), 3), `${comp[0]}. Act: ${comp[2] || 'escalate and treat'}.`)
          : sba(`${id}-3`, meta, 'Step 3 — Prioritise hypotheses. Which complication must the nurse watch for in this patient?', comp[0], distract(r, compPool, c.comps.map((x) => x[0]), 3), `${comp[0]} — ${comp[1]}`));
      }
      const sol = shuffle(r, [...c.nursing, ...c.mx]).slice(0, randInt(r, 2, 4));
      parts.push(sata(`${id}-4`, meta, 'Step 4 — Generate solutions. Which interventions belong in this patient’s plan of care?', sol.map((t) => ({ t, why: 'Indicated.' })), distract(r, planPool, [...c.nursing, ...c.mx], 6 - sol.length, 0.25), `Plan: ${sol.join('; ')}.`));
      const comp = c.comps.length && c.comps[(n + 1) % c.comps.length];
      if (n % 2 && comp && comp[2]) parts.push(sba(`${id}-5`, meta, `Step 5 — Take action. ${pick(r, WHEN)}${lc(comp[1])} What should the nurse do?`, comp[2], distract(r, otherSys.flatMap((o) => o.comps.map((x) => x[2]).filter(Boolean)), [comp[2]], 3, 0.3), `${comp[0]}: ${comp[2]}.`));
      else parts.push(sba(`${id}-5`, meta, 'Step 5 — Take action. What should the nurse do FIRST?', c.priority, distract(r, prioPool, [c.priority, ...c.nursing], 3, 0.3), c.priority));
      if (n % 3 === 1 && c.teach?.length && c.wrongTeach?.length) {
        const t = shuffle(r, c.teach).slice(0, 2);
        parts.push(sata(`${id}-6`, meta, 'Step 6 — Evaluate outcomes. Before discharge, which statements show the patient understood the teaching?', t, c.wrongTeach.slice(0, 3).map((x) => ({ t: x, why: 'Shows a misunderstanding — re-teach.' })), `Correct understanding: ${c.teach.join('; ')}.`));
      } else {
        const good = shuffle(r, improved(v)).slice(0, 3); const bad = shuffle(r, worse(v)).slice(0, 3);
        parts.push(sata(`${id}-6`, meta, 'Step 6 — Evaluate outcomes. After treatment, which findings show the patient is improving?', good.map((t) => ({ t, why: 'Improvement.' })), bad.map((t) => ({ t, why: 'Deterioration — escalate.' })), `Improvement: ${good.join('; ')}. Expected course: ${c.timeline}`));
      }
      const ok = parts.filter((x) => x && new Set(x.opts.map((o) => o.toLowerCase())).size === x.opts.length);
      if (ok.length >= 4) out.push({ id, type: 'case', ...meta, stem, parts: ok, rat: `Expected course: ${c.timeline}`, tags: [c.name] });
    }
  }
  return out;
}

// ------------------------------------------------------- care-plan catalogue
const UNIT = { ward: 'the ward', icu: 'the critical care unit', er: 'the emergency department', peds: 'the paediatric unit' };
function vjitter(s, r) {
  return s.replace(/(HR|BP|RR|SpO2) (\d+)(\/(\d+))?/g, (m, k, a, _s, b) => {
    const d = { HR: 6, BP: 8, RR: 2, SpO2: 1 }[k]; let x = +a + randInt(r, -d, d); if (k === 'SpO2') x = Math.min(100, x);
    return `${k} ${x}${b ? '/' + (+b + randInt(r, -5, 5)) : ''}`;
  }).replace(/T (\d+\.\d)/, (m, t) => `T ${(+t + randInt(r, -2, 2) / 10).toFixed(1)}`);
}
function planCases(VAR, part, parts) {
  const out = []; const P = CAREPLANS;
  const allRo = P.flatMap((c) => c.ro.map((x) => ({ how: x[1], c: c.n })));
  const allEv = P.flatMap((c) => c.e.map((x) => ({ act: x[1], c: c.n })));
  P.forEach((c, i) => {
    if (i % parts !== part) return;
    const others = P.filter((o) => o !== c && !similar(o.n, c.n, 0.4));
    const otherSys = others.filter((o) => o.s !== c.s);
    const edPool = [...new Set(otherSys.flatMap((o) => o.ed))].filter((t) => !c.ed.some((x) => similar(x, t, 0.3)));
    const ivPool = [...new Set(otherSys.flatMap((o) => o.i))].filter((t) => !c.i.some((x) => similar(x, t, 0.3)) && notGeneric(t));
    const ndPool = [...new Set(otherSys.flatMap((o) => o.nd))].filter((t) => !c.nd.some((x) => similar(x, t, 0.5)));
    const age = c.s === 'peds' || c.u === 'peds' ? [1, 12] : c.s === 'obs' ? [18, 43] : [18, 89];
    const sex = c.s === 'obs' ? 'F' : 'any';
    for (let n = 0; n < VAR; n++) {
      const id = `cpcase2-${i}-${n}`; const r = rngFor(id);
      const meta = { cat: CAT, sub: 'Unfolding care plan', d: clampD(3 + (c.u === 'icu' || n % 4 === 3 ? 1 : 0)), style: STYLES[(i + n) % 3], tags: [c.n] };
      const pt = person(r, age, sex);
      const stem = `${pt.text} ${pick(r, WHERE).replace('the ward', UNIT[c.u] || 'the ward')}. Findings: ${lc(c.f)}. Observations: ${vjitter(c.v, r)}.`;
      const same = shuffle(r, others.filter((o) => o.s === c.s)); const diff = shuffle(r, otherSys);
      const t = c.t.length ? c.t[n % c.t.length] : null;
      const ro = c.ro.length ? c.ro[n % c.ro.length] : null;
      const ev = c.e.length ? c.e[n % c.e.length] : null;
      const ed = c.ed.length ? c.ed[n % c.ed.length] : null;
      const parts = [
        sba(`${id}-1`, meta, 'Step 1 — Analyse cues. What is the most likely diagnosis?', c.n, [...same, ...diff].slice(0, 3).map((o) => o.n), `${c.n} (${CP_SYSTEMS[c.s]}).`),
        n % 2 && t ? sba(`${id}-2`, meta, `Step 2 — Recognise cues. Which result would you expect for "${t[0]}"?`, t[1], distract(r, others.flatMap((o) => o.t.filter((x) => x[0] !== t[0]).map((x) => x[1])), [t[1]], 3, 0.3), `${t[0]}: ${t[1]}.`)
          : sba(`${id}-2`, meta, 'Step 2 — Which investigation confirms it?', c.dx[0], shuffle(r, others.map((o) => o.dx[0])).filter((x) => !similar(x, c.dx[0], 0.34)).slice(0, 3), `${c.dx[0]}: ${c.dx[1]}.`),
        ro && sba(`${id}-3`, meta, `Step 3 — Prioritise hypotheses. Which finding helps exclude ${lc(ro[0])}?`, ro[1], shuffle(r, allRo.filter((x) => x.c !== c.n && !similar(x.how, ro[1], 0.3)).map((x) => x.how)).slice(0, 3), ro[1]),
        n % 3 === 2 && c.nd.length >= 2 && ndPool.length >= 3
          ? sata(`${id}-4`, meta, 'Step 4 — Generate solutions. Which nursing diagnoses fit this patient?', shuffle(r, c.nd).slice(0, 2), shuffle(r, ndPool).slice(0, 3).map((x) => ({ t: x, why: 'Belongs to another condition.' })), c.nd.join('; '))
          : sata(`${id}-4`, meta, 'Step 4 — Generate solutions. Which interventions belong in the plan?', shuffle(r, c.i).slice(0, randInt(r, 2, 3)), shuffle(r, ivPool).slice(0, 3).map((x) => ({ t: x, why: 'Not for this condition.' })), c.i.join('; ')),
        ev && sba(`${id}-5`, meta, `Step 5 — Take action. ${pick(r, WHEN)}the patient: ${lc(ev[0])}. What now?`, ev[1], shuffle(r, allEv.filter((x) => x.c !== c.n && !similar(x.act, ev[1], 0.3)).map((x) => x.act)).slice(0, 3), ev[1]),
        ed && sba(`${id}-6`, meta, 'Step 6 — Evaluate outcomes. Which teaching point belongs in this patient’s discharge plan?', ed, shuffle(r, edPool).slice(0, 3), c.ed.join('; ')),
      ].filter((x) => x && new Set(x.opts.map((o) => o.toLowerCase())).size === x.opts.length);
      if (parts.length >= 4) out.push({ id, type: 'case', ...meta, stem, parts, rat: `${c.n} (${CP_SYSTEMS[c.s]}). Complications to watch: ${c.c}.` });
    }
  });
  return out;
}

/** part 0–3: ward conditions in two halves, then the care-plan catalogue in two halves */
export const genCases2 = (part = 0) => (part < 2 ? wardCases(62, part, 2) : planCases(12, part - 2, 2));
