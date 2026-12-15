// Tablet → Mastery: the long-term goal of the game — master every care plan.
// Shows overall progress, each plan's mastery, and lets you read any plan
// (reading counts, followed by one check question).
import { h, modal, toast } from './dom.js';
import { audio } from '../core/audio.js';
import { allPlans, pct, isMastered, entry, summary, readingEl, checkQuestion, gain, GAIN, MASTER_READS, dykBox } from '../sim/mastery.js';
import { shuffle } from '../data/questions/common.js';

export function renderMastery(g, body) {
  const S = g.store.state; const sum = summary(S);
  body.append(h('h2', '🏅 Mastery of every care plan'),
    h('p.small.mute', `The goal: master all ${sum.total} care plans in the game. Each plan is mastered at 100% with ${MASTER_READS} full readings. Earn mastery by reading a plan (+${GAIN.read}), its check question (+${GAIN.check}), caring well for a patient who has it (+${GAIN.care}) and answering questions about it (+${GAIN.answer}). After every successful care you read a plan to progress.`),
    h('div.statgrid', { style: { margin: '10px 0 14px' } }, ...[['Plans mastered', `${sum.mastered} / ${sum.total}`], ['Plans started', sum.started], ['Overall mastery', `${sum.overall}%`]].map(([k, v]) => h('div.card', h('b', v), h('span.small.mute', k)))),
    h('div.bar', { style: { height: '10px', marginBottom: '12px' } }, h('i', { style: { width: `${(sum.mastered / sum.total) * 100}%` } })),
    dykBox());
  const q = h('input.input', { placeholder: 'Search plans…', style: { margin: '10px 0' } });
  let filter = 'todo';
  const chips = h('div.chips', [['todo', 'Not yet mastered'], ['started', 'In progress'], ['done', 'Mastered'], ['all', 'All']].map(([k, label]) => { const c = h(`span.chip${k === filter ? '.on' : ''}`, { onclick: () => { filter = k; [...chips.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); draw(); } }, label); return c; }));
  const list = h('div.col', { style: { gap: '6px' } });
  const draw = () => {
    list.innerHTML = ''; const t = q.value.toLowerCase();
    const P = allPlans().filter((p) => (!t || p.name.toLowerCase().includes(t) || p.sys.toLowerCase().includes(t)) && (filter === 'all' || (filter === 'done' ? isMastered(S, p.key) : filter === 'started' ? pct(S, p.key) > 0 && !isMastered(S, p.key) : !isMastered(S, p.key))))
      .sort((a, b) => pct(S, b.key) - pct(S, a.key) || a.name.localeCompare(b.name));
    for (const p of P.slice(0, 120)) {
      const v = pct(S, p.key); const e = entry(S, p.key); const done = isMastered(S, p.key);
      list.append(h('div.mrow', h('div.grow', h('b', `${done ? '🏅 ' : ''}${p.name}`), h('div.small.mute', `${p.sys} · ${e.reads}/${MASTER_READS} readings${e.cared ? ` · cared ${e.cared}×` : ''}`)),
        h('div.bar', { style: { width: '110px' } }, h('i', { style: { width: `${v}%` } })), h('span.small', { style: { width: '38px', textAlign: 'right' } }, `${v}%`),
        h('button.btn.small', { onclick: () => readPlan(g, p, () => { body.innerHTML = ''; renderMastery(g, body); }) }, '📖 Read')));
    }
    if (P.length > 120) list.append(h('div.small.mute', `…and ${P.length - 120} more — search to find them.`));
    if (!P.length) list.append(h('div.card', 'Nothing here yet.'));
  };
  q.oninput = draw;
  body.append(q, chips, h('div', { style: { height: '8px' } }), list); draw();
}

/** Read a plan from the tablet: the reading counts once you reach the end. */
export function readPlan(g, p, after) {
  const S = g.store.state;
  const m = modal({ title: `📖 ${p.name}`, cls: 'narrow' });
  m.body.append(h('div.small.mute', `${pct(S, p.key)}% mastered · ${entry(S, p.key).reads}/${MASTER_READS} readings`), dykBox(), readingEl(p));
  const btn = h('button.btn.primary', { disabled: true }, 'Keep reading…'); m.foot.innerHTML = ''; m.foot.append(btn);
  const t0 = performance.now(); const sc = m.body;
  const iv = setInterval(() => {
    if (!btn.isConnected) return clearInterval(iv);
    const end = sc.scrollTop + sc.clientHeight >= sc.scrollHeight - 60; const left = Math.ceil((6000 - (performance.now() - t0)) / 1000);
    btn.disabled = !(end && left <= 0); btn.textContent = btn.disabled ? (end ? `Keep reading… ${left}s` : 'Scroll to the end ↓') : '✓ I have read it';
  }, 250);
  btn.onclick = () => {
    clearInterval(iv); audio.pageTurn(); gain(S, p.key, GAIN.read, 'read'); g.store.addXP(10);
    // one question on it
    const Q = checkQuestion(p); const opts = shuffle(Math.random, [Q.correct, ...Q.wrong]);
    m.body.innerHTML = ''; m.foot.innerHTML = '';
    const box = h('div.opts');
    m.body.append(h('div.q-stem', Q.stem), box);
    opts.forEach((o) => box.append(h('button.opt', { onclick: () => {
      const ok = o === Q.correct; ok ? audio.correct() : audio.wrong();
      [...box.children].forEach((b) => { b.classList.add('locked'); if (b.textContent === Q.correct) b.classList.add('ok'); });
      if (!ok) [...box.children].find((b) => b.textContent === o)?.classList.add('no');
      if (ok) { gain(S, p.key, GAIN.check, 'check'); g.store.addXP(10); }
      m.body.append(h(`div.rationale${ok ? '' : '.bad'}`, h('b', ok ? '✓ Correct' : '✗ Not quite'), h('div', Q.rat)));
      const sum = summary(S);
      toast(isMastered(S, p.key) ? `🏅 ${p.name} mastered · ${sum.mastered}/${sum.total} plans` : `📘 ${p.name}: ${pct(S, p.key)}% mastered`, 'good', 4000);
      m.foot.append(h('button.btn.primary', { onclick: () => { m.close(); after?.(); } }, 'Done'));
    } }, o)));
  };
}
