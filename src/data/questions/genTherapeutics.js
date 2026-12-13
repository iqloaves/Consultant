// First-line treatments, drugs to avoid, second-line options, patient
// positioning, hold/continue/stop decisions and condition→drug mapping.
import { FIRST_LINE, POSITIONS, DECISIONS, DECISION_TEXT, COND_DRUGS } from '../therapeutics.js';
import { rngFor, sba, sata, clampD, shuffle } from './common.js';

const TX = 'Therapeutics & First-Line Treatment', POS = 'Patient Positioning', P = 'Pharmacology';
const lc = (s) => (s && !/^[A-Z0-9]{2}/.test(s) ? s.charAt(0).toLowerCase() + s.slice(1) : s);

export function genTherapeutics() {
  const out = [];
  const push = (x) => x && out.push(x);
  const others = (i, col) => FIRST_LINE.filter((_, j) => j !== i).map((r) => r[col]).filter((t) => t && t !== '—');

  FIRST_LINE.forEach(([cond, first, second, avoid, note, lvl], i) => {
    const r = rngFor('fl' + i);
    const m = (sub, d, style = 'licensure') => ({ cat: TX, sub, d: clampD(d), style });
    push(sba(`fl-${i}`, m('First-line treatment', lvl), `What is the first-line treatment for: ${lc(cond)}?`, first,
      shuffle(r, others(i, 1)).slice(0, 3), `First line: ${first}. If unsuitable/insufficient: ${second}. Avoid: ${avoid}. ${note}.`));
    push(sba(`fla-${i}`, m('Drugs & actions to avoid', lvl + 1, 'board'), `Management of ${lc(cond)}: which of the following should be AVOIDED?`, avoid,
      [first, second !== '—' ? second : 'Close monitoring and supportive care', 'Clear documentation and escalation per protocol'],
      `${avoid}. Appropriate care: ${first}; then ${second}.`));
    if (second !== '—') push(sba(`fl2-${i}`, m('Second-line & escalation', lvl + 1), `In ${lc(cond)}, the first-line option (${lc(first)}) is unsuitable or insufficient. What is the appropriate next option?`, second,
      [avoid, ...shuffle(r, others(i, 2)).slice(0, 2)], `Next: ${second}. ${avoid} should be avoided. ${note}.`));
    push(sba(`flr-${i}`, m('First-line treatment', Math.min(4, lvl + 1), 'board'), `"${first}" is the first-line treatment for which of the following?`, cond,
      shuffle(r, FIRST_LINE.filter((x, j) => j !== i && x[1] !== first).map((x) => x[0])).slice(0, 3), `${cond} → ${first}.`));
    push(sba(`fln-${i}`, m('Key management points', 3), `Which statement about the management of ${lc(cond)} is correct?`, note,
      shuffle(r, others(i, 4)).slice(0, 3), `${note}. First line: ${first}.`));
  });

  POSITIONS.forEach(([sit, pos, why, wrong, lvl], i) => {
    const r = rngFor('pos' + i);
    push(sba(`pos-${i}`, { cat: POS, sub: 'Correct position', d: clampD(lvl), style: i % 3 ? 'licensure' : 'station' }, `${sit}. Which position is most appropriate?`, pos, wrong,
      `${pos}: ${lc(why)}.`));
    push(sba(`posr-${i}`, { cat: POS, sub: 'Positioning rationale', d: clampD(lvl + 1), style: 'board' }, `Rationale: why is the patient placed in "${lc(pos)}" (${lc(sit)})?`, why,
      shuffle(r, POSITIONS.filter((_, j) => j !== i).map((x) => x[2])).slice(0, 3), `${why}.`));
    push(sba(`posx-${i}`, { cat: POS, sub: 'Correct position', d: clampD(lvl + 1) }, `"${pos}" is the recommended position for which patient?`, sit,
      shuffle(r, POSITIONS.filter((x, j) => j !== i && x[1] !== pos).map((x) => x[0])).slice(0, 3), `${sit} → ${pos}.`));
  });

  const KEYS = Object.keys(DECISION_TEXT);
  DECISIONS.forEach(([drug, scen, key, why, lvl], i) => {
    const r = rngFor('dec' + i);
    const pool = ['CONT', 'HOLD', 'STOP', 'TAPER', 'DOUBLE'].filter((k) => k !== key);
    const ds = shuffle(r, pool).slice(0, 3).map((k) => DECISION_TEXT[k]);
    push(sba(`dec-${i}`, { cat: P, sub: 'Hold, continue or discontinue', d: clampD(lvl), style: i % 2 ? 'board' : 'licensure' }, `${scen.toLowerCase().includes(drug.toLowerCase().split(' ')[0]) ? scen : `A patient takes ${drug}. ${scen.replace(/^(A|An) (?=[a-z]+ ?[a-z]* ?(patient|woman|man|child|person))/, 'The ')}`}. What is the most appropriate action regarding ${drug}?`, DECISION_TEXT[key], ds,
      `${DECISION_TEXT[key]}. ${why}.`));
  });

  COND_DRUGS.forEach(([cond, used, bad], i) => {
    const r = rngFor('cd' + i);
    if (used.length >= 2) push(sata(`cds-${i}`, { cat: TX, sub: 'Drugs used in conditions', d: clampD(2 + (i % 3)), style: 'licensure' }, `Which medications are used in the management of ${lc(cond)}?`,
      shuffle(r, used).slice(0, Math.min(4, used.length)).map((t) => ({ t, why: `Used in ${lc(cond)}.` })), bad.slice(0, 2).map((t) => ({ t, why: `Not used / harmful in ${lc(cond)}.` })),
      `${cond}: ${used.join(', ')}. Avoid: ${bad.join(', ')}.`));
    if (used.length >= 3) bad.forEach((b, j) => push(sba(`cdb-${i}-${j}`, { cat: TX, sub: 'Drugs & actions to avoid', d: clampD(2 + ((i + j) % 3)), style: 'board' }, `A patient has ${lc(cond)}. Which medication should be avoided or is inappropriate?`, b,
      shuffle(r, used).slice(0, 3), `${b} — avoid in ${lc(cond)}. Appropriate: ${used.join(', ')}.`)));
  });
  return out;
}
