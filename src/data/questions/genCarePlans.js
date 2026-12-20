// Conditions & Care Plans: for every condition in the care-plan catalogue —
// recognise it, confirm it, know each test's expected abnormal result and the
// normal range, rule out the differentials, read the vital-sign pattern, pick
// nursing diagnoses and interventions, first-line management, condition-
// specific emergencies ("the patient starts gasping…"), complications and
// teaching — plus an unfolding case per condition. The 54 fully simulated
// ward conditions also get normal-value and rule-out items here.
import { CAREPLANS, CP_SYSTEMS, NORMS, normFor, normKey } from '../careplans/index.js';
import { ALL_CONDITIONS } from './genClinical.js';
import { rngFor, sba, sata, shuffle, clampD, similar, notGeneric } from './common.js';

export const CP_CAT = 'Conditions & Care Plans';
const lc = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. |[A-Z][a-z]+’s|[A-Z][a-z]+'s)/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const UNIT_D = { icu: 1, er: 0, ward: 0, peds: 0 };
const UNIVERSAL_ND = /^(acute pain|anxiety|fear|deficient knowledge|risk for infection|risk for falls|risk for injury|fatigue|chronic pain)$/i;
const UNIVERSAL_COMP = /^(sepsis|death|infection|dvt|vte|pressure ulcers?|falls|aki|aspiration|depression|haemorrhage|shock|recurrence|relapse)$/i;
const NEGATED = /\b(no|avoid|never|do not|don’t|not)\b/i;
const WRONG_ACTIONS = [
  { t: 'Document the finding and reassess at the next routine observations', why: 'This is an emergency — act and escalate now.' },
  { t: 'Give a sedative so the patient can rest and review in the morning', why: 'Sedation masks deterioration and delays treatment.' },
  { t: 'Wait for the consultant ward round before acting', why: 'Delay is dangerous; act and escalate immediately.' },
];
const VPARSE = (v) => {
  const g = (re) => { const m = v.match(re); return m ? +m[1] : null; };
  return { hr: g(/HR (\d+)/), sbp: g(/BP (\d+)/), rr: g(/RR (\d+)/), t: g(/T (\d+\.?\d*)/), sp: g(/SpO2 (\d+)/) };
};
const vdist = (a, b) => {
  const A = VPARSE(a), B = VPARSE(b); let d = 0, n = 0;
  for (const [k, s] of [['hr', 20], ['sbp', 25], ['rr', 8], ['t', 1], ['sp', 4]]) if (A[k] != null && B[k] != null) { d += Math.abs(A[k] - B[k]) / s; n++; }
  return n ? d : 0;
};
const DIR = (s) => (/^(normal|within normal|no growth|clear|negative)/i.test(s) ? 'N' : /\b(low|reduced|suppressed|falling|decreased|absent|negative|fall)\b/i.test(s) ? 'D' : /\b(raised|high|elevated|positive|prolonged|markedly|increased|rising|very)\b/i.test(s) ? 'U' : null);
const INSTR = /^(check|exclude|look for|screen|assess|send|offer|before|after|if |only if|staging|histology|document|monitor|myeloma screen)|\bif (fluctuant|tested|done|severe|recurrent|atypical|indicated|unclear)\b|\(must be excluded\)/i;
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const OPP = { U: ['Low', 'Within normal limits', 'Undetectable'], D: ['Markedly raised', 'Within normal limits', 'High'], N: ['Markedly raised', 'Very low', 'Strongly positive'] };

