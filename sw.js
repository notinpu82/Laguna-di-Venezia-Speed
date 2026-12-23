// Pesca in Laguna: funziona anche senza internet (in giocatore singolo)
const CACHE = 'pesca-v77';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable.png', './apple-touch-icon.png', './dati1.js', './dati2.js', './dati3.js', './dati4.js', './dati5.js', './dati6.js', './dati7.js', './dati8.js', './dati9.js', './dati10.js', './dati11.js', './dati12.js', './dati13.js', './dati14.js', './dati15.js', './dati16.js', './dati17.js', './dati18.js', './dati19.js', './dati20.js', './dati21.js', './dati22.js', './dati23.js', './dati24.js', './dati25.js', './dati26.js', './dati27.js', './dati28.js', './dati29.js', './dati30.js', './dati31.js', './dati32.js', './dati33.js', './dati34.js', './dati35.js', './dati36.js', './dati37.js', './dati38.js', './dati39.js', './dati40.js'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// prima prova internet (così arrivano gli aggiornamenti), se manca usa la copia salvata
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.url.startsWith('ws')) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./index.html')))
  );
});
