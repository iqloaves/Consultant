// The in-game tablet: Career ladder & promotion, Patients, Practice modules,
// Clinical Library, Statistics and Settings.
import { h, modal, toast, confirmBox } from './dom.js';
import { equipmentTab } from './equipment.js';
import { NURSE_RANKS, DOCTOR_RANKS, rankProgress } from '../core/ranks.js';
import { CAREERS } from '../core/careers.js';
import { MODULES, CATEGORIES, DIFF, getBank, DIFF_MIXES, setDiffMix, bankReady } from '../data/questions/bank.js';
import { bankWait } from './netwait.js';
import { DRUGS, SYSTEM_NAMES, findDrug } from '../data/drugs.js';
import { FORMULARY, FORMULARY_SYS, PREPARATION_COUNT } from '../data/formulary/index.js';
import { LABS, RHYTHMS } from '../data/labs.js';
import { PROCEDURES } from '../data/procedures.js';
import { vitalsText } from '../data/questions/genClinical.js';
import { POOL, asPlan } from '../sim/pool.js';
import { CAREPLANS, CP_SYSTEMS, normFor } from '../data/careplans/index.js';
import { condById } from '../sim/cases.js';
import { drawStrip } from './ecg.js';
import { levelOf } from './hud.js';
import { audio } from '../core/audio.js';
import { CLOCK_SPEEDS, store } from '../core/state.js';
import { autoQuality, describeNetwork } from '../core/netquality.js';
import { renderDaily } from './daily.js';
import { renderMastery } from './masteryTab.js';
import { renderValues } from './memo.js';
import { summary as masterySummary } from '../sim/mastery.js';
import { applyAccess } from './access.js';
import { simpleBox } from '../sim/mastery.js';

const TABS = [['career', '🎖️', 'Career'], ['today', '🗓️', 'Today’s condition'], ['mastery', '🏅', 'Mastery'], ['values', '🧠', 'Values'], ['mistakes', '📝', 'Mistakes'], ['patients', '🛏️', 'Patients'], ['practice', '📚', 'Practice'], ['library', '📖', 'Clinical Library'], ['equipment', '🩺', 'Equipment & Machines'], ['stats', '📊', 'Statistics'], ['settings', '⚙️', 'Settings']];

export function openTablet(game, tab = 'career') {
  const m = modal({ title: 'Clinical Tablet', icon: '📱', cls: 'wide' });
  m.box.classList.add('tablet'); m.box.style.display = 'grid';
  const head = m.box.querySelector('.modal-head'); head.remove(); m.foot.remove();
  const tabs = h('div.tabs', h('div', { style: { padding: '4px 10px 14px', fontWeight: 800 } }, '📱 Tablet'));
  const body = h('div.tab-body');
  m.box.innerHTML = ''; m.box.append(tabs, body);
  const close = h('button.x', { style: { position: 'absolute', right: '14px', top: '12px' }, onclick: () => m.close() }, '×'); m.box.style.position = 'relative'; m.box.append(close);
  const show = (id) => {
    audio.click(); [...tabs.querySelectorAll('.t')].forEach((t) => t.classList.toggle('on', t.dataset.id === id));
    body.innerHTML = ''; body.scrollTop = 0;
    ({ career, today: (g, b) => renderDaily(g, b), mastery: (g, b) => renderMastery(g, b), values: (g, b) => renderValues(store, b), equipment: (g, b) => equipmentTab(g, b), mistakes, patients, practice, library, stats, settings })[id](game, body, m);
  };
  for (const [id, ic, label] of TABS) { const t = h('button.t', { 'data-id': id, onclick: () => show(id) }, h('span', ic), label); tabs.append(t); }
  show(tab);
  return m;
}

// ---------------------------------------------------------------- mistakes
/** The mistakes notebook: every wrong answer, with the answer, the answer
 *  given and the reason; re-test until each is answered right twice. */
