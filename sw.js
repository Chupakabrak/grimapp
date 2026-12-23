const V = "grimapp-v-709f5422f7", M = "grimapp-mp-1da44661f2"; // M : détection de l'œil (gros fichiers, retéléchargés seulement s'ils changent)
const FILES = ["./", "index.html", "grimapp.bin", "manifest.webmanifest", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png"], MP = ["bundle.js", "loader.js", "vision.wasm", "face.bin"];
const fill = async (n, l) => { const c = await caches.open(n); for (const f of l) { if (n === M && await c.match(f)) continue; await c.add(new Request(f, { cache: "reload" })); } };
self.addEventListener("install", e => e.waitUntil(fill(V, FILES).then(() => fill(M, MP))));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("grimapp-") && k !== V && k !== M).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("message", e => { if (e.data === "go") self.skipWaiting(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET" || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    for (const n of [V, M]) { const r = await (await caches.open(n)).match(e.request, { ignoreSearch: true }); if (r) return r; }
    if (e.request.mode === "navigate") { const r = await (await caches.open(V)).match("index.html"); if (r) return r; }
    return fetch(e.request);
  })());
});
