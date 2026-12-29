// Fa funzionare l'app senza connessione. A ogni versione che cambia icone o manifest: nuovo nome in C e nuovo ?v=.
// Keeps the app working offline. For each version that changes icons or manifest: new name in C and new ?v=.
const C = 'cashyng-v3';
const FILES = ['./', './index.html', './manifest.json?v=30', './icon-180.png?v=30', './icon-512.png?v=30'];
const HOME = [new URL('./', location).pathname, new URL('./index.html', location).pathname];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(FILES)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('cashyng-') && k !== C).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  if (r.mode === 'navigate') {
    if (!HOME.includes(u.pathname)) return;
    // La versione online se risponde entro 3 secondi, altrimenti quella salvata.
    const net = fetch(r).then(async res => {
      if (res.ok) await (await caches.open(C)).put('./index.html', res.clone());
      return res;
    });
    const saved = () => caches.match('./index.html');
    const slow = new Promise(ok => setTimeout(ok, 3000)).then(saved);
    e.respondWith(Promise.race([net, slow.then(s => s || net)]).then(async res => res.ok ? res : (await saved()) || res).catch(async () => (await saved()) || Response.error()));
    e.waitUntil(net.catch(() => {}));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});