function mistakes(g, body, m) {
  const S = g.store.state; const list = S.notebook || [];
  const cats = [...new Set(list.map((e) => e.cat))];
  const filter = h('select.input', { style: { maxWidth: '260px' } }, h('option', { value: '' }, `All areas (${list.length})`), ...cats.map((c) => h('option', { value: c }, `${c} (${list.filter((e) => e.cat === c).length})`)));
  const box = h('div.col');
  const draw = () => {
    box.innerHTML = '';
    const shown = list.filter((e) => !filter.value || e.cat === filter.value);
    if (!shown.length) return box.append(h('div.explain', list.length ? 'Nothing in this area.' : 'No mistakes written down yet. Every question you get wrong — practice, bedside or medication round — appears here with its answer and reason.'));
    for (const e of shown.slice(0, 120)) box.append(h('details.card', { style: { padding: '8px 12px' } },
      h('summary', { style: { cursor: 'pointer', fontSize: '13.5px' } }, h('span.tag', e.src), ' ', e.x > 1 ? h('span.tag', { style: { color: '#ffb0a0' } }, `missed ×${e.x}`) : null, ' ', e.ok ? h('span.tag', { style: { color: 'var(--good)' } }, `re-test ${e.ok}/2`) : null, ' ', `${e.stem.slice(0, 140)}${e.stem.length > 140 ? '…' : ''}`),
      h('div.small', { style: { marginTop: '6px', lineHeight: 1.55 } }, h('div', e.stem), h('div', { style: { marginTop: '4px' } }, h('b', '✓ Answer: '), e.correct.join('; ')), e.mine?.length ? h('div', h('b', '✗ You chose: '), e.mine.join('; ')) : null, h('div', h('b', 'Why: '), e.rat), simpleBox(e.rat))));
    if (shown.length > 120) box.append(h('p.small.mute', `Showing the newest 120 of ${shown.length}.`));
  };
  filter.onchange = draw;
  const area = () => list.filter((e) => !filter.value || e.cat === filter.value);
  body.append(h('h2', '📝 Mistakes notebook'),
    h('p.small.mute', 'Every wrong answer anywhere in the game is written here with the answer, what you chose and why. Re-test them: an entry answered right twice is learnt and leaves the notebook. Mistakes revisited are the fastest way to learn.'),
    h('div.summary-grid', h('div.card', h('b', String(list.length)), h('span.mute.small', 'To learn')), h('div.card', h('b', String(S.stats.learnt || 0)), h('span.mute.small', 'Learnt for good')), h('div.card', h('b', String(list.filter((e) => e.x > 1).length)), h('span.mute.small', 'Missed more than once'))),
    h('div.row.wrap', { style: { margin: '10px 0' } }, filter,
      h('button.btn.primary', { disabled: !list.length, onclick: () => { const l = area(); m.close(); g.reviewNotebook([...l].sort((a, b) => a.ok - b.ok || a.at - b.at).slice(0, 10)); } }, '🔁 Re-test 10'),
      h('button.btn', { disabled: !list.some((e) => e.x > 1), onclick: () => { m.close(); g.reviewNotebook(list.filter((e) => e.x > 1).slice(0, 10), '📝 Re-test repeat mistakes'); } }, 'Repeat mistakes first')),
    box);
  draw();
}

