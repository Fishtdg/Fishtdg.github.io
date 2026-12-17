/* Makes repeat visits instant: pictures and fonts are kept on the visitor's device and shown
   straight away, while a fresh copy is checked in the background. After you replace a
   picture, a returning visitor sees the new one from their next visit. Text and code
   (content.js, app.js, style.css, index.html) are never kept here, so edits show at once. */
const CACHE = "pictures-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(
  caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener("fetch", e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== "GET" || u.origin !== location.origin || !/\/(img|photos|fonts)\/[^/]+$/.test(u.pathname)) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const kept = await cache.match(r, { ignoreSearch: true });
    const fresh = fetch(r).then(res => { if (res.ok && res.status === 200) cache.put(r, res.clone()); return res; });
    if (kept) { e.waitUntil(fresh.catch(() => {})); return kept; }
    return fresh;
  }));
});
