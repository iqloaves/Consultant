// Ordering widget for procedure steps and "put in order" questions.
// No arrows: the steps sit as cards in a tray. TAP a card and it drops into
// the next numbered slot of your sequence; tap a placed card to send it back.
// Or DRAG any card (from the tray or the sequence) and drop it on the slot
// where it belongs. Works with mouse, touch and pen, and in forced landscape.
import { h } from './dom.js';
import { pointXY, isForced } from '../core/viewport.js';

// the nearest scrollable ancestor, and its top/bottom in game coordinates
const scroller = (el) => { for (let e = el.parentElement; e; e = e.parentElement) { const cs = getComputedStyle(e); if (/(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 2) return e; } return null; };
const gameTB = (r) => (isForced() ? [innerWidth - r.right, innerWidth - r.left] : [r.top, r.bottom]);

export function orderer(labels, initialOrder, { onChange = () => {}, sound = () => {} } = {}) {
  const n = labels.length;
  let seq = [];                       // item indexes placed so far, in order
  let tray = initialOrder.slice();    // remaining items, in shuffled order
  let locked = false; let result = null;
  const hint = h('div.ord-hint');
  const seqBox = h('div.ord-seq');
  const trayBox = h('div.ord-tray');
  const reset = h('button.btn.small', { onclick: () => { if (locked) return; tray = [...seq, ...tray]; seq = []; changed(); } }, '↺ Start again');
  // two columns side by side (sequence | steps to place) so both stay in view while dragging
  const trayCol = h('div.ord-col', h('div.ord-label.tray-l', 'Steps to place — tap or drag'), trayBox);
  const el = h('div.orderer', hint, h('div.ord-cols', h('div.ord-col', h('div.ord-label', 'Your sequence'), seqBox), trayCol), h('div.row', { style: { marginTop: '8px' } }, reset));
  const full = () => [...seq, ...tray];
  const changed = () => { sound(); onChange(full()); draw(); };

  function card(oi, where, pos) {
    const c = h(`div.ord-card${where === 'seq' ? '.placed' : ''}`, { 'data-oi': oi },
      where === 'seq' ? h('span.num', pos + 1) : h('span.grip', '⠿'), h('span.ord-txt', labels[oi]));
    if (locked && result && where === 'seq') c.classList.add(result(oi, pos) ? 'ok' : 'no');
    if (!locked) attach(c, oi, where);
    return c;
  }
  function draw() {
    seqBox.innerHTML = ''; trayBox.innerHTML = '';
    seq.forEach((oi, pos) => seqBox.append(card(oi, 'seq', pos)));
    if (!locked) for (let k = seq.length; k < n; k++) seqBox.append(h(`div.ord-slot${k === seq.length ? '.next' : ''}`, { 'data-slot': k }, h('span.num', k + 1), k === seq.length ? h('span.mute', seq.length ? 'tap or drop the next step here' : 'tap or drop the FIRST step here') : null));
    tray.forEach((oi) => trayBox.append(card(oi, 'tray')));
    trayCol.classList.toggle('empty', !tray.length);
    hint.textContent = locked ? '' : !tray.length ? '✔ All steps placed — check your sequence, then confirm. Tap a step to take it out.' : seq.length ? `Step ${seq.length + 1} of ${n}: tap the next step, or drag it into place.` : 'Tap the steps in the order you would do them — or drag them into the numbered slots.';
  }
  // place item oi at sequence position k (removing it from wherever it was)
  function placeAt(oi, k) {
    seq = seq.filter((x) => x !== oi); tray = tray.filter((x) => x !== oi);
    k = Math.max(0, Math.min(seq.length, k)); seq.splice(k, 0, oi); changed();
  }
  function unplace(oi) { seq = seq.filter((x) => x !== oi); tray = [oi, ...tray.filter((x) => x !== oi)]; changed(); }

  function attach(c, oi, where) {
    let start = null, id = null, dragging = false, over = null;
    c.addEventListener('pointerdown', (e) => { if (e.button > 0) return; id = e.pointerId; start = pointXY(e); dragging = false; c.setPointerCapture?.(id); });
    c.addEventListener('pointermove', (e) => {
      if (e.pointerId !== id) return;
      const p = pointXY(e); const dx = p.x - start.x, dy = p.y - start.y;
      if (!dragging && Math.hypot(dx, dy) > 8) { dragging = true; c.classList.add('dragging'); el.classList.add('is-dragging'); }
      if (!dragging) return;
      e.preventDefault();
      // auto-scroll when the card nears the top or bottom edge of a scrolling panel
      const sc = scroller(el);
      if (sc) { const [top, bot] = gameTB(sc.getBoundingClientRect()); const v = p.y < top + 26 ? -9 : p.y > bot - 26 ? 9 : 0; if (v) { const before = sc.scrollTop; sc.scrollTop += v; start.y -= sc.scrollTop - before; } }
      const ddy = p.y - start.y;
      c.style.transform = `translate(${dx}px, ${ddy}px) scale(1.03)`;
      const t = targetAt(e); if (over !== t) { over?.classList.remove('drop-here'); over = t; over?.classList.add('drop-here'); }
    });
    const end = (e) => {
      if (e.pointerId !== id) return; id = null;
      over?.classList.remove('drop-here'); el.classList.remove('is-dragging');
      if (dragging) {
        const t = targetAt(e); c.style.transform = ''; c.classList.remove('dragging'); over = null;
        if (!t) return draw();
        if (t === trayBox || t.closest?.('.ord-tray')) return where === 'seq' ? unplace(oi) : draw();
        if (t.dataset.slot != null) return placeAt(oi, +t.dataset.slot);
        if (t.dataset.oi != null && t.classList.contains('placed')) return placeAt(oi, seq.indexOf(+t.dataset.oi));
        return draw();
      }
      // tap
      if (where === 'tray') placeAt(oi, seq.length); else unplace(oi);
    };
    c.addEventListener('pointerup', end);
    c.addEventListener('pointercancel', (e) => { if (e.pointerId === id) { id = null; c.style.transform = ''; c.classList.remove('dragging'); el.classList.remove('is-dragging'); draw(); } });
  }
  // the card under the pointer (works in rotated layouts: hit-testing uses screen coordinates)
  function targetAt(e) {
    const hit = document.elementsFromPoint(e.clientX, e.clientY).find((x) => !x.classList.contains('dragging') && el.contains(x) && x.closest('.ord-slot, .ord-card, .ord-tray, .ord-seq'));
    if (!hit) return null;
    const t = hit.closest('.ord-slot, .ord-card.placed, .ord-tray');
    if (t) return t;
    if (hit.closest('.ord-seq')) return seqBox.querySelector('.ord-slot.next') || seqBox.lastElementChild;
    return null;
  }
  draw();
  return {
    el,
    get order() { return full(); },
    get complete() { return !tray.length; },
    /** show results; isRight(itemIndex, position) */
    lock(isRight) { locked = true; result = isRight; seq = full(); tray = []; reset.remove(); draw(); },
  };
}
