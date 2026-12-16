// Hold a word to ask about it: press and hold any word in the game's text
// (a question, a care plan, a rationale, a toast) and a small pop-up opens
// over the game. It answers with Google's Gemini (free, with the player's own
// key from Google AI Studio, kept only on this device), can look at a photo
// you add, and shows pictures of the term. ✕, Esc or a tap outside closes it.
import { h, overlays, toast } from './dom.js';
import { findTerms } from '../data/glossary.js';

const KEY = 'bac_gemini_key';
const MODELS = ['gemini-flash-latest', 'gemini-2.5-flash', 'gemini-2.0-flash'];
const IMAGE_MODELS = ['gemini-2.5-flash-image', 'gemini-2.0-flash-preview-image-generation'];
const API = 'https://generativelanguage.googleapis.com/v1beta/models/';
const HOLD_MS = 520;
let getContext = () => '';
let open = null;

const store = { get: () => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } }, set: (v) => { try { v ? localStorage.setItem(KEY, v) : localStorage.removeItem(KEY); } catch { /* private mode */ } } };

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

/** Press-and-hold anywhere in the game's panels. getCtx() names what is on
 *  screen (e.g. the patient's condition) to make answers relevant. */
export function initAsk(getCtx) {
  if (getCtx) getContext = getCtx;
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
export function openAsk(word, sentence = '') {
  if (open) open.close();
  const q = h('textarea.input.ask-q', { rows: 2, placeholder: 'Ask anything about it…' }); q.value = word;
  const answer = h('div.ask-ans'); const pics = h('div.ask-pics');
  const thumb = h('div.ask-thumb'); let image = null; // { mime, data }
  const file = h('input', { type: 'file', accept: 'image/*', style: { display: 'none' } });
  file.onchange = async () => {
    const f = file.files?.[0]; if (!f) return;
    image = await shrink(f); thumb.innerHTML = '';
    thumb.append(h('img', { src: `data:${image.mime};base64,${image.data}`, alt: 'Your photo' }), h('button.x', { title: 'Remove photo', onclick: () => { image = null; thumb.innerHTML = ''; file.value = ''; } }, '×'));
  };
  const keyBox = h('div.ask-key');
  const run = (mode) => ask(mode, q.value.trim(), sentence, image, answer, pics, keyBox);
  const chips = h('div.chips.ask-chips',
    h('span.chip', { onclick: () => run('simple') }, '🧠 Explain simply'),
    h('span.chip', { onclick: () => run('nursing') }, '🩺 Nursing care'),
    h('span.chip', { onclick: () => run('pics') }, '🖼️ Pictures'),
    h('span.chip', { onclick: () => run('draw') }, '🎨 Draw a diagram'),
    h('span.chip', { onclick: () => file.click() }, '📷 Add a photo'));
  const go = h('button.btn.primary.small', { onclick: () => run('ask') }, 'Ask ✨');
  q.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); run('ask'); } e.stopPropagation(); });
  const google = h('a.small.ask-g', { href: `https://www.google.com/search?q=${encodeURIComponent(word)}`, target: '_blank', rel: 'noopener noreferrer' }, 'Open in Google ↗');
  const close = () => closeFn();
  const box = h('div.askpop', h('div.ask-head', h('b', '✨ Ask Gemini'), h('span.grow'), h('button.x', { onclick: close, title: 'Close (Esc)' }, '×')),
    h('div.row.ask-row', q, go), thumb, chips, file, keyBox, answer, pics, h('div.row', h('span.small.mute.grow', 'For learning only — check answers against your course and local protocols.'), google));
  const root = h('div.ask-wrap', box);
  root.addEventListener('pointerdown', (e) => { if (e.target === root) close(); });
  q.addEventListener('input', () => { google.href = `https://www.google.com/search?q=${encodeURIComponent(q.value.trim() || word)}`; });
  const closeFn = overlays.push(root, { onClose: () => { open = null; } });
  open = { close: closeFn };
  setTimeout(() => q.focus({ preventScroll: true }), 40);
  run('simple'); // no key yet: the game's own definition, pictures, and how to turn Gemini on
}

