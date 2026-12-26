// Netz zuerst, damit Änderungen sofort ankommen; ohne Netz aus dem Cache.
const CACHE = 'brain-beauty-1.0.0';
const FILES = ['./', 'index.html', 'style.css', 'tips.js', 'tips-matura.js', 'tips-style.js', 'quellen.js', 'sudoku.js', 'app.js', 'manifest.webmanifest', 'icon.png', 'apple-touch-icon.png', 'fonts/gabarito.woff2', 'fonts/figtree.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
