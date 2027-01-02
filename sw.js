// Alles kommt sofort aus dem Speicher, auch ohne Netz. Eine neue Version lädt im Hintergrund als Ganzes und löst die alte erst ab, wenn jede Datei da ist.
// Jede Änderung an der App braucht hier und in version.js (Fusszeile) eine neue Nummer, sonst bemerken installierte Apps sie nicht. GitHub prüft das (pages.yml).
// Die Nummer steht absichtlich direkt hier: Nachgeladene Dateien prüfen nicht alle Browser auf Änderungen, und eine alte Kopie von version.js würde den falschen Speicher füllen.
const NAME = 'brain-beauty-', CACHE = NAME + '1.17.6';
const FILES = ['./', 'index.html', 'style.css', 'version.js', 'tips.js', 'tips-matura.js', 'tips-style.js', 'quellen.js', 'tips-informatik.js', 'tips-staerke.js', 'wusstest.js', 'wissen.js', 'wissen-natur.js', 'wissen-faecher.js', 'tiefe-natur.js', 'tiefe-faecher.js', 'theorie-basis.js', 'theorie-mathe.js', 'theorie-natur.js', 'theorie-technik.js', 'theorie-sprachen.js', 'theorie-gesellschaft.js', 'vertieft-mathe.js', 'vertieft-natur.js', 'vertieft-technik.js', 'vertieft-sprachen.js', 'vertieft-gesellschaft.js', 'bilder.js', 'bilder-mathe.js', 'bilder-natur.js', 'bilder-sprachen.js', 'bilder-gesellschaft.js', 'satz.js', 'formelblatt.js', 'labor.js', 'ueben.js', 'lernen.js', 'rechner.js', 'algebra.js', 'formeln.js', 'laender.js', 'sprachen.js', 'fakten.js', 'ruhe.js', 'bot.js', 'denkfragen.js', 'weltwissen.js', 'denken.js', 'sudoku.js', 'app.js', 'silvester.js', 'manifest.webmanifest', 'icon.png', 'icon-1024.png', 'apple-touch-icon.png', 'fonts/gabarito.woff2', 'fonts/figtree.woff2'];
self.addEventListener('install', e => {
  self.skipWaiting();
  // Die Nummer im Link umgeht alte Kopien unterwegs. Fehlt eine Datei, bleibt die bisherige Version.
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(async f => {
    const r = await fetch(`${f}?v=${CACHE}`, { cache: 'reload' }); if (!r.ok) throw new Error(f);
    await c.put(f, r);
  }))));
});
// Nur eigene alte Caches löschen: andere Seiten können dieselbe Adresse teilen
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(NAME) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true, ignoreVary: true })).then(r => r || fetch(e.request)));
});
