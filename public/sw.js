// Keeps the game's files on the device so later visits start quickly, even on
// a weak network. Hashed build files (assets/) never change, so they are served
// from the device first. The page itself always comes from the network first,
// so a new version is picked up straight away; the stored copy is only used
// when the network is down. Version checks (version.json) are never stored.
const ASSETS = 'bac-sw-assets-v1';
const PAGES = 'bac-sw-pages-v1';
const KEEP = [ASSETS, PAGES];

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('bac-sw-') && !KEEP.includes(k)) await caches.delete(k);
    await self.clients.claim();
  })());
});

// remove stored build files the current page no longer uses
async function prune(html) {
  const used = new Set([...html.matchAll(/assets\/[^"' )]+/g)].map((m) => m[0]));
  if (!used.size) return;
  const c = await caches.open(ASSETS);
  for (const req of await c.keys()) { const p = new URL(req.url).pathname; const k = p.slice(p.indexOf('assets/')); if (!used.has(k) && !k.endsWith('.png')) await c.delete(req); }
}

self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url); if (url.origin !== self.location.origin) return;
  if (url.pathname.includes('/assets/')) {
    e.respondWith((async () => {
      const c = await caches.open(ASSETS); const hit = await c.match(req, { ignoreSearch: true });
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok) c.put(req, res.clone()).catch(() => {});
      return res;
    })());
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.ok) {
          const copy = res.clone(); const c = await caches.open(PAGES);
          c.put('./', copy.clone()).catch(() => {});
          copy.text().then(prune).catch(() => {});
        }
        return res;
      } catch (err) {
        const hit = await (await caches.open(PAGES)).match('./');
        if (hit) return hit;
        throw err;
      }
    })());
  }
});