// ------------------------------------------------------------------ career
function career(g, body, m) {
  const S = g.store.state; const R = NURSE_RANKS[S.rank]; const prog = rankProgress(S); const lvl = levelOf(S.xp);
  const country = S.profile.country === 'Other' ? 'USA' : S.profile.country;
  body.append(h('div.row', h('div.grow', h('div.small.mute', 'CURRENT RANK'), h('h2', R.title), h('div.small', { style: { color: 'var(--accent)' } }, `${(CAREERS.find((c) => c.id === S.career) || CAREERS[0]).name} · ${R.band} · Knowledge level ${lvl.level} · ${S.xp.toLocaleString()} XP`))),
    (() => { const ms = masterySummary(S); return h('div.card', { style: { marginTop: '12px', cursor: 'pointer' }, onclick: () => m.box.querySelector('.t[data-id="mastery"]')?.click() }, h('div.row', h('b', '🏅 Goal: master every care plan'), h('span.grow'), h('span', `${ms.mastered} / ${ms.total} mastered`)), h('div.bar', { style: { marginTop: '6px' } }, h('i', { style: { width: `${(ms.mastered / ms.total) * 100}%` } })), h('div.small.mute', { style: { marginTop: '4px' } }, `Overall ${ms.overall}% · read a plan after every successful care, or open the Mastery tab.`)); })(),
    h('div.card', { style: { margin: '14px 0' } }, h('div.kv', h('dt', 'Real-world equivalent'), h('dd', `${R.equiv[country] || R.equiv.USA} (${country})`), h('dt', 'Scope'), h('dd', R.scope), h('dt', 'Real timeline'), h('dd', R.real))));
  if (prog.next) {
    body.append(h('h3', `Next: ${prog.next.title}`), h('p.small.mute', prog.next.real));
    for (const it of prog.items) body.append(h('div.req', h('span', it.label), h('div.bar', h('i', { style: { width: `${(it.frac || 0) * 100}%` } })), h(`span.${it.ok ? 'ok' : 'no'}`, `${it.have} / ${it.need}`)));
    if (prog.weak?.length) body.append(h('div.explain', h('b', 'Domains still to master: '), prog.weak.map((c) => { const v = S.stats.byCat[c]; return `${c} (${v ? `${v[0]} answered, ${Math.round((v[1] / v[0]) * 100)}%` : 'not started'})`; }).join(' · ')));
    body.append(h('p.small.mute', 'Promotion is earned, never given: until every requirement is met and the exam is passed, you remain at your current rank.'));
    body.append(h('div.row', { style: { marginTop: '14px' } }, h('button.btn.primary', { disabled: !prog.ready, onclick: () => { m.close(); g.promotionExam(); } }, prog.ready ? 'Take promotion exam' : 'Promotion exam locked'), h('span.small.mute', 'Exams are sat at the Exam Terminals (Skills Lab) or from here once unlocked. Timed, adaptive, all domains.')));
  } else body.append(h('div.explain', h('b', 'You have reached the summit: Nurse Consultant. '), 'Keep practising to maintain expert accuracy — the Doctors pathway opens soon.'));
  body.append(h('h3', { style: { marginTop: '24px' } }, 'Unified nursing ladder'),
    h('div.col', NURSE_RANKS.map((r, i) => h('div.card', { style: { padding: '10px 14px', opacity: i > S.rank + 1 ? 0.6 : 1, borderColor: i === S.rank ? 'var(--accent)' : '' } }, h('div.row', h('b', `${i}. ${r.title}`), h('span.grow'), h('span.tag', i < S.rank ? '✓ achieved' : i === S.rank ? 'current' : r.band)), h('div.small.mute', Object.entries(r.equiv).map(([k, v]) => `${k}: ${v}`).join(' · '))))),
    h('h3', { style: { marginTop: '24px' } }, 'Other pathways'), h('div.mods', CAREERS.filter((c) => !c.open).map((c) => h('div.mod', { style: { opacity: 0.6, cursor: 'default' } }, h('h4', `${c.icon} ${c.name} 🔒`), h('p', c.desc), c.id === 'doctor' ? h('p', DOCTOR_RANKS.join(' → ')) : null))));
}

// ---------------------------------------------------------------- patients
function patients(g, body, m) {
  const list = g.cases.active;
  body.append(h('h2', 'My patients'), h('p.small.mute', g.store.state.onShift ? 'Visit each bed and press E to act. Urgent tasks first.' : 'You are off duty. Clock in at the staff locker (hospital, west of the lobby) to receive patients.'));
  if (!list.length) body.append(h('div.card', 'No patients allocated yet.'));
  for (const p of list) {
    const c = condById(p.condId); const slot = g.cases.slot(p.slotId); const tasks = g.cases.tasks(p);
    const known = p.status !== 'new';
    body.append(h('div.card', { style: { marginBottom: '10px' } },
      h('div.row', h('b', p.name), h('span.mute.small', `${p.age === 0 ? 'Newborn' : p.age < 1 ? 'Infant' : p.age + ' y'} · ${slot?.label}${slot?.y > 2 ? ' (Floor 2)' : ''}`), h('span.grow'), p.allergy ? h('span.allergy', p.allergy) : null),
      h('div.small', { style: { margin: '6px 0' } }, known ? `Working diagnosis: ${c.name}` : `Presenting complaint: "${c.cc}" — awaiting clerking`),
      h('div.row', h('span.small.mute', `Hospital day ${p.hday}${p.los ? ` of about ${p.los}` : ''}${p.sev ? ` · ${p.sev}` : ''} · usual stay ${c.los[0]}–${c.los[1]} d`), h('div.bar.grow', h('i', { style: { width: `${p.progress}%` } })), h('span.small', `${Math.round(p.progress)}%`)),
      h('div.col', { style: { marginTop: '8px', gap: '4px' } }, tasks.map((t) => h('div.small', { style: { color: t.urgent ? '#ff8a9a' : '' } }, `• ${t.label}`))),
      h('div.row', { style: { marginTop: '8px' } }, h('button.btn.small.primary', { onclick: () => { m.close(); g.travelTo(p); } }, '🚶 Go to bedside'), h('button.btn.small', { onclick: () => { g.setWaypoint(slot, p); m.close(); } }, '📍 Set waypoint'), h('button.btn.small', { onclick: () => notes(p, c) }, 'Case notes'))));
  }
}
function notes(p, c) {
  const m = modal({ title: `Case notes — ${p.name}`, cls: 'narrow' });
  m.body.append(h('div.kv', h('dt', 'Status'), h('dd', p.status), h('dt', 'Hospital day'), h('dd', p.hday), h('dt', 'Care quality'), h('dd', p.score.total ? `${Math.round((p.score.ok / p.score.total) * 100)}% (${p.score.total} episodes)` : '—'),
    h('dt', 'Allergy'), h('dd', p.allergy || 'None known'), h('dt', 'Observations'), h('dd', `HR ${p.vit.hr}, BP ${p.vit.sbp}/${p.vit.dbp}, RR ${p.vit.rr}, T ${p.vit.t}, SpO₂ ${p.vit.spo2}%`)),
    p.status !== 'new' ? h('div.explain', h('b', 'Expected course: '), `${p.los ? `Home expected around hospital day ${p.los}${p.ext ? ` (extended by ${p.ext} day(s): ${p.slow})` : ''}. ` : ''}${c.timeline}`) : null,
    p.scn?.story ? h('div.small', { style: { marginTop: '8px' } }, h('b', 'Scenario: '), p.scn.story) : null,
    p.dx && p.status !== 'new' ? h('div.small', { style: { marginTop: '4px' } }, h('b', 'Specific diagnosis: '), p.dx.label) : null,
    p.chronic?.length ? h('div.small', { style: { marginTop: '8px' } }, h('b', 'Long-term medicines: '), p.chronic.join(', ')) : null,
    p.notes?.length ? h('div', { style: { marginTop: '10px' } }, h('b', 'Notes'), h('ul.read-ul', p.notes.slice(-6).map((n) => h('li.small', n)))) : null);
}

