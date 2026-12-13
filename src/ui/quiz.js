// Quiz runner overlay. Supports single best answer, select-all, ordering,
// numeric entry, unfolding case studies, ECG visuals, practice mode
// (instant rationale) and exam mode (timed, review at the end), plus
// computer-adaptive selection.
import { h, modal } from './dom.js';
import { DIFF, STYLES, scoreAnswer, nextAdaptive, updateTheta, getBank } from '../data/questions/bank.js';
import { drawStrip } from './ecg.js';
import { audio } from '../core/audio.js';
import { rngFor, shuffle } from '../data/questions/common.js';

const KEYS = 'ABCDEFGHIJ';

/**
 * opts: {title, icon, items?, adaptive?: {n, cats, seed, seen}, exam?: bool, secondsPerItem?, passMark?,
 *        numeric?: bool (numeric entry for num items), onAnswer(q, correct, partial) → xp, intro?: Node}
 * Resolves with {answered, correct, score (0–1), passed, results:[{q, correct, partial}]}
 */
export function runQuiz(opts) {
  return new Promise((resolve) => {
    const exam = !!opts.exam;
    const results = [];
    const total = opts.adaptive ? opts.adaptive.n : opts.items.length;
    const ad = opts.adaptive ? { theta: opts.adaptive.start || 2.2, asked: new Set() } : null;
    let summaryObj = null;
    let idx = 0; let current = null; let stopStrip = null; let timeLeft = (opts.secondsPerItem || 0) * total; let timerEl = null; let tick = null; let finished = false;
    const m = modal({ title: opts.title, icon: opts.icon, cls: 'wide', onClose: () => (summaryObj ? resolve(summaryObj) : finish(true)) });
    const prog = h('div.qprog'); for (let i = 0; i < total; i++) prog.append(h('i'));
    const head = m.box.querySelector('.modal-head'); head.insertBefore(h('div', { style: { flex: 1, display: 'flex', gap: '12px', alignItems: 'center', marginLeft: '12px' } }, prog), head.querySelector('.x'));
    if (opts.secondsPerItem) {
      timerEl = h('span.timer'); head.insertBefore(timerEl, head.querySelector('.x'));
      const upd = () => { const t = Math.max(0, timeLeft); timerEl.textContent = `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`; timerEl.classList.toggle('low', t < 60); };
      upd();
    }
    const startClock = () => { if (timerEl && !tick) tick = setInterval(() => { timeLeft--; timerEl.textContent = `${Math.floor(Math.max(0, timeLeft) / 60)}:${String(Math.floor(Math.max(0, timeLeft) % 60)).padStart(2, '0')}`; timerEl.classList.toggle('low', timeLeft < 60); if (timeLeft <= 0) { clearInterval(tick); finish(false); } }, 1000); };
    if (opts.intro) { m.body.append(opts.intro); m.foot.append(h('button.btn.primary.big', { onclick: () => { startClock(); next(); } }, 'Begin')); } else { startClock(); next(); }

    function setProg() {
      [...prog.children].forEach((el, i) => { el.className = i < results.length ? (exam ? 'cur' : results[i].correct ? 'ok' : 'no') : i === results.length ? 'cur' : ''; if (exam && i < results.length) el.className = 'ok'; });
    }
    function next() {
      if (stopStrip) { stopStrip(); stopStrip = null; }
      if (results.length >= total) return finish(false);
      if (ad) {
        current = nextAdaptive(ad, { cats: opts.adaptive.cats, seed: opts.adaptive.seed, seen: opts.adaptive.seen, types: opts.adaptive.types });
        if (!current) return finish(false);
        ad.asked.add(current.id);
      } else current = opts.items[idx++];
      if (!current) return finish(false);
      current = fresh(current);
      render(current);
      setProg();
    }

    // New option order every time a question is shown (answers can't be learnt by position)
    function fresh(q) {
      if (q.type === 'case') return { ...q, parts: q.parts.map(fresh) };
      if (q.type === 'order' || !Array.isArray(q.opts) || q.opts.length < 2) return q;
      const perm = shuffle(Math.random, q.opts.map((_, i) => i)); // perm[newPos] = oldIdx
      const inv = []; perm.forEach((old, pos) => { inv[old] = pos; });
      const out = { ...q, opts: perm.map((i) => q.opts[i]), why: q.why ? perm.map((i) => q.why[i]) : q.why };
      if (q.type === 'sata') out.ans = q.ans.map((i) => inv[i]).sort((a, b) => a - b);
      else if (Number.isInteger(q.ans)) out.ans = inv[q.ans];
      return out;
    }

    function render(q) {
      m.body.innerHTML = ''; m.foot.innerHTML = ''; m.body.scrollTop = 0;
      const meta = h('div.q-meta', h(`span.tag.d${q.d}`, DIFF[q.d].name), h('span.tag', q.cat), q.sub ? h('span.tag', q.sub) : null, q.style ? h('span.tag', STYLES[q.style]) : null, ad ? h('span.tag', `Ability ${ad.theta.toFixed(1)}`) : null);
      m.body.append(meta);
      if (q.type === 'case') return renderCase(q);
      renderItem(q, m.body, (res) => { record(q, res); });
    }

    function renderCase(q) {
      m.body.append(h('div.q-case', h('b', 'Case: '), q.stem));
      const partBox = h('div'); m.body.append(partBox);
      const partRes = []; let pi = 0;
      const step = () => {
        partBox.innerHTML = '';
        const p = q.parts[pi];
        partBox.append(h('div.small.mute', { style: { margin: '6px 0' } }, `Part ${pi + 1} of ${q.parts.length}`));
        renderItem({ ...p, d: q.d }, partBox, (res) => {
          partRes.push(res); pi++;
          if (pi < q.parts.length) step();
          else {
            const partial = partRes.reduce((a, r) => a + r.partial, 0) / partRes.length;
            record(q, { correct: partial >= 0.8, partial }, true);
          }
        }, true);
      };
      step();
    }

    /** Render one answerable item into box; call done({correct, partial}). */
    function renderItem(q, box, done, inCase = false) {
      if (q.visual?.kind === 'ecg') { const c = h('canvas.ecg-canvas'); box.append(c); requestAnimationFrame(() => { stopStrip = drawStrip(c, q.visual.rhythm, q.visual.hr, q.visual.seed + 1); }); }
      box.append(h('div.q-stem', q.stem));
      const optsBox = h('div.opts'); box.append(optsBox);
      let sel = q.type === 'sata' ? new Set() : null; let locked = false;
      const submitBtn = h('button.btn.primary', { disabled: true }, exam ? 'Submit answer' : 'Check answer');
      m.foot.innerHTML = ''; m.foot.append(h('span.small.mute.grow', keyHint(q)), submitBtn);
      let order = null; let numInput = null;
      if (q.type === 'num' && opts.numeric !== false) {
        numInput = h('input.input', { type: 'text', inputmode: 'decimal', placeholder: 'Enter value', autocomplete: 'off' });
        optsBox.append(h('div.numrow', numInput, h('b', q.unit || '')), h('div.small.mute', `Round to ${q.dp ? q.dp + ' decimal place' + (q.dp > 1 ? 's' : '') : 'a whole number'}.`));
        numInput.addEventListener('input', () => { submitBtn.disabled = !numInput.value.trim(); });
        numInput.addEventListener('keydown', (e) => { if (e.key === 'Enter' && numInput.value.trim()) { e.stopPropagation(); submit(); } });
        setTimeout(() => numInput.focus(), 50);
      } else if (q.type === 'order') {
        order = shuffle(rngFor(q.id + '#ord'), q.opts.map((_, i) => i));
        if (order.every((v, i) => v === i)) order.reverse();
        const list = h('div.opts.order-list'); optsBox.replaceWith(list);
        const draw = () => {
          list.innerHTML = '';
          order.forEach((oi, pos) => {
            const el = h('div.opt', h('span.key', pos + 1), q.opts[oi], h('span.mv', h('button', { onclick: () => mv(pos, -1), disabled: locked || pos === 0 }, '↑'), h('button', { onclick: () => mv(pos, 1), disabled: locked || pos === order.length - 1 }, '↓')));
            if (locked) el.classList.add(order[pos] === q.ans[pos] ? 'ok' : 'no', 'locked');
            list.append(el);
          });
        };
        const mv = (pos, d) => { const j = pos + d; [order[pos], order[j]] = [order[j], order[pos]]; draw(); };
        submitBtn.disabled = false; draw(); optsBox._draw = draw;
        optsBox._list = list;
      } else {
        q.opts.forEach((o, i) => {
          const el = h('button.opt', h('span.key', KEYS[i]), h('span', o));
          el.addEventListener('click', () => choose(i));
          optsBox.append(el);
        });
      }
      function choose(i) {
        if (locked) return;
        audio.click();
        if (q.type === 'sata') { sel.has(i) ? sel.delete(i) : sel.add(i); }
        else sel = i;
        [...optsBox.children].forEach((el, j) => el.classList.toggle('sel', q.type === 'sata' ? sel.has(j) : sel === j));
        submitBtn.disabled = q.type === 'sata' ? sel.size === 0 : sel == null;
        if (q.type !== 'sata' && exam && !inCase) { /* allow change; submit via button */ }
      }
      const keyH = (e) => {
        if (locked || document.activeElement === numInput) return;
        const k = e.key.toUpperCase(); const i = KEYS.indexOf(k); const n = parseInt(e.key, 10);
        if (q.type !== 'order' && !numInput) { if (i >= 0 && i < q.opts.length) choose(i); else if (n >= 1 && n <= q.opts.length) choose(n - 1); }
        if (e.key === 'Enter' && !submitBtn.disabled) { e.preventDefault(); submit(); }
      };
      addEventListener('keydown', keyH);
      submitBtn.onclick = submit;
      function submit() {
        if (locked) return; locked = true; removeEventListener('keydown', keyH);
        let resp;
        if (numInput) resp = numInput.value; else if (q.type === 'order') resp = order; else if (q.type === 'sata') resp = [...sel]; else resp = q.type === 'num' ? { idx: sel } : sel;
        const res = scoreAnswer(q, resp);
        if (!exam || inCase) reveal(res, resp);
        res.correct ? audio.correct() : audio.wrong();
        const after = () => done(res);
        if (exam && !inCase) { after(); return; }
        m.foot.innerHTML = '';
        const nextBtn = h('button.btn.primary', { onclick: () => { removeEventListener('keydown', nk); after(); } }, inCase ? 'Continue' : results.length + 1 >= total ? 'Finish' : 'Next question →');
        const nk = (e) => { if (e.key === 'Enter') { e.preventDefault(); removeEventListener('keydown', nk); after(); } };
        setTimeout(() => addEventListener('keydown', nk), 60);
        m.foot.append(h('span.grow'), nextBtn);
      }
      function reveal(res, resp) {
        if (q.type === 'order') { optsBox._draw?.(); }
        else if (numInput) { numInput.disabled = true; numInput.style.borderColor = res.correct ? 'var(--good)' : 'var(--bad)'; optsBox.append(h('div', { style: { marginTop: '8px', fontWeight: 700 } }, `Correct answer: ${q.opts[q.ans]}`)); }
        else {
          [...optsBox.children].forEach((el, j) => {
            el.classList.add('locked');
            const isAns = Array.isArray(q.ans) ? q.ans.includes(j) : q.ans === j;
            const picked = Array.isArray(resp) ? resp.includes(j) : (resp?.idx ?? resp) === j;
            if (isAns && picked) el.classList.add('ok'); else if (picked) el.classList.add('no'); else if (isAns) el.classList.add('ok', 'missed');
            const why = q.why?.[j];
            if (why && (picked || isAns)) el.append(h('span.why', why));
          });
        }
        const ordText = q.type === 'order' ? h('ol', { style: { margin: '8px 0 0', paddingLeft: '18px' } }, q.opts.map((o) => h('li', o))) : null;
        box.append(h(`div.rationale${res.correct ? '' : '.bad'}`, h('b', res.correct ? '✓ Correct' : res.partial > 0 ? `Partially correct (${Math.round(res.partial * 100)}%)` : '✗ Not quite'), q.rat, ordText));
        setTimeout(() => box.lastChild.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 30);
      }
    }
    function keyHint(q) {
      if (q.type === 'sata') return 'Select every correct option, then check.';
      if (q.type === 'order') return 'Arrange in the correct sequence (top = first).';
      if (q.type === 'num') return 'Enter the value. Enter ↵ to submit.';
      return 'Keys A–E or 1–5 · Enter ↵ to submit';
    }
    function record(q, res, isCase = false) {
      const xp = opts.onAnswer?.(q, res.correct, res.partial) || 0;
      results.push({ q, correct: res.correct, partial: res.partial, xp });
      if (ad) updateTheta(ad, q.d, res.correct);
      setProg();
      next();
    }
    function finish(aborted) {
      if (finished) return; finished = true;
      if (tick) clearInterval(tick); if (stopStrip) stopStrip();
      const answered = results.length; const correct = results.filter((r) => r.correct).length;
      const score = total ? results.reduce((a, r) => a + (r.correct ? 1 : 0), 0) / total : 0;
      const passed = opts.passMark != null ? score >= opts.passMark && answered >= total * 0.9 && (opts.passTheta == null || (ad && ad.theta >= opts.passTheta)) : null;
      const summary = { answered, correct, score, passed, results, aborted, theta: ad?.theta };
      if (aborted) { resolve(summary); return; }
      summaryObj = summary;
      showSummary(summary);
    }
    function showSummary(s) {
      m.body.innerHTML = ''; m.foot.innerHTML = '';
      const byD = [1, 2, 3, 4].map((d) => { const r = s.results.filter((x) => x.q.d === d); return [r.length, r.filter((x) => x.correct).length]; });
      m.body.append(
        h('h3', { style: { fontSize: '22px' } }, s.passed == null ? 'Session complete' : s.passed ? '🎉 Passed' : 'Not passed this time'),
        h('div.summary-grid', h('div.card', h('b', `${Math.round(s.score * 100)}%`), h('span.mute.small', 'Score')), h('div.card', h('b', `${s.correct}/${s.answered}`), h('span.mute.small', 'Correct')),
          h('div.card', h('b', s.results.reduce((a, r) => a + (r.xp || 0), 0)), h('span.mute.small', 'XP earned')), h('div.card', h('b', s.theta ? s.theta.toFixed(2) : byD.filter((x) => x[0]).length), h('span.mute.small', s.theta ? 'Final ability (1–4)' : 'Difficulty tiers met'))),
        h('div.row.wrap', { style: { margin: '8px 0 14px' } }, [1, 2, 3, 4].map((d) => h(`span.tag.d${d}`, `${DIFF[d].name}: ${byD[d - 1][1]}/${byD[d - 1][0]}`))),
        opts.passMark != null ? h('p.mute', `Pass mark ${Math.round(opts.passMark * 100)}%${opts.passTheta != null ? ` and final ability ≥ ${opts.passTheta.toFixed(2)}` : ''}. ${s.passed ? 'Your result has been recorded.' : 'Review the rationales below, keep practising, and retake when ready.'}`) : null,
        h('h4', { style: { margin: '10px 0' } }, 'Review'),
        h('div.col', s.results.map((r, i) => h('details.card', { style: { padding: '10px 14px' } }, h('summary', { style: { cursor: 'pointer', fontSize: '14px' } }, `${r.correct ? '✅' : '❌'} ${i + 1}. ${r.q.stem.slice(0, 140)}${r.q.stem.length > 140 ? '…' : ''}`),
          r.q.type === 'case' ? r.q.parts.map((p) => h('div.small', { style: { marginTop: '6px' } }, h('b', p.stem), h('div.mute', 'Answer: ' + (Array.isArray(p.ans) ? p.ans.map((a) => p.opts[a]).join('; ') : p.opts[p.ans])))) :
            h('div.small', { style: { marginTop: '8px', lineHeight: 1.55 } }, h('div', h('b', 'Answer: '), Array.isArray(r.q.ans) ? (r.q.type === 'order' ? r.q.opts.join(' → ') : r.q.ans.map((a) => r.q.opts[a]).join('; ')) : r.q.opts[r.q.ans]), h('div.mute', r.q.rat))))),
      );
      m.foot.append(h('button.btn.primary', { onclick: () => { m.close(); } }, 'Done'));
      opts.onFinish?.(s);
    }
  });
}

/** Look up items for a list of ids */
export const itemsById = (ids) => { const { byId } = getBank(); return ids.map((id) => byId.get(id)).filter(Boolean); };
