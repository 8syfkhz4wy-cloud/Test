// Netz zuerst, damit Änderungen sofort ankommen. Ohne Netz oder nach 1.2 Sekunden Warten aus dem Cache.
const NAME = 'brain-beauty-', CACHE = NAME + '1.5.1';
const FILES = ['./', 'index.html', 'style.css', 'tips.js', 'tips-matura.js', 'tips-style.js', 'quellen.js', 'tips-staerke.js', 'wusstest.js', 'wissen.js', 'wissen-natur.js', 'wissen-faecher.js', 'rechner.js', 'formeln.js', 'laender.js', 'sprachen.js', 'bot.js', 'sudoku.js', 'app.js', 'manifest.webmanifest', 'icon.png', 'apple-touch-icon.png', 'fonts/gabarito.woff2', 'fonts/figtree.woff2'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))); });
// Nur eigene alte Caches löschen: andere Seiten können dieselbe Adresse teilen
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(NAME) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const saved = () => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true }));
  const net = fetch(e.request.url, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  });
  e.waitUntil(net.catch(() => {}));
  const late = new Promise(ok => setTimeout(ok, 1200)).then(saved).then(r => r || net);
  e.respondWith(Promise.race([net, late]).catch(() => saved().then(r => r || Response.error())));
});