// ---------------------------------------------------------------- practice
function practice(g, body, m) {
  if (!bankReady()) { body.append(h('div.card', '⏳ Please wait — the question bank is still loading…')); bankWait().then(() => { if (body.isConnected) { body.innerHTML = ''; practice(g, body, m); } }); return; }
  const { stats } = getBank();
  body.append(h('h2', 'Practice modules'), h('p.small.mute', `${stats.total.toLocaleString()} questions · Beginner ${stats.byDiff[1]} · Intermediate ${stats.byDiff[2]} · Advanced ${stats.byDiff[3]} · Expert ${stats.byDiff[4]}.`));
  body.append(mixPicker(g));
  const grid = h('div.mods');
  for (const mod of MODULES) grid.append(h('div.mod', { onclick: () => { m.close(); g.runModule(mod.id); } }, h('div.where', mod.where), h('h4', mod.name), h('p', mod.desc), h('div.small.mute', `${mod.n} ${mod.id === 'cases' ? 'cases' : 'items'}${mod.timed ? ' · timed' : ''}${mod.adaptive ? ' · adaptive' : ''}`)));
  grid.append(h('div.mod', { onclick: () => { m.close(); g.caseRoulette(); } }, h('div.where', 'Triage desk · anywhere'), h('h4', '🎲 Case Roulette'), h('p', 'Random patients from across the hospital — decide what is most likely, then what to do.')));
  grid.append(h('div.mod', { onclick: () => { m.close(); g.reviewMissed(); } }, h('div.where', 'Spaced review'), h('h4', `🔁 Review missed (${g.store.state.missed.length})`), h('p', 'Questions you got wrong come back until you get them right.')));
  body.append(grid);
  // custom builder
  const sel = new Set(); const dsel = new Set([1, 2, 3, 4]);
  const catChips = h('div.chips', Object.keys(CATEGORIES).filter((c) => stats.byCat[c]).map((c) => { const ch = h('span.chip', { onclick: () => { sel.has(c) ? sel.delete(c) : sel.add(c); ch.classList.toggle('on'); } }, `${CATEGORIES[c].icon} ${c} (${stats.byCat[c]})`); return ch; }));
  const dChips = h('div.chips', [1, 2, 3, 4].map((d) => { const ch = h('span.chip.on', { onclick: () => { dsel.has(d) ? dsel.delete(d) : dsel.add(d); ch.classList.toggle('on'); } }, DIFF[d].name); return ch; }));
  const n = h('input.input', { type: 'number', value: 15, min: 5, max: 100, style: { width: '90px' } });
  body.append(h('h3', { style: { marginTop: '22px' } }, 'Custom session'), h('p.small.mute', 'Pick domains (none = all) and tiers.'), catChips, h('div', { style: { height: '10px' } }), dChips,
    h('div.row', { style: { marginTop: '12px' } }, h('span', 'Questions'), n, h('button.btn.primary', { onclick: () => { m.close(); g.customSession([...sel], [...dsel], +n.value || 15); } }, 'Start')));
}

