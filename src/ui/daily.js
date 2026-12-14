// Condition of the day: each game day (4 a real day at the default clock)
// brings one bedside condition with its pathophysiology broken down step by
// step, why the signs appear, how it guides nursing care, the key words
// explained, and a short quiz.
import { h } from './dom.js';
import { ALL_CONDITIONS, vitalsText } from '../data/questions/genClinical.js';
import { PATHO } from '../data/patho.js';
import { hashStr } from '../data/questions/common.js';
import { termsBox } from './terms.js';

export function conditionOfDay(S) {
  const list = ALL_CONDITIONS.filter((c) => PATHO[c.id]);
  // walk through every condition before repeating, in a per-save order
  const cycle = Math.floor((S.day - 1) / list.length); const k = (S.day - 1) % list.length;
  const order = list.map((c, i) => ({ c, w: hashStr(`${S.created}:${cycle}:${i}`) })).sort((a, b) => a.w - b.w);
  return order[k].c;
}

export function renderDaily(g, body) {
  const S = g.store.state; const c = conditionOfDay(S); const P = PATHO[c.id];
  body.append(
    h('div.small.mute', `Day ${S.day} · a new condition every game day`),
    h('h2', { style: { margin: '4px 0 2px' } }, `🗓️ ${c.name}`),
    h('div.dx-sum', P.s),
    h('h3', 'Pathophysiology — step by step'),
    h('div.chain', P.chain.map((x, i) => h('div.chain-step', h('span.n', i + 1), h('span', x)))),
    h('div.explain', h('b', 'Why the patient looks like this: '), P.signs),
    h('div.explain', h('b', 'What it means for nursing care: '), P.care),
    h('div.found', h('b', 'Typical presentation: '), `“${c.cc}” · ${vitalsText(c.vit)}`),
    h('div.found', h('b', 'First nursing priority: '), c.priority),
    h('div.found', h('b', 'Normal hospital stay: '), `${c.los[0]}–${c.los[1]} days. ${c.timeline}`),
    termsBox(P.s, P.chain.join(' '), P.signs, P.care),
    h('div.row', { style: { marginTop: '12px', gap: '8px', flexWrap: 'wrap' } },
      h('button.btn.primary', { onclick: () => g.quizCondition?.(c) }, '✍️ Quiz me on today’s condition')),
  );
  if (S.dailyRead !== S.day) { S.dailyRead = S.day; g.store.addXP(15); }
}
