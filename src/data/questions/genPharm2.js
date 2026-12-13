// Pharmacology depth: side effects of every drug (recognised / NOT recognised
// / select-all / reverse), when to withhold or discontinue, continuation
// rules, uses in specific conditions, and reverse contraindications.
import { DRUGS } from '../drugs.js';
import { rngFor, sba, sata, clampD, shuffle } from './common.js';

const P = 'Pharmacology';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const norm = (s) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const words = (s) => norm(s).split(' ').filter((w) => w.length >= 5 && !STOP.has(w));
const STOP = new Set(['severe', 'history', 'patients', 'caution', 'women', 'children', 'disease', 'concurrent', 'impairment', 'active', 'without', 'treatment', 'therapy', 'prevention', 'chronic', 'acute', 'induced', 'related', 'other', 'first', 'second', 'third', 'uncontrolled', 'significant', 'allergy', 'hypersensitivity', 'adults', 'adult']);
const lower = (s) => (s && !/^([A-Z0-9]{2}|[A-Z]\. )/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

export function genPharm2() {
  const out = [];
  const push = (x) => x && out.push(x);
  const SE = new Map(DRUGS.map((d) => [d, (d.se || '').split('|').filter(Boolean)]));
  const SEN = new Map(DRUGS.map((d) => [d, SE.get(d).map(norm)]));
  const AEN = new Map(DRUGS.map((d) => [d, norm(d.ae)]));
  // how many drugs list a given side effect (normalised) — distinctive effects drive reverse items
  const seCount = new Map();
  for (const [, list] of SEN) for (const s of list) seCount.set(s, (seCount.get(s) || 0) + 1);
  const hasN = (d, b) => SEN.get(d).some((a) => a === b || a.includes(b) || b.includes(a)) || AEN.get(d).includes(b);
  const hasSE = (d, s) => hasN(d, norm(s));
  const INDN = new Map(DRUGS.map((d) => [d, norm(d.ind)]));
  const RISKN = new Map(DRUGS.map((d) => [d, norm((d.ci || '') + ' ' + d.ae + ' ' + (d.se || ''))]));
  const ALL = DRUGS.flatMap((o) => SE.get(o).map((t, j) => ({ t, n: SEN.get(o)[j], by: o })));

  for (const d of DRUGS) {
    const k = slug(d.n), list = SE.get(d);
    if (!list.length) continue;
    const meta = (sub, dd, style = 'licensure') => ({ cat: P, sub, d: clampD(dd), style, tags: [d.n, d.s], sys: d.s });
    const foreign = ALL.filter((f) => f.by !== d && f.by.c !== d.c && !hasN(d, f.n));
    const uniqForeign = [...new Map(foreign.map((f) => [f.n, f])).values()];

    // 1–2. recognised side effect
    list.slice(0, 3).forEach((s, i) => {
      if (i > 1) return;
      const r = rngFor(`se-${k}-${i}`);
      const ds = shuffle(r, uniqForeign).slice(0, 3);
      if (ds.length < 3) return;
      push(sba(`se-${k}-${i}`, meta('Side effects', 1 + ((k.length + i) % 3)), `Which of the following is a recognised side effect of ${d.n}?`, s,
        ds.map((f) => ({ t: f.t, why: `${f.t} is associated with ${f.by.n}, not ${d.n}.` })),
        `${d.n} (${d.c}) side effects: ${list.join(', ').toLowerCase()}. Hallmark: ${lower(d.ae)}.`));
    });
    // 3. NOT a side effect
    if (list.length >= 3) {
      const r = rngFor(`sen-${k}`);
      const wrong = shuffle(r, uniqForeign)[0];
      if (wrong) push(sba(`sen-${k}`, meta('Side effects', 3, 'board'), `Which of the following is NOT a recognised side effect of ${d.n}?`, wrong.t,
        shuffle(r, list).slice(0, 3).map((s) => ({ t: s, why: `${s} IS a recognised effect of ${d.n}.` })),
        `${wrong.t} is typical of ${wrong.by.n}. ${d.n} causes ${list.join(', ').toLowerCase()}.`));
    }
    // 4. select all side effects
    if (list.length >= 3) {
      const r = rngFor(`ses-${k}`);
      const corr = shuffle(r, list).slice(0, Math.min(4, list.length - (list.length > 4 ? 1 : 0)));
      const wr = shuffle(r, uniqForeign).slice(0, 2 + (k.length % 2));
      if (wr.length >= 2) push(sata(`ses-${k}`, meta('Side effects', 3 + (list.length > 5 ? 1 : 0)), `A patient is starting ${d.n}. Which side effects should the nurse include in teaching and monitoring?`,
        corr.map((t) => ({ t, why: `Recognised with ${d.n}.` })), wr.map((f) => ({ t: f.t, why: `Seen with ${f.by.n}, not ${d.n}.` })),
        `${d.n}: ${list.join(', ').toLowerCase()}.`));
    }
    // 5. reverse — distinctive side effect → which drug
    const distinct = list.filter((s, j) => seCount.get(SEN.get(d)[j]) === 1 && SEN.get(d)[j].length > 8);
    distinct.slice(0, 2).forEach((s, i) => {
      const r = rngFor(`ser-${k}-${i}`);
      const ds = shuffle(r, DRUGS.filter((o) => o !== d && o.c !== d.c && !hasSE(o, s))).slice(0, 3);
      push(sba(`ser-${k}-${i}`, meta('Drug identification', 3 + (i % 2), 'board'), `A patient develops ${lower(s)}. Which medication on the chart is the most likely cause?`, d.n,
        ds.map((o) => ({ t: o.n, why: `${o.n} is not typically associated with ${lower(s)}.` })),
        `${s} is a characteristic side effect of ${d.n} (${d.c}).`));
    });
    // 6. when to withhold / discontinue
    if (d.stop) {
      const r = rngFor(`stp-${k}`);
      const ds = shuffle(r, DRUGS.filter((o) => o !== d && o.stop && o.c !== d.c && o.s !== d.s)).slice(0, 3);
      push(sba(`stp-${k}`, meta('Hold, continue or discontinue', 2 + (d.ha ? 2 : 1)), `When should ${d.n} be withheld or discontinued?`, d.stop,
        ds.map((o) => ({ t: o.stop, why: `This rule applies to ${o.n}.` })),
        `${d.n}: ${d.stop}. ${d.cont ? 'Note: ' + d.cont + '.' : ''}`));
    }
    // 7. continuation rule
    if (d.cont) {
      const r = rngFor(`cnt-${k}`);
      const ds = shuffle(r, DRUGS.filter((o) => o !== d && o.cont && o.c !== d.c && o.s !== d.s)).slice(0, 3);
      push(sba(`cnt-${k}`, meta('Hold, continue or discontinue', 3, 'board'), `Which statement about continuing or stopping ${d.n} is correct?`, d.cont,
        ds.map((o) => ({ t: o.cont, why: `This statement applies to ${o.n}.` })),
        `${d.n}: ${d.cont}.`));
    }
    // 8. uses in conditions — each indication fragment
    const frags = d.ind.split(/[;,]/).map((x) => x.trim()).filter((x) => x.length > 6);
    frags.slice(0, 3).forEach((f, i) => {
      const r = rngFor(`use-${k}-${i}`);
      const w = words(f);
      if (!w.length) return;
      const ds = shuffle(r, DRUGS.filter((o) => o !== d && o.c !== d.c && !w.some((x) => INDN.get(o).includes(x)))).slice(0, 3);
      if (ds.length < 3) return;
      push(sba(`use-${k}-${i}`, meta('Drug uses in conditions', 1 + ((i + k.length) % 4)), `Which of these drugs is used in the management of ${lower(f)}?`, d.n,
        ds.map((o) => ({ t: o.n, why: `${o.n} is used for ${lower(o.ind)}.` })),
        `${d.n} (${d.c}) is used for ${lower(d.ind)}.`));
    });
    // 9. reverse contraindication — "in a patient with X, avoid which drug?"
    if (d.ci) {
      const cf = d.ci.split(/[;,]/).map((x) => x.trim()).filter((x) => x.length > 6)[0];
      const w = cf ? words(cf) : [];
      if (w.length) {
        const r = rngFor(`rci-${k}`);
        const ds = shuffle(r, DRUGS.filter((o) => o !== d && o.c !== d.c && !w.some((x) => RISKN.get(o).includes(x)))).slice(0, 3);
        if (ds.length === 3) push(sba(`rci-${k}`, meta('Contraindications & cautions', 3 + (k.length % 2), 'board'), `A patient's history includes: ${lower(cf)}. Which drug is contraindicated or requires particular caution?`, d.n,
          ds.map((o) => ({ t: o.n, why: `${o.n} is not specifically contraindicated here.` })),
          `${d.n} — contraindications/cautions: ${d.ci}.`));
      }
    }
  }
  return out;
}