// Difficulty mix for practice (not promotion exams)
function mixPicker(g) {
  const S = g.store.state.settings; const cur = S.diffMix || 'random';
  const note = h('div.small.mute', { style: { marginTop: '6px' } }, `${DIFF_MIXES[cur].desc}. Question order is random. Promotion exams and adaptive mocks always use the full standard, and promotion still needs Advanced and Expert answers.`);
  const chips = h('div.chips', Object.entries(DIFF_MIXES).map(([k, v]) => { const c = h(`span.chip${k === cur ? '.on' : ''}`, { title: v.desc, onclick: () => { [...chips.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); S.diffMix = k; setDiffMix(k); note.textContent = `${v.desc}. Question order is random. Promotion exams and adaptive mocks always use the full standard, and promotion still needs Advanced and Expert answers.`; toast(`Practice difficulty: ${v.name}`); } }, v.name); return c; }));
  return h('div', { style: { margin: '12px 0 4px' } }, h('b', 'Practice difficulty'), h('div', { style: { height: '6px' } }), chips, note);
}

// ----------------------------------------------------------------- library
function library(g, body) {
  const sub = h('div.chips'); const area = h('div');
  const views = { Drugs: drugsView, Formulary: formularyView, Conditions: condView, 'Care Plans': planView, Labs: labsView, Rhythms: rhythmView, Procedures: procView };
  let stop = null;
  Object.keys(views).forEach((k, i) => { const c = h(`span.chip${i ? '' : '.on'}`, { onclick: () => { [...sub.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); if (stop) stop(); area.innerHTML = ''; stop = views[k](area); } }, k); sub.append(c); });
  body.append(h('h2', 'Clinical Library'), h('p.small.mute', 'Educational reference. Always follow local protocols and current product information.'), sub, h('div', { style: { height: '12px' } }), area);
  stop = drugsView(area);
}
function listDetail(area, items, label, render, search) {
  const q = h('input.input', { placeholder: 'Search…' }); const list = h('div.lib-items'); const det = h('div.card', { style: { overflow: 'auto', maxHeight: '64vh' } });
  let stopper = null;
  const draw = () => { list.innerHTML = ''; const t = q.value.toLowerCase(); const hits = items.filter((x) => (x._lc ??= (search ? search(x) : label(x)).toLowerCase()).includes(t)); hits.slice(0, 250).forEach((x) => { const b = h('button', { onclick: () => { [...list.children].forEach((y) => y.classList.remove('on')); b.classList.add('on'); det.innerHTML = ''; if (stopper) stopper(); stopper = render(x, det); } }, label(x)); list.append(b); }); if (hits.length > 250) list.append(h('div.small.mute', { style: { padding: '8px' } }, `Showing 250 of ${hits.length.toLocaleString()} — type to search by name or specialty.`)); };
  q.oninput = draw; draw();
  area.append(h('div.lib-list', h('div.col', q, list), det));
  list.firstChild?.click();
  return () => stopper?.();
}
// The formulary: every generic medicine and the forms and strengths it comes in
const formularyView = (area) => {
  area.append(h('p.small.mute', `${FORMULARY.length.toLocaleString()} generic medicines · ${PREPARATION_COUNT.toLocaleString()} preparations (form and strength). Generic names only; availability varies by country — check your local formulary.`));
  return listDetail(area, FORMULARY, (g) => `${g.n} — ${g.c}`, (g, det) => {
    const mono = g.mono && findDrug(g.mono);
    det.append(h('h3', g.n), h('div.small.mute', `${g.c} · ${FORMULARY_SYS[g.sys] || SYSTEM_NAMES[g.sys] || g.sys}`),
      h('dl.kv', { style: { marginTop: '12px' } }, h('dt', 'Nursing point (class)'), h('dd', g.note || '—'),
        ...(mono ? [h('dt', 'Indications'), h('dd', mono.ind), h('dt', 'Usual adult dose'), h('dd', mono.dose || '—')] : [])),
      h('h4', { style: { margin: '12px 0 6px' } }, `Preparations (${g.preps.length})`), h('ul', ...g.preps.map((x) => h('li', x))));
  });
};
const drugsView = (area) => listDetail(area, [...DRUGS].sort((a, b) => a.n.localeCompare(b.n)), (d) => d.n, (d, det) => {
  det.append(h('h3', d.n, d.ha ? h('span.tag.d4', { style: { marginLeft: '8px' } }, 'HIGH-ALERT') : null), h('div.small.mute', `${d.c} · ${SYSTEM_NAMES[d.s]}`), h('dl.kv', { style: { marginTop: '12px' } },
    ...[['Indications', d.ind], ['Hallmark adverse effects', d.ae], ['Before giving', d.pre], ['Monitor', d.mon], ['Antidote / reversal', d.ant], ['Teaching', d.teach], ['Contraindications', d.ci], ['Interactions', d.int.map((x) => `${x[0]} → ${x[1]}`).join('; ')], ['Typical dose', `${d.dose} (${d.route})`]].filter((x) => x[1]).flatMap(([k, v]) => [h('dt', k), h('dd', v)])));
});
const condView = (area) => listDetail(area, [...POOL].sort((a, b) => a.name.localeCompare(b.name)), (c) => c.name, (c, det) => {
  det.append(h('h3', c.name), h('div.small.mute', `${c.spec || SYSTEM_NAMES[c.sys] || c.sys} · usual stay ${c.los[0]}–${c.los[1]} days`), h('dl.kv', { style: { marginTop: '12px' } },
    ...[['Typical complaint', `"${c.cc}"`], ['Key clue', c.clue], ['Differentials', c.ddx.join(', ')], ['Investigations', c.ix.map((x) => `${x[0]}: ${x[1]}`).join(' · ')], ['Priority', c.priority], ['Management', c.mx.join(' · ')], ['Nursing', c.nursing.join(' · ')], ['Complications', c.comps.map((x) => `${x[0]} → ${x[2]}`).join(' · ')], ['Teaching', c.teach.join(' · ')], ['Timeline', c.timeline]].flatMap(([k, v]) => [h('dt', k), h('dd', v)])));
}, (c) => `${c.name} ${c.spec || ''}`);
// Care plans for every condition: the catalogue plus the simulated ward conditions
const normOf = (t) => normFor(t) || normFor(t.replace(/^(serum|random|high-sensitivity|12-lead|arterial|capillary)\s+/i, '').replace(/^\w/, (x) => x.toUpperCase()));
let PLANS = null;
const plans = () => PLANS || (PLANS = [
  ...CAREPLANS.map((c) => ({ name: c.n, sys: CP_SYSTEMS[c.s], f: c.f, v: c.v, dx: `${c.dx[0]} → ${c.dx[1]}`, tests: c.t, ro: c.ro, nd: c.nd, i: c.i, m: c.m, e: c.e, comps: c.c, ed: c.ed })),
  ...POOL.filter((c) => !c.lite).map((c) => ({ name: c.name, sys: SYSTEM_NAMES[c.sys] || c.sys, f: c.clue, v: vitalsText(c.vit), dx: c.clue, tests: c.ix, ro: c.ddx.map((d) => [d, `Favour ${c.name.toLowerCase()} when: ${c.clue}`]), nd: [c.priority], i: c.nursing, m: c.mx, e: c.comps.map((x) => [`${x[0]} — ${x[1]}`, x[2]]), comps: c.comps.map((x) => x[0]).join(', '), ed: c.teach, los: c.los })),
  ...POOL.filter((c) => c.lite).map((c) => asPlan(c, vitalsText, SYSTEM_NAMES[c.sys] || c.sys)),
].sort((a, b) => a.name.localeCompare(b.name)));
const planView = (area) => listDetail(area, plans(), (c) => c.name, (c, det) => {
  const sec = (t, ...kids) => [h('h4', { style: { margin: '14px 0 6px' } }, t), ...kids];
  const ul = (xs) => h('ul', { style: { lineHeight: 1.6, paddingLeft: '18px', margin: 0 } }, xs.map((x) => h('li', x)));
  const table = h('table', { style: { width: '100%', borderCollapse: 'collapse', fontSize: '13px' } },
    h('tr', ...['Test', 'Expected in this condition', 'Normal'].map((x) => h('th', { style: { textAlign: 'left', padding: '4px', borderBottom: '1px solid #456' } }, x))),
    ...c.tests.map(([t, f]) => h('tr', ...[t, f, normOf(t) || '—'].map((x) => h('td', { style: { padding: '4px', verticalAlign: 'top', borderBottom: '1px solid #2a3440' } }, x)))));
  det.append(h('h3', c.name), h('div.small.mute', `${c.sys}${c.los ? ` · usual stay ${c.los[0]}–${c.los[1]} days` : ''}`),
    ...sec('Key features', h('p', c.f)), ...sec('Typical vital signs', h('p', c.v)), ...sec('Confirming the diagnosis', h('p', c.dx)),
    ...sec('Tests — expected vs normal', table), ...sec('Ruling out differentials', ul(c.ro.map(([d, w]) => `${d}: ${w}`))),
    ...sec('Nursing diagnoses / priority', ul(c.nd)), ...sec('Nursing interventions', ul(c.i)), ...sec('First-line management', ul(c.m)),
    ...sec('If this happens… do this', ul(c.e.map(([ev, a]) => h('span', h('b', ev), ' → ', a)))), ...sec('Complications to watch', h('p', c.comps)), ...sec('Discharge teaching', ul(c.ed)));
}, (c) => `${c.name} ${c.sys}`);
const labsView = (area) => listDetail(area, LABS, (l) => l[0], (l, det) => { det.append(h('h3', l[0]), h('dl.kv', h('dt', 'Reference'), h('dd', `${l[2]}–${l[3]} ${l[1]}`), h('dt', 'Low'), h('dd', l[5]), h('dt', 'High'), h('dd', l[6]), h('dt', 'Nursing'), h('dd', l[7]))); });
const rhythmView = (area) => listDetail(area, RHYTHMS, (r) => r.name, (r, det) => { const c = h('canvas.ecg-canvas'); det.append(h('h3', r.name), c, h('dl.kv', h('dt', 'Rate'), h('dd', r.hr[1] ? `${r.hr[0]}–${r.hr[1]}/min` : '—'), h('dt', 'Regularity'), h('dd', r.regular ? 'Regular' : 'Irregular'), h('dt', 'P waves'), h('dd', r.p), h('dt', 'QRS'), h('dd', r.qrs), h('dt', 'Action'), h('dd', r.action), h('dt', 'Drug/therapy'), h('dd', r.drug))); let s = null; requestAnimationFrame(() => (s = drawStrip(c, r.id, (r.hr[0] + r.hr[1]) / 2 || 0, 3))); return () => s?.(); });
const procView = (area) => listDetail(area, Object.values(PROCEDURES), (p) => p.name, (p, det) => { det.append(h('h3', p.name), h('ol', { style: { lineHeight: 1.7, paddingLeft: '18px' } }, p.steps.map((s) => h('li', s))), h('div.explain', h('b', 'Check: '), p.check[0], ' → ', p.check[1][p.check[2]])); });

