/* Home Screen (web) version: saves the whole game on first open, then plays with no internet.
   Change VERSION whenever any file changes, so iPads pick up the update. */
const VERSION = "whispering-toy-museum-1";
const FILES = [
  "./",
  "index.html",
  "manifest.webmanifest",
  "icon-180.png",
  "icon-512.png",
  "assets/backgrounds/bg_display_shelf.png",
  "assets/backgrounds/bg_exit_door.png",
  "assets/backgrounds/bg_hallway.png",
  "assets/backgrounds/bg_train_table.png",
  "assets/props/key_shard_gold.png",
  "assets/props/lantern_train.png",
  "assets/props/mask_clockwork.png",
  "assets/props/mask_fox.png",
  "assets/props/mask_ghost_cat.png",
  "assets/props/mask_jester.png",
  "assets/props/mask_moon.png",
  "assets/props/mask_owl.png",
  "assets/props/shadow_cat.png",
  "assets/props/train_tile_curve.png",
  "assets/props/train_tile_straight.png",
  "assets/ui/hint_lantern.png",
  "assets/ui/icon_mute.png",
  "assets/ui/keyhole_progress.png",
  "assets/ui/token_daddy.png",
  "assets/ui/token_jeanine.png",
  "assets/ui/token_jeric.png",
  "assets/ui/token_mummy.png",
  "audio/bgm_museum.mp3",
  "audio/cat_purr_whisper.mp3",
  "audio/glass_rattle.mp3",
  "audio/hint_chime.mp3",
  "audio/key_unlock.mp3",
  "audio/mask_flip.mp3",
  "audio/tile_slide.mp3",
  "audio/train_chug.mp3",
  "audio/victory_escape.mp3"
];
self.addEventListener("install", e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith("whispering-toy-museum-") && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method === "GET") e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
