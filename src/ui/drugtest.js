// Drug knowledge — compulsory on every return to the game (after the values
// session). Three medicines are studied from full cards (what each does,
// indications and why, contraindications and why, dose and route,
// interactions, side effects, monitoring, when to withhold), then six
// questions must all be answered correctly; a wrong answer shows the reason
// and comes back at the end. Spaced repetition (Leitner boxes) decides which
// medicines return and when.
import { h, modal } from './dom.js';
import { audio } from '../core/audio.js';
import { DRUGS, SYSTEM_NAMES } from '../data/drugs.js';
import { moaOf } from '../data/pharmacology.js';
import { noteMistake } from '../core/notebook.js';

const STUDY = 3; const TESTS = 6; const READ_SECONDS = 12;
const GAP = [1, 1, 2, 4, 8, 16, 32];
export const DRUG_MASTER_BOX = 4;

const rnd = (n) => Math.floor(Math.random() * n);
const shuffled = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const byName = new Map(DRUGS.map((d) => [d.n, d]));
const first = (t) => String(t || '').split(/[;|]/)[0].trim();

export function drugState(S) { return (S.drugmemo ||= { box: {}, due: {}, n: 0, sessions: 0, right: 0, wrong: 0 }); }
export function drugSummary(S) { const M = drugState(S); const k = Object.keys(M.box); return { total: DRUGS.length, seen: k.length, mastered: k.filter((n) => M.box[n] >= DRUG_MASTER_BOX).length, sessions: M.sessions }; }

/** Medicines for this session: one due review when there is one, then new ones from different body systems. */
export function pickDrugs(S, n = STUDY) {
  const M = drugState(S);
  const due = Object.keys(M.box).filter((k) => byName.has(k) && (M.due[k] ?? 0) <= M.n).sort((a, b) => M.box[a] - M.box[b]);
  const out = due.slice(0, 1).map((k) => byName.get(k));
  const fresh = shuffled(DRUGS.filter((d) => !(d.n in M.box) && d.dose && d.ind));
  for (const d of fresh) { if (out.length >= n) break; if (!out.some((x) => x.s === d.s)) out.push(d); }
  for (const d of [...due.slice(1).map((k) => byName.get(k)), ...fresh]) { if (out.length >= n) break; if (!out.includes(d)) out.push(d); }
  return out;
}

const ints = (d) => (Array.isArray(d.int) ? d.int : []).filter((x) => x?.[0]);
/** The full teaching card for one medicine. */
export function drugCard(d, M) {
  const row = (k, v) => (v ? h('div.dt-row', h('b', k), h('span', v)) : null);
  const box = M?.box[d.n];
  return h('div.memo-card.dt-card', ...[
    h('div.memo-top', h('span.memo-cat', `${SYSTEM_NAMES?.[d.s] || d.s} · ${d.c}`), box == null ? h('span.memo-new', 'NEW') : h('span.memo-box', `Review · level ${box}`)),
    h('div.memo-q', d.n),
    row('What it does', `It ${moaOf(d)}.`),
    row('Used for (indications)', `${d.ind}. Why: because it ${moaOf(d)}.`),
    row('Avoid in (contraindications)', d.ci),
    row('Dose and route', `${d.dose}${d.route ? ` · ${d.route}` : ''}`),
    ints(d).length ? row('Interactions', ints(d).map(([x, e]) => `${x} → ${e}`).join('; ')) : null,
    row('Side effects', d.se ? d.se.split('|').join(', ') : d.ae),
    row('Before giving', d.pre), row('Monitor', d.mon), row('Withhold / stop', d.stop), row('Continue / review', d.cont),
    row('Antidote / reversal', d.ant), row('Teach the patient', d.teach),
  ].filter(Boolean));
}

/** Up to three wrong answers of the same kind from other medicines. */
function wrongs(d, get, prefer = (x) => x.c !== d.c) {
  const ans = get(d); const out = [];
  for (const x of shuffled(DRUGS)) {
    if (x === d || !prefer(x)) continue; const v = get(x);
    if (v && v !== ans && !out.includes(v) && !String(ans).includes(v) && !String(v).includes(ans)) out.push(v);
    if (out.length === 3) break;
  }
  return out;
}

