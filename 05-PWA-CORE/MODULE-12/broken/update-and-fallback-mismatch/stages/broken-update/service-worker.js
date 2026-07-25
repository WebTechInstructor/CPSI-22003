// Diagnostic defect: visible shell source changed, but cache label remains v1.
const CACHE_PREFIX = "field-notes-tracker-shell-";
const CACHE_NAME = `${CACHE_PREFIX}v1`;

const APP_SHELL_PATHS = [
  "./",
  "./index.html",
  "./css/styles.css",
  "./js/main.js",
  "./js/notes.js",
  "./js/reference.js",
  "./manifest.webmanifest",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
];

const APP_SHELL_URLS = new Set(
  APP_SHELL_PATHS.map((path) => new URL(path, self.registration.scope).href),
);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(Array.from(APP_SHELL_URLS))),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => Promise.all(
      cacheNames
        .filter((cacheName) => (
          cacheName.startsWith(CACHE_PREFIX) && cacheName !== CACHE_NAME
        ))
        .map((cacheName) => caches.delete(cacheName)),
    )),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;

  if (request.method !== "GET") {
    return;
  }

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  requestUrl.search = "";
  if (!APP_SHELL_URLS.has(requestUrl.href)) {
    return;
  }

  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cachedResponse) => (
      cachedResponse || fetch(request)
    )),
  );
});
