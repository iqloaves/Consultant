// Clinical reasoning generators driven by the condition database:
// vignette diagnosis ("most likely"), discriminating features, investigations,
// result interpretation, priorities, management, nursing care, complications,
// medication checks in context, teaching, clerking and expected timelines.
import { CONDITIONS } from '../conditions.js';
import { CONDITIONS2 } from '../conditions2.js';
import { findDrug } from '../drugs.js';
import { rngFor, distract, sba, sata, clampD, pick, shuffle, randInt, notGeneric, FIRST_F, FIRST_M, LAST } from './common.js';

export const ALL_CONDITIONS = [...CONDITIONS, ...CONDITIONS2];
const CR = 'Clinical Reasoning & Diagnosis', MG = 'Management & Prioritisation', SIT = 'Situational Judgement', ED = 'Patient Education';

export function patientIntro(c, r) {
  const female = c.sex === 'F' ? true : c.sex === 'M' ? false : r() < 0.5;
  const name = `${pick(r, female ? FIRST_F : FIRST_M)} ${pick(r, LAST)}`;
  const [a0, a1] = c.age;
  if (a1 <= 0) return { name, female, age: 0, text: `A ${randInt(r, 2, 5)}-day-old newborn (${name.split(' ')[0]})` };
  if (a1 <= 1) return { name, female, age: 0.5, text: `An infant (${name.split(' ')[0]})` };
  const age = randInt(r, a0, a1);
  if (a1 <= 12) return { name, female, age, text: `${name.split(' ')[0]}, a ${age}-year-old ${female ? 'girl' : 'boy'},` };
  return { name, female, age, text: `${name}, a ${age}-year-old ${female ? 'woman' : 'man'},` };
}
export function vitalsText(v) {
  const p = [];
  if (v.hr != null) p.push(`HR ${v.hr}/min`);
  if (v.sbp != null) p.push(`BP ${v.sbp}/${v.dbp} mmHg`);
  if (v.rr != null) p.push(`RR ${v.rr}/min`);
  if (v.t != null) p.push(`T ${v.t} °C`);
  if (v.spo2 != null) p.push(`SpO₂ ${v.spo2}%`);
  return p.join(', ');
}
const lower = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. )/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

