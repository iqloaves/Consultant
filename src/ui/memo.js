// Values memorisation — compulsory on every entry to the game.
// 1. Summary: a fresh set of values (with their authorities) to study.
// 2. Test: every question must be answered correctly before you can play;
//    a wrong answer shows the right value and comes back at the end.
// Spaced repetition (Leitner boxes): a value answered right first time moves
// up a box and returns after a longer gap; a miss sends it back to box 0.
import { h, modal } from './dom.js';
import { audio } from '../core/audio.js';
import { VALUES, VALUE_CATS, VALUE_AUTHS, AUTH, valueById } from '../data/values.js';

const STUDY = 10; const TESTS = 6; const READ_SECONDS = 8;
const GAP = [1, 1, 2, 4, 8, 16, 32]; // sessions until a value in box n is due again
export const MASTER_BOX = 4;

const rnd = (n) => Math.floor(Math.random() * n);
function shuffled(a) { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; }

export function memoState(S) {
  if (!S.memo) S.memo = { box: {}, due: {}, n: 0, right: 0, wrong: 0, sessions: 0 };
  return S.memo;
}
export function memoSummary(S) {
  const M = memoState(S); const ids = Object.keys(M.box);
  return { total: VALUES.length, seen: ids.length, mastered: ids.filter((id) => M.box[id] >= MASTER_BOX).length, sessions: M.sessions, right: M.right, wrong: M.wrong };
}

/** Values for this session: due reviews first, then new ones from a spread of categories. */
export function pickSession(S, n = STUDY) {
  const M = memoState(S);
  const due = Object.keys(M.box).filter((id) => valueById(id) && (M.due[id] ?? 0) <= M.n)
    .sort((a, b) => (M.box[a] - M.box[b]) || ((M.due[a] ?? 0) - (M.due[b] ?? 0)));
  const out = due.slice(0, Math.ceil(n / 2)).map(valueById);
  const fresh = shuffled(VALUES.filter((v) => !(v.id in M.box)));
  const cats = shuffled(VALUE_CATS); let ci = 0;
  while (out.length < n && fresh.length) { // one per category in turn, so a session is varied
    const cat = cats[ci++ % cats.length]; const i = fresh.findIndex((v) => v.cat === cat);
    if (i >= 0) out.push(fresh.splice(i, 1)[0]);
    else if (ci > cats.length * 3) out.push(fresh.shift());
  }
  for (const id of due.slice(out.length)) { if (out.length >= n) break; out.push(valueById(id)); }
  if (out.length < n) out.push(...shuffled(VALUES.filter((v) => !out.includes(v))).slice(0, n - out.length));
  return out;
}

function distractors(v, kind) {
  if (kind === 'auth') return shuffled(VALUE_AUTHS.filter((a) => a !== v.auth)).slice(0, 3);
  const pool = VALUES.filter((x) => x.cat === v.cat && x.a !== v.a);
  const same = shuffled(pool); const picks = [];
  for (const x of same) { if (!picks.includes(x.a)) picks.push(x.a); if (picks.length === 3) break; }
  if (picks.length < 3) for (const x of shuffled(VALUES)) { if (x.a !== v.a && !picks.includes(x.a)) picks.push(x.a); if (picks.length === 3) break; }
  return picks;
}

export function makeQuestions(items, n = TESTS) {
  const chosen = shuffled(items).slice(0, n);
  return chosen.map((v, i) => {
    const kind = i === chosen.length - 1 && v.auth !== AUTH.LAB ? 'auth' : 'value';
    const answer = kind === 'auth' ? v.auth : v.a;
    return { v, kind, answer, opts: shuffled([answer, ...distractors(v, kind)]) };
  });
}

function card(v, M) {
  const box = M.box[v.id];
  return h('div.memo-card',
    h('div.memo-top', h('span.memo-cat', v.cat), box == null ? h('span.memo-new', 'NEW') : h('span.memo-box', `Review · level ${box}`)),
    h('div.memo-q', v.q),
    h('div.memo-a', v.a),
    h('div.memo-auth', '📚 ', v.auth));
}

