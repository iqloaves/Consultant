// Mastery of every care plan in the game — the long-term goal. Each plan (the
// ward conditions in every specialty and the care-plan catalogue) earns mastery
// points from reading it, answering its check question, caring for a patient
// who has it, and answering bank questions about it. A plan is mastered at 100
// points with at least two full readings. "Did you know?" facts come from the
// same knowledge.
import { h } from '../ui/dom.js';
import { ALL_CONDITIONS, vitalsText } from '../data/questions/genClinical.js';
import { CAREPLANS, CP_SYSTEMS } from '../data/careplans/index.js';
import { PATHO } from '../data/patho.js';
import { DRUGS, SYSTEM_NAMES } from '../data/drugs.js';
import { GLOSSARY } from '../data/glossary.js';
import { NORMS } from '../data/careplans/index.js';
import { VALUES } from '../data/values.js';
import { FORMULARY } from '../data/formulary/index.js';
import { shuffle, pick, similar } from '../data/questions/common.js';
import { termsBox } from '../ui/terms.js';
import { POOL, onLite, asPlan } from './pool.js';

export const MASTER_PTS = 100;
export const MASTER_READS = 2;
export const GAIN = { read: 20, check: 15, care: 15, answer: 3 };
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let PLANS = null;
/** Every care plan in the game, in one shape. */
export function allPlans() {
  if (PLANS) return PLANS;
  PLANS = [
    ...ALL_CONDITIONS.map((c) => ({ key: `w:${c.id}`, ward: c.id, name: c.name, sys: SYSTEM_NAMES[c.sys] || c.sys, sysKey: c.sys,
      f: c.clue, v: vitalsText(c.vit), dx: c.ix[0] ? `${c.ix[0][0]}: ${c.ix[0][1]}` : c.clue, tests: c.ix, ro: c.ddx.map((d) => [d, `Favour ${c.name.toLowerCase()} when: ${c.clue}`]),
      nd: [c.priority], i: c.nursing, m: c.mx, e: c.comps.map((x) => [`${x[0]} — ${x[1]}`, x[2]]), comps: c.comps.map((x) => x[0]).join(', '), ed: c.teach, los: c.los, patho: PATHO[c.id] })),
    ...CAREPLANS.map((c) => ({ key: `c:${slug(c.n)}`, name: c.n, sys: CP_SYSTEMS[c.s], sysKey: c.s,
      f: c.f, v: c.v, dx: `${c.dx[0]} → ${c.dx[1]}`, tests: c.t, ro: c.ro, nd: c.nd, i: c.i, m: c.m, e: c.e, comps: c.c, ed: c.ed })),
    // every distinct ward condition in every specialty is a care plan too
    ...POOL.filter((c) => c.lite).map((c) => asPlan(c, vitalsText, SYSTEM_NAMES[c.sys] || c.sys)),
  ];
  return PLANS;
}
const byKey = () => (byKey.m ||= new Map(allPlans().map((p) => [p.key, p])));
const byName = () => (byName.m ||= new Map(allPlans().map((p) => [p.name.toLowerCase(), p])));
// when the full condition pool arrives, the plan list is rebuilt to include it
onLite(() => { PLANS = null; byKey.m = null; byName.m = null; });
export const planByKey = (k) => byKey().get(k);
export const planForCond = (condId) => byKey().get(`w:${condId}`);

// ------------------------------------------------------------------ progress
const book = (S) => (S.mastery ||= {});
export function entry(S, key) { const b = book(S); return (b[key] ||= { pts: 0, reads: 0, cared: 0, day: 0 }); }
export const pct = (S, key) => { const e = book(S)[key]; return e ? Math.min(100, Math.round((e.pts / MASTER_PTS) * 100)) : 0; };
export const isMastered = (S, key) => { const e = book(S)[key]; return !!e && e.pts >= MASTER_PTS && e.reads >= MASTER_READS; };
export function summary(S) {
  const P = allPlans(); let mastered = 0, started = 0, sum = 0;
  for (const p of P) { const v = pct(S, p.key); sum += v; if (v > 0) started++; if (isMastered(S, p.key)) mastered++; }
  return { total: P.length, mastered, started, overall: Math.round(sum / P.length) };
}
/** Add points; returns {before, after, mastered: just mastered now}. */
export function gain(S, key, pts, kind) {
  const e = entry(S, key); const was = isMastered(S, key); const before = pct(S, key);
  e.pts = Math.min(MASTER_PTS * 1.5, e.pts + pts);
  if (kind === 'read') { e.reads++; e.day = S.day; }
  if (kind === 'care') e.cared++;
  return { before, after: pct(S, key), mastered: !was && isMastered(S, key) };
}
/** Bank answers feed mastery of the plan they are about. */
export function fromAnswer(S, q, correct) {
  if (!correct || !q) return;
  const p = (q.cond && planForCond(q.cond)) || (q.tags?.[0] && byName().get(String(q.tags[0]).toLowerCase()));
  if (p) gain(S, p.key, GAIN.answer, 'answer');
}

