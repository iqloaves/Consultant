// Clinical skills stations: a practical-exam style station, simulated.
//   1. Brief: the scenario, the variation in this station, time allowed.
//   2. Prepare the tray: pick the right equipment (pictures) from a mix.
//   3. Perform: at every step choose what you do next. Each choice shows the
//      scientific rationale; out-of-order or unsafe choices are marked.
//   4. The variation: what changes with this equipment, setting or patient.
//   5. Examiner's question: why a step is done.
//   6. Mark sheet: every step with its rationale, the score, pass or fail
//      (70% and no critical error).
import { h, modal } from './dom.js';
import { audio } from '../core/audio.js';
import { pictureFor, pictureKey } from './equipart.js';
import { loadStations, UNSAFE } from '../data/stations/index.js';
import { CONTEXTS } from '../data/stations/build.js';

const rnd = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rnd(a.length)];
const shuffled = (a) => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = rnd(i + 1); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const NAMES = ['Mrs Adaeze Okafor', 'Mr James Clarke', 'Ms Priya Nair', 'Mr Tunde Bello', 'Mrs Grace Mensah', 'Mr Liam O’Brien', 'Ms Aisha Yusuf', 'Mr Chen Wei', 'Mrs Fatima Sani', 'Mr David Smith', 'Ms Zainab Ali', 'Mrs Maria Lopez'];
export const PASS = 0.7;

export function stationState(S) {
  if (!S.stations) S.stations = { rec: {}, n: 0, passes: 0, day: -1, today: 0 };
  return S.stations;
}
export function stationSummary(S, total) {
  const T = stationState(S); const ids = Object.keys(T.rec);
  return { total, tried: ids.length, passed: ids.filter((id) => T.rec[id].pass).length, attempts: T.n, passes: T.passes };
}

/** Pick stations: never-tried and failed ones first, varied categories. */
export async function pickStations(S, n = 2) {
  const { stations } = await loadStations(); const T = stationState(S);
  const fresh = shuffled(stations.filter((s) => !T.rec[s.id] || !T.rec[s.id].pass));
  const out = []; const cats = new Set();
  for (const s of fresh) { if (out.length >= n) break; if (cats.has(s.proc.cat) && fresh.length > n * 4) continue; out.push(s); cats.add(s.proc.cat); }
  while (out.length < n) out.push(pick(stations));
  return out;
}

/** Run stations one after another; onDone(results) when all are finished. */
export async function runStations(store, list, { title = 'Clinical skills stations', mandatory = false, onDone } = {}) {
  const results = [];
  for (let i = 0; i < list.length; i++) results.push(await runStation(store, list[i], { mandatory, label: `${title}${list.length > 1 ? ` · ${i + 1} of ${list.length}` : ''}` }));
  onDone?.(results);
  return results;
}

