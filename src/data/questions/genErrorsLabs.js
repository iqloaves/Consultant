// Correcting medication and clinical errors, error-prone abbreviations, lab
// values in context (rationale and contribution to the condition), drug–lab
// monitoring and NIC/NOC-style care planning.
import { ERRORS, ABBREV, LAB_CASES, DRUG_LAB, NIC_NOC, NOC_FACTS } from '../clinical2.js';
import { rngFor, sba, sata, clampD, shuffle, similar } from './common.js';

const ER = 'Medication & Clinical Error Correction', LAB = 'Laboratory & ABG Interpretation', ND = 'Nursing Diagnosis & Care Planning';
const lc = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. )/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const others = (arr, i, c, avoid) => arr.filter((_, j) => j !== i).map((x) => x[c]).filter((t) => !similar(t, avoid, 0.5));

export function genErrorsLabs() {
  const out = [];
  const push = (x) => x && out.push(x);

  ERRORS.forEach(([scen, err, fix, harm, type, lvl], i) => {
    const r = rngFor('err' + i);
    const m = (sub, d, style = 'licensure') => ({ cat: ER, sub, d: clampD(d), style, tags: [type] });
    push(sba(`erx-${i}`, m('Spot the error', lvl), `${scen}. What is the error?`, err, shuffle(r, others(ERRORS, i, 1, err)).slice(0, 3), `${err}. Correct practice: ${lc(fix)}. Risk: ${lc(harm)}.`));
    push(sba(`erf-${i}`, m('Correct the error', lvl + 1), `${scen}. What is the correct action?`, fix,
      [...shuffle(r, others(ERRORS, i, 2, fix)).slice(0, 2), { t: 'Proceed as written — the prescriber is responsible', why: 'Nurses are accountable for every administration.' }], `${fix}. ${err}.`));
    push(sba(`erh-${i}`, m('Consequences of errors', lvl + 1, 'board'), `${scen}. If this is not corrected, what is the most likely harm?`, harm, shuffle(r, others(ERRORS, i, 3, harm)).slice(0, 3), `${harm}: ${lc(err)}.`));
  });
  ['Prescribing', 'Administration', 'Monitoring', 'Transfusion', 'Infection control', 'Delegation', 'Omission'].forEach((t, k) => {
    const r = rngFor('errsata' + k);
    const yes = shuffle(r, ERRORS.filter((x) => x[4] === t)).slice(0, 3);
    const no = shuffle(r, ERRORS.filter((x) => x[4] !== t)).slice(0, 3);
    if (yes.length >= 2) push(sata(`ers-${k}`, { cat: ER, sub: 'Error types', d: 3, style: 'board' }, `Which of the following are ${t.toLowerCase()} errors?`, yes.map((x) => x[0]), no.map((x) => ({ t: x[0], why: `${x[4]} error.` })), `${t} errors: ${yes.map((x) => lc(x[1])).join('; ')}.`));
  });
  ABBREV.forEach(([ab, why, inst], i) => {
    const r = rngFor('abb' + i);
    push(sba(`abb-${i}`, { cat: ER, sub: 'Error-prone abbreviations', d: 2 + (i % 2), style: 'licensure' }, `"${ab}" appears on a prescription. Why is it dangerous?`, why, shuffle(r, ABBREV.filter((_, j) => j !== i).map((x) => x[1])).slice(0, 3), `${why}. Write: ${inst}.`));
    push(sba(`abw-${i}`, { cat: ER, sub: 'Error-prone abbreviations', d: 2, style: 'licensure' }, `Instead of "${ab}", what should be written?`, inst, shuffle(r, ABBREV.filter((_, j) => j !== i).map((x) => x[2])).slice(0, 3), `${ab} → ${inst}. ${why}.`));
  });

  LAB_CASES.forEach(([ctx, find, contrib, cause, act, lvl], i) => {
    const r = rngFor('lc' + i);
    const m = (sub, d, style = 'licensure') => ({ cat: LAB, sub, d: clampD(d), style });
    push(sba(`lcc-${i}`, m('Results and the patient’s condition', lvl + 1, 'board'), `${ctx}. Result: ${find}. How does this result contribute to the patient’s condition?`, contrib,
      shuffle(r, others(LAB_CASES, i, 2, contrib)).slice(0, 3), `${contrib}. Cause: ${lc(cause)}. Action: ${lc(act)}.`));
    push(sba(`lcw-${i}`, m('Results and likely cause', lvl), `${ctx}. Result: ${find}. What is the most likely cause?`, cause,
      shuffle(r, others(LAB_CASES, i, 3, cause)).slice(0, 3), `${cause}. ${contrib}.`));
    push(sba(`lca-${i}`, m('Acting on results', lvl), `${ctx}. Result: ${find}. What is the priority nursing action?`, act,
      shuffle(r, others(LAB_CASES, i, 4, act)).slice(0, 3), `${act}. Rationale: ${lc(contrib)}.`));
  });
  DRUG_LAB.forEach(([drug, lab, why], i) => {
    const r = rngFor('dl' + i);
    push(sba(`dlm-${i}`, { cat: LAB, sub: 'Drug monitoring', d: 2 + (i % 3), style: 'licensure' }, `A patient is taking ${lc(drug)}. Which blood test(s) should be monitored?`, lab,
      shuffle(r, DRUG_LAB.filter((x, j) => j !== i && !similar(x[1], lab, 0.5)).map((x) => x[1])).slice(0, 3), `${lab}: ${lc(why)}.`));
    push(sba(`dlw-${i}`, { cat: LAB, sub: 'Drug monitoring', d: 3, style: 'board' }, `Rationale: why is ${lab} monitored for ${drug}?`, why,
      shuffle(r, DRUG_LAB.filter((_, j) => j !== i).map((x) => x[2])).slice(0, 3), `${drug} → ${lab}: ${lc(why)}.`));
  });

  NIC_NOC.forEach(([dx, nic, noc, ind], i) => {
    const r = rngFor('nn' + i);
    const m = (sub, d, style = 'licensure') => ({ cat: ND, sub, d: clampD(d), style });
    push(sba(`nic-${i}`, m('Interventions (NIC-style)', 2), `For the nursing diagnosis "${lc(dx)}", which standardised intervention (NIC-style label) is most appropriate?`, nic,
      shuffle(r, NIC_NOC.filter((_, j) => j !== i).map((x) => x[1])).slice(0, 3), `${dx} → intervention: ${nic}; outcome: ${noc}.`));
    push(sba(`noc-${i}`, m('Outcomes (NOC-style)', 3), `For the nursing diagnosis "${lc(dx)}", which standardised outcome (NOC-style label) should be measured?`, noc,
      shuffle(r, NIC_NOC.filter((_, j) => j !== i).map((x) => x[2])).slice(0, 3), `${dx} → ${noc} (e.g., indicator: ${lc(ind)}).`));
    push(sba(`noi-${i}`, m('Outcomes (NOC-style)', 3, 'board'), `"${ind}" is an indicator for which outcome?`, noc,
      shuffle(r, NIC_NOC.filter((_, j) => j !== i).map((x) => x[2])).slice(0, 3), `${ind} is measured within ${noc}.`));
    push(sba(`nnl-${i}`, m('Linking diagnosis, intervention and outcome', 4, 'board'), `The intervention "${nic}" is chosen. Which outcome best evaluates it?`, noc,
      shuffle(r, NIC_NOC.filter((_, j) => j !== i).map((x) => x[2])).slice(0, 3), `${nic} → ${noc} (diagnosis: ${lc(dx)}).`));
  });
  NOC_FACTS.forEach(([stem, ans, ds, rat, lvl], i) => push(sba(`nocf-${i}`, { cat: ND, sub: 'Outcomes (NOC-style)', d: clampD(lvl), style: 'licensure' }, stem, ans, ds, rat)));
  return out;
}
