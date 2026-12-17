// Copy deterrents. Anything a browser can run can in principle be saved, so
// these raise the cost of lifting the game rather than make it impossible:
// - the build only runs on the hosts it was deployed to (Vercel or Netlify;
//   see vite.config.js),
//   so a downloaded copy re-hosted elsewhere refuses to start;
// - it refuses to run inside another site's frame;
// - right-click, text selection/dragging and the usual save/view-source/
//   developer-tool shortcuts are switched off.
/* global __ALLOWED_HOSTS__, __NETLIFY_SITE__, __VERCEL_PROJECT__, __VERCEL_TEAM__ */
const HOSTS = typeof __ALLOWED_HOSTS__ !== 'undefined' ? __ALLOWED_HOSTS__ : [];
const SITE = typeof __NETLIFY_SITE__ !== 'undefined' ? __NETLIFY_SITE__ : '';
const VPROJ = typeof __VERCEL_PROJECT__ !== 'undefined' ? __VERCEL_PROJECT__ : '';
const VTEAM = typeof __VERCEL_TEAM__ !== 'undefined' ? __VERCEL_TEAM__ : '';
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function hostAllowed(h = location.hostname) {
  if (!HOSTS.length) return true; // local / unlocked build
  if (h === 'localhost' || h === '127.0.0.1') return true;
  // the same site with or without "www." is always the official site
  const bare = (x) => x.replace(/^www\./, '');
  if (HOSTS.some((a) => bare(a) === bare(h) || h.endsWith('.' + bare(a)))) return true;
  // Vercel: the project's own address and its preview addresses
  // Vercel: the project's own address, and its preview addresses, which carry
  // the team's name at the end ("<project>-<id>-<team>.vercel.app" or
  // "<project>-git-<branch>-<team>.vercel.app") — so another team's
  // look-alike project name does not pass
  if (VPROJ && h === `${VPROJ}.vercel.app`) return true;
  if (VPROJ && VTEAM && new RegExp(`^${esc(VPROJ)}-(?:git-[a-z0-9-]+|[a-z0-9]{7,12})-${esc(VTEAM)}\\.vercel\\.app$`).test(h)) return true;
  return !!SITE && (h === `${SITE}.netlify.app` || h.endsWith(`--${SITE}.netlify.app`));
}

function block(msg) {
  document.documentElement.innerHTML = '';
  const d = document.createElement('div');
  d.style.cssText = 'position:fixed;inset:0;display:flex;align-items:center;justify-content:center;background:#071722;color:#e8f4fb;font:16px system-ui;text-align:center;padding:24px';
  d.textContent = msg;
  document.documentElement.appendChild(d);
  throw new Error('blocked');
}

export function guard() {
  if (window.top !== window.self) block('Become A Consultant can only be played on its official site.');
  if (!hostAllowed()) block('This copy of Become A Consultant is not authorised. Please play on the official site.');
  addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('dragstart', (e) => e.preventDefault());
  addEventListener('copy', (e) => { if (!e.target.closest?.('input, textarea')) e.preventDefault(); });
  addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase(); const mod = e.ctrlKey || e.metaKey;
    if (k === 'f12' || (mod && ['s', 'u', 'p'].includes(k)) || (mod && (e.shiftKey || e.altKey) && ['i', 'j', 'c'].includes(k))) { e.preventDefault(); e.stopPropagation(); }
  }, true);
}
