// Hold a word to look it up: press and hold any word in the game's text
// (a question, a care plan, a rationale, a toast) and a Google search for it
// opens in a panel over the game — the game keeps running underneath and
// nothing navigates away. Results are drawn by the game (no consent pages). The game's own definition, when it has one, sits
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
// Google inside a frame shows its cookie-consent page on every visit: a frame
// from another site gets no cookies, and the browser does not let a page click
// inside another site's frame. So results come straight from open reference
// sources with no consent wall (Wiktionary for the meaning, Wikipedia for the
// articles) and are drawn by the game itself. Google is one tap away.
const googleUrl = (w) => `https://www.google.com/search?igu=1&hl=en&safe=active&q=${encodeURIComponent(w)}`;
const WIKI = 'https://en.wikipedia.org';
const WIKT = 'https://en.wiktionary.org';
const plain = (html) => { const d = new DOMParser().parseFromString(`<body>${html || ''}</body>`, 'text/html'); return (d.body.textContent || '').replace(/\s+/g, ' ').trim(); };
const getJSON = async (url, signal) => { const r = await fetch(url, { signal, headers: { Accept: 'application/json' } }); if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); };

async function meaning(w, signal) {
  const d = await getJSON(`${WIKT}/api/rest_v1/page/definition/${encodeURIComponent(w.toLowerCase())}`, signal).catch(() => null);
  const en = d?.en || []; const out = [];
  for (const sense of en) for (const x of sense.definitions || []) { const t = plain(x.definition); if (t && out.length < 3) out.push([sense.partOfSpeech, t]); }
  return out;
}
async function articles(w, signal) {
  const d = await getJSON(`${WIKI}/w/api.php?action=query&list=search&srlimit=6&srprop=snippet&format=json&origin=*&srsearch=${encodeURIComponent(w)}`, signal);
  return (d?.query?.search || []).map((x) => ({ title: x.title, snippet: plain(x.snippet) }));
}
const summary = (title, signal) => getJSON(`${WIKI}/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`, signal);

function articleCard(a, signal, open = false) {
  const body = h('div.ask-art-body');
  const head = h('button.ask-art-head', h('b', a.title), h('span.small.mute', a.snippet ? ` — ${a.snippet.replace(/[.…\s]+$/, '')}…` : ''));
  const card = h('div.ask-art', head, body);
  let loaded = false;
  const load = async () => {
    card.classList.toggle('open'); if (loaded) return; loaded = true;
    body.append(h('div.small.mute', 'Loading…'));
    try {
      const s = await summary(a.title, signal); body.innerHTML = '';
      const img = s.thumbnail?.source && /^https:\/\/upload\.wikimedia\.org\//.test(s.thumbnail.source) ? h('img.ask-img', { src: s.thumbnail.source, alt: s.title || a.title, loading: 'lazy', referrerpolicy: 'no-referrer' }) : null;
      body.append(h('div.ask-sum', img, h('p', s.extract || a.snippet || 'No summary.')), h('a.small.ask-g', { href: s.content_urls?.desktop?.page || `${WIKI}/wiki/${encodeURIComponent(a.title)}`, target: '_blank', rel: 'noopener noreferrer' }, 'Read the full article ↗'));
    } catch { body.innerHTML = ''; body.append(h('div.small.mute', 'Could not load this article.')); }
  };
  head.onclick = load; if (open) load();
  return card;
}

export function openAsk(word) {
  if (open) open.close();
  const q = h('input.input.ask-q', { type: 'search', placeholder: 'Look up a word or topic…', enterkeyhint: 'search' }); q.value = word;
  const def = h('div.ask-defs');
  const results = h('div.ask-results');
  const frame = h('iframe.ask-frame', { title: 'Google search', referrerpolicy: 'no-referrer', sandbox: 'allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox' });
  const status = h('div.small.mute.ask-status');
  const out = h('a.small.ask-g', { target: '_blank', rel: 'noopener noreferrer' }, 'Google ↗');
  let mode = 'quick', ctrl = null;
  const tabQ = h('span.chip.on', { onclick: () => setMode('quick') }, 'Quick results');
  const tabG = h('span.chip', { onclick: () => setMode('google') }, 'Google (may ask for consent)');
  const setMode = (m) => { mode = m; tabQ.classList.toggle('on', m === 'quick'); tabG.classList.toggle('on', m === 'google'); results.style.display = m === 'quick' ? '' : 'none'; frame.style.display = m === 'google' ? '' : 'none'; run(); };
  const run = async () => {
    const w = q.value.trim(); if (!w) return;
    out.href = `https://www.google.com/search?q=${encodeURIComponent(w)}`;
    def.innerHTML = ''; const g = findTerms(w, 1);
    if (g.length) def.append(...g.map(({ term, def: d }) => h('div.ask-def', h('b', `${term}: `), d)));
    if (!navigator.onLine) { frame.removeAttribute('src'); results.innerHTML = ''; status.textContent = 'Looking things up needs the internet — you are offline.'; return; }
    if (mode === 'google') { status.textContent = '🔎 Searching Google…'; frame.onload = () => { status.textContent = ''; }; frame.src = googleUrl(w); return; }
    ctrl?.abort(); ctrl = new AbortController(); const { signal } = ctrl;
    results.innerHTML = ''; status.textContent = '🔎 Looking it up…';
    const [m, a] = await Promise.allSettled([meaning(w, signal), articles(w, signal)]);
    if (signal.aborted) return;
    status.textContent = '';
    const senses = m.status === 'fulfilled' ? m.value : [];
    if (senses.length) results.append(h('div.ask-mean', h('div.small.mute', 'Meaning'), ...senses.map(([pos, t]) => h('div', h('i.small.mute', `${pos} `), t))));
    const arts = a.status === 'fulfilled' ? a.value : [];
    if (arts.length) { results.append(h('div.small.mute', { style: { marginTop: '6px' } }, 'Articles (tap to read here)')); arts.forEach((x, i) => results.append(articleCard(x, signal, i === 0))); }
    if (!senses.length && !arts.length) status.textContent = a.status === 'rejected' ? 'Could not reach the reference sources. Try Google ↗.' : 'Nothing found. Try another word or Google ↗.';
  };
  const go = h('button.btn.primary.small', { onclick: run }, 'Search');
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); run(); } if (e.key !== 'Escape') e.stopPropagation(); });
  const close = () => closeFn();
  frame.style.display = 'none';
  const box = h('div.askpop', h('div.ask-head', h('b', '🔎 Look it up'), h('span.grow'), out, h('button.x', { onclick: close, title: 'Close (Esc)' }, '×')),
    h('div.row.ask-row', q, go), h('div.chips.ask-tabs', tabQ, tabG), def, status, results, frame);
  const root = h('div.ask-wrap', box);
  root.addEventListener('pointerdown', (e) => { if (e.target === root) close(); });
  const closeFn = overlays.push(root, { onClose: () => { ctrl?.abort(); open = null; } });
  open = { close: closeFn };
  run();
}
