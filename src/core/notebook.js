// The mistakes notebook: every question answered wrongly anywhere in the game
// (practice, exams, bedside care, medication rounds) is written down with the
// right answer, the answer given and the rationale. Entries come back in
// re-tests until they are answered correctly twice, then count as learnt.
// Learning comes from mistakes that are revisited, not from mistakes alone.

const CAP = 400;
const RETIRE = 2; // correct re-test answers needed before an entry is learnt

const key = (stem, ans) => {
  let x = 2166136261; const s = `${stem}|${ans}`;
  for (let i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
  return (x >>> 0).toString(36);
};
const book = (S) => (S.notebook ||= []);
export const nowAt = (S) => S.day * 1440 + S.minutes;

/**
 * Write a mistake down. e: {stem, correct: string[], wrong: string[], mine?: string[], rat, cat, d, src}
 * The same question missed again goes back to the top and its re-test count restarts.
 */
export function noteMistake(S, e) {
  if (!S || !e?.stem || !e.correct?.length) return;
  const k = key(e.stem, e.correct.join('; '));
  const b = book(S); const i = b.findIndex((x) => x.k === k);
  const old = i >= 0 ? b.splice(i, 1)[0] : null;
  b.unshift({
    k, stem: String(e.stem).slice(0, 600), correct: e.correct.map(String), wrong: (e.wrong || []).map(String).slice(0, 5),
    mine: (e.mine || []).map(String), rat: String(e.rat || '').slice(0, 900), cat: e.cat || 'General', d: e.d || 2, src: e.src || 'Practice',
    at: nowAt(S), x: (old?.x || 0) + 1, ok: 0,
  });
  if (b.length > CAP) b.length = CAP;
}

/** A re-test answered correctly: after RETIRE correct answers the entry is learnt. */
export function noteRight(S, k) {
  const b = book(S); const i = b.findIndex((x) => x.k === k); if (i < 0) return false;
  if (++b[i].ok >= RETIRE) { b.splice(i, 1); S.stats.learnt = (S.stats.learnt || 0) + 1; return true; }
  return false;
}

/** Entries made since a time (minutes since day 0). */
export const since = (S, at) => book(S).filter((x) => x.at >= at);
export const entries = (S) => book(S);

/** Bank items (single best answer, or select all) from notebook entries. */
export function asItems(list) {
  return list.map((e) => {
    const opts = [...e.correct, ...e.wrong];
    const multi = e.correct.length > 1;
    return { id: null, nb: e.k, type: multi ? 'sata' : 'sba', stem: e.stem, opts, ans: multi ? e.correct.map((_, i) => i) : 0, rat: e.rat, cat: e.cat, d: e.d };
  }).filter((q) => q.opts.length >= 2);
}

/** What to re-test first: the oldest entries that have not been re-tested correctly yet. */
export const dueFirst = (S, n = 10) => [...book(S)].sort((a, b) => a.ok - b.ok || a.at - b.at).slice(0, n);

/** Note a bank question answered wrongly (single best answer and select-all only). */
export function noteBankItem(S, q, src = 'Practice') {
  if (!q?.stem || !Array.isArray(q.opts) || q.nb) return;
  if (q.type === 'sata' && Array.isArray(q.ans)) noteMistake(S, { stem: q.stem, correct: q.ans.map((i) => q.opts[i]), wrong: q.opts.filter((_, i) => !q.ans.includes(i)), rat: q.rat, cat: q.cat, d: q.d, src });
  else if (Number.isInteger(q.ans) && q.type !== 'order' && q.type !== 'num') noteMistake(S, { stem: q.stem, correct: [q.opts[q.ans]], wrong: q.opts.filter((_, i) => i !== q.ans), rat: q.rat, cat: q.cat, d: q.d, src });
}