export function genClinical() {
  const out = [];
  const push = (x) => x && out.push(x);
  const C = ALL_CONDITIONS;
  for (const c of C) {
    const k = c.id;
    // condition-specific nursing knowledge is filed under its specialty
    const spec = c.unit === 'maternity' || c.sys === 'repro' ? 'Maternal & Newborn' : c.unit === 'peds' ? 'Paediatrics' : c.sys === 'psych' ? 'Mental Health' : 'Adult Health';
    const SPEC_SUBS = new Set(['Nursing care', 'Expected findings', 'Investigations']);
    const meta = (cat, sub, d, style = 'licensure') => ({ cat: SPEC_SUBS.has(sub) ? spec : cat, sub, d: clampD(d), style, tags: [c.name, c.sys], sys: c.sys, cond: c.id });
    const otherSys = C.filter((o) => o.sys !== c.sys);
    const others = C.filter((o) => o !== c);

    // --- Vignettes: most likely diagnosis (9 variants, mixed difficulty) ---
    for (let v = 0; v < 9; v++) {
      const id = `cx-${k}-v${v}`;
      const r = rngFor(id);
      const pt = patientIntro(c, r);
      const tier = v % 3; // 0 rich, 1 moderate, 2 sparse
      const hx = shuffle(r, c.hx).slice(0, tier === 0 ? 3 : tier === 1 ? 2 : 0);
      const ex = shuffle(r, c.exam).slice(0, tier === 2 ? 1 : 2);
      const ix = tier === 0 ? shuffle(r, c.ix).slice(0, 2) : tier === 2 ? shuffle(r, c.ix).slice(0, 1) : [];
      let stem = `${pt.text} presents to the ${c.unit === 'maternity' ? 'maternity unit' : c.unit === 'peds' ? 'children’s emergency unit' : 'hospital'}: "${c.cc}"`;
      if (hx.length) stem += ` History: ${hx.map((h) => h[1]).join(' ')}`;
      if (c.pmh && tier < 2) stem += ` Background: ${c.pmh}.`;
      stem += ` Examination: ${ex.map((e) => `${e[0].toLowerCase()} — ${lower(e[1])}`).join('; ')}. Observations: ${vitalsText(c.vit)}.`;
      if (ix.length) stem += ` Results: ${ix.map((i) => `${i[0]}: ${i[1]}`).join('; ')}.`;
      stem += ' What is the most likely diagnosis?';
      const ddx = c.ddx.map((t) => ({ t, why: 'A differential to consider, but the combination of findings fits less well.' }));
      const dis = distract(r, ddx, [c.name], 3) || distract(r, ddx.concat(others.filter((o) => o.sys === c.sys).map((o) => ({ t: o.name, why: 'Different presentation pattern.' }))), [c.name], 3);
      push(sba(id, meta(CR, 'Most likely diagnosis', [1, 2, 3][tier] + (v >= 6 ? 1 : 0), v % 2 ? 'board' : 'licensure'), stem, { t: c.name, why: `Key clue: ${c.clue}.` }, dis,
        `Most likely: ${c.name}. Clue: ${c.clue}. Differentials: ${c.ddx.join(', ')}.`));
    }
    // --- Discriminating feature vs each differential ---
    c.ddx.forEach((dx, i) => {
      const id = `cx-${k}-dd${i}`; const r = rngFor(id);
      push(sba(id, meta(CR, 'Discriminating features', 4, 'board'), `A clinician is deciding between ${c.name} and ${dx}. Which feature most strongly supports ${c.name}?`, cap(c.clue),
        distract(r, otherSys.map((o) => ({ t: cap(o.clue), why: `Supports ${o.name}.` })), [c.clue], 3), `${cap(c.clue)} points to ${c.name} rather than ${dx}.`));
    });
    // --- Investigation choice and result interpretation ---
    {
      const id = `cx-${k}-ixc`; const r = rngFor(id);
      const mine = c.ix.map((x) => x[0]);
      push(sba(id, meta(CR, 'Investigations', 2), `${patientIntro(c, r).text} is suspected to have ${c.name}. Which investigation is the most important to obtain first?`, c.ix[0][0],
        distract(r, otherSys.flatMap((o) => o.ix.map((x) => ({ t: x[0], why: `Key for ${o.name}.` }))), mine, 3), `First key investigation: ${c.ix[0][0]} — expected: ${c.ix[0][1]}.`));
    }
    c.ix.forEach((x, i) => {
      const id = `cx-${k}-ixr${i}`; const r = rngFor(id);
      push(sba(id, meta(CR, 'Result interpretation', 3), `A patient presenting with "${c.cc}" has the following result — ${x[0]}: ${x[1]}. This finding is most consistent with:`, c.name,
        distract(r, c.ddx.concat(others.filter((o) => o.sys === c.sys).map((o) => o.name)), [c.name], 3), `${x[0]} (${x[1]}) supports ${c.name}.`));
    });
    // --- Priority ---
    {
      const id = `cx-${k}-prio`; const r = rngFor(id);
      push(sba(id, meta(MG, 'Nursing priority', 3), `A patient has just been admitted with ${c.name}. Observations: ${vitalsText(c.vit)}. What is the nurse’s PRIORITY?`, c.priority,
        distract(r, otherSys.map((o) => ({ t: o.priority, why: `Priority for ${o.name}.` })), [c.priority, ...c.nursing], 3), `Priority: ${c.priority}.`));
    }
    // --- Management ---
    c.mx.forEach((m, i) => {
      const id = `cx-${k}-mx${i}`; const r = rngFor(id);
      const stem = i === 0 ? `What is the most appropriate initial management for ${c.name}?` : `Which of the following is part of the standard management of ${c.name}?`;
      push(sba(id, meta(MG, 'Medical management', i === 0 ? 2 : 3, i % 2 ? 'board' : 'licensure'), stem, m,
        distract(r, otherSys.flatMap((o) => o.mx.map((t) => ({ t, why: `Belongs to the management of ${o.name}.` }))).filter(notGeneric), c.mx, 3, 0.25), `${c.name}: ${c.mx.join('; ')}.`));
    });
    // --- Nursing care ---
    c.nursing.forEach((n, i) => {
      const id = `cx-${k}-nc${i}`; const r = rngFor(id);
      push(sba(id, meta(MG, 'Nursing care', 1 + (i % 3)), `Which nursing intervention is specifically indicated for a patient with ${c.name}?`, n,
        distract(r, otherSys.flatMap((o) => o.nursing.map((t) => ({ t, why: `Relevant to ${o.name}.` }))).filter(notGeneric), c.nursing, 3, 0.25), `Nursing care for ${c.name}: ${c.nursing.join('; ')}.`));
    });
    // --- Findings select-all ---
    {
      const id = `cx-${k}-sata`; const r = rngFor(id);
      const corr = shuffle(r, c.exam.map((e) => `${e[0]}: ${e[1]}`)).slice(0, Math.min(3, c.exam.length));
      push(sata(id, meta(CR, 'Expected findings', 3 + (k.length % 2)), `Which examination findings are expected in ${c.name}?`, corr.map((t) => ({ t, why: 'Expected.' })),
        distract(r, otherSys.flatMap((o) => o.exam.map((e) => ({ t: `${e[0]}: ${e[1]}`, why: `Seen in ${o.name}.` }))), c.exam.map((e) => `${e[0]}: ${e[1]}`), 6 - corr.length, 0.3),
        `Findings in ${c.name}: ${c.exam.map((e) => e[1]).join('; ')}.`));
    }
    // --- Complications: recognise and act ---
    c.comps.forEach(([nm, pres0, act], i) => {
      const r = rngFor(`cx-${k}-cp${i}`);
      const dm = /^Day (\d+)[:,]?\s*/i.exec(pres0);
      const pres = dm ? pres0.slice(dm[0].length).replace(/^./, (ch) => ch.toUpperCase()) : pres0;
      const day = dm ? +dm[1] : randInt(r, 1, Math.max(1, c.los[1]));
      const allComps = C.flatMap((o) => o.comps.map((x) => ({ n: x[0], a: x[2], o })));
      push(sba(`cx-${k}-cpn${i}`, meta(SIT, 'Recognising complications', 2 + Math.min(2, i)), `Day ${day} of admission for ${c.name}. ${pres} Which complication is most likely developing?`, nm,
        distract(r, allComps.filter((x) => x.n !== nm).map((x) => ({ t: x.n, why: `Complication of ${x.o.name}.` })), [nm], 3), `${nm}: ${pres}`));
      push(sba(`cx-${k}-cpa${i}`, meta(SIT, 'Responding to deterioration', [2, 3, 4][i % 3], 'licensure'), `Day ${day} of admission for ${c.name}. ${pres} What is the nurse’s most appropriate immediate action?`, act,
        distract(r, allComps.filter((x) => x.o !== c).map((x) => ({ t: x.a, why: `Action for ${x.n} (${x.o.name}).` })), [act], 3, 0.3), `${nm}: ${act}.`));
    });
    // --- Medication orders in context ---
    c.orders.forEach(([drug, dose, route, freq], i) => {
      const d = findDrug(drug); if (!d) return;
      const r = rngFor(`cx-${k}-rx${i}`);
      push(sba(`cx-${k}-rxp${i}`, meta('Pharmacology', 'Medication in context', 2 + (d.ha ? 1 : 0)), `${c.name}: the nurse is about to give ${drug} ${dose} ${route} (${freq}). What should be checked first?`, d.pre,
        distract(r, others.flatMap((o) => o.orders).map((x) => findDrug(x[0])).filter((x) => x && x !== d).map((x) => ({ t: x.pre, why: `Pre-check for ${x.n}.` })), [d.pre], 3), `${d.n}: ${d.pre}.`));
      push(sba(`cx-${k}-rxw${i}`, meta('Pharmacology', 'Medication in context', 3, 'board'), `Why is ${drug} prescribed for this patient with ${c.name}?`, cap(d.ind),
        distract(r, others.flatMap((o) => o.orders).map((x) => findDrug(x[0])).filter((x) => x && x !== d && x.c !== d.c).map((x) => ({ t: cap(x.ind), why: `Indication of ${x.n}.` })), [d.ind], 3, 0.3), `${d.n} (${d.c}) — ${d.ind}.`));
    });
    // --- Teaching ---
    c.teach.forEach((t, i) => {
      const r = rngFor(`cx-${k}-te${i}`);
      const wrong = c.wrongTeach.concat(others.flatMap((o) => o.wrongTeach));
      push(sba(`cx-${k}-te${i}`, meta(ED, 'Discharge teaching', i === 0 ? 1 : 2), `Discharge teaching for ${c.name}. Which statement shows the patient understands?`, `"${t}"`,
        distract(r, c.wrongTeach.map((w) => ({ t: `"${w}"`, why: 'Incorrect — needs further teaching.' })).concat(shuffle(r, wrong).slice(0, 6).map((w) => ({ t: `"${w}"`, why: 'Incorrect statement.' }))), [`"${t}"`], 3), `Correct teaching: ${t}.`));
    });
    c.wrongTeach.forEach((w, i) => {
      const r = rngFor(`cx-${k}-wt${i}`);
      push(sba(`cx-${k}-wt${i}`, meta(ED, 'Discharge teaching', 3 + (i % 2)), `Discharge teaching for ${c.name}. Which statement indicates a need for FURTHER teaching?`, `"${w}"`,
        distract(r, c.teach.map((t) => ({ t: `"${t}"`, why: 'Correct understanding.' })), [`"${w}"`], 3), `"${w}" is incorrect. Correct points: ${c.teach.slice(0, 3).join('; ')}.`));
    });
    // --- Clerking ---
    c.hx.slice(0, 3).forEach((h, i) => {
      const r = rngFor(`cx-${k}-hx${i}`);
      push(sba(`cx-${k}-hx${i}`, meta(CR, 'Clerking & history taking', 2, 'station'), `You are clerking a patient who says: "${c.cc}" You suspect ${c.name}. Which history topic is the most relevant to explore?`, h[0],
        distract(r, otherSys.flatMap((o) => o.hx.map((x) => ({ t: x[0], why: `Relevant to ${o.name}.` }))), c.hx.map((x) => x[0]), 3, 0.5), `Asking about "${h[0]}" — typical answer: ${h[1]}`));
    });
    // --- Timeline & length of stay ---
    {
      const r = rngFor(`cx-${k}-tl`);
      push(sba(`cx-${k}-tl`, meta(MG, 'Expected course & timelines', 4, 'board'), `Which statement best describes the expected course of uncomplicated ${c.name}?`, c.timeline,
        distract(r, otherSys.map((o) => ({ t: o.timeline, why: `Course of ${o.name}.` })), [c.timeline], 3), c.timeline));
      const los = `${c.los[0]}–${c.los[1]} days`;
      const alt = [`${c.los[1] + 4}–${c.los[1] + 9} days`, `${c.los[1] + 10}–${c.los[1] + 20} days`, c.los[0] > 1 ? 'Same-day discharge (under 24 hours)' : `${c.los[1] + 2}–${c.los[1] + 5} weeks`, `${Math.max(1, c.los[0] * 3)}–${c.los[1] * 4} weeks`];
      push(sba(`cx-${k}-los`, meta(MG, 'Expected course & timelines', 3), `What is a typical hospital length of stay for uncomplicated ${c.name}?`, los,
        distract(r, alt, [los], 3, 0.99), `Typical stay ${los}. ${c.timeline}`));
    }
  }
  return out;
}
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);