/** One station. Resolves to { id, score, pass, critical }. */
export function runStation(store, st, { mandatory = false, label = 'Clinical skills station' } = {}) {
  return new Promise((resolve) => {
    loadStations().then((bank) => play(bank));
    function play(bank) {
      const P = st.proc; const V = st.variant; const S = store.state;
      const patient = pick(NAMES); const t0 = Date.now();
      const m = modal({ title: label, icon: '🧪', cls: 'wide station', closable: !mandatory });
      const clock = h('span.small.mute.st-clock'); m.box.querySelector('.modal-head h2')?.after(clock);
      const tick = setInterval(() => { const s = Math.floor((Date.now() - t0) / 1000); clock.textContent = ` ⏱ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / ${P.mins}:00`; }, 1000);
      let settled = false;
      const marks = { eq: 0, steps: [], variation: null, viva: null, critical: [] };
      const foot = (label2, fn, primary = true) => { m.foot.innerHTML = ''; m.foot.append(h(`button.btn${primary ? '.primary' : ''}`, { onclick: fn }, label2)); };
      const head = (txt, sub) => [h('h3.st-h', txt), sub ? h('p.small.mute', sub) : null];

      // ---------------------------------------------------------- 1. brief
      const brief = () => {
        m.body.innerHTML = '';
        const eqAll = [...P.eq, ...(V?.eq || [])];
        m.body.append(
          h('div.st-cat', P.cat),
          h('h2.st-title', P.title),
          V ? h('div.st-var', h('b', 'This station’s variation: '), V.name) : h('div.st-var', h('b', 'Standard station'), ' · the usual equipment and setting'),
          h('div.st-brief', h('b', 'Candidate instructions'), h('p', (P.brief || `Perform this procedure for ${patient}, explaining each step to the patient.`).replace(/\{name\}/g, patient)), h('p.small.mute', `Your patient: ${patient}. Time allowed: ${P.mins} minutes. The examiner marks each step, the equipment you choose and your rationale. Critical steps must be done correctly to pass.`)),
          h('div.small.mute', `${eqAll.length} items of equipment are needed. Next you will prepare your tray.`));
        foot('Enter the station ▶', equipment);
      };

      // ------------------------------------------------------- 2. equipment
      const equipment = () => {
        const need = [...new Set([...P.eq, ...(V?.eq || [])])];
        const lc = new Set(need.map((x) => x.toLowerCase()));
        const others = shuffled([...new Set(bank.procs.filter((q) => q !== P).flatMap((q) => q.eq))].filter((x) => !lc.has(x.toLowerCase())));
        const sameCat = others.filter((x) => bank.procs.some((q) => q.cat === P.cat && q.eq.includes(x)));
        const needKeys = new Set(need.map(pictureKey)); const okExtra = (x) => !needKeys.has(pictureKey(x));
        const extra = [...sameCat.filter(okExtra).slice(0, 3), ...others.filter((x) => okExtra(x) && !sameCat.includes(x)).slice(0, 3)].slice(0, Math.max(4, Math.min(6, need.length)));
        const items = shuffled([...need, ...extra]); const chosen = new Set();
        m.body.innerHTML = '';
        const grid = h('div.st-eq', items.map((it) => {
          const card = h('button.st-item', { onclick: () => { if (chosen.has(it)) chosen.delete(it); else chosen.add(it); card.classList.toggle('on'); audio.click(); } }, h('img', { src: pictureFor(it), alt: '' }), h('span', it));
          return card;
        }));
        m.body.append(...head('Prepare your tray', 'Tap every item you need for this station, then check your tray.'), grid);
        foot('Check my tray', () => {
          const right = need.filter((x) => chosen.has(x)); const wrong = [...chosen].filter((x) => !need.includes(x)); const missed = need.filter((x) => !chosen.has(x));
          marks.eq = Math.max(0, (right.length - wrong.length * 0.5) / need.length);
          [...grid.children].forEach((c, i) => { const it = items[i]; c.disabled = true; c.classList.add(need.includes(it) ? (chosen.has(it) ? 'ok' : 'miss') : chosen.has(it) ? 'bad' : 'dim'); });
          m.body.append(h('div.st-fb' + (missed.length || wrong.length ? '.warn' : '.good'), missed.length || wrong.length
            ? [missed.length ? h('div', h('b', 'Missing: '), missed.join(', ')) : null, wrong.length ? h('div', h('b', 'Not needed here: '), wrong.join(', ')) : null, h('div.small', 'Preparing everything first means you never leave the patient or an open sterile field mid-procedure.')]
            : 'Tray complete. Everything checked and in date before you start.'));
          if (missed.length || wrong.length) audio.wrong(); else audio.correct();
          foot('Start the procedure ▶', () => steps(0));
        });
      };

      // ----------------------------------------------------------- 3. steps
      const done = h('ol.st-done');
      const steps = (i) => {
        if (i === 0) { m.body.innerHTML = ''; m.body.append(...head('Perform the procedure', V ? `Variation: ${V.name}` : 'Standard station'), done, h('div.st-now')); }
        const now = m.body.querySelector('.st-now'); now.innerHTML = '';
        if (i >= P.steps.length) return variation();
        const step = P.steps[i];
        const later = shuffled(P.steps.slice(i + 1).filter((x) => x.t !== step.t)).slice(0, 2).map((x) => ({ t: x.t, kind: 'order' }));
        const opts = [{ t: step.t, kind: 'ok' }, ...later];
        if (opts.length < 3 || Math.random() < 0.3) { const u = pick(UNSAFE); if (opts.length >= 3) opts.pop(); opts.push({ t: u[0], why: u[1], kind: 'unsafe' }); }
        while (opts.length < 3) { const u = pick(UNSAFE); if (!opts.some((o) => o.t === u[0])) opts.push({ t: u[0], why: u[1], kind: 'unsafe' }); }
        now.append(h('div.st-q', `Step ${i + 1} of ${P.steps.length}: what do you do next?`), h('div.opts', shuffled(opts).map((o) => h('button.opt', { onclick: () => choose(o) }, o.t))));
        const choose = (o) => {
          const ok = o.kind === 'ok';
          marks.steps[i] = ok;
          if (!ok && step.crit) marks.critical.push(`Critical step missed: ${step.t}`);
          if (o.kind === 'unsafe') marks.critical.push(`Unsafe action: ${o.t}`);
          if (ok) audio.correct(); else audio.wrong();
          done.append(h(`li.${ok ? 'ok' : 'bad'}`, h('div', h('b', step.t), step.crit ? h('span.st-crit', ' critical') : null),
            !ok ? h('div.small.st-wrong', o.kind === 'unsafe' ? `✗ You chose: “${o.t}”. ${o.why}` : `✗ You chose a later step (“${o.t}”). Order matters: the correct next step is shown above.`) : null,
            h('div.small.st-why', `Why: ${step.r}`)));
          done.lastChild.scrollIntoView({ block: 'nearest' });
          steps(i + 1);
        };
      };

      // ------------------------------------------------------- 4. variation
      const variation = () => {
        const now = m.body.querySelector('.st-now'); now.innerHTML = '';
        if (!V) return viva();
        const pool = V.ctx ? Object.values(CONTEXTS).filter((x) => x.change !== V.change).map((x) => x.change) : [...P.variants.filter((x) => x !== V).map((x) => x.change), ...shuffled(bank.procs.filter((q) => q !== P && q.cat === P.cat).flatMap((q) => q.variants.map((x) => x.change)))];
        const opts = shuffled([V.change, ...shuffled([...new Set(pool)]).filter((x) => x && x !== V.change).slice(0, 3)]);
        now.append(h('div.st-q', `Variation: ${V.name}. What is different in this station, and why?`), h('div.opts', opts.map((o) => h('button.opt', { onclick: (e) => {
          marks.variation = o === V.change; if (marks.variation) audio.correct(); else audio.wrong();
          [...e.target.parentElement.children].forEach((b) => { b.disabled = true; if (b.textContent === V.change) b.classList.add('right'); else if (b === e.target) b.classList.add('wrong'); });
          now.append(h('div.st-fb' + (marks.variation ? '.good' : '.warn'), h('b', marks.variation ? 'Correct. ' : 'Not quite. '), V.change));
          foot('Examiner’s question ▶', viva);
        } }, o))));
        m.foot.innerHTML = '';
      };

      // ------------------------------------------------------------ 5. viva
      const viva = () => {
        const cands = P.steps.filter((x) => !x.std && x.r); const s = cands.length ? pick(cands) : pick(P.steps);
        const others = shuffled([...P.steps.filter((x) => x !== s && x.r && x.r !== s.r).map((x) => x.r), ...shuffled(bank.procs.filter((q) => q !== P)).slice(0, 6).flatMap((q) => q.steps.filter((x) => !x.std).map((x) => x.r))]);
        const opts = shuffled([s.r, ...[...new Set(others)].slice(0, 3)]);
        m.body.innerHTML = '';
        m.body.append(...head('The examiner asks', 'Give the scientific rationale.'), h('div.st-q', `“Why do you do this step: ${s.t.charAt(0).toLowerCase() + s.t.slice(1)}?”`), h('div.opts', opts.map((o) => h('button.opt', { onclick: (e) => {
          marks.viva = o === s.r; if (marks.viva) audio.correct(); else audio.wrong();
          [...e.target.parentElement.children].forEach((b) => { b.disabled = true; if (b.textContent === s.r) b.classList.add('right'); else if (b === e.target) b.classList.add('wrong'); });
          m.body.append(h('div.st-fb' + (marks.viva ? '.good' : '.warn'), h('b', 'Rationale: '), s.r));
          foot('See my mark sheet ▶', sheet);
        } }, o))));
        m.foot.innerHTML = '';
      };

      // ------------------------------------------------------ 6. mark sheet
      const sheet = () => {
        clearInterval(tick);
        const stepScore = marks.steps.filter(Boolean).length / P.steps.length;
        const parts = [[stepScore, 0.6], [marks.eq, 0.15], [V ? (marks.variation ? 1 : 0) : null, 0.1], [marks.viva ? 1 : 0, 0.15]].filter(([v]) => v != null);
        const wsum = parts.reduce((a, [, w]) => a + w, 0);
        const score = parts.reduce((a, [v, w]) => a + v * w, 0) / wsum;
        const critical = [...new Set(marks.critical)];
        const pass = score >= PASS && !critical.length;
        const secs = Math.round((Date.now() - t0) / 1000);
        const T = stationState(S); const prev = T.rec[st.id];
        T.rec[st.id] = { best: Math.max(prev?.best || 0, Math.round(score * 100)), n: (prev?.n || 0) + 1, pass: !!(prev?.pass || pass), last: S.day };
        T.n++; if (pass) T.passes++;
        store.recordAnswer?.({ id: null, d: 3, cat: 'Clinical Skills Stations' }, pass, score);
        store.addXP?.(pass ? 40 : 10); store.save?.();
        if (pass) audio.levelUp(); else audio.wrong();
        m.body.innerHTML = '';
        m.body.append(
          h('div.st-result' + (pass ? '.pass' : '.fail'), h('b', pass ? '✅ PASS' : '❌ NOT YET'), ` ${Math.round(score * 100)}% · ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} of ${P.mins}:00 · +${pass ? 40 : 10} XP`),
          critical.length ? h('div.st-fb.warn', h('b', 'Critical errors (a station is failed on these alone):'), h('ul', critical.map((c) => h('li', c)))) : null,
          h('div.st-marks', h('div', `Steps right first time: ${marks.steps.filter(Boolean).length}/${P.steps.length}`), h('div', `Equipment: ${Math.round(marks.eq * 100)}%`), V ? h('div', `Variation: ${marks.variation ? '✓' : '✗'}`) : null, h('div', `Rationale question: ${marks.viva ? '✓' : '✗'}`)),
          h('h3.st-h', 'The full procedure with its rationale'),
          h('ol.st-done.full', P.steps.map((x, i) => h(`li.${marks.steps[i] ? 'ok' : 'bad'}`, h('div', h('b', x.t), x.crit ? h('span.st-crit', ' critical') : null), h('div.small.st-why', `Why: ${x.r}`)))),
          P.variants.length ? h('div.st-vars', h('h3.st-h', 'Variations of this procedure'), h('ul', P.variants.map((x) => h('li', h('b', `${x.name}: `), x.change, x.eq.length ? h('span.small.mute', ` (extra: ${x.eq.join(', ')})`) : null)))) : null,
          h('p.small.mute', 'Practise again any time in the Procedure Practice Rooms (Skills Lab) or from the tablet.'));
        m.body.scrollTop = 0;
        foot(pass ? 'Continue' : 'Continue (practise this again later)', () => { settled = true; m.close(); resolve({ id: st.id, score, pass, critical }); });
        if (!mandatory) { const again = h('button.btn', { onclick: () => { settled = true; m.close(); runStation(store, st, { label }).then(resolve); } }, 'Try again'); m.foot.prepend(again); }
      };

      brief();
      if (!mandatory) { const prev = m.root; const obs = new MutationObserver(() => { if (!prev.isConnected) { if (settled) { obs.disconnect(); return; } settled = true; clearInterval(tick); obs.disconnect(); resolve({ id: st.id, score: 0, pass: false, critical: [], quit: true }); } }); obs.observe(document.getElementById('ui'), { childList: true }); }
    }
  });
}

