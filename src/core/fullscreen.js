// Full screen, landscape — automatically. Browsers only allow full screen from
// a tap, so on phones and tablets the very first tap anywhere (the loading
// screen, the menu, anything) switches to full screen and locks landscape.
// If full screen is left (back button, swipe), the next tap restores it.
// Where the browser has no full-screen API (iPhone Safari), viewport.js still
// turns the game sideways and a one-time tip explains Add to Home Screen,
// which opens the game full screen in landscape from then on (manifest).
const root = document.documentElement;
const touch = matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0 && matchMedia('(hover: none)').matches;
const standalone = matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone === true;
const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
const req = root.requestFullscreen || root.webkitRequestFullscreen;
export const canFullscreen = !!req;

let busy = false;
function lockLandscape() { try { screen.orientation?.lock?.('landscape')?.catch?.(() => {}); } catch { /* not supported */ } }
export function goFullscreen() {
  if (busy) return;
  if (fsEl()) { lockLandscape(); return; }
  if (!req) return;
  busy = true;
  try {
    Promise.resolve(req.call(root, { navigationUI: 'hide' })).then(lockLandscape, () => {}).finally(() => { busy = false; });
  } catch { busy = false; }
}

let tipShown = false;
export function fullscreenTip() {
  if (!touch || standalone || req || tipShown || sessionStorage.getItem('bac_fs_tip')) return null;
  tipShown = true; sessionStorage.setItem('bac_fs_tip', '1');
  return 'For full screen: tap Share, then “Add to Home Screen”, and open the game from its icon.';
}

if (touch && !standalone) {
  // pointerup / touchend / click count as a user gesture for full screen
  for (const ev of ['pointerup', 'touchend', 'click']) addEventListener(ev, () => { if (!fsEl()) goFullscreen(); }, { capture: true, passive: true });
  document.addEventListener('fullscreenchange', () => { if (fsEl()) lockLandscape(); });
  document.addEventListener('webkitfullscreenchange', () => { if (fsEl()) lockLandscape(); });
} else if (touch) lockLandscape();
