/* Tradyar service worker
 * - Pages (index.html): network first, 1.5 s timeout, then the cached copy.
 * - Own scripts/styles: instant from cache, refreshed in the background.
 * - CDN libraries and fonts: cache first, refreshed in the background.
 * - Supabase and every other API: never touched, always straight to the network.
 * Bump VER when you want to force-clear old caches.
 */
const VER = 'tradyar-v10';
const SHELL = ['./', 'index.html', 'style.css?v=15', 'app.js?v=15', 'i18n.js', 'fa.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
const CDN = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VER).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => { })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VER).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

function networkFirst(req) {
  return new Promise((resolve) => {
    let done = false;
    const give = (r) => { if (!done) { done = true; resolve(r); } };
    const timer = setTimeout(async () => { const c = await caches.match(req); if (c) give(c); }, 1500);
    fetch(req).then((r) => {
      clearTimeout(timer);
      if (r && r.ok) { const copy = r.clone(); caches.open(VER).then((c) => c.put(req, copy)); }
      give(r);
    }).catch(async () => {
      clearTimeout(timer);
      const c = (await caches.match(req)) || (req.mode === 'navigate' ? await caches.match('index.html') : null);
      give(c || Response.error());
    });
  });
}

function cacheFirst(req) {
  return caches.match(req).then((hit) => {
    const net = fetch(req).then((r) => {
      if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(VER).then((c) => c.put(req, copy)); }
      return r;
    }).catch(() => hit || Response.error());
    return hit || net;
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) { e.respondWith(req.mode === 'navigate' ? networkFirst(req) : cacheFirst(req)); return; }
  if (CDN.includes(url.hostname)) { e.respondWith(cacheFirst(req)); }
});