export function genCarePlans() {
  const out = [];
  const push = (x) => x && out.push(x);
  const P = CAREPLANS;
  const allFindings = P.flatMap((c) => c.t.map((t) => ({ test: t[0], f: t[1], c: c.n }))).filter((x) => !INSTR.test(x.f));
  const allRo = P.flatMap((c) => c.ro.map((r) => ({ dx: r[0], how: r[1], c: c.n })));
  const allEvents = P.flatMap((c) => c.e.map((e) => ({ ev: e[0], act: e[1], c: c.n })));
  const style = (i) => ['licensure', 'board', 'station'][i % 3];

  P.forEach((c, i) => {
    const r = rngFor('cp' + i);
    const base = 2 + (UNIT_D[c.u] || 0);
    const m = (sub, d, s = style(i)) => ({ cat: CP_CAT, sub, d: clampD(d), style: s, tags: [c.n] });
    const others = P.filter((o) => o !== c && !similar(o.n, c.n, 0.4));
    const sameSys = shuffle(r, others.filter((o) => o.s === c.s));
    const otherSys = shuffle(r, others.filter((o) => o.s !== c.s));
    const pickNames = (n) => [...sameSys, ...otherSys].slice(0, n).map((o) => o.n);
    const sysName = CP_SYSTEMS[c.s];
    // a "wrong" option must not share meaningful words with this condition's own plan
    const corpus = new Set([c.n, c.f, ...c.i, ...c.m, ...c.nd, c.c, ...c.ed, ...c.e.flat()].join(' ').toLowerCase().match(/[a-z]{6,}/g) || []);
    const STOP = /^(patient|should|before|review|assess|monitor|management|symptoms|urgent|condition|always|immediately|support|education|advice|severe|chronic|increased|reduced)$/;
    const clean = (t) => !((t.toLowerCase().match(/[a-z]{6,}/g) || []).some((w) => !STOP.test(w) && corpus.has(w)));

    // 1. recognition from features (same-system distractors make it harder)
    push(sba(`cpx-${i}`, m('Recognising the condition', base - 1), `A patient presents with: ${lc(c.f)}. Observations: ${c.v}. Which condition is most likely?`, c.n, pickNames(3),
      `${c.f} → ${c.n}. Confirm with ${lc(c.dx[0])}: ${lc(c.dx[1])}.`));
    // 2. confirming test and its finding
    push(sba(`cpc-${i}`, m('Confirming the diagnosis', base), `Which investigation confirms ${lc(c.n)}?`, c.dx[0],
      shuffle(r, others.map((o) => o.dx[0])).filter((t) => !similar(t, c.dx[0], 0.34)).filter((t, k, a) => a.findIndex((x) => similar(x, t, 0.5)) === k).slice(0, 3),
      `${c.dx[0]} — expected: ${c.dx[1]}.`));
    push(sba(`cpf-${i}`, m('Confirming the diagnosis', base + 1, 'board'), /^clinical/i.test(c.dx[0]) ? `${c.n} is suspected. Which finding confirms the diagnosis?` : `${c.n} is suspected and ${lc(c.dx[0])} is performed. Which result confirms it?`, c.dx[1],
      shuffle(r, others.map((o) => o.dx[1])).filter((t) => !similar(t, c.dx[1], 0.3)).slice(0, 3), `${c.dx[1]} confirms ${lc(c.n)}.`));

    // 3. each test: expected abnormal (or normal) result, with the normal range in the rationale
    c.t.forEach(([test, f], k) => {
      if (INSTR.test(f)) return;
      const dir = DIR(f);
      const nr = normFor(test);
      const sameTest = allFindings.filter((x) => x.c !== c.n && x.test.toLowerCase() === test.toLowerCase() && !similar(x.f, f, 0.3) && (DIR(x.f) !== dir || dir == null)).map((x) => x.f);
      const generic = (OPP[dir] || []).filter((g) => !similar(g, f, 0.3));
      const pool = [...new Set([...shuffle(rngFor(`cpt${i}-${k}`), sameTest), ...generic])].filter((t) => DIR(t) !== dir || dir == null);
      if (pool.length < 3) return;
      push(sba(`cpt-${i}-${k}`, m('Tests: expected findings', base + (k % 2)), `In ${lc(c.n)}, what result is expected on ${lc(test)}?`, f, pool.slice(0, 3),
        `${test} in ${lc(c.n)}: ${f}.${nr ? ` Normal: ${nr}.` : ''}`));
    });
    // SATA: which results fit this condition
    const abn = c.t.filter(([, f]) => DIR(f) && DIR(f) !== 'N').map(([t, f]) => `${t}: ${f}`);
    const wrongF = shuffle(r, allFindings.filter((x) => x.c !== c.n && DIR(x.f) && DIR(x.f) !== 'N' && !c.t.some(([t]) => t.toLowerCase() === x.test.toLowerCase()) && !INSTR.test(x.f)))
      .map((x) => `${x.test}: ${x.f}`).filter((t, k, a) => a.indexOf(t) === k).slice(0, Math.max(2, 5 - abn.length));
    if (abn.length >= 2) push(sata(`cpts-${i}`, m('Tests: expected findings', base + 1, 'board'), `Which results are expected in ${lc(c.n)}?`, abn.slice(0, 4), wrongF.map((t) => ({ t, why: 'Not a feature of this condition.' })),
      `Expected: ${abn.join('; ')}.`));

    // 4. ruling out differentials (both directions)
    c.ro.forEach(([dx, how], k) => {
      const ds = shuffle(rngFor(`cpr${i}-${k}`), allRo.filter((x) => x.c !== c.n && !similar(x.how, how, 0.3) && !similar(x.dx, dx, 0.5))).map((x) => x.how);
      push(sba(`cpr-${i}-${k}`, m('Ruling out differentials', base + 1, 'board'), `${c.n} is suspected. Which finding best helps RULE OUT ${lc(dx)}?`, how, [...new Set(ds)].slice(0, 3),
        `${dx} is made less likely by: ${lc(how)}.`));
      const dd = [...new Set(shuffle(rngFor(`cprr${i}-${k}`), allRo.filter((x) => x.c !== c.n && !c.ro.some((y) => similar(y[0], x.dx, 0.4)) && !similar(x.dx, c.n, 0.4)).map((x) => x.dx)))];
      push(sba(`cprr-${i}-${k}`, m('Ruling out differentials', base + 2), `While working up ${lc(c.n)}, the team notes: “${how}”. Which differential does this finding help exclude?`, dx, dd.slice(0, 3),
        `${how} → ${dx} less likely.`));
    });

    // 5. vital-sign pattern
    const vd = shuffle(r, others.filter((o) => vdist(o.v, c.v) > 2.5)).map((o) => o.v).slice(0, 3);
    if (vd.length === 3) push(sba(`cpv-${i}`, m('Vital-sign patterns', base - 1), `Which set of observations is most typical of ${lc(c.n)}?`, c.v, vd,
      `Typical: ${c.v}. Key features: ${lc(c.f)}.`));

    // 6. nursing diagnoses
    const ndPool = [...new Set(otherSys.flatMap((o) => o.nd))].filter((n) => !UNIVERSAL_ND.test(n) && !c.nd.some((x) => similar(x, n, 0.5)) && clean(n));
    push(sba(`cpd-${i}`, m('Nursing diagnoses', base - 1), `Which nursing diagnosis is a priority in the plan of care for ${lc(c.n)}?`, c.nd[0], shuffle(r, ndPool).slice(0, 3),
      `Priority nursing diagnoses: ${c.nd.join('; ')}.`));

    // 7. interventions (SATA) and a single best
    const ivWrong = [...new Set(otherSys.flatMap((o) => o.i))].filter(notGeneric).filter((t) => !NEGATED.test(t) && !c.i.some((x) => similar(x, t, 0.3)) && !c.m.some((x) => similar(x, t, 0.3)) && clean(t));
    const ivRight = shuffle(r, c.i).slice(0, 3);
    push(sata(`cpi-${i}`, m('Nursing interventions', base + 1, 'station'), `Which nursing interventions belong in the care plan for ${lc(c.n)}?`, ivRight,
      shuffle(r, ivWrong).slice(0, 3).map((t) => ({ t, why: 'Belongs to a different condition.' })), `Plan of care: ${c.i.join('; ')}.`));
    push(sba(`cpi1-${i}`, m('Nursing interventions', base - 1), `A nurse is caring for a patient with ${lc(c.n)}. Which intervention is appropriate?`, c.i[0],
      shuffle(rngFor('cpi1' + i), ivWrong).slice(0, 3), `${c.i[0]}. Full plan: ${c.i.join('; ')}.`));

    // 8. first-line management and definitive step
    const mPool = (k) => [...new Set(others.map((o) => o.m[k] || o.m[0]))].filter((t) => !c.m.some((x) => similar(x, t, 0.3)));
    push(sba(`cpm-${i}`, m('First-line management', base + 1), `What is the first-line management of ${lc(c.n)}?`, c.m[0], shuffle(r, mPool(0)).slice(0, 3),
      `${c.m[0]}. Then: ${lc(c.m[1] || '')}.`));
    if (c.m[1]) push(sba(`cpm2-${i}`, m('First-line management', base + 2, 'board'), `${c.n}: initial treatment is under way (${lc(c.m[0])}). Which further or definitive step is indicated?`, c.m[1], shuffle(rngFor('cpm2' + i), mPool(1)).slice(0, 3),
      `${c.m[1]}.`));

    // 9. condition-specific emergencies: what is happening, and what to do
    c.e.forEach(([ev, act], k) => {
      const otherActs = shuffle(rngFor(`cpe${i}-${k}`), allEvents.filter((x) => x.c !== c.n && !similar(x.act, act, 0.3))).map((x) => x.act);
      push(sba(`cpe-${i}-${k}`, m('What to do: sudden events', base + 2, 'station'), `A patient being treated for ${lc(c.n)} suddenly: ${lc(ev)}. What should the nurse do?`, act,
        [...otherActs.slice(0, 2), shuffle(rngFor(`cpew${i}-${k}`), WRONG_ACTIONS)[0]], `${act}.`));
      const label = act.includes(':') ? act.split(':')[0].trim() : null;
      if (label && label.length < 70 && !/^(call|give|stop|sit|lie|start|check)\b/i.test(label)) {
        const ol = [...new Set(allEvents.filter((x) => x.c !== c.n && x.act.includes(':')).map((x) => x.act.split(':')[0].trim()))].filter((t) => t.length < 70 && !/^(call|give|stop|sit|lie|start|check)\b/i.test(t) && !similar(t, label, 0.34));
        push(sba(`cpew-${i}-${k}`, m('What to do: sudden events', base + 1), `A patient with ${lc(c.n)}: ${lc(ev)}. What is the most likely explanation?`, label, shuffle(rngFor(`cpwl${i}-${k}`), ol).slice(0, 3),
          `${ev} → ${label}. Action: ${act.slice(label.length + 1).trim()}.`));
      }
    });

    // 10. complications
    const comps = c.c.split(/,\s*/).map((s) => cap(s.trim())).filter(Boolean);
    const compWrong = [...new Set(otherSys.flatMap((o) => o.c.split(/,\s*/).map((s) => cap(s.trim()))))].filter((t) => t && !UNIVERSAL_COMP.test(t) && !comps.some((x) => similar(x, t, 0.3)) && !similar(t, c.n, 0.3) && clean(t));
    if (comps.length >= 2) push(sata(`cpk-${i}`, m('Complications', base + 1), `Which are recognised complications of ${lc(c.n)}?`, comps.slice(0, 4),
      shuffle(r, compWrong).slice(0, Math.max(2, 6 - Math.min(4, comps.length))).map((t) => ({ t, why: 'Not a typical complication of this condition.' })), `Complications: ${c.c}.`));

    // 11. teaching
    const edPool = [...new Set(otherSys.flatMap((o) => o.ed))].filter((t) => !c.ed.some((x) => similar(x, t, 0.3)) && clean(t));
    push(sba(`cped-${i}`, m('Discharge teaching', base - 1), `Which teaching point is specific to a patient with ${lc(c.n)}?`, c.ed[0], shuffle(r, edPool).slice(0, 3),
      `Teaching: ${c.ed.join('; ')}.`));

    // 12. unfolding case: cues → hypothesis → test → rule out → plan → event
    const intro = `${c.u === 'peds' ? 'A child' : 'A patient'} is seen in the ${{ ward: 'ward', icu: 'critical care unit', er: 'emergency department', peds: 'paediatric unit' }[c.u] || 'ward'}: ${lc(c.f)}. Observations: ${c.v}.`;
    const parts = [
      sba(`cpcase-${i}-1`, m('Unfolding care plan', 3), 'Step 1 — Analyse cues. What is the most likely diagnosis?', c.n, pickNames(3), `${c.n}.`),
      sba(`cpcase-${i}-2`, m('Unfolding care plan', 3), 'Step 2 — Which investigation confirms it?', c.dx[0], [...new Set(shuffle(r, others.map((o) => o.dx[0])).filter((t) => !similar(t, c.dx[0], 0.34)))].slice(0, 3), `${c.dx[0]}: ${c.dx[1]}.`),
      c.ro[0] && sba(`cpcase-${i}-3`, m('Unfolding care plan', 3), `Step 3 — Which finding helps exclude ${lc(c.ro[0][0])}?`, c.ro[0][1], [...new Set(shuffle(r, allRo.filter((x) => x.c !== c.n && !similar(x.how, c.ro[0][1], 0.3)).map((x) => x.how)))].slice(0, 3), c.ro[0][1]),
      sata(`cpcase-${i}-4`, m('Unfolding care plan', 3), 'Step 4 — Generate solutions. Which interventions belong in the plan?', shuffle(r, c.i).slice(0, 3), shuffle(rngFor('cpc4' + i), ivWrong).slice(0, 3).map((t) => ({ t, why: 'Not for this condition.' })), c.i.join('; ')),
      c.e[0] && sba(`cpcase-${i}-5`, m('Unfolding care plan', 4), `Step 5 — Take action. The patient suddenly: ${lc(c.e[0][0])}. What now?`, c.e[0][1], [...allEvents.filter((x) => x.c !== c.n && !similar(x.act, c.e[0][1], 0.3)).slice((i * 7) % 50, (i * 7) % 50 + 2).map((x) => x.act), WRONG_ACTIONS[i % 3]], c.e[0][1]),
      sba(`cpcase-${i}-6`, m('Unfolding care plan', 3), 'Step 6 — Evaluate outcomes. Which teaching shows the plan is complete?', c.ed[0], shuffle(rngFor('cpc6' + i), edPool).slice(0, 3), c.ed.join('; ')),
    ].filter(Boolean);
    if (parts.length >= 4) out.push({ id: `cpcase-${i}`, type: 'case', cat: 'Unfolding Case Studies', sub: 'Unfolding care plan', d: clampD(base + 1), style: 'station', stem: intro, parts, rat: `${c.n} (${sysName}). Complications to watch: ${c.c}.`, tags: [c.n] });
  });

  // 13. normal reference values for every test with a known range
  const nk = Object.keys(NORMS);
  nk.forEach((k, i) => {
    const r = rngFor('cpn' + k);
    const ds = shuffle(r, nk.filter((x) => x !== k && !similar(NORMS[x], NORMS[k], 0.3))).slice(0, 3).map((x) => NORMS[x]);
    push(sba(`cpn-${i}`, { cat: CP_CAT, sub: 'Normal values', d: clampD(1 + (i % 3)), style: style(i) }, `What is the normal (reference) value for ${/^[A-Z]{2}|^[A-Z][a-z]*[A-Z]/.test(k) ? k : lc(k)}?`, NORMS[k], ds,
      `${k}: ${NORMS[k]}. Ranges vary slightly between laboratories.`));
  });

  // 14. the 54 fully simulated conditions: their tests against normal values
  ALL_CONDITIONS.forEach((c, i) => {
    c.ix.forEach(([test, res], k) => {
      const ks = normKey(test.replace(/^(serum|random|high-sensitivity|12-lead|arterial|capillary)\s+/i, '').replace(/^(\w)/, (x) => x.toUpperCase()));
      if (!ks.length) return;
      const nr = ks.map((x) => NORMS[x]).join(' · ');
      const otherRes = shuffle(rngFor(`cpx54${i}-${k}`), ALL_CONDITIONS.filter((o) => o !== c).flatMap((o) => o.ix.filter((x) => normKey(x[0].replace(/^(serum|random|high-sensitivity|12-lead|arterial|capillary)\s+/i, '').replace(/^(\w)/, (y) => y.toUpperCase()))[0] === ks[0]).map((x) => x[1])))
        .filter((t) => !similar(t, res, 0.3));
      if (otherRes.length >= 3) push(sba(`cpw54-${i}-${k}`, { cat: CP_CAT, sub: 'Tests: expected findings', d: 3, style: style(i + k), tags: [c.name] }, `A patient has ${lc(c.name)}. Which ${lc(test)} result is expected? (Normal: ${nr}.)`, res, [...new Set(otherRes)].slice(0, 3),
        `${test} in ${lc(c.name)}: ${res}. Normal: ${nr}.`));
    });
    c.ddx.slice(0, 3).forEach((dx, k) => {
      const wrong = shuffle(rngFor(`cpd54${i}-${k}`), ALL_CONDITIONS.filter((o) => o !== c && o.sys !== c.sys).map((o) => o.clue)).slice(0, 3);
      push(sba(`cpr54-${i}-${k}`, { cat: CP_CAT, sub: 'Ruling out differentials', d: 3 + (k % 2), style: 'board', tags: [c.name] }, `${dx} is on the differential list, but the working diagnosis is ${lc(c.name)}. Which finding supports ${lc(c.name)} over ${lc(dx)}?`, c.clue, wrong,
        `Key discriminating clue: ${c.clue}.`));
    });
  });
  return out;
}
