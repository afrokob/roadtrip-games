/* Home Screen (web) version: saves the whole game on first open, then plays with no internet.
   Change VERSION whenever any file changes, so iPads pick up the update. */
const VERSION = "juicy-crate-1";
const FILES = [
  "./",
  "index.html",
  "logic.js",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-512.png",
  "audio/blender.mp3",
  "audio/glass_full.mp3",
  "audio/music.mp3",
  "audio/nope.mp3",
  "audio/over.mp3",
  "audio/pick.mp3",
  "audio/plop.mp3",
  "audio/squish1.mp3",
  "audio/squish2.mp3",
  "audio/squish3.mp3",
  "audio/squish4.mp3",
  "audio/squish5.mp3",
  "audio/voice_crate_full.mp3",
  "audio/voice_delicious.mp3",
  "audio/voice_fruity.mp3",
  "audio/voice_juicy.mp3",
  "audio/voice_smoothie.mp3",
  "audio/voice_squeaky.mp3",
  "audio/voice_super_juicy.mp3",
  "audio/voice_tasty.mp3",
  "audio/voice_yummy.mp3",
  "fruit/blender.png",
  "fruit/blueberry.png",
  "fruit/dragonfruit.png",
  "fruit/grape.png",
  "fruit/kiwi.png",
  "fruit/lemon.png",
  "fruit/orange.png",
  "fruit/strawberry.png"
];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("juicy-crate-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
