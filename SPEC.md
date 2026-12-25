# Family iPad Game Build Log: DiDi Ride Edition

## Origin Story & LinkedIn Context
- **The Problem:** Keeping a 9-year-old (Jeric) and a 6-year-old (Jeanine) engaged with Mummy & Daddy on long DiDi rides without handing them solitary brain-rot games.
- **The Moment:** Sat down with Jeric and Jeanine to brainstorm custom turn-based pass-and-play iPad games for Claude to build.
- **The Kid Negotiation (Real Product Discovery):**
  - Kids love spatial puzzles like *Block Blast*, so I wanted something familiar without just cloning it.
  - Proposed a mashup (*Bento Breakout*) to combine Jeanine's love for cute food and Jeric's push for an escape room. They rejected the mashup immediately.
  - Pivoted to **two separate games**: cozy for Jeanine, cute-scary for Jeric (with visuals safe enough that Jeanine can still play).
- **The Stack:** Claude (single-file HTML5/React web app, `touch-action: none` for bumpy roads, zero timers, offline-ready) + ElevenLabs (pre-generated local MP3 SFX) + AI visual assets stored in Google Drive.
- **LinkedIn Angles to Write About Later:**
  1. *Building software with kids as the toughest stakeholders* (why the "compromise" mashup failed and splitting into 2 focused products won).
  2. *Designing for real-world constraints* (DiDi bumps → big tap targets, no timers, offline-first bundled MP3s).
  3. *Weekend AI workflow:* Brainstorm → Notion spec → Drive assets + ElevenLabs SFX → Claude build.

---

# Game 1: Yummy Lunchbox (Jeanine's Pick)
**Format:** 4-player turn-based pass-and-play (Jeric → Jeanine → Mummy → Daddy)
**Core Mechanic:** 6×6 wooden bento grid. Pick 1 of 3 food pieces from the conveyor belt and tap/drag into the tray. Clear full rows/columns or match adjacent foods to trigger a "Mega Bite!" combo.

## Asset Checklist (Google Drive)
- Food Block Tiles (PNG, transparent): Onigiri, Tamago, Octopus Sausage, Broccoli, Salmon Roll, Carrot Star, Ebi Tempura, Strawberry
- Special/Combo Tiles: Golden Onigiri, Mega Tamago, Soy Sauce Panda, Golden Star, Confetti FX
- UI Icons: 4 player turn tokens (Jeric, Jeanine, Mummy, Daddy), Mute button, Reset, Next Turn, Pass!, 6×6 wooden grid frame

## ElevenLabs SFX Checklist (Bundle as local MP3s)
- `place_rice.mp3` — soft squishy rice pat
- `place_crunch.mp3` — crispy tempura crunch
- `clear_row.mp3` — popping bubble ping / chime
- `mega_bite.mp3` — cheerful "Yummy!" / "Mega Bite!" combo chime
- `next_turn.mp3` — gentle wooden bento clack + bright bell

---

# Game 2: The Whispering Toy Museum (Jeric's Pick)
**Format:** 4-player co-op turn-based escape room (zero timers, eerie-cute *Coraline*/*Luigi's Mansion* vibe so Jeanine can play too)
**Premise:** Locked inside an old toy museum after closing time. Tall eerie shadows stretch across the hallway, and a mischievous shadow-cat has hidden the exit keys inside three rattling display cases.

## The 3 Rooms / Puzzles
1. **The Mask Hallway:** Flip and match spooky-cute wooden masks to calm the rattling display glass.
2. **The Train Set:** Slide railway track tiles together in the dark to guide a tiny lantern train into the tunnel and reveal a secret code.
3. **The Grand Exit Door:** Piece together broken key shards inside a glowing keyhole lock while the hallway lights flicker.

## Asset Checklist (Google Drive)
- Backgrounds: Dimly lit wooden museum hallway (flickering lantern vignette), antique display shelf, wooden train table, grand double exit door
- Characters/Props: Mischievous glowing-eyed shadow-cat, cute-creepy wooden masks (4–6 matching pairs), sliding brass railway tiles, tiny lantern train sprite, broken golden key shards
- UI Icons: 4 player turn tokens, Mute button, Hint lantern (glows when tapped), Room progress indicator (3 keyholes)

## ElevenLabs SFX Checklist (Bundle as local MP3s)
- `glass_rattle.mp3` — subtle spooky display glass rattle
- `mask_flip.mp3` — hollow wooden clack
- `train_chug.mp3` — soft vintage toy train chug + gentle brass whistle
- `cat_purr_whisper.mp3` — playful spooky meow/whisper cue
- `key_unlock.mp3` — heavy antique brass lock click + resonant chime
