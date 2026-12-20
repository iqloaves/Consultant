// Equipment & Machines: a library of 2,000+ medical devices (what each is
// for, how to use it, why it works that way, safety and care) and a practice
// mode that asks about them with a rationale after every answer.
// Pictures are original drawings (equipart.js): nothing copyrighted.
import { h, toast } from './dom.js';
import { audio } from '../core/audio.js';
import { loadEquipment } from '../data/equipment/index.js';
import { pictureFor } from './equipart.js';

const rnd = (n) => Math.floor(Math.random() * n);
const shuffled = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const CAT = 'Equipment & Machines';

/** Progress kept in the save: rec[id] = [times right, times asked, last right 0/1]; read[id] = 1. */
export function equipState(S) {
  if (!S.equip) S.equip = { rec: {}, read: {}, n: 0, right: 0 };
  return S.equip;
}
const mastered = (r) => !!r && r[0] >= 2 && r[2] === 1;

export async function equipmentTab(game, body) {
  const S = game.store.state; const T = equipState(S);
  body.append(h('div.small.mute', 'Loading the equipment library…'));
  const D = await loadEquipment();
  body.innerHTML = '';
  const sub = h('div.chips'); const area = h('div');
  const modes = { Library: () => library(area, D, T, game), Practice: () => practice(area, D, T, game, null), Progress: () => progress(area, D, T, game) };
  Object.keys(modes).forEach((k, i) => { const c = h(`span.chip${i ? '' : '.on'}`, { onclick: () => { audio.click(); [...sub.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); area.innerHTML = ''; modes[k](); } }, k); sub.append(c); });
  body.append(h('h2', 'Equipment & Machines'),
    h('p.small.mute', `${D.items.length.toLocaleString()} medical devices and machines in ${D.cats.length} groups: what each is for, how to use it, why it works that way, and its safety points. Pictures are original drawings. Generic names only; always follow the manufacturer’s instructions and local policy.`),
    sub, h('div', { style: { height: '12px' } }), area);
  modes.Library();
}

// ---------------------------------------------------------------- library
function library(area, D, T, game) {
  const q = h('input.input', { placeholder: 'Search equipment, use or specialty…' });
  const cats = h('select.input', h('option', { value: '' }, 'All groups'), ...D.cats.map((c) => h('option', { value: c }, c)));
  const list = h('div.lib-items'); const det = h('div.card.eq-det', { style: { overflow: 'auto', maxHeight: '64vh' } });
  const draw = () => {
    list.innerHTML = ''; const t = q.value.trim().toLowerCase(); const c = cats.value;
    const hits = D.items.filter((e) => (!c || e.cat === c) && (!t || (e._lc ??= `${e.n} ${e.use} ${e.cat}`.toLowerCase()).includes(t)));
    hits.slice(0, 300).forEach((e) => {
      const b = h('button.eq-row', { onclick: () => { [...list.children].forEach((y) => y.classList.remove('on')); b.classList.add('on'); show(e); } },
        h('img.eq-thumb', { src: pictureFor(e.n, e.pic), alt: '' }), h('span', e.n, mastered(T.rec[e.id]) ? ' ✓' : ''));
      list.append(b);
    });
    if (hits.length > 300) list.append(h('div.small.mute', { style: { padding: '8px' } }, `Showing 300 of ${hits.length.toLocaleString()} — search or choose a group.`));
    if (!hits.length) list.append(h('div.small.mute', { style: { padding: '8px' } }, 'Nothing found.'));
  };
  const show = (e) => {
    T.read[e.id] = 1;
    det.innerHTML = '';
    det.append(h('div.eq-head', h('img.eq-pic', { src: pictureFor(e.n, e.pic), alt: e.n }), h('div', h('h3', e.n), h('div.small.mute', e.cat))),
      h('dl.kv', { style: { marginTop: '12px' } },
        h('dt', 'Used for'), h('dd', e.use),
        h('dt', 'Why (rationale)'), h('dd', e.why),
        h('dt', 'How to use'), h('dd', e.how),
        h('dt', 'Safety and care'), h('dd', e.safety)),
      h('button.btn.primary', { style: { marginTop: '12px' }, onclick: () => { area.innerHTML = ''; practice(area, D, T, game, [e]); } }, 'Practise this item'));
  };
  q.oninput = draw; cats.onchange = draw; draw();
  area.append(h('div.lib-list', h('div.col', q, cats, list), det));
  list.querySelector('button')?.click();
}