// ------------------------------------------------------------------- stats
function stats(g, body) {
  const s = g.store.state.stats; const acc = s.answered ? Math.round((s.correct / s.answered) * 100) : 0;
  const procs = Object.values(s.procedures).reduce((a, b) => a + b, 0);
  body.append(h('h2', 'Statistics'), h('div.statgrid', { style: { margin: '12px 0 20px' } },
    ...[['Questions answered', s.answered], ['Accuracy', acc + '%'], ['Best streak', s.bestStreak], ['Shifts completed', s.shifts], ['Days worked', s.daysWorked], ['Patients discharged', s.discharged], ['Early discharges', s.earlyDischarges], ['Procedures', procs], ['Errors caught', s.errorsCaught], ['Errors missed', s.errorsMissed], ['Advanced correct', s.advCorrect], ['Expert correct', s.expCorrect], ['Study minutes', Math.round(s.studyMinutes)], ['Unique items seen', g.store.seenSet.size]].map(([k, v]) => h('div.card', h('b', v), h('span.small.mute', k)))));
  body.append(h('h3', 'By difficulty'), ...[1, 2, 3, 4].map((d) => { const n = s.byDiff[d], c = s.byDiffC[d]; return h('div.catrow', h('span', h(`span.tag.d${d}`, DIFF[d].name)), h('div.bar', h('i', { style: { width: `${n ? (c / n) * 100 : 0}%` } })), h('span.small', n ? `${Math.round((c / n) * 100)}% (${n})` : '—')); }));
  body.append(h('h3', { style: { marginTop: '18px' } }, 'By domain'), ...Object.entries(s.byCat).sort((a, b) => b[1][0] - a[1][0]).map(([k, [n, c]]) => h('div.catrow', h('span', `${CATEGORIES[k]?.icon || '•'} ${k}`), h('div.bar', h('i', { style: { width: `${(c / n) * 100}%` } })), h('span.small', `${Math.round((c / n) * 100)}% (${n})`))));
  if (s.exams.length) body.append(h('h3', { style: { marginTop: '18px' } }, 'Promotion exams'), ...s.exams.map((e) => h('div.small', `Day ${e.day}: ${NURSE_RANKS[e.rank]?.title} — ${Math.round(e.score * 100)}% ${e.passed ? '✓ passed' : '✗'}`)));
}

