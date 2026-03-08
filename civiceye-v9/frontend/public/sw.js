const CACHE_NAME = "civiceye-v8";
const OFFLINE_QUEUE_KEY = "offline_complaints";

// Cache app shell
self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      cache.addAll(["/", "/index.html", "/static/js/main.chunk.js"])
    )
  );
});

// Serve from cache when offline
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});

// Background sync — flush offline complaint queue
self.addEventListener("sync", (e) => {
  if (e.tag === "sync-complaints") {
    e.waitUntil(flushOfflineQueue());
  }
});

async function flushOfflineQueue() {
  const db   = await openDB();
  const items = await db.getAll(OFFLINE_QUEUE_KEY);
  for (const item of items) {
    try {
      await fetch("/api/complaints", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${item.token}` },
        body: JSON.stringify(item.data),
      });
      await db.delete(OFFLINE_QUEUE_KEY, item.id);
    } catch (_) { /* retry next sync */ }
  }
}