// ---------------------------------------------------------------- answers
async function ask(mode, text, sentence, image, answer, pics, keyBox) {
  if (!text && !image) return;
  const word = text || 'this picture';
  if (mode === 'pics') { answer.innerHTML = ''; offline(word, answer); return pictures(word, pics); }
  const key = store.get();
  if (!key) { offline(word, answer); keySetup(keyBox, () => ask(mode, text, sentence, image, answer, pics, keyBox)); if (!pics.children.length) pictures(word, pics); return; }
  keyBox.innerHTML = '';
  answer.innerHTML = ''; answer.append(h('div.small.mute', '⏳ Asking Gemini…'));
  const ctx = getContext();
  const prompt = mode === 'draw'
    ? `Draw a clear, labelled, textbook-style educational diagram that explains "${word}" for a nursing student. Plain white background, simple shapes, readable labels.`
    : `${mode === 'simple' ? `Explain "${word}" in simple words for a nursing student: what it means, why it matters, one memory tip.`
      : mode === 'nursing' ? `What should a nurse know and do about "${word}"? Key assessments, actions, cautions and patient teaching.`
      : text}${image ? ' (Use the attached photo.)' : ''}${sentence ? `\nIt appeared in this text: "${sentence}"` : ''}${ctx ? `\nWhat is on screen: ${ctx}` : ''}`;
  try {
    if (mode === 'draw') {
      const res = await gemini(IMAGE_MODELS, key, prompt, image, true);
      answer.innerHTML = '';
      if (res.images.length) answer.append(...res.images.map((src) => h('img.ask-draw', { src, alt: `Diagram: ${word}` })));
      if (res.text) answer.append(render(res.text));
      if (!res.images.length) { answer.append(h('div.small.mute', 'Gemini did not draw a picture this time (drawing may not be included with your free key). Here are pictures instead.')); pictures(word, pics); }
      return;
    }
    const res = await gemini(MODELS, key, prompt, image, false);
    answer.innerHTML = ''; answer.append(render(res.text || 'No answer came back — try asking another way.'));
  } catch (e) {
    answer.innerHTML = '';
    if (e.status === 400 || e.status === 401 || e.status === 403) { answer.append(h('div.small', { style: { color: '#ffb3bf' } }, 'Google did not accept the key. Check it and paste it again.')); store.set(''); keySetup(keyBox, () => ask(mode, text, sentence, image, answer, pics, keyBox)); }
    else if (e.status === 429) answer.append(h('div.small', { style: { color: '#ffd479' } }, 'The free Gemini limit is reached for now — try again in a minute. Meanwhile:'));
    else answer.append(h('div.small', { style: { color: '#ffd479' } }, navigator.onLine === false ? 'You are offline — Gemini needs the internet. Meanwhile:' : 'Gemini could not be reached just now. Meanwhile:'));
    offline(word, answer, true);
  }
}

/** One request to Gemini; tries the next model name if one is not offered. */
async function gemini(models, key, prompt, image, wantImage) {
  const parts = [{ text: prompt }]; if (image) parts.push({ inline_data: { mime_type: image.mime, data: image.data } });
  const body = { contents: [{ role: 'user', parts }],
    systemInstruction: { parts: [{ text: 'You are a friendly clinical tutor inside a nursing education game. Be accurate and brief (under 160 words unless asked for more). Use simple words, short bullet points where helpful, and bold the key terms with **. Never give personal medical advice; this is for learning.' }] },
    generationConfig: wantImage ? { responseModalities: ['TEXT', 'IMAGE'] } : { temperature: 0.4, maxOutputTokens: 700 } };
  let last;
  for (const m of models) {
    const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 30000);
    let res;
    try { res = await fetch(`${API}${m}:generateContent`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body), signal: ctl.signal }); }
    finally { clearTimeout(to); }
    if (res.status === 404 || (wantImage && res.status === 400)) { last = Object.assign(new Error('model'), { status: res.status }); continue; }
    if (!res.ok) throw Object.assign(new Error('gemini'), { status: res.status });
    const j = await res.json(); const ps = j.candidates?.[0]?.content?.parts || [];
    return { text: ps.map((p) => p.text).filter(Boolean).join('\n').trim(), images: ps.filter((p) => p.inlineData || p.inline_data).map((p) => { const d = p.inlineData || p.inline_data; return `data:${d.mimeType || d.mime_type};base64,${d.data}`; }) };
  }
  throw last || new Error('no model');
}

