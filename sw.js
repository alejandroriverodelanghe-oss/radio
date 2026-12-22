// Red primero; si no hay internet, usa la copia guardada
self.addEventListener('install', e => e.waitUntil(caches.open('radio').then(c => c.add('./'))));
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).then(r => {
    const copy = r.clone();
    caches.open('radio').then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }))
));
