/* Service Worker: macht „Verträglich?“ offline nutzbar. Daten liegen im Browser (localStorage), nicht hier. */
const CACHE = 'vertraeglich-v1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  if (r.mode === 'navigate') {
    // Seite: erst Netz (für Updates). Bei Netzfehler ODER Fehlerantwort (z. B. 404, weil die Seite
    // abgeschaltet ist, oder 5xx bei einer Störung) die Offline-Kopie zeigen.
    const offline = res => caches.match('./index.html').then(hit => hit || res || Response.error());
    e.respondWith(fetch(r).then(res => {
      if (res.type === 'opaqueredirect') return res;          // Weiterleitungen normal durchlassen
      if (!res.ok) return offline(res);
      const cp = res.clone(); caches.open(CACHE).then(c => c.put('./index.html', cp));
      return res;
    }).catch(() => offline()));
    return;
  }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); }
    return res;
  })));
});