/** The practice rooms: browse every station by category and run any of them. */
export async function practiceRooms(store) {
  const bank = await loadStations(); const T = stationState(store.state);
  const m = modal({ title: 'Procedure Practice Rooms', icon: '🧪', cls: 'wide' });
  const sum = stationSummary(store.state, bank.stations.length);
  const q = h('input.input', { placeholder: 'Search stations…', type: 'search' });
  const chips = h('div.chips'); let cat = null;
  const list = h('div.st-list');
  const draw = () => {
    list.innerHTML = ''; const t = q.value.toLowerCase();
    const hits = bank.stations.filter((s) => (!cat || s.proc.cat === cat) && `${s.proc.title} ${s.variant?.name || ''}`.toLowerCase().includes(t));
    for (const s of hits.slice(0, 200)) {
      const r = T.rec[s.id];
      list.append(h('button.st-row', { onclick: () => { m.close(); runStation(store, s, { label: 'Practice station' }).then(() => practiceRooms(store)); } },
        h('img', { src: pictureFor(s.proc.eq[0] || ''), alt: '' }), h('div', h('b', s.proc.title), h('div.small.mute', `${s.variant ? s.variant.name : 'Standard'} · ${s.proc.cat} · ${s.proc.mins} min`)), h('span.small', r ? (r.pass ? `✅ ${r.best}%` : `${r.best}%`) : '')));
    }
    if (hits.length > 200) list.append(h('div.small.mute', `Showing 200 of ${hits.length.toLocaleString()} — search to narrow.`));
  };
  const all = h('span.chip.on', { onclick: () => { cat = null; [...chips.children].forEach((x) => x.classList.remove('on')); all.classList.add('on'); draw(); } }, 'All');
  chips.append(all, ...bank.cats.map((c) => { const ch = h('span.chip', { onclick: () => { cat = c; [...chips.children].forEach((x) => x.classList.remove('on')); ch.classList.add('on'); draw(); } }, c); return ch; }));
  q.oninput = draw;
  m.body.append(h('p.small.mute', `${bank.stations.length.toLocaleString()} stations from ${bank.procs.length} procedures, each in its standard form and its real-world variations (different equipment, settings and patients), written to UK, Australian, US, Canadian and Nigerian practical-exam standards. Passed: ${sum.passed}/${sum.total}.`),
    h('div.row', { style: { gap: '8px' } }, q, h('button.btn.primary.small', { onclick: async () => { m.close(); const [s] = await pickStations(store.state, 1); runStation(store, s, { label: 'Random station' }).then(() => practiceRooms(store)); } }, '🎲 Random station')), chips, list);
  draw();
  return m;
}

