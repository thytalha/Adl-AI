// AdlAI offline PWA-lite service worker (dependency-free).
// Strategy:
//  - Navigations: stale-while-revalidate against the cached app shell
//    (index.html), so the app opens offline after the first visit.
//  - Same-origin static GETs (JS/CSS/images/fonts/manifest): cache-first
//    with runtime caching — hashed Vite assets are immutable per build,
//    and a new build's index.html (refreshed via the navigation rule)
//    points at the new hashes.
// Bump CACHE_VERSION on any change to this file's caching behaviour.
const CACHE_VERSION = "adlai-v1";
const SHELL = ["./", "./index.html", "./manifest.webmanifest", "./icons/icon-192.png", "./icons/icon-512.png"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then(cache => cache.addAll(SHELL).catch(() => { /* shell fills in at runtime if a precache fetch fails */ }))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never cache cross-origin (official-law links, BYOK APIs)

  if (req.mode === "navigate") {
    // Stale-while-revalidate: serve the cached shell immediately when we
    // have it, refresh it in the background; fall back to the network
    // (and cache the result) on first load.
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_VERSION);
      const cached = await cache.match("./index.html", { ignoreSearch: true });
      const network = fetch(req).then(res => {
        if (res && res.ok) cache.put("./index.html", res.clone());
        return res;
      }).catch(() => null);
      if (cached) {
        event.waitUntil(network.catch(() => {}));
        return cached;
      }
      const fresh = await network;
      if (fresh) return fresh;
      return new Response("AdlAI is offline and not cached yet. Reconnect once to enable offline use.", { status: 503, headers: { "Content-Type": "text/plain" } });
    })());
    return;
  }

  // Cache-first for same-origin static assets, filling the cache at runtime.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_VERSION);
    const cached = await cache.match(req, { ignoreSearch: true });
    if (cached) return cached;
    const res = await fetch(req);
    if (res && res.ok) cache.put(req, res.clone());
    return res;
  })());
});
