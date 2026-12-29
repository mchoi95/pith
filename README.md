# Pith

Peel a small world in one long ribbon. It opens its eyes and sings the path you cut.

**Play:** https://mchoi95.github.io/pith/ (laptop with a mouse, or a phone held upright)
**Trailer:** [trailer.mp4](trailer.mp4)
**How it went:** [EASY_VS_HARD.md](EASY_VS_HARD.md)

## How to play

Drag. That is all the game will ever ask of you. (Arrow keys work too.)

Everything else is there to be found, so stop reading if you like surprises.

## What is where

| | |
|---|---|
| `src/` | the game |
| `src/cut.js`, `mask.js`, `ribbon.js` | the blade, what is still skin, and the strip that comes off |
| `src/worlds.js`, `skins.js` | every fruit and how its skin is painted |
| `src/songs.js`, `audio.js` | the band parts, and the player that follows your hand |
| `src/robot.js` | the pretend thumb that plays every fruit for testing |
| `tools/` | makes the sound pack, and films the trailer from the real game |
| `docs/IDEAS.md` | the ideas that lost |

To build it: `npm install`, then `./build.sh`, then serve the `dist` folder.

## Credits

- Instruments: [Versilian Community Sample Library](https://github.com/sgossner/VCSL) and
  [VSCO 2 Community Edition](https://github.com/sgossner/VSCO-2-CE), both public domain (CC0).
- The peeling, snapping and squelching sounds were made for this game by `tools/foley.py`.
- Lettering: [Shrikhand](https://github.com/jonpinhorn/shrikhand) and Sofia Sans Extra Condensed (SIL Open Font License).
- Drawing library: [three.js](https://threejs.org) (MIT).
- One of the early sketches (`sketches/yank.html`) uses [matter.js](https://brm.io/matter-js/) (MIT).
- No pictures were used. Every fruit, leaf and cloud is drawn by the game while you watch.