/** What to read after a successful care: this patient's plan until it is well
 *  known, then an unmastered plan from the same body system, then any. */
export function nextReading(S, condId, r = Math.random) {
  const own = planForCond(condId);
  if (own && (pct(S, own.key) < 60 || entry(S, own.key).reads < MASTER_READS)) return own;
  const open = allPlans().filter((p) => !isMastered(S, p.key));
  const same = open.filter((p) => own && (p.sysKey === own.sysKey || p.sys === own.sys));
  return pick(r, same.length && r() < 0.7 ? same : open.length ? open : allPlans());
}

// ------------------------------------------------------------------- reading
/** The reading page for a plan (shared by the bedside and the tablet). */
export function readingEl(p) {
  const sec = (t, ...kids) => [h('h4', { style: { margin: '12px 0 4px' } }, t), ...kids];
  const ul = (xs) => h('ul.read-ul', xs.map((x) => h('li', x)));
  const P = p.patho;
  return h('div.reading',
    h('div.small.mute', `${p.sys}${p.los ? ` · usual stay ${p.los[0]}–${p.los[1]} days` : ''}`),
    P ? h('div.dx-sum', P.s) : null,
    ...sec('Key features', h('p', p.f)),
    P ? h('div.chain', P.chain.map((x, i) => h('div.chain-step', h('span.n', i + 1), h('span', x)))) : null,
    P ? h('div.explain', h('b', 'Why the signs appear: '), P.signs) : null,
    ...sec('Typical observations', h('p', p.v)),
    ...sec('Confirming it', h('p', p.dx)),
    ...sec('Tests and what they show', ul(p.tests.slice(0, 5).map(([t, f]) => `${t}: ${f}`))),
    ...sec(p.ward ? 'First priority' : 'Nursing diagnoses', ul(p.nd)),
    ...sec('Nursing care', ul(p.i.slice(0, 6))),
    ...sec('First-line management', ul(p.m.slice(0, 5))),
    ...sec('If this happens… do this', ul(p.e.slice(0, 3).map(([ev, a]) => h('span', h('b', ev), ' → ', a)))),
    ...sec('Complications to watch', h('p', p.comps)),
    ...sec('Teaching', ul(p.ed.slice(0, 4))),
    ...[termsBox(p.f, p.i.join(' '), p.m.join(' '), P?.chain.join(' ') || '')].filter(Boolean));
}

/** One question on what was just read. */
export function checkQuestion(p, r = Math.random) {
  const others = shuffle(r, allPlans().filter((o) => o !== p && o.sysKey !== p.sysKey && !similar(o.name, p.name, 0.4)));
  const kinds = [
    ['Which nursing intervention belongs in this plan?', pick(r, p.i), others.map((o) => pick(r, o.i))],
    ['Which first-line management belongs in this plan?', pick(r, p.m), others.map((o) => pick(r, o.m))],
    ['Which teaching point is part of this plan?', pick(r, p.ed), others.map((o) => pick(r, o.ed))],
    p.e.length && (() => { const [ev, a] = pick(r, p.e); return [`The patient: ${ev.charAt(0).toLowerCase() + ev.slice(1)}. What do you do?`, a, others.map((o) => o.e[0]?.[1])]; })(),
    ['Which presentation fits this condition?', p.f, others.map((o) => o.f)],
  ].filter((k) => k && k[1]);
  const [stem, correct, pool] = pick(r, kinds);
  const wrong = [...new Set(pool.filter((x) => x && x !== correct && !similar(x, correct, 0.34)))].slice(0, 3);
  return { stem: `${p.name} — ${stem}`, correct, wrong, rat: `From the ${p.name} plan: ${correct}.` };
}

