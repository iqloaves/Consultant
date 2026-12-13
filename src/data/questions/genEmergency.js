// Emergencies (recognition, first action, key drug/dose, next step, pitfalls)
// and contraindications to procedures, positions and drugs.
import { EMERG, CONTRA } from '../emergencies.js';
import { rngFor, sba, sata, clampD, shuffle, similar } from './common.js';

const EM = 'Emergencies & Resuscitation', CI = 'Contraindications';
const lc = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. )/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const GENERIC_WRONG = [
  { t: 'Wait for the consultant ward round before acting', why: 'Emergencies need immediate action and escalation.' },
  { t: 'Leave the patient alone to fetch equipment without calling for help', why: 'Call for help and stay with the patient.' },
  { t: 'Document the findings and reassess in 4 hours', why: 'Delay is dangerous in an emergency.' },
];

export function genEmergency() {
  const out = [];
  const push = (x) => x && out.push(x);
  const col = (i, c) => EMERG.filter((_, j) => j !== i).map((r) => r[c]).filter((t) => t && !/^No drug/.test(t));

  EMERG.forEach(([name, rec, first, drug, next, avoid, lvl], i) => {
    const r = rngFor('em' + i);
    const m = (sub, d, style = 'licensure') => ({ cat: EM, sub, d: clampD(d), style });
    const pickN = (c, n) => shuffle(r, col(i, c)).filter((t) => !similar(t, c === 2 ? first : c === 3 ? drug : next, 0.5)).slice(0, n);
    push(sba(`emf-${i}`, m('First action', lvl), `Emergency: ${lc(name)} — ${lc(rec)}. What is the FIRST action?`, first, pickN(2, 3),
      `${first}. Then: ${drug}; ${lc(next)}. Avoid: ${lc(avoid)}.`));
    if (!/^No drug/.test(drug)) push(sba(`emd-${i}`, m('Emergency drugs & doses', lvl + 1, 'board'), `Which drug/dose is key in the management of ${lc(name)}?`, drug, pickN(3, 3),
      `${drug}. First: ${lc(first)}. Next: ${lc(next)}.`));
    push(sba(`emn-${i}`, m('Next step', lvl + 1), `${name}: the first action (${lc(first)}) has been taken. What is the next key step?`, next, pickN(4, 3),
      `${next}. Avoid: ${lc(avoid)}.`));
    push(sba(`emr-${i}`, m('Recognising emergencies', lvl, i % 2 ? 'board' : 'licensure'), `A patient presents with: ${lc(rec)}. Which emergency is most likely?`, name,
      shuffle(r, EMERG.filter((x, j) => j !== i && x[7] !== EMERG[i][7] || (j !== i && !similar(x[0], name, 0.34))).map((x) => x[0])).filter((x) => !similar(x, name, 0.34)).slice(0, 3), `${rec} → ${name}.`));
    push(sba(`ema-${i}`, m('Pitfalls to avoid', lvl + 1, 'board'), `In ${lc(name)}, which action is WRONG and should be avoided?`, avoid,
      [first, ...(!/^No drug/.test(drug) ? [drug] : []), next, GENERIC_WRONG[0].t].slice(0, 3).map((t) => ({ t, why: 'This is appropriate care.' })),
      `${avoid} should be avoided. Correct sequence: ${lc(first)}; ${lc(drug)}; ${lc(next)}.`));
    push(sata(`ems-${i}`, m('Emergency management', lvl + 1, 'station'), `Which actions are appropriate in ${lc(name)}?`,
      [first, ...(!/^No drug/.test(drug) ? [drug] : []), next], [{ t: avoid, why: 'Pitfall — avoid.' }, ...shuffle(r, GENERIC_WRONG).slice(0, 2)],
      `Correct: ${first}; ${lc(drug)}; ${lc(next)}. Avoid: ${lc(avoid)}.`));
  });

  CONTRA.forEach(([iv, cis, safe, lvl, note], i) => {
    const r = rngFor('ci' + i);
    const m = (sub, d, style = 'licensure') => ({ cat: CI, sub, d: clampD(d), style });
    const otherSafe = CONTRA.filter((_, j) => j !== i).flatMap((x) => x[2]).filter((s) => !cis.some((c) => similar(c, s, 0.34)));
    cis.forEach((c, k) => {
      const pool = shuffle(rngFor(`ci${i}-${k}`), safe).concat(shuffle(r, otherSafe));
      push(sba(`cia-${i}-${k}`, m('Contraindications to interventions', lvl + (k % 2)), `Which of the following is a contraindication to ${lc(iv)}?`, c,
        pool.slice(0, 3).map((t) => ({ t, why: `Not a contraindication to ${lc(iv)}.` })), `${c} contraindicates ${lc(iv)}. ${note}.`));
      // reverse: given this contraindication, which intervention?
      const ds = shuffle(rngFor(`cir${i}-${k}`), CONTRA.filter((x, j) => j !== i && !x[1].some((y) => similar(y, c, 0.3)))).slice(0, 3).map((x) => x[0]);
      push(sba(`cir-${i}-${k}`, m('Contraindications to interventions', lvl + 1, 'board'), `A patient has: ${lc(c)}. Which of these is contraindicated?`, iv, ds,
        `${c} → avoid ${lc(iv)}. ${note}.`));
    });
    if (cis.length >= 3 && safe.length) push(sba(`cix-${i}`, m('Contraindications to interventions', lvl + 1, 'board'), `Each of the following is a contraindication to ${lc(iv)} EXCEPT:`, safe[0],
      shuffle(r, cis).slice(0, 3), `${safe[0]} is not a contraindication. Contraindications: ${cis.join('; ')}.`));
    push(sata(`cis-${i}`, m('Contraindications to interventions', lvl + 1, 'station'), `Which are contraindications to ${lc(iv)}?`, cis.slice(0, 4),
      shuffle(r, safe).slice(0, Math.max(2, 6 - Math.min(4, cis.length))), `Contraindications: ${cis.join('; ')}. ${note}.`));
    if (safe.length > 1) push(sba(`cio-${i}`, m('Indications vs contraindications', lvl), `In which situation may ${lc(iv)} be used (no contraindication present)?`, safe[1],
      shuffle(r, cis).slice(0, 3), `${safe[1]} is acceptable. ${note}.`));
  });
  return out;
}