// ---------------------------------------------------------------- questions
// Content words, so distractors that mean nearly the same as the answer are left out.
const STOP = new Set(['with', 'from', 'that', 'this', 'into', 'over', 'under', 'when', 'used', 'uses', 'used', 'for', 'and', 'the', 'their', 'they', 'them', 'more', 'less', 'than', 'each', 'only', 'after', 'before', 'during', 'between', 'without']);
const words = (s) => new Set(s.toLowerCase().replace(/[^a-z ]/g, ' ').split(/\s+/).filter((w) => w.length > 3 && !STOP.has(w)).map((w) => w.replace(/(ing|es|s)$/, '')));
const similar = (a, b) => { const A = words(a), B = words(b); let n = 0; for (const w of A) if (B.has(w)) n++; return n >= 2 || (n && n / Math.min(A.size, B.size) >= 0.5); };
function others(D, e, key, own) {
  // a distractor must differ from the answer both in the asked field and in what the item does
  const ok = (x) => x !== e && (!own || x[own]) && x[key] !== e[key] && !similar(x[key], e[key]) && !similar(x.use, e.use) && !similar(x.n, e.n);
  const same = D.items.filter((x) => x.cat === e.cat && ok(x));
  const pool = same.length >= 6 ? same : [...same, ...D.items.filter((x) => x.cat !== e.cat && ok(x))];
  const seen = [e[key]]; const out = [];
  for (const x of shuffled(pool)) { if (seen.some((v) => v === x[key] || similar(v, x[key]))) continue; seen.push(x[key]); out.push(x[key]); if (out.length === 3) break; }
  return out;
}
export function questionFor(D, e) {
  const types = ['use', 'name', 'why', 'name', 'use'];
  if (e.ownSafety) types.push('safety', 'safety');
  if (e.ownHow) types.push('how');
  const t = types[rnd(types.length)];
  const mk = (stem, correct, wrong) => { const opts = shuffled([correct, ...wrong]); return { stem, opts, ans: opts.indexOf(correct), type: t }; };
  if (t === 'use') return mk(`What is the ${e.n.toLowerCase()} used for?`, e.use, others(D, e, 'use'));
  if (t === 'name') return mk(`Which item is used for: ${e.use.charAt(0).toLowerCase() + e.use.slice(1)}?`, e.n, others(D, e, 'n'));
  if (t === 'why') return mk(`What is the rationale for the ${e.n.toLowerCase()}?`, e.why, others(D, e, 'why'));
  if (t === 'safety') return mk(`Which safety point belongs to the ${e.n.toLowerCase()}?`, e.safety, others(D, e, 'safety', 'ownSafety'));
  return mk(`How is the ${e.n.toLowerCase()} used correctly?`, e.how, others(D, e, 'how', 'ownHow'));
}

/** Weighted pick: never-asked and wrong items first. */
function pickItems(D, T, cat, n) {
  const pool = D.items.filter((e) => !cat || e.cat === cat);
  const score = (e) => { const r = T.rec[e.id]; return !r ? 0 : r[2] ? 2 + r[0] : 1; };
  return shuffled(pool).sort((a, b) => score(a) - score(b)).slice(0, n);
}

