const CACHE_NAME = "openbonzi-v2";

const FILES_TO_CACHE = [
    "./",
    "./index.html",
    "./bonzi.html",
    "./style.css",
    "./speech.js",
    "./personality.js",
    "./movement.js",
    "./bonzi.js",
    "./pwa.js",
    "./manifest.json",
    "./bonzi-normal.png",
    "./bonzi-vine.png",
    "./bonzi-handsout.png"
];

self.addEventListener("install", function(event) {
    event.waitUntil(
        caches.open(CACHE_NAME).then(function(cache) {
            return cache.addAll(FILES_TO_CACHE);
        })
    );

    self.skipWaiting();
});

self.addEventListener("activate", function(event) {
    event.waitUntil(
        caches.keys().then(function(cacheNames) {
            return Promise.all(
                cacheNames
                    .filter(function(name) {
                        return name !== CACHE_NAME;
                    })
                    .map(function(name) {
                        return caches.delete(name);
                    })
            );
        })
    );

    self.clients.claim();
});

self.addEventListener("fetch", function(event) {
    if (event.request.method !== "GET") return;

    event.respondWith(
        caches.match(event.request).then(function(cachedResponse) {
            return cachedResponse || fetch(event.request);
        })
    );
});