/** Runs the compulsory session; calls done() once every question is right. */
export function runMemo(store, done, { title = 'Values to memorise' } = {}) {
  const S = store.state; const M = memoState(S);
  const items = pickSession(S);
  const m = modal({ title, icon: '🧠', closable: false });
  m.box.classList.add('memo');
  const sum = memoSummary(S);

  // ---- 1. summary
  m.body.append(
    h('p.memo-lead', 'Before every shift you learn and are tested on essential values. Read each value and the authority behind it — the test follows, and you must get every question right to enter.'),
    h('div.memo-prog', h('span', h('b', String(sum.mastered)), ` of ${sum.total} values mastered`), h('span', h('b', String(sum.seen)), ' studied'), h('span', h('b', String(sum.sessions)), ' sessions')),
    h('div.memo-grid', items.map((v) => card(v, M))),
    h('p.small.mute', 'Local laboratory ranges and current guideline editions always take precedence in practice.'));
  let left = READ_SECONDS;
  const go = h('button.btn.primary.big', { disabled: true, onclick: () => test() }, `Study… ${left}`);
  m.foot.append(go);
  const t0 = performance.now();
  const tick = setInterval(() => { left = READ_SECONDS - Math.floor((performance.now() - t0) / 1000); if (left > 0) go.textContent = `Study… ${left}`; else { clearInterval(tick); go.disabled = false; go.textContent = 'I’ve studied these — start the test'; } }, 250);

  // ---- 2. test
  function test() {
    clearInterval(tick); audio.click?.();
    const queue = makeQuestions(items); const firstTry = new Map(); let asked = 0; const total = queue.length;
    const next = () => {
      m.body.innerHTML = ''; m.foot.innerHTML = '';
      if (!queue.length) return finish();
      const q = queue.shift(); asked++;
      const done1 = [...firstTry.values()].length;
      m.body.append(
        h('div.memo-prog', h('span', h('b', String(Math.min(done1 + 1, total))), ` / ${total}`), h('span.memo-cat', q.v.cat), firstTry.has(q.v.id + q.kind) ? h('span.memo-new', 'Try again') : null),
        h('div.memo-ask', q.kind === 'auth' ? 'Which authority sets or publishes this value?' : 'What is the value?'),
        h('div.memo-q.big', q.v.q),
        ...(q.kind === 'auth' ? [h('div.memo-a', q.v.a)] : []));
      const opts = h('div.opts'); m.body.append(opts);
      const keys = 'ABCD';
      q.opts.forEach((o, i) => {
        const b = h('button.opt', h('span.key', keys[i]), o);
        b.onclick = () => {
          if (opts.dataset.locked) return; opts.dataset.locked = '1';
          const ok = o === q.answer; const k = q.v.id + q.kind;
          if (!firstTry.has(k)) firstTry.set(k, ok);
          [...opts.children].forEach((c, j) => { c.classList.add('locked'); if (q.opts[j] === q.answer) c.classList.add('ok'); });
          if (!ok) { b.classList.add('no'); queue.push({ ...q, opts: shuffled(q.opts) }); audio.wrong?.(); } else audio.correct?.();
          m.body.append(h(`div.memo-fb.${ok ? 'good' : 'bad'}`, ok ? '✅ Correct. ' : '❌ Not quite. ', h('b', q.v.q), ': ', q.v.a, h('div.memo-auth', '📚 ', q.v.auth), ok ? null : h('div.small', 'This one comes back before the end.')));
          m.foot.append(h('button.btn.primary', { onclick: next }, queue.length ? 'Next' : 'Finish'));
        };
        opts.append(b);
      });
    };
    next();

    function finish() {
      M.n += 1; M.sessions += 1; S.memoLast = Date.now();
      for (const v of items) {
        const keysFor = [...firstTry.keys()].filter((k) => k.startsWith(v.id));
        const wasTested = keysFor.length > 0; const right = wasTested && keysFor.every((k) => firstTry.get(k));
        const b = M.box[v.id];
        if (!wasTested) { if (b == null) M.box[v.id] = 0; M.due[v.id] = M.n + 1; continue; }
        if (right) { M.box[v.id] = Math.min(6, (b ?? 0) + 1); M.right++; } else { M.box[v.id] = 0; M.wrong++; }
        M.due[v.id] = M.n + GAP[M.box[v.id]];
      }
      const firstRight = [...firstTry.values()].filter(Boolean).length;
      const s2 = memoSummary(S);
      store.save?.();
      m.body.append(
        h('div.memo-done', h('div.memo-score', `${firstRight} / ${total}`), h('div', 'right first time')),
        h('div.memo-prog', h('span', h('b', String(s2.mastered)), ` of ${s2.total} mastered`), h('span', h('b', String(s2.seen)), ' studied')),
        h('p.memo-lead', firstRight === total ? 'Excellent recall. These values move up a level and will return after a longer gap.' : 'Values you missed return next time until you know them. Repetition is how they stick.'));
      m.foot.append(h('button.btn.primary.big', { onclick: () => { m.close(); done?.(); } }, '🏥 Enter the hospital'));
    }
  }
}

/** Tablet tab: browse and search the whole values bank. */
export function renderValues(store, body) {
  const S = store.state; const M = memoState(S); const sum = memoSummary(S);
  let cat = ''; let q = '';
  const list = h('div.memo-list');
  const draw = () => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    const rows = VALUES.filter((v) => (!cat || v.cat === cat) && words.every((w) => (v.q + ' ' + v.a + ' ' + v.auth).toLowerCase().includes(w)));
    list.innerHTML = '';
    list.append(h('div.small.mute', `${rows.length} value${rows.length === 1 ? '' : 's'}${rows.length > 150 ? ' — showing the first 150; search to narrow' : ''}`));
    for (const v of rows.slice(0, 150)) {
      const b = M.box[v.id];
      list.append(h('div.memo-row', h('div', h('b', v.q), h('div.memo-auth', v.auth)), h('div.memo-val', v.a, h('div.small.mute', b == null ? 'not studied' : b >= MASTER_BOX ? '★ mastered' : `level ${b}`))));
    }
  };
  const search = h('input.input', { placeholder: 'Search values, e.g. potassium, NEWS2, KDIGO…', oninput: (e) => { q = e.target.value; draw(); } });
  const chips = h('div.chips', [h('span.chip.on', { onclick: (e) => sel(e, '') }, 'All'), ...VALUE_CATS.map((c) => h('span.chip', { onclick: (e) => sel(e, c) }, c))]);
  function sel(e, c) { cat = c; [...chips.children].forEach((x) => x.classList.remove('on')); e.target.classList.add('on'); draw(); }
  body.append(h('h2', '🧠 Values & authorities'),
    h('div.pill-stats', h('div', h('b', String(sum.total)), 'values in the bank'), h('div', h('b', String(sum.seen)), 'studied'), h('div', h('b', String(sum.mastered)), 'mastered'), h('div', h('b', String(sum.sessions)), 'sessions')),
    h('p.small.mute', 'A memorisation session runs every time you enter the game. Values you miss come back sooner; values you know come back less often.'),
    search, chips, list);
  draw();
}
