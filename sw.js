// network first, so updates show up right away; the cached copy is used when offline
const CACHE = 'planner-v1';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-180.png']))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
      if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; }
      return caches.match(e.request).then(c => c || r);   // the site answered with an error: keep using the saved copy
    })
    .catch(() => caches.match(e.request).then(r => r || caches.match('index.html'))));
});
