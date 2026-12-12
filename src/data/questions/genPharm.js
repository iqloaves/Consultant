// Pharmacology generators: classes, adverse effects, pre-administration
// checks, monitoring, antidotes, interactions, teaching, contraindications,
// reverse identification, rationales and select-all items.
import { DRUGS, ANTIDOTES, SYSTEM_NAMES } from '../drugs.js';
import { rngFor, distract, sba, sata, clampD, pick, shuffle, similar } from './common.js';

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const P = 'Pharmacology', R = 'Rationales';

export function genPharm() {
  const out = [];
  const push = (x) => x && out.push(x);
  const others = (d, sameSys) => DRUGS.filter((o) => o !== d && o.c !== d.c && (sameSys === undefined || (sameSys ? o.s === d.s : o.s !== d.s)));
  const opt = (o, field, label) => ({ t: o[field], why: `${label} of ${o.n} (${o.c}).` });

  for (const d of DRUGS) {
    const k = slug(d.n);
    const r = rngFor('ph-' + k);
    const hi = d.ha ? 1 : 0;
    const meta = (sub, dd, style = 'licensure') => ({ cat: P, sub, d: clampD(dd), style, tags: [d.n, d.s], sys: d.s });
    const sysName = SYSTEM_NAMES[d.s] || d.s;

    // 1. Class
    push(sba(`ph-${k}-class`, meta('Drug classes', 1), `${d.n} belongs to which drug class?`, d.c,
      distract(r, others(d, true).concat(others(d)).map((o) => ({ t: o.c, why: `${o.c} — e.g., ${o.n}.` })), [d.c], 3),
      `${d.n} is a ${d.c.toLowerCase()}. Used for: ${d.ind}.`));
    // 2. Indication
    push(sba(`ph-${k}-ind`, meta('Indications', 1 + (r() < 0.4 ? 1 : 0)), `A patient is prescribed ${d.n}. What is it most likely being used to treat?`, d.ind,
      distract(r, others(d, false).map((o) => opt(o, 'ind', 'Indication')), [d.ind], 3),
      `${d.n} (${d.c}) is indicated for ${d.ind.charAt(0).toLowerCase() + d.ind.slice(1)}.`));
    // 3. Hallmark adverse effect
    push(sba(`ph-${k}-ae`, meta('Adverse effects', 2 + hi), `Which adverse effect is most characteristic of ${d.n}?`, d.ae,
      distract(r, others(d).map((o) => opt(o, 'ae', 'Hallmark adverse effect')), [d.ae], 3),
      `${d.n}: ${d.ae}. Monitor ${d.mon.charAt(0).toLowerCase() + d.mon.slice(1)}.`));
    // 4. Pre-administration check
    push(sba(`ph-${k}-pre`, meta('Safe administration', 2 + hi), `The nurse is preparing to give ${d.n} (${d.route}). What is the priority check before administration?`, d.pre,
      distract(r, others(d).map((o) => opt(o, 'pre', 'Pre-administration check')), [d.pre], 3),
      `Before ${d.n}: ${d.pre}. Reason — ${d.ae.charAt(0).toLowerCase() + d.ae.slice(1)}.`));
    // 5. Monitoring
    push(sba(`ph-${k}-mon`, meta('Monitoring', 2), `Which parameter is most important to monitor in a patient receiving ${d.n}?`, d.mon,
      distract(r, others(d).map((o) => opt(o, 'mon', 'Monitoring')), [d.mon], 3),
      `${d.n} monitoring: ${d.mon}.`));
    // 6. Teaching — correct statement
    push(sba(`ph-${k}-teach`, meta('Patient teaching', 2, 'board'), `Which instruction should the nurse include when teaching a patient about ${d.n}?`, d.teach,
      distract(r, others(d).map((o) => opt(o, 'teach', 'Teaching point')), [d.teach], 3),
      `${d.n} teaching: ${d.teach}.`));
    // 7. Contraindication
    if (d.ci) push(sba(`ph-${k}-ci`, meta('Contraindications & cautions', 3), `In which situation should ${d.n} be withheld or used with particular caution?`, d.ci,
      distract(r, others(d).filter((o) => o.ci).map((o) => opt(o, 'ci', 'Contraindication')), [d.ci], 3),
      `${d.n} — contraindication/caution: ${d.ci}.`));
    // 8. Antidote / reversal
    if (d.ant) push(sba(`ph-${k}-ant`, meta('Antidotes & reversal', 3), `A patient shows signs of toxicity from ${d.n}. Which agent is used for reversal?`, d.ant,
      distract(r, DRUGS.filter((o) => o.ant && o.ant !== d.ant).map((o) => ({ t: o.ant, why: `Reverses ${o.n}.` })).concat(ANTIDOTES.map(([a, b]) => ({ t: b, why: `Antidote for ${a}.` }))), [d.ant], 3),
      `${d.ant} reverses ${d.n}.`));
    // 9. Interactions
    d.int.forEach(([w, risk], i) => {
      push(sba(`ph-${k}-int${i}`, meta('Drug interactions', 3 + (i % 2)), `A patient taking ${d.n} is newly prescribed ${w}. Which risk should the nurse anticipate?`, cap(risk),
        distract(r, DRUGS.flatMap((o) => o.int.filter((x) => x[1] !== risk).map((x) => ({ t: cap(x[1]), why: `Risk of ${o.n} with ${x[0]}.` }))), [risk], 3),
        `${d.n} + ${w}: ${risk}. Report, monitor closely and clarify with the prescriber before giving.`));
      const partners = DRUGS.filter((o) => o !== d && !d.int.some((x) => x[0] === o.n) && o.n !== w);
      push(sba(`ph-${k}-intr${i}`, meta('Drug interactions', 4, 'board'), `A patient on ${d.n} has a new prescription. Which co-prescribed drug carries a risk of ${risk}?`, w,
        distract(r, partners.map((o) => o.n), [w, d.n], 3),
        `${w} with ${d.n} → ${risk}. The other options do not cause this specific interaction.`));
    });
    // 10. Reverse identification: from adverse effect
    push(sba(`ph-${k}-rev`, meta('Drug identification', 3, 'board'), `A patient develops ${lower(d.ae)}. Which of their medications is the most likely cause?`, d.n,
      distract(r, others(d).filter((o) => !similar(o.ae, d.ae, 0.25)).map((o) => ({ t: o.n, why: `${o.n} typically causes ${lower(o.ae)}.` })), [d.n], 3),
      `${d.n} (${d.c}) is known for ${lower(d.ae)}.`));
    // 11. Reverse identification: from class
    push(sba(`ph-${k}-revc`, meta('Drug classes', 2), `Which medication is a ${lower(d.c)}?`, d.n,
      distract(r, others(d).map((o) => ({ t: o.n, why: `${o.n} is a ${lower(o.c)}.` })), [d.n], 3),
      `${d.n} = ${d.c}.`));
    // 12. Rationale of a pre-check
    push(sba(`ph-${k}-rat`, { ...meta('Rationales', 2 + (d.ha ? 1 : 0) + (k.length % 2)), cat: R }, `Rationale: why does the nurse "${lower(d.pre)}" before giving ${d.n}?`, `To detect or prevent ${lower(d.ae)}`,
      distract(r, others(d).map((o) => ({ t: `To detect or prevent ${lower(o.ae)}`, why: `This rationale applies to ${o.n}.` })), [`To detect or prevent ${lower(d.ae)}`], 3),
      `The check exists because ${d.n} can cause ${lower(d.ae)}.`));
    // 13. Route & typical dose (advanced recall)
    push(sba(`ph-${k}-dose`, meta('Dose & route', 4), `Which is a typical adult dose/route statement for ${d.n}?`, `${d.dose} (${d.route})`,
      distract(r, others(d).map((o) => ({ t: `${o.dose} (${o.route})`, why: `Typical for ${o.n}.` })), [`${d.dose} (${d.route})`], 3),
      `${d.n}: ${d.dose}, ${d.route}. Always verify against current local formulary.`));
    // 14–15. Select-all: true statements
    for (let v = 0; v < 2; v++) {
      const rr = rngFor(`ph-${k}-sata${v}`);
      const facts = shuffle(rr, [`Is used for ${lower(d.ind)}`, `Can cause ${lower(d.ae)}`, `Requires monitoring of ${lower(d.mon)}`, `Teaching: ${lower(d.teach)}`, `Is classified as a ${lower(d.c)}`]).slice(0, 2 + v);
      const pool = others(d, false).flatMap((o) => [{ t: `Can cause ${lower(o.ae)}`, why: `False — that is ${o.n}.` }, { t: `Is used for ${lower(o.ind)}`, why: `False — that is ${o.n}.` }, { t: `Is classified as a ${lower(o.c)}`, why: `False — that is ${o.n}.` }]);
      push(sata(`ph-${k}-sata${v}`, meta('Comprehensive drug knowledge', 3 + v), `Which statements about ${d.n} are correct?`, facts.map((t) => ({ t, why: 'Correct.' })),
        distract(rr, pool, facts, 5 - facts.length + 1),
        `${d.n} (${d.c}): ${d.ind}. AE: ${d.ae}. Monitor: ${d.mon}.`));
    }
    // 16. Medication-safety vignette: hold or give?
    push(sba(`ph-${k}-hold`, meta('Clinical judgement', 3 + hi, 'licensure'), `Scenario: ${d.n} is due. The nurse is aware it can cause ${lower(d.ae)}. Which finding should make the nurse withhold the dose and contact the prescriber?`,
      cap(d.ci || `Signs of ${lower(d.ae)}`),
      distract(r, ['Patient asks what the tablet is for', 'Patient is slightly anxious about the hospital stay', 'Patient prefers to take tablets with water', 'Patient requests the dose at the scheduled time', 'Patient had a normal set of observations this morning', 'Patient wants to read the information leaflet'], [d.ci || ''], 3),
      `Withhold and escalate when a contraindication or toxicity is present: ${d.ci || d.ae}. The other findings are not reasons to withhold.`));
  }

  // Antidote pairs both directions
  ANTIDOTES.forEach(([tox, ant], i) => {
    const r = rngFor('ant' + i);
    push(sba(`ant-${i}-f`, { cat: P, sub: 'Antidotes & reversal', d: 2 + (i % 3 === 0 ? 1 : 0), style: 'licensure' }, `What is the antidote/reversal agent for ${tox}?`, ant,
      distract(r, ANTIDOTES.filter((x) => x[1] !== ant).map((x) => ({ t: x[1], why: `For ${x[0]}.` })), [ant], 3), `${tox} → ${ant}.`));
    push(sba(`ant-${i}-r`, { cat: P, sub: 'Antidotes & reversal', d: 3 + (i % 2), style: 'board' }, `${ant} is used to reverse or treat which of the following?`, tox,
      distract(r, ANTIDOTES.filter((x) => x[0] !== tox).map((x) => ({ t: x[0], why: `Treated with ${x[1]}.` })), [tox], 3), `${ant} is the antidote for ${tox}.`));
  });
  return out;
}
const lower = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. )/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
export { pick };
