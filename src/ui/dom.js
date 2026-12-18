// Tiny DOM toolkit: hyperscript, overlays with a stack (Esc closes top),
// toasts and fades.
export function h(tag, attrs, ...kids) {
  const [t, ...cls] = tag.split('.');
  const el = document.createElement(t || 'div');
  if (cls.length) el.className = cls.join(' ');
  if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'class') el.className += ' ' + v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat(Infinity)) { if (k == null || k === false) continue; el.append(k instanceof Node ? k : document.createTextNode(String(k))); }
  return el;
}
export const ui = () => document.getElementById('ui');
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const stack = [];
export const overlays = {
  get open() { return stack.length > 0; },
  /** A window that covers the world (not a side panel) is open. */
  get covering() { return stack.some((e) => !e.el.classList?.contains('side')); },
  push(el, { onClose, closable = true } = {}) {
    const entry = { el, onClose, closable };
    stack.push(entry); ui().append(el);
    if (document.pointerLockElement) document.exitPointerLock();
    listeners.forEach((f) => f(stack.length));
    return () => this.close(entry);
  },
  close(entry) {
    const i = stack.indexOf(entry); if (i < 0) return;
    stack.splice(i, 1); entry.el.remove(); entry.onClose?.();
    listeners.forEach((f) => f(stack.length));
  },
  closeTop() { const e = stack[stack.length - 1]; if (e && e.closable) this.close(e); return !!e; },
  closeAll() { while (stack.length) this.close(stack[stack.length - 1]); },
};
const listeners = new Set();
export const onOverlayChange = (f) => listeners.add(f);
addEventListener('keydown', (e) => { if (e.code === 'Escape' && stack.length) { e.preventDefault(); overlays.closeTop(); } });

/** Standard modal: returns {root, body, foot, close} */
export function modal({ title, icon, cls = '', side = false, closable = true, onClose, head }) {
  let closeFn;
  const body = h('div.modal-body'); const foot = h('div.modal-foot');
  const box = h(`div.panel.modal${cls ? '.' + cls.split(' ').join('.') : ''}`,
    h('div.modal-head', icon ? h('span', { style: { fontSize: '22px' } }, icon) : null, h('h2', title), head || null, closable ? h('button.x', { onclick: () => closeFn(), title: 'Close (Esc)' }, '×') : null),
    body, foot);
  const root = h(`div.overlay${side ? '.side' : ''}`, box);
  root.addEventListener('mousedown', (e) => { if (e.target === root && closable) closeFn(); });
  closeFn = overlays.push(root, { onClose, closable });
  return { root, box, body, foot, close: closeFn };
}

let toastBox;
export function toast(text, kind = '', ms = 3200) {
  if (!toastBox) { toastBox = h('div.toasts'); document.body.append(toastBox); }
  const t = h(`div.toast${kind ? '.' + kind : ''}`, text); toastBox.append(t);
  while (toastBox.children.length > 5) toastBox.firstChild.remove();
  setTimeout(() => { t.style.transition = 'opacity .4s'; t.style.opacity = '0'; setTimeout(() => t.remove(), 450); }, ms);
}

let fadeEl;
export function fade(fn, hold = 250) {
  if (!fadeEl) { fadeEl = h('div.fade'); document.body.append(fadeEl); }
  return new Promise((res) => {
    fadeEl.classList.add('on');
    setTimeout(async () => { await fn?.(); setTimeout(() => { fadeEl.classList.remove('on'); res(); }, hold); }, 380);
  });
}
export function confirmBox(title, text, okLabel = 'OK', cancel = 'Cancel') {
  return new Promise((res) => {
    const m = modal({ title, cls: 'narrow', onClose: () => res(false) });
    m.body.append(h('p', { style: { lineHeight: 1.6 } }, text));
    m.foot.append(cancel ? h('button.btn', { onclick: () => { m.close(); } }, cancel) : null, h('button.btn.primary', { onclick: () => { res(true); m.close(); } }, okLabel));
  });
}
