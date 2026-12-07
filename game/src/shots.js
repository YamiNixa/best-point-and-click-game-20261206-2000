// Staged states for the screenshots, driven through the same state the
// game itself uses (?shot=cover|parrot|chest|win). Each one is a real render
// of the game's own code at a moment a player can reach by playing.
import { addItem } from './state.js';
import { say } from './dialogue.js';

export function applyShot(state, name) {
  const f = state.flags;
  if (name === 'cover') {
    // The complete game at a glance: Wren mid-room, Brine talking, the key
    // and the letter in the inventory, all hotspots in view.
    f.metParrot = true;
    f.foundKey = true;
    f.foundLetter = true;
    f.readChart = true;
    addItem(state, 'key');
    addItem(state, 'letter');
    state.wrenX = 620;
    say(state, 'Brine the parrot', '"A letter! Letters are for reading, not for waving at parrots. Unless it is for me?"');
    state.hint = 'Show the torn letter to Brine the parrot.';
    return true;
  }
  if (name === 'parrot') {
    f.metParrot = true;
    f.foundKey = true;
    f.foundLetter = true;
    f.letterShown = true;
    f.readChart = true;
    f.lookedScope = true;
    addItem(state, 'key');
    state.wrenX = 830;
    say(state, 'Brine the parrot', '"That handwriting — that is the keeper\'s! He wrote: oil in the sea-chest, chain twice, mind the gulls. He planned this, girl!"');
    state.hint = 'Brine read the letter. Open the sea-chest and oil the lamp.';
    return true;
  }
  if (name === 'chest') {
    f.metParrot = true;
    f.foundKey = true;
    f.foundLetter = true;
    f.letterShown = true;
    f.chestOpen = true;
    addItem(state, 'letter');
    state.wrenX = 220;
    say(state, 'Wren', 'The key turns with a rusty groan. Inside the sea-chest: a brass oil can, and the smell of kerosene.');
    state.hint = 'Take the oil can from the chest.';
    return true;
  }
  if (name === 'win') {
    f.metParrot = true;
    f.foundKey = true;
    f.foundLetter = true;
    f.letterShown = true;
    f.chestOpen = true;
    f.tookOil = true;
    f.lampOiled = true;
    f.lampLit = true;
    f.won = true;
    state.wrenX = 1060;
    say(state, 'Wren', 'The lamp is lit! The beam sweeps the sea — the boat will see us. The keeper would be proud.');
    state.hint = 'You did it! Press R to play again.';
    return true;
  }
  return false;
}
