# Juicy Crate

Drag fruit shapes into the 8x8 crate. Full rows and columns squish into juice and fill a glass. Each full glass adds a blender (clears a 3x3 patch) and slightly harder shapes. No timer.

## Swapping in new art (Grok or anything else)

Replace the files in `fruit/`, keeping the names: `strawberry orange lemon kiwi blueberry grape dragonfruit blender` (.png, square, 512x512, transparent background). Each fruit must be a rounded square that fills the picture edge to edge, because it is one block on the board.

Prompt, once per fruit:

> A single [STRAWBERRY] turned into a chubby rounded-square game block, front view, fills the whole frame edge to edge, glossy 3D candy-like render, juicy highlights, thick [red] rim, slightly darker bottom edge, one clear colour, no face, no text, no shadow, plain solid white background.

Remove the white background before saving. Juice colours are in `JUICE` in `index.html`.

## Sounds

Any file in `audio/` can be replaced by one with the same name. `voice_*.mp3` are the spoken rewards, `squish1` to `squish5` rise with streaks.

## Difficulty

`mix()` and `dealHand()` in `logic.js`. Every hand of three can always be placed in at least one order. Check changes with `node tools/simulate.mjs`.

After changing any file, raise the number in `VERSION` in `sw.js`.