/** Without Gemini: the game's own glossary, then a short encyclopaedia summary. */
async function offline(word, answer, append = false) {
  if (!append) answer.innerHTML = '';
  const g = findTerms(word, 2);
  if (g.length) answer.append(...g.map(({ term, def }) => h('div.ask-def', h('b', `${term}: `), def)));
  try {
    const r = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(word.replace(/\s+/g, '_'))}`);
    if (r.ok) { const j = await r.json(); if (j.extract && j.type !== 'disambiguation') answer.append(h('div.ask-def', h('b', `${j.title}: `), j.extract.split(/(?<=\.)\s/).slice(0, 3).join(' '), h('div.small.mute', 'Source: Wikipedia'))); }
  } catch { /* offline */ }
  if (!answer.children.length) answer.append(h('div.small.mute', 'No short definition found here — add your free Gemini key for a full explanation.'));
}

/** Pictures of the term (free, no key needed). */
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

function keySetup(box, done) {
  box.innerHTML = '';
  const inp = h('input.input', { type: 'password', placeholder: 'Paste your free Gemini API key', autocomplete: 'off' });
  inp.addEventListener('keydown', (e) => e.stopPropagation());
  box.append(h('div.small', { style: { lineHeight: 1.55 } }, h('b', 'Turn on Gemini (free, one time): '), '1) open ', h('a', { href: 'https://aistudio.google.com/apikey', target: '_blank', rel: 'noopener noreferrer' }, 'Google AI Studio ↗'), ', 2) sign in with Google and press “Create API key”, 3) paste it here. It is kept only on this device and sent only to Google.'),
    h('div.row', { style: { gap: '6px', marginTop: '6px' } }, inp, h('button.btn.small.primary', { onclick: () => { const v = inp.value.trim(); if (v.length < 20) return toast('That does not look like a full key.', 'warn'); store.set(v); box.innerHTML = ''; toast('✨ Gemini is on.', 'good'); done(); } }, 'Save')));
}

/** Plain text with **bold** and bullet lines, built safely (no HTML from outside). */
function render(text) {
  const out = h('div.ask-text');
  for (const line of String(text).split('\n')) {
    if (!line.trim()) continue;
    const bullet = /^\s*[-*•]\s+/.test(line); const head = /^\s*#{1,4}\s+/.test(line);
    const el = h(bullet ? 'li' : head ? 'h4' : 'p');
    line.replace(/^\s*([-*•]|#{1,4})\s+/, '').split(/(\*\*[^*]+\*\*)/).forEach((part) => el.append(/^\*\*.+\*\*$/.test(part) ? h('b', part.slice(2, -2)) : document.createTextNode(part.replace(/\*/g, ''))));
    out.append(el);
  }
  return out;
}

/** Photos are made small before sending (faster on a phone connection). */
function shrink(f) {
  return new Promise((res, rej) => {
    const img = new Image(); const url = URL.createObjectURL(f);
    img.onload = () => {
      const s = Math.min(1, 1024 / Math.max(img.width, img.height)); const c = document.createElement('canvas');
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s); c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url); res({ mime: 'image/jpeg', data: c.toDataURL('image/jpeg', 0.85).split(',')[1] });
    };
    img.onerror = rej; img.src = url;
  });
}