// ---------------------------------------------------------------- practice
function practice(area, D, T, game, fixed) {
  const store = game.store; const S = store.state;
  if (!fixed) {
    const cats = h('select.input', h('option', { value: '' }, 'All groups (mixed)'), ...D.cats.map((c) => h('option', { value: c }, c)));
    const n = h('select.input', [10, 20, 30].map((k) => h('option', { value: k }, `${k} questions`)));
    area.append(h('div.card', h('h3', 'Equipment & Machines practice'), h('p.small.mute', 'Questions on what each device is for, which device does a job, why it is designed that way, how to use it and its safety points. Items you have not met, or got wrong, come first. Every answer shows the full rationale.'),
      h('div.row', { style: { gap: '8px', flexWrap: 'wrap', marginTop: '8px' } }, cats, n, h('button.btn.primary', { onclick: () => { audio.click(); const list = pickItems(D, T, cats.value, +n.value); area.innerHTML = ''; run(list); } }, 'Start'))));
    return;
  }
  run(fixed.length === 1 ? [fixed[0], fixed[0], fixed[0]] : fixed);

  function run(list) {
    let i = 0, right = 0; const box = h('div.card'); area.append(box);
    const next = () => {
      box.innerHTML = '';
      if (i >= list.length) {
        const pct = Math.round((right / list.length) * 100);
        box.append(h('h3', `Round complete: ${right} of ${list.length} (${pct}%)`), h('p.small.mute', 'Wrong answers are in your Mistakes notebook with their rationale. Practise again to master them: an item is mastered after two correct answers with the last one right.'),
          h('button.btn.primary', { onclick: () => { area.innerHTML = ''; practice(area, D, T, game, null); } }, 'New round'));
        store.save(); return;
      }
      const e = list[i]; const q = questionFor(D, e);
      const opts = h('div.opts');
      box.append(h('div.q-meta', h('span.tag', `${i + 1} / ${list.length}`), h('span.tag', e.cat)), h('div.eq-qhead', q.type === 'name' ? null : h('img.eq-pic.small', { src: pictureFor(e.n, e.pic), alt: '' }), h('div.q-stem', q.stem)), opts);
      q.opts.forEach((o, k) => {
        const b = h('button.opt', h('span.key', 'ABCD'[k]), o);
        b.onclick = () => {
          if (opts.dataset.done) return; opts.dataset.done = '1';
          const ok = k === q.ans; if (ok) { right++; audio.correct(); } else audio.wrong();
          [...opts.children].forEach((x, j) => { x.classList.add('locked'); if (j === q.ans) x.classList.add('ok'); else if (j === k) x.classList.add('no'); });
          const r = (T.rec[e.id] ||= [0, 0, 0]); r[1]++; if (ok) r[0]++; r[2] = ok ? 1 : 0; T.n++; if (ok) T.right++;
          const rat = `${e.n}: used for ${e.use.charAt(0).toLowerCase() + e.use.slice(1)}. Why: ${e.why}. How: ${e.how}. Safety: ${e.safety}.`;
          store.recordAnswer({ id: null, d: 2, cat: CAT, stem: q.stem, opts: q.opts, ans: q.ans, rat, src: 'Equipment & Machines' }, ok);
          box.append(h('div.explain', { style: { marginTop: '10px' } }, h('b', ok ? '✔ Correct. ' : '✘ Not quite. '), h('div', h('b', 'Used for: '), e.use), h('div', h('b', 'Why: '), e.why), h('div', h('b', 'How: '), e.how), h('div', h('b', 'Safety: '), e.safety)),
            h('button.btn.primary', { style: { marginTop: '10px' }, onclick: () => { i++; next(); } }, i + 1 < list.length ? 'Next' : 'Finish'));
        };
        opts.append(b);
      });
    };
    next();
  }
}

// ---------------------------------------------------------------- progress
function progress(area, D, T) {
  const rows = D.cats.map((c) => { const its = D.items.filter((e) => e.cat === c); return [c, its.length, its.filter((e) => T.read[e.id]).length, its.filter((e) => mastered(T.rec[e.id])).length]; });
  const tot = rows.reduce((a, r) => [a[0] + r[1], a[1] + r[2], a[2] + r[3]], [0, 0, 0]);
  area.append(h('div.card', h('h3', 'Your equipment progress'),
    h('p', `Studied ${tot[1].toLocaleString()} of ${tot[0].toLocaleString()} · Mastered ${tot[2].toLocaleString()} · Answered ${T.n.toLocaleString()} (${T.n ? Math.round((T.right / T.n) * 100) : 0}% right)`),
    h('table.eq-prog', h('tr', h('th', 'Group'), h('th', 'Items'), h('th', 'Studied'), h('th', 'Mastered')), ...rows.map(([c, n, r, m]) => h('tr', h('td', c), h('td', String(n)), h('td', String(r)), h('td', String(m)))))));
  if (!T.n) toast('Start with the Library or a Practice round.', 'info');
}
