// "Please wait" for anything that can hang: a slow or lost network, and the
// first practice question while the question bank is still being built.
import { h } from './dom.js';
import { bankReady, buildBankInBackground, hurryBank } from '../data/questions/bank.js';
import { didYouKnow } from '../sim/mastery.js';

/** A calm waiting card with a spinner and a "Did you know?". */
export function pleaseWait(text) {
  const label = h('div', text);
  const el = h('div.pwait', h('div.pw-card', h('div.pw-spin'), h('b', 'Please wait'), label, h('div.dyk', h('b', '💡 Did you know? '), didYouKnow())));
  document.getElementById('ui').append(el);
  return { set: (t) => (label.textContent = t), done: () => { el.classList.add('out'); setTimeout(() => el.remove(), 250); } };
}
/** Make sure the question bank is ready, showing "Please wait" if it is not. */
export async function bankWait() {
  if (bankReady()) return;
  const w = pleaseWait('Loading the question bank…');
  hurryBank();
  await buildBankInBackground();
  w.done();
}
/** Network watch: a banner while offline or on a very slow connection. */
export function watchNetwork() {
  const bar = h('div.netbar'); document.getElementById('ui').append(bar);
  const conn = navigator.connection;
  const upd = () => {
    const slow = conn && (conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g');
    const off = navigator.onLine === false;
    bar.textContent = off ? '📶 No network — please wait. Your progress is saved on this device and play continues.' : slow ? '🐢 Slow network — some things may take longer to load. Please wait.' : '';
    bar.classList.toggle('on', off || !!slow);
  };
  addEventListener('online', () => { upd(); bar.textContent = '✅ Back online'; bar.classList.add('on'); setTimeout(upd, 2500); });
  addEventListener('offline', upd); conn?.addEventListener?.('change', upd); upd();
}