// ------------------------------------------------------------- did you know?
export function didYouKnow(r = Math.random) {
  const k = Math.floor(r() * 8);
  if (k === 6) { const v = pick(r, VALUES); return `${v.q}: ${v.a} (source: ${v.auth}).`; }
  if (k === 7) { const f = pick(r, FORMULARY.filter((x) => x.note)); return `${f.n} is a ${f.c.toLowerCase()} — nursing point: ${f.note.charAt(0).toLowerCase() + f.note.slice(1)}`; }
  if (k === 0) { const [t, d] = pick(r, GLOSSARY); return `“${t}” means: ${d}`; }
  if (k === 1) { const d = pick(r, DRUGS.filter((x) => x.ant)); return `The antidote or reversal for ${d.n} is ${d.ant}.`; }
  if (k === 2) { const d = pick(r, DRUGS.filter((x) => x.teach)); return `${d.n} (${d.c}): ${d.teach}.`; }
  if (k === 3) { const p = pick(r, allPlans().filter((x) => x.patho)); return `${p.name}: ${p.patho.signs}`; }
  if (k === 4) { const n = pick(r, Object.keys(NORMS)); return `The normal range for ${n} is ${NORMS[n]}.`; }
  const p = pick(r, allPlans().filter((x) => x.e.length)); const [ev, a] = pick(r, p.e);
  return `In ${p.name}, if the patient ${ev.charAt(0).toLowerCase() + ev.slice(1)} → ${a}.`;
}
export const dykBox = (r) => h('div.dyk', h('b', '💡 Did you know? '), didYouKnow(r));

// ---------------------------------------------- simplified knowledge helpers
import { matchers as glossMatchers } from '../data/glossary.js';
/** Retell a rationale in simple words: hard terms get their plain meaning in
 *  brackets, and only the first two sentences are kept. Null when nothing to add. */