/** Question kinds, each with its stem, answer, wrong answers and reason. */
function questionsFor(d) {
  const moa = moaOf(d); const qs = [];
  const add = (kind, stem, answer, wrong, why) => { if (answer && wrong.length >= 2) qs.push({ d, kind, stem, answer, opts: shuffled([answer, ...wrong]), why }); };
  add('moa', `What does ${d.n} do?`, `It ${moa}`, wrongs(d, (x) => `It ${moaOf(x)}`, (x) => moaOf(x) !== moa), `${d.n} is a ${d.c.toLowerCase()}: it ${moa}.`);
  add('ind', `${d.n} is used for:`, d.ind, wrongs(d, (x) => x.ind, (x) => x.s !== d.s), `${d.ind} — because it ${moa}.`);
  add('ci', `In which situation should ${d.n} be avoided (contraindicated)?`, d.ci, wrongs(d, (x) => x.ci), `Contraindication: ${d.ci}. Giving it there risks harm that outweighs its benefit${d.pre ? `; before giving: ${d.pre.toLowerCase()}` : ''}.`);
  add('dose', `Usual adult dose and route of ${d.n}?`, `${d.dose}${d.route ? ` · ${d.route}` : ''}`, wrongs(d, (x) => `${x.dose}${x.route ? ` · ${x.route}` : ''}`, (x) => x.s === d.s && x.c !== d.c), `${d.n}: ${d.dose} (${d.route || 'see chart'}). Always check the prescription and local guidance.`);
  const it = ints(d)[0];
  if (it) add('int', `Which interaction is important with ${d.n}?`, `${it[0]} → ${it[1]}`, wrongs(d, (x) => { const y = ints(x)[0]; return y && !new RegExp(d.n.split(' ')[0], 'i').test(y[0]) ? `${y[0]} → ${y[1]}` : null; }), `${d.n} + ${it[0]}: ${it[1]}. Check every new medicine against the current list.`);
  const se = first(d.se || d.ae);
  if (se) add('ae', `Which is a recognised side effect of ${d.n}?`, se, wrongs(d, (x) => first(x.se || x.ae), (x) => x.c !== d.c && !String(d.se || d.ae).toLowerCase().includes(first(x.se || x.ae).toLowerCase())), `Side effects of ${d.n}: ${(d.se || d.ae).split('|').join(', ')}.`);
  if (d.mon) add('mon', `What should you monitor in a patient on ${d.n}?`, d.mon, wrongs(d, (x) => x.mon), `Monitor: ${d.mon}. Why: it ${moa}, so these show benefit or harm early.`);
  if (d.stop) add('stop', `When should ${d.n} be withheld or stopped?`, d.stop, wrongs(d, (x) => x.stop), `${d.stop}.`);
  return qs;
}

/** Six questions spread across the studied medicines, at least two kinds per medicine. */
export function makeDrugQuestions(items, n = TESTS) {
  const per = items.map((d) => shuffled(questionsFor(d)));
  const out = []; let i = 0;
  while (out.length < n && per.some((p) => p.length)) { const p = per[i++ % per.length]; if (p.length) out.push(p.shift()); }
  return out;
}

