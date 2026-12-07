# The Keeper's Lamp

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A cozy point-and-click mystery for make.fun's best point and click game bounty.
The lighthouse keeper has vanished, the lamp is dark, and the boat comes at
midnight. Play as Wren, the keeper's apprentice: explore the cottage, read
the tide chart, peer through the brass telescope, and talk to Brine the
parrot — who remembers everything you do.

## How to play

- **Click** anywhere to walk there; click a hotspot and Wren walks over and uses it.
- **Hover** to see what a click will do (Look / Talk / Take / Unlock / Light…).
- **Click an inventory item** to pick it up, then click something to use it on.
  `Esc` or right-click puts it away. `1`–`4` select items, arrow keys walk, `R` restarts.
- **The puzzle:** find the rusty key (under the hearth rug) and the torn letter
  (on the desk). Show the letter to Brine, unlock the sea-chest, oil the great
  lamp, and pull the chain — light the lamp before midnight and the boat sees you.

## The game

- Static files under `game/` — no build step, no network requests, no audio files
  (all sounds are synthesized with WebAudio). Open `game/index.html` in desktop Chrome.
- `game/src/` is split by job: `state.js` (session state), `scene.js` (the painted
  cottage), `characters.js` (Wren + walking), `hotspots.js` (interactions),
  `dialogue.js` (Brine's memory), `inventory.js` (strip + dialogue box),
  `audio.js` (synth sounds), `shots.js` (staged screenshot states), `main.js` (loop + input).
- `main.ts` copies `game/` + `screenshots/` to `/output` and writes `dossier.json`.
- Screenshots in `screenshots/` are real renders of the game, taken headless:
  the cover shows the cottage, Wren, the hotspots, Brine's dialogue line, and
  the inventory holding the key and the letter.

## License

MIT — see `LICENSE`.
