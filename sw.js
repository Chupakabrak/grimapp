const V = "grimapp-ae97230e0c", FILES = ["./", "index.html", "grimapp.bin", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png"];
self.addEventListener("install", e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("grimapp-") && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("message", e => { if (e.data === "go") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(V).then(async c => (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" && await c.match("index.html")) || fetch(e.request)));
});
