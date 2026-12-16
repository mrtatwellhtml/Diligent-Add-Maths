/* Diligent Add Maths — service worker (offline support) */
/* IMPORTANT: bump this version on EVERY content or code change, otherwise
   installed users keep the previously cached (stale) files forever. */
const CACHE = "diligent-am-v20";

/* The topic list is read from the registry rather than kept as a second
   hand-maintained copy here — a topic that was added to content/index.js
   but forgotten here used to go uncached and break offline use. */
importScripts("content/index.js");
const CONTENT = DILIGENT_TOPICS
  .filter(t => t.status === "live")
  .map(t => "content/" + t.id + ".js");

const ASSETS = [
  "index.html",
  "topic.html",
  "revise.html",
  "exam.html",
  "search.html",
  "diagnostic.html",
  "manifest.webmanifest",
  "assets/css/style.css",
  "assets/js/app.js",
  "assets/js/rand.js",
  "assets/js/loader.js",
  "assets/js/topic.js",
  "assets/js/exam.js",
  "assets/js/search.js",
  "assets/js/game.js",
  "assets/js/student-monitor.js",
  "assets/js/monitor-init.js",
  "assets/vendor/katex/katex.min.css",
  "assets/vendor/katex/katex.min.js",
  "assets/vendor/katex/auto-render.min.js",
  "content/index.js",
  ...CONTENT,
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable.png"
];

/* KaTeX ships 20 font files. Rather than list them here — a second copy to
   forget to update, exactly the trap the topic list used to be — read them
   out of the stylesheet that already names them. */
async function katexFonts() {
  const res = await fetch("assets/vendor/katex/katex.min.css");
  const css = await res.text();
  const urls = [...css.matchAll(/url\(([^)]+)\)/g)].map(m => "assets/vendor/katex/" + m[1].replace(/["']/g, ""));
  return [...new Set(urls)];
}

self.addEventListener("install", e => {
  e.waitUntil(
    katexFonts()
      .catch(() => [])
      .then(fonts => caches.open(CACHE).then(c => c.addAll([...ASSETS, ...fonts])))
      .catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
  self.clients.claim();
});

/* Cache-first for our assets, network fallback for anything else. Everything
   the app needs is now same-origin and precached, so the network path is a
   backstop rather than the way maths gets rendered. */
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => hit);
    })
  );
});
