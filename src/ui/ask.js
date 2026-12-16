// Hold a word to look it up: press and hold any word in the game's text
// (a question, a care plan, a rationale, a toast) and a small pop-up opens
// over the game with the game's own definition, a short encyclopaedia
// summary and pictures of the term. ✕, Esc or a tap outside closes it.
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
export function openAsk(word) {
  if (open) open.close();
  const q = h('input.input.ask-q', { type: 'text', placeholder: 'Type a word to look up…' }); q.value = word;
  const answer = h('div.ask-ans'); const pics = h('div.ask-pics');
  const google = h('a.small.ask-g', { target: '_blank', rel: 'noopener noreferrer' }, 'Open in Google ↗');
  const run = () => { const w = q.value.trim(); if (!w) return; google.href = `https://www.google.com/search?q=${encodeURIComponent(w)}`; lookup(w, answer); pictures(w, pics); };
  const go = h('button.btn.primary.small', { onclick: run }, 'Look up 🔎');
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } e.stopPropagation(); });
  const close = () => closeFn();
  const box = h('div.askpop', h('div.ask-head', h('b', '🔎 Look it up'), h('span.grow'), h('button.x', { onclick: close, title: 'Close (Esc)' }, '×')),
    h('div.row.ask-row', q, go), answer, pics, h('div.row', h('span.small.mute.grow', 'For learning only — check against your course and local protocols.'), google));
  const root = h('div.ask-wrap', box);
  root.addEventListener('pointerdown', (e) => { if (e.target === root) close(); });
  const closeFn = overlays.push(root, { onClose: () => { open = null; } });
  open = { close: closeFn };
  run();
}

// ---------------------------------------------------------------- answers
/** The game's own glossary, then a short encyclopaedia summary. */
async function lookup(word, answer) {
  answer.innerHTML = '';
  const g = findTerms(word, 2);
  if (g.length) answer.append(...g.map(({ term, def }) => h('div.ask-def', h('b', `${term}: `), def)));
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(word.replace(/\s+/g, '_'))}`);
    if (r.ok) { const j = await r.json(); if (j.extract && j.type !== 'disambiguation') answer.append(h('div.ask-def', h('b', `${j.title}: `), j.extract.split(/(?<=\.)\s/).slice(0, 3).join(' '), h('div.small.mute', 'Source: Wikipedia'))); }
  } catch { /* offline */ }
  if (!answer.children.length) answer.append(h('div.small.mute', 'No short definition found for that word — try another word, or open it in Google.'));
}

/** Pictures of the term. */
async function pictures(word, pics) {
  pics.innerHTML = ''; pics.append(h('div.small.mute', '🖼️ Finding pictures…'));
  try {
    const u = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(`${word} filetype:bitmap`)}&gsrnamespace=6&gsrlimit=8&prop=imageinfo&iiprop=url&iiurlwidth=260&format=json&origin=*`;
    const j = await (await fetch(u)).json();
    const list = Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index).map((p) => p.imageinfo?.[0]).filter((x) => x?.thumburl);
    pics.innerHTML = '';
    if (!list.length) return pics.append(h('div.small.mute', 'No pictures found for that word.'));
    pics.append(...list.map((x) => h('img', { src: x.thumburl, alt: word, loading: 'lazy', onclick: (e) => e.target.classList.toggle('big') })), h('div.small.mute', 'Pictures: Wikimedia Commons · tap to enlarge'));
  } catch { pics.innerHTML = ''; pics.append(h('div.small.mute', 'Pictures need the internet.')); }
}
