// network first, cache when offline
self.addEventListener('install', e => e.waitUntil(caches.open('budget').then(c => c.add('./'))));
self.addEventListener('fetch', e => {
  const u = e.request.url;
  if (e.request.method !== 'GET' || !(u.startsWith(self.location.origin) || u.startsWith('https://www.gstatic.com/firebasejs/'))) return;
  e.respondWith(
  fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open('budget').then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