export function simpleWords(text) {
  if (!text) return null;
  let t = (String(text).match(/[^.!?]+[.!?]*/g) || [String(text)]).slice(0, 2).join(' ').trim();
  let n = 0;
  for (const m of glossMatchers()) {
    if (n >= 3) break;
    const mm = m.re.exec(t); if (!mm) continue;
    const plain = m.def.split(/[.(;]/)[0].trim().replace(/^\w/, (c) => c.toLowerCase());
    if (!plain || plain.length > 70) continue;
    const at = mm.index + mm[1].length; const word = mm[2];
    t = `${t.slice(0, at)}${word} (${plain})${t.slice(at + word.length)}`; n++;
  }
  return n ? t : null;
}
export const simpleBox = (...texts) => { const s = simpleWords(texts.filter(Boolean).join(' ')); return s ? h('div.simple', h('b', '🧠 In simple words: '), s) : null; };

/** A "Did you know?" about this condition (most of the time), else a general one. */
export function didYouKnowAbout(c, r = Math.random) {
  const P = c && PATHO[c.id];
  if (!c || r() < 0.3) return didYouKnow(r);
  const k = Math.floor(r() * 6);
  if (k === 0 && P) return `${c.name}, step by step: ${P.chain.slice(0, 3).join(' → ')}.`;
  if (k === 1 && P) return `Why the signs appear in ${c.name.toLowerCase().split(' (')[0]}: ${P.signs}`;
  if (k === 2 && c.comps?.length) { const x = pick(r, c.comps); return `In ${c.name.toLowerCase().split(' (')[0]}, watch for ${x[0].toLowerCase()}. If it happens: ${x[2] || 'act and escalate'}.`; }
  if (k === 3 && c.teach?.length) return `A key teaching point for ${c.name.toLowerCase().split(' (')[0]}: ${pick(r, c.teach)}.`;
  if (k === 4 && P) return `What it means for nursing care: ${P.care}`;
  const d = c.orders?.length && DRUGS.find((x) => x.n.toLowerCase().startsWith(pick(r, c.orders)[0].toLowerCase().split(' ')[0]));
  if (d) return `${d.n} is given here because it is a ${d.c.toLowerCase()}. Watch for: ${d.ae}.`;
  return didYouKnow(r);
}
export const dykAbout = (c, r) => h('div.dyk', h('b', '💡 Did you know? '), didYouKnowAbout(c, r));

// ------------------------------------------------ about THIS patient only
import { findDrug } from '../data/drugs.js';
const short = (c) => c.name.toLowerCase().split(' (')[0];
/** The medicines this patient is on (their condition's orders and their own
 *  long-term medicines), as drug records. */
export function patientDrugs(c, p) {
  const out = [];
  for (const o of c.orders || []) { const d = findDrug(o[0]); if (d && !out.includes(d)) out.push(d); }
  for (const n of p?.chronic || []) { const d = findDrug(n); if (d && !out.includes(d)) out.push(d); }
  return out;
}
/** A "Did you know?" strictly about this patient: their condition, its
 *  complications, their medicines' cautions, their allergy and their teaching.
 *  Never a general fact while you are at their bedside. */
export function didYouKnowFor(c, p, r = Math.random) {
  const P = PATHO[c.id]; const drugs = patientDrugs(c, p); const who = p?.name?.split(' ')[0] || 'this patient';
  const facts = [];
  if (P) facts.push(`${c.name}, step by step: ${P.chain.slice(0, 3).join(' → ')}.`, `Why ${who} has these signs: ${P.signs}`, `What it means for ${who}'s nursing care: ${P.care}`);
  for (const x of c.comps || []) facts.push(`Watch ${who} for ${x[0].toLowerCase()}: ${x[1].replace(/^Day \d+:\s*/i, '')} If it happens: ${x[2]}.`);
  for (const d of drugs) {
    if (d.pre) facts.push(`${who} is on ${d.n}. Before every dose: ${d.pre}.`);
    if (d.ae) facts.push(`${d.n} (${who}'s medicine) — watch for: ${d.ae}.`);
    if (d.ant) facts.push(`If ${who} has too much ${d.n}, the antidote or reversal is ${d.ant}.`);
    if (d.ci) facts.push(`Caution with ${d.n}: ${d.ci}.`);
    for (const [x, why] of d.int || []) if (drugs.some((o) => o.n.toLowerCase() === String(x).toLowerCase())) facts.push(`${who} takes both ${d.n} and ${x}: ${why} — watch closely and check with the prescriber.`);
  }
  if (p?.allergy) facts.push(`${who} is allergic to ${p.allergy}. Check every new prescription against it, and know the signs of anaphylaxis: wheeze, swelling of the lips or tongue, falling BP, rash.`);
  for (const t of c.teach || []) facts.push(`Before ${who} goes home, teach: ${t}.`);
  for (const n of c.nursing || []) facts.push(`A key part of ${who}'s care for ${short(c)}: ${n}.`);
  if (c.priority) facts.push(`The first priority in ${short(c)}: ${c.priority}.`);
  if (c.timeline) facts.push(`The usual course of ${short(c)}: ${c.timeline}`);
  return pick(r, facts) || `${c.name}: ${c.clue}.`;
}
export const dykFor = (c, p, r) => h('div.dyk', h('b', '💡 Did you know? '), didYouKnowFor(c, p, r));

const STOP = new Set(['acute', 'chronic', 'with', 'and', 'the', 'of', 'in', 'disease', 'syndrome', 'left', 'right', 'lower', 'upper', 'severe', 'type', 'care', 'risk', 'for', 'to', 'a', 'an', 'due', 'related', 'post', 'pre', 'lobe', 'first', 'second', 'crisis', 'primary', 'major', 'injury', 'traumatic', 'ischaemic', 'ischaemia', 'haemorrhage', 'failure', 'infection', 'child', 'adult', 'newborn', 'neonatal', 'secondary', 'complicated', 'uncomplicated', 'from', 'without', 'state', 'acquired', 'community', 'induced', 'related', 'flame', 'tbsa', 'partial', 'total', 'deficiency', 'anaemia', 'cell', 'disorder', 'reaction', 'pulmonary', 'heart', 'stage', 'fever', 'bowel', 'infant', 'febrile', 'toxicity', 'ulcer', 'septic', 'ventricular', 'brain', 'episode']);
const words = (s) => String(s).toLowerCase().replace(/\(.*?\)/g, ' ').split(/[^a-z]+/).filter((w) => w.length > 3 && !STOP.has(w));
/** Care plans in the catalogue about the same problem as this condition. */
export function relatedPlans(c) {
  const own = planForCond(c.id); const ws = new Set(words(c.name));
  return allPlans().filter((p) => p !== own && p.key.startsWith('c:') && (!own || p.sysKey === own.sysKey) && words(p.name).some((w) => ws.has(w)));
}
/** What to read after care at the bedside: this patient's own plan, or a
 *  catalogue plan about the same problem — never something unrelated. */
export function readingFor(S, c, r = Math.random) {
  const own = planForCond(c.id);
  if (own && !isMastered(S, own.key)) return own;
  const rel = relatedPlans(c).filter((p) => !isMastered(S, p.key));
  return rel.length ? pick(r, rel) : own;
}
