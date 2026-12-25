/* Home Screen (web) version: saves the whole game on first open, then plays with no internet.
   Change VERSION whenever any file changes, so iPads pick up the update. */
const VERSION = "yummy-lunchbox-1";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-512.png",
  "assets/food/broccoli.png",
  "assets/food/carrot_star.png",
  "assets/food/ebi_tempura.png",
  "assets/food/octopus_sausage.png",
  "assets/food/onigiri.png",
  "assets/food/salmon_roll.png",
  "assets/food/strawberry.png",
  "assets/food/tamago.png",
  "assets/special/confetti_fx.png",
  "assets/special/golden_onigiri.png",
  "assets/special/golden_star.png",
  "assets/special/mega_tamago.png",
  "assets/special/soy_sauce_panda.png",
  "assets/ui/bento_frame.png",
  "assets/ui/icon_mute.png",
  "assets/ui/icon_next_turn.png",
  "assets/ui/icon_reset.png",
  "assets/ui/token_daddy.png",
  "assets/ui/token_jeanine.png",
  "assets/ui/token_jeric.png",
  "assets/ui/token_mummy.png",
  "audio/bgm_lunchbox.mp3",
  "audio/clear_row.mp3",
  "audio/mega_bite.mp3",
  "audio/next_turn.mp3",
  "audio/place_crunch.mp3",
  "audio/place_rice.mp3",
  "audio/tray_full.mp3",
  "audio/ui_tap.mp3"
];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("yummy-lunchbox-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
