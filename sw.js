// Meridian: use the newest version when online, the saved copy when offline
const CACHE = 'meridian';
const FILES = ['./', 'body.js', 'data.js', 'three.min.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png',
  'fonts/sans-400.woff2', 'fonts/sans-500.woff2', 'fonts/sans-600.woff2', 'fonts/sans-700.woff2', 'fonts/serif-600.woff2', 'fonts/han-500.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(key, copy))); }
      return res;
    }).catch(() => caches.open(CACHE).then(c => c.match(key)).then(hit => hit || Response.error()))
  );
});