/** Runs the compulsory session; calls done() once every question is right. */
export function runDrugTest(store, done, { title = 'Medicines to know' } = {}) {
  const S = store.state; const M = drugState(S);
  const items = pickDrugs(S);
  const m = modal({ title, icon: '💊', closable: false });
  m.box.classList.add('memo');
  const sum = drugSummary(S);
  m.body.append(
    h('p.memo-lead', 'Every time you come back you study three medicines in full — what each does, why it is used, why it is avoided, dose and route, interactions and what to monitor. The test follows: every answer must be right to continue.'),
    h('div.memo-prog', h('span', h('b', String(sum.mastered)), ` of ${sum.total} medicines mastered`), h('span', h('b', String(sum.seen)), ' studied'), h('span', h('b', String(sum.sessions)), ' sessions')),
    h('div.dt-grid', items.map((d) => drugCard(d, M))),
    h('p.small.mute', 'Generic names only. Doses are typical adult doses for learning — always check the prescription, the patient and local guidance.'));
  let left = READ_SECONDS; const t0 = performance.now();
  const go = h('button.btn.primary.big', { disabled: true, onclick: () => test() }, `Study… ${left}`);
  m.foot.append(go);
  const tick = setInterval(() => { left = READ_SECONDS - Math.floor((performance.now() - t0) / 1000); if (left > 0) go.textContent = `Study… ${left}`; else { clearInterval(tick); go.disabled = false; go.textContent = 'I’ve studied these — start the test'; } }, 250);

  function test() {
    clearInterval(tick); audio.click?.();
    const queue = makeDrugQuestions(items); const total = queue.length; const firstTry = new Map();
    const next = () => {
      m.body.innerHTML = ''; m.foot.innerHTML = '';
      if (!queue.length) return finish();
      const q = queue.shift(); const k = q.d.n + q.kind;
      m.body.append(
        h('div.memo-prog', h('span', h('b', String(Math.min(firstTry.size + (firstTry.has(k) ? 0 : 1), total))), ` / ${total}`), h('span.memo-cat', q.d.c), firstTry.has(k) ? h('span.memo-new', 'Try again') : null),
        h('div.memo-q.big', q.stem));
      const opts = h('div.opts'); m.body.append(opts);
      q.opts.forEach((o, i) => {
        const b = h('button.opt', h('span.key', 'ABCD'[i]), o);
        b.onclick = () => {
          if (opts.dataset.locked) return; opts.dataset.locked = '1';
          const ok = o === q.answer; if (!firstTry.has(k)) firstTry.set(k, ok);
          [...opts.children].forEach((c, j) => { c.classList.add('locked'); if (q.opts[j] === q.answer) c.classList.add('ok'); });
          if (!ok) {
            b.classList.add('no'); queue.push({ ...q, opts: shuffled(q.opts) }); audio.wrong?.();
            noteMistake(S, { stem: q.stem, correct: [q.answer], wrong: q.opts.filter((x) => x !== q.answer), mine: [o], rat: q.why, cat: 'Pharmacology', d: 2, src: 'Drug test' });
          } else audio.correct?.();
          m.body.append(h(`div.memo-fb.${ok ? 'good' : 'bad'}`, ok ? '✅ Correct. ' : '❌ Not quite. ', h('b', 'Why: '), q.why, ok ? null : h('div.small', 'This one comes back before the end.')));
          m.foot.append(h('button.btn.primary', { onclick: next }, queue.length ? 'Next' : 'Finish'));
        };
        opts.append(b);
      });
    };
    next();

    function finish() {
      M.n++; M.sessions++;
      for (const d of items) {
        const res = [...firstTry.entries()].filter(([key]) => key.startsWith(d.n)).map(([, v]) => v);
        const allRight = res.length && res.every(Boolean);
        M.box[d.n] = allRight ? Math.min((M.box[d.n] ?? -1) + 1, GAP.length - 1) : 0;
        M.due[d.n] = M.n + GAP[M.box[d.n]];
        M.right += res.filter(Boolean).length; M.wrong += res.filter((v) => !v).length;
      }
      store.save();
      const firstRight = [...firstTry.values()].filter(Boolean).length;
      m.body.innerHTML = ''; m.foot.innerHTML = '';
      m.body.append(h('div.memo-done', '💊'), h('h3', `${firstRight} of ${total} right first time`),
        h('p.memo-lead', firstRight === total ? 'Excellent. These medicines move up a level and return after a longer gap.' : 'Medicines you missed come back next time until you know them.'));
      m.foot.append(h('button.btn.primary.big', { onclick: () => { m.close(); done(); } }, 'Continue to the game'));
    }
  }
}