// ---------------------------------------------------------------- settings
function settings(g, body, m) {
  const S = g.store.state.settings;
  const q = h('div.chips', ['auto', 'low', 'medium', 'high', 'ultra'].map((k) => {
    const on = k === 'auto' ? !S.quality : S.quality === k;
    const c = h(`span.chip${on ? '.on' : ''}`, { onclick: () => {
      [...q.children].forEach((x) => x.classList.remove('on')); c.classList.add('on');
      if (k === 'auto') { S.quality = null; const a = autoQuality(); g.world.engine.setQuality(a); toast(`Graphics: Auto → ${a} (${describeNetwork()})`); }
      else { S.quality = k; g.world.engine.setQuality(k); toast(`Graphics: ${k}`); }
    } }, k === 'auto' ? `Auto (${autoQuality()})` : k[0].toUpperCase() + k.slice(1)); return c; }));
  const vol = h('input', { type: 'range', min: 0, max: 1, step: 0.05, value: S.volume }); vol.oninput = () => { S.volume = +vol.value; audio.setVolume(S.volume); };
  const sens = h('input', { type: 'range', min: 0.4, max: 2, step: 0.1, value: S.sensitivity }); sens.oninput = () => { S.sensitivity = +sens.value; g.player.sensitivity = S.sensitivity; };
  const num = h('span.chip' + (S.quickNumeric ? '.on' : ''), { onclick: () => { S.quickNumeric = !S.quickNumeric; num.classList.toggle('on'); } }, 'Calculations as multiple choice (instead of typed entry)');
  const clock = h('div.chips', CLOCK_SPEEDS.map(([v, label]) => { const c = h(`span.chip${(S.clockSpeed || 4) === v ? '.on' : ''}`, { onclick: () => { [...clock.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); S.clockSpeed = v; toast(`Clock: ${label}`); } }, label); return c; }));
  const ts = h('div.chips', [[1, 'Normal'], [1.15, 'Large'], [1.3, 'Extra large']].map(([v, label]) => { const c = h(`span.chip${(S.textSize || 1) === v ? '.on' : ''}`, { onclick: () => { [...ts.children].forEach((x) => x.classList.remove('on')); c.classList.add('on'); S.textSize = v; applyAccess(S); } }, label); return c; }));
  const calm = h('span.chip' + (S.calm ? '.on' : ''), { onclick: () => { S.calm = !S.calm; calm.classList.toggle('on'); applyAccess(S); } }, 'Calm mode: no pulsing or flashing animations');
  body.append(h('h2', 'Settings'), h('div.col', { style: { maxWidth: '520px', marginTop: '14px', gap: '16px' } },
    h('div', h('b', 'Graphics quality'), h('div', { style: { height: '6px' } }), q, h('div.small.mute', 'Auto picks the level from your network speed and device, and changes it if your connection changes. Ultra adds ambient occlusion and higher-resolution shadows.')),
    mixPicker(g),
    h('div', h('b', 'Game clock speed'), h('div', { style: { height: '6px' } }), clock, h('div.small.mute', 'Every game day is a full 24 hours. The clock runs while you walk around; questions, procedures, meals and sleep add their own time. It pauses while the tablet or a question is open.')),
    h('div', h('b', 'Text size'), h('div', { style: { height: '6px' } }), ts, h('div.small.mute', 'Larger text for questions, answers, rationales and patient conversations.')), calm,
    h('div', h('b', 'Volume'), vol), h('div', h('b', 'Mouse sensitivity'), sens), num,
    h('div.row', h('button.btn', { onclick: () => { g.store.save(); toast('Game saved', 'good'); } }, '💾 Save now'), h('button.btn', { onclick: () => { m.close(); g.quitToMenu(); } }, 'Quit to menu')),
    h('button.btn.danger', { onclick: async () => { if (await confirmBox('Delete save?', 'This permanently erases your career progress.', 'Delete')) { g.store.wipe(); location.reload(); } } }, 'Delete save data')));
}
