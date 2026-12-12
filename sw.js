// network first, cache when offline
self.addEventListener('install', e => e.waitUntil(caches.open('budget').then(c => c.add('./'))));
self.addEventListener('fetch', e => e.respondWith(
  fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open('budget').then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}))
));
