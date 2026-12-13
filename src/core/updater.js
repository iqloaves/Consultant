// In-app background updates. Every few minutes (and when the tab comes back)
// the game asks the server for /version.json. When a fresher build is live it
// downloads the new files quietly in the background, then installs them at a
// safe moment — on the menu, while the tab is hidden, or after the player has
// been idle — saving progress first. Nothing is lost and play is not cut off.
/* global __BUILD_ID__ */
const CURRENT = typeof __BUILD_ID__ !== 'undefined' ? __BUILD_ID__ : 'dev';
const CHECK_EVERY = 5 * 60 * 1000;
const IDLE_BEFORE_INSTALL = 45 * 1000;

let ready = false, checking = false, lastInput = Date.now();
let opts = { save: () => {}, canInstall: () => true, notify: () => {} };

async function check() {
  if (ready || checking || CURRENT === 'dev' || !navigator.onLine) return;
  checking = true;
  try {
    const r = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!r.ok) return;
    const { v } = await r.json();
    if (!v || v === CURRENT) return;
    // download the new page and its scripts/styles so the reload is instant
    const html = await (await fetch(`./?v=${v}`, { cache: 'no-store' })).text();
    const urls = [...html.matchAll(/(?:src|href)="(\.\/assets\/[^"]+)"/g)].map((m) => m[1]);
    await Promise.all(urls.map((u) => fetch(u, { cache: 'force-cache' }).then((x) => x.blob()).catch(() => null)));
    ready = true;
    opts.notify('A fresher version has downloaded in the background — it installs automatically at the next pause.');
  } catch { /* offline or server busy: try again later */ } finally { checking = false; }
}

function install(reason) {
  if (!ready) return;
  try { opts.save(); } catch { /* ignore */ }
  sessionStorage.setItem('bac_updated', reason);
  location.reload();
}

export function startUpdater(o) {
  opts = { ...opts, ...o };
  for (const ev of ['keydown', 'pointerdown', 'touchstart', 'wheel']) addEventListener(ev, () => (lastInput = Date.now()), { passive: true, capture: true });
  setTimeout(check, 20000);
  setInterval(check, CHECK_EVERY);
  addEventListener('online', check);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { if (ready) install('hidden'); } else check();
  });
  // install while idle and nothing is open (no quiz, exam or bedside encounter)
  setInterval(() => { if (ready && Date.now() - lastInput > IDLE_BEFORE_INSTALL && opts.canInstall()) install('idle'); }, 5000);
}

/** True once, right after an update was installed. */
export function justUpdated() { const r = sessionStorage.getItem('bac_updated'); sessionStorage.removeItem('bac_updated'); return !!r; }
export const buildId = CURRENT;
