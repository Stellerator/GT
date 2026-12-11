/* GT-Portal Service Worker – Version und Dateiliste (bei jeder Änderung VERSION erhöhen, sonst kommt das Update nicht auf die iPads) */
const VERSION = '20261210-gtd01';
const FILES = ["./","assets/apple-touch-icon.png","assets/icon-192.png","assets/icon-512.png","assets/standard-folien.svg","assets/standard-spiel.svg","assets/standard-zusammenfassung.svg","fonts/atkinson-hyperlegible-latin-400-normal.woff2","fonts/atkinson-hyperlegible-latin-700-normal.woff2","fonts/bricolage-grotesque-latin-600-normal.woff2","fonts/bricolage-grotesque-latin-800-normal.woff2","fonts/share-tech-mono-latin-400-normal.woff2","index.html","inhalte/crashtest/icon.svg","inhalte/crashtest/index.html","inhalte/kupplung/icon.svg","inhalte/kupplung/index.html","inhalte/redline/icon.svg","inhalte/redline/index.html","inhalte/rueckstoss/icon.svg","inhalte/rueckstoss/index.html","inhalte/term-inator/icon.svg","inhalte/term-inator/index.html","inhalte/strom-werkstatt/index.html","inhalte/strom-werkstatt/app.css","inhalte/strom-werkstatt/js/core.js","inhalte/strom-werkstatt/js/ka2.js","inhalte/strom-werkstatt/js/main.js","inhalte/strom-werkstatt/js/merkheft.js","inhalte/strom-werkstatt/js/probe.js","inhalte/strom-werkstatt/js/quiz.js","inhalte/strom-werkstatt/js/schaltung.js","inhalte/strom-werkstatt/kapitel/k1.js","inhalte/strom-werkstatt/fonts/atkinson-hyperlegible-latin-400-normal.woff2","inhalte/strom-werkstatt/fonts/atkinson-hyperlegible-latin-700-normal.woff2","inhalte/strom-werkstatt/fonts/bricolage-grotesque-latin-600-normal.woff2","inhalte/strom-werkstatt/fonts/bricolage-grotesque-latin-800-normal.woff2","inhalte/strom-werkstatt/fonts/share-tech-mono-latin-400-normal.woff2","manifest.webmanifest"];
const CACHE = 'gt-' + VERSION;
const KERN = ['./', 'index.html'];          // ohne diese Dateien kein Update – alles andere darf einzeln fehlen

self.addEventListener('install', (e) => {
  // 'reload' umgeht den HTTP-Cache des Servers (GitHub Pages cached ca. 10 Minuten), sonst gäbe es beim Update die alte Version.
  // Fehlt eine einzelne Datei auf dem Server (z. B. nicht mit hochgeladen), läuft das Update trotzdem durch –
  // die Datei wird dann beim Öffnen aus dem Netz geholt. Früher blieb die App in diesem Fall auf dem alten Stand hängen.
  e.waitUntil(caches.open(CACHE).then((c) => Promise.allSettled(FILES.map((f) => fetch(new Request(f, { cache: 'reload' })).then((r) => { if (!r.ok) throw new Error(f + ' ' + r.status); return c.put(f, r); })))
    .then((rs) => {
      const fehlt = FILES.filter((f, i) => rs[i].status === 'rejected');
      if (fehlt.some((f) => KERN.includes(f))) throw new Error('Kerndatei fehlt: ' + fehlt.join(', '));
      if (fehlt.length) return c.put('__fehlt.json', new Response(JSON.stringify(fehlt), { headers: { 'Content-Type': 'application/json' } }));
    })));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('gt-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
