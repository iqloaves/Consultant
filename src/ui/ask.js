// Hold a word to look it up: press and hold any word in the game's text
// (a question, a care plan, a rationale, a toast) and a Google search for it
// opens in a panel over the game — the game keeps running underneath and
// nothing navigates away. The game's own definition, when it has one, sits
// above the results. ✕, Esc or a tap outside closes it.
import { h, overlays } from './dom.js';
import { findTerms } from '../data/glossary.js';

const HOLD_MS = 520;
let open = null;
try { localStorage.removeItem('bac_gemini_key'); } catch { /* nothing stored */ }

/** The word under a point, and the sentence it sits in. */
function wordAt(x, y) {
  let node, off;
  if (document.caretPositionFromPoint) { const p = document.caretPositionFromPoint(x, y); node = p?.offsetNode; off = p?.offset; }
  else if (document.caretRangeFromPoint) { const r = document.caretRangeFromPoint(x, y); node = r?.startContainer; off = r?.startOffset; }
  if (!node || node.nodeType !== 3) return null;
  const t = node.textContent; const W = /[\p{L}\p{N}\-’'₂]/u;
  // the finger is rarely exactly on a letter: step to the nearest one
  if (!W.test(t[off] || '') && !W.test(t[off - 1] || '')) { let k = 1; while (k < 4 && !W.test(t[off + k] || '') && !W.test(t[off - k - 1] || '')) k++; off = W.test(t[off + k] || '') ? off + k : off - k; }
  let a = off, b = off;
  while (a > 0 && W.test(t[a - 1])) a--;
  while (b < t.length && W.test(t[b])) b++;
  const word = t.slice(a, b).replace(/^[-’']+|[-’']+$/g, '');
  if (!word || word.length < 2 || /^\d+$/.test(word)) return null;
  const block = node.parentElement?.closest('p,li,div,button,label,span,td,dd') || node.parentElement;
  const full = (block?.textContent || t).replace(/\s+/g, ' ').trim();
  const i = Math.max(0, full.indexOf(word));
  const sentence = full.slice(Math.max(0, i - 160), i + word.length + 160);
  return { word, sentence };
}

/** Press-and-hold anywhere in the game's panels. */
export function initAsk() {
  let timer = 0, start = null, fired = false;
  const cancel = () => { clearTimeout(timer); timer = 0; start = null; };
  const fire = () => {
    clearTimeout(timer); timer = 0; const w = start && wordAt(start.x, start.y); start = null; if (!w) return;
    fired = true; navigator.vibrate?.(12);
    openAsk(w.word, w.sentence);
  };
  addEventListener('pointerdown', (e) => {
    if (e.button > 0 || open) return;
    const t = e.target;
    if (!t.closest?.('#ui, .toasts') || t.closest('input, textarea, select, canvas, .askpop, .joy, .joystick')) return;
    fired = false; start = { x: e.clientX, y: e.clientY, t: performance.now() };
    timer = setTimeout(fire, HOLD_MS);
  }, true);
  addEventListener('pointermove', (e) => { if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 10) cancel(); }, true);
  // a busy phone can run the timer late: a long enough hold still counts on release
  addEventListener('pointerup', () => { if (timer && start && performance.now() - start.t >= HOLD_MS) fire(); else cancel(); }, true);
  addEventListener('pointercancel', cancel, true);
  addEventListener('scroll', cancel, true);
  // the hold must not also press the button it was on
  addEventListener('click', (e) => { if (fired) { fired = false; e.preventDefault(); e.stopPropagation(); } }, true);
}

// ------------------------------------------------------------------ pop-up
/** Google's embeddable results page (igu=1 lets it show inside a frame). */
const googleUrl = (w) => `https://www.google.com/search?igu=1&hl=en&safe=active&q=${encodeURIComponent(w)}`;

export function openAsk(word) {
  if (open) open.close();
  const q = h('input.input.ask-q', { type: 'search', placeholder: 'Search Google…', enterkeyhint: 'search' }); q.value = word;
  const def = h('div.ask-defs');
  const frame = h('iframe.ask-frame', { title: 'Google search', referrerpolicy: 'no-referrer', sandbox: 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox' });
  const status = h('div.small.mute.ask-status');
  const out = h('a.small.ask-g', { target: '_blank', rel: 'noopener noreferrer' }, 'Open in browser ↗');
  const run = () => {
    const w = q.value.trim(); if (!w) return;
    out.href = `https://www.google.com/search?q=${encodeURIComponent(w)}`;
    def.innerHTML = ''; const g = findTerms(w, 1);
    if (g.length) def.append(...g.map(({ term, def: d }) => h('div.ask-def', h('b', `${term}: `), d)));
    if (!navigator.onLine) { frame.removeAttribute('src'); status.textContent = 'Google search needs the internet — you are offline.'; return; }
    status.textContent = '🔎 Searching Google…'; frame.onload = () => { status.textContent = ''; };
    frame.src = googleUrl(w);
  };
  const go = h('button.btn.primary.small', { onclick: run }, 'Search');
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } if (e.key !== 'Escape') e.stopPropagation(); });
  const close = () => closeFn();
  const box = h('div.askpop', h('div.ask-head', h('b', '🔎 Google'), h('span.grow'), out, h('button.x', { onclick: close, title: 'Close (Esc)' }, '×')),
    h('div.row.ask-row', q, go), def, status, frame);
  const root = h('div.ask-wrap', box);
  root.addEventListener('pointerdown', (e) => { if (e.target === root) close(); });
  const closeFn = overlays.push(root, { onClose: () => { open = null; } });
  open = { close: closeFn };
  run();
}
