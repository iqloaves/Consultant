// Pathophysiology and terminology questions: for every bedside condition the
// "what goes wrong", the chain of events in order, why the signs appear and
// how that guides nursing care; plus "what does this word mean?" items from
// the glossary. Every item carries a step-by-step rationale.
import { ALL_CONDITIONS } from './genClinical.js';
import { PATHO } from '../patho.js';
import { GLOSSARY } from '../glossary.js';
import { rngFor, shuffle, sba } from './common.js';

const chainText = (p) => p.chain.map((x, i) => `${i + 1}. ${x}`).join(' → ');

export function genPatho() {
  const out = [];
  const conds = ALL_CONDITIONS.filter((c) => PATHO[c.id]);
  for (const c of conds) {
    const P = PATHO[c.id]; const r = rngFor('patho-' + c.id);
    const others = shuffle(r, conds.filter((o) => o !== c));
    const same = others.filter((o) => o.sys === c.sys); const pool = [...same, ...others];
    const meta = (d, sub) => ({ cat: 'Conditions & Care Plans', sub, d, style: d >= 3 ? 'board' : 'licensure', cond: c.id, sys: c.sys });
    const rat = `Pathophysiology of ${c.name}, step by step: ${chainText(P)}. Why the signs appear: ${P.signs} Nursing link: ${P.care}`;
    out.push(sba(`patho-${c.id}-s`, meta(2, 'Pathophysiology'), `Which statement best describes the pathophysiology of ${c.name.split(' (')[0].split(' —')[0]}?`, P.s, pool.slice(0, 3).map((o) => PATHO[o.id].s), rat));
    out.push(sba(`patho-${c.id}-signs`, meta(3, 'Pathophysiology'), `A patient has ${c.name.split(' (')[0].split(' —')[0].toLowerCase()}. Which explanation of the clinical picture is correct?`, P.signs, pool.slice(3, 6).map((o) => PATHO[o.id].signs), rat));
    out.push(sba(`patho-${c.id}-care`, meta(3, 'Pathophysiology to nursing care'), `Understanding the pathophysiology of ${c.name.split(' (')[0].split(' —')[0].toLowerCase()}, which nursing approach follows most directly?`, P.care, pool.slice(6, 9).map((o) => PATHO[o.id].care), rat));
    out.push({ id: `patho-${c.id}-ord`, type: 'order', stem: `Arrange the chain of events in ${c.name.split(' (')[0].split(' —')[0].toLowerCase()} from first to last.`, opts: P.chain.slice(), ans: P.chain.map((_, i) => i), rat, ...meta(3, 'Pathophysiology') });
    // a key step: "what happens next?"
    const k = 1 + Math.floor(r() * (P.chain.length - 2));
    const wrongNext = pool.slice(9, 12).map((o) => PATHO[o.id].chain[Math.min(k + 1, PATHO[o.id].chain.length - 1)]);
    out.push(sba(`patho-${c.id}-next`, meta(4, 'Pathophysiology'), `In ${c.name.split(' (')[0].split(' —')[0].toLowerCase()}: “${P.chain[k]}.” What happens next?`, P.chain[k + 1], wrongNext, rat));
  }
  // terminology
  GLOSSARY.forEach(([term, def], i) => {
    const r = rngFor('term-' + term);
    const others = shuffle(r, GLOSSARY.filter((g) => g[0] !== term));
    const meta = (d) => ({ cat: 'Fundamentals & Safety', sub: 'Medical words explained', d, style: 'licensure' });
    out.push(sba(`term-${i}-def`, meta(1), `What does “${term}” mean?`, def, others.slice(0, 3).map((g) => g[1]), `${term}: ${def}`));
    out.push(sba(`term-${i}-word`, meta(2), `Which medical word means: “${def.replace(/\.$/, '')}”?`, term, others.slice(3, 6).map((g) => g[0]), `${term}: ${def}`));
  });
  return out.filter(Boolean);
}
