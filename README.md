# Roadtrip Games — Family iPad Edition

Two offline-ready, 4-player turn-based pass-and-play iPad games built for Jeric (9), Jeanine (6), Mummy, and Daddy on long DiDi rides.

## Games Included

### 1. Yummy Lunchbox (`yummy-lunchbox/`)
- **Playable prototype:** `yummy-lunchbox/index.html` (offline-ready single-file HTML5, zero timers, `touch-action: none`, 6×6 wooden bento grid, tap-to-place & drag-and-drop, Mega Bite combos).
- **Visual assets (`yummy-lunchbox/assets/`):** 21 transparent 512×512 RGBA PNGs (`food/` 8 tiles, `special/` 5 tiles, `ui/` 4 family turn tokens + mute/reset/next-turn icons + bento frame).
- **Audio (`yummy-lunchbox/audio/`):** 8 ElevenLabs MP3s — 5 core SFX (`place_rice`, `place_crunch`, `clear_row`, `mega_bite`, `next_turn`), 2 bonus cues (`tray_full`, `ui_tap`), and 1 seamless 28s loopable BGM (`bgm_lunchbox.mp3`).

### 2. The Whispering Toy Museum (`whispering-toy-museum/`)
- **Playable prototype:** `whispering-toy-museum/index.html` (offline-ready single-file HTML5, eerie-cute Coraline/Luigi's Mansion vibe safe for a 6-year-old, zero timers, 3 rooms: Mask Hallway, Train Set, Grand Exit Door).
- **Visual assets (`whispering-toy-museum/assets/`):** 4 atmospheric 4:3 museum backgrounds (`backgrounds/`) + 18 transparent 512×512 RGBA PNG props & UI icons (`props/`, `ui/`).
- **Audio (`whispering-toy-museum/audio/`):** 9 ElevenLabs MP3s — 5 core SFX (`glass_rattle`, `mask_flip`, `train_chug`, `cat_purr_whisper`, `key_unlock`), 3 bonus cues (`hint_chime`, `tile_slide`, `victory_escape`), and 1 seamless 27s loopable BGM (`bgm_museum.mp3`).

## Putting the games on an iPad

**Home Screen version (no Mac needed).** Host this repo on any https address (GitHub Pages works). On the iPad, open a game in Safari, wait for it to load, then Share → Add to Home Screen. Open it once from the icon while still online. After that it runs full screen with no internet. Change `VERSION` in that game's `sw.js` whenever you change its files.

**Native apps (needs a Mac with Xcode 15 or later).** Open `ios/FamilyGames.xcodeproj`. For each of `YummyLunchbox` and `ToyMuseum`: Signing & Capabilities → choose your Team, plug in the iPad, press Run. With a free Apple ID the app stops opening after 7 days until you press Run again; a paid developer account lasts a year.

The apps bundle the two game folders directly, so there is only one copy of each game to edit. `.github/workflows/ios.yml` builds both apps on a GitHub Mac and saves simulator screenshots.

## Sound

Music and Sounds have separate buttons, and the choice is remembered. Music is looped with Web Audio with the MP3 padding trimmed, so there is no gap.

## Full Design Spec
See [`SPEC.md`](./SPEC.md).
