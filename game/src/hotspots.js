// Hotspots: the clickable things in the cottage. Each one knows its shape,
// where Wren should stand to use it, what the cursor says, and what happens
// when Wren arrives — with or without a selected inventory item.
// Puzzles are solved from the story, not by trying every item on everything:
// the key fits only the chest, the letter means something only to the parrot,
// the oil belongs only in the lamp.
import { addItem, hasItem, removeItem, note } from './state.js';
import {
  say, talkToParrot, showLetterToParrot, winLine,
} from './dialogue.js';
import {
  playClick, playPickup, playSquawk, playUnlock, playSplash, playWin, playThud,
} from './audio.js';

export const ITEMS = {
  key: { name: 'Rusty key', blurb: 'A rusty iron key, warm from the hearth rug.' },
  letter: { name: 'Torn letter', blurb: 'Half a letter in the keeper\'s hand. "…oil in the sea-chest… chain twice…"' },
  oil: { name: 'Oil can', blurb: 'A brass oil can, still half full. Smells of kerosene.' },
};

function chest(state) {
  const f = state.flags;
  if (state.selectedItem === 'key' && !f.chestOpen) {
    f.chestOpen = true;
    removeItem(state, 'key');
    playUnlock();
    say(state, 'Wren', 'The key turns with a rusty groan. Inside the sea-chest: a brass oil can, and the smell of kerosene.');
    state.hint = 'Take the oil can from the chest.';
    return;
  }
  if (state.selectedItem) {
    say(state, 'Wren', `The ${ITEMS[state.selectedItem].name.toLowerCase()} does not fit the sea-chest.`);
    return;
  }
  if (!f.chestOpen) {
    playThud();
    say(state, 'Wren', 'The sea-chest is locked tight. The keeper always hid its key somewhere in this room.');
    state.hint = 'The key is hidden somewhere in the cottage. Look under things.';
    return;
  }
  if (!f.tookOil) {
    f.tookOil = true;
    addItem(state, 'oil');
    playPickup();
    say(state, 'Wren', 'I take the brass oil can. Half full — just enough for one night of light.');
    state.hint = 'Pour the oil into the lamp by the window.';
    return;
  }
  say(state, 'Wren', 'The chest is empty now, except for old charts and the smell of salt.');
}

function tideChart(state) {
  const f = state.flags;
  if (state.selectedItem) {
    say(state, 'Wren', 'The tide chart only wants to be read.');
    return;
  }
  f.readChart = true;
  playClick();
  say(state, 'Wren', 'The tide chart is marked in the keeper\'s hand: HIGH TIDE — MIDNIGHT. The boat comes tonight, and it cannot wait.');
  state.hint = 'The boat comes at midnight. The lamp must burn by then.';
}

function telescope(state) {
  const f = state.flags;
  if (state.selectedItem) {
    say(state, 'Wren', 'The telescope is for looking, not for that.');
    return;
  }
  f.lookedScope = true;
  playSplash();
  say(state, 'Wren', 'Through the brass telescope: a small boat on the dark water, its lantern swinging. It is coming — and it is looking for our light.');
}

function parrot(state) {
  if (state.selectedItem === 'letter') {
    showLetterToParrot(state);
    playSquawk();
    removeItem(state, 'letter');
    state.hint = 'Brine read the letter. Open the sea-chest and oil the lamp.';
    return;
  }
  if (state.selectedItem) {
    say(state, 'Wren', `Brine eyes the ${ITEMS[state.selectedItem].name.toLowerCase()} and shakes his head. "Not for parrots."`);
    return;
  }
  talkToParrot(state);
  playSquawk();
}

function rug(state) {
  const f = state.flags;
  if (state.selectedItem) {
    say(state, 'Wren', 'Nothing to use on the rug.');
    return;
  }
  if (!f.foundKey) {
    f.foundKey = true;
    addItem(state, 'key');
    playPickup();
    say(state, 'Wren', 'Under the hearth rug — a rusty key! The keeper always hid it here. It must fit the sea-chest.');
    state.hint = 'Use the rusty key on the sea-chest.';
    return;
  }
  say(state, 'Wren', 'Just the hearth rug now. Dust, and one parrot feather.');
}

function desk(state) {
  const f = state.flags;
  if (state.selectedItem) {
    say(state, 'Wren', 'The desk has nothing more to give that.');
    return;
  }
  if (!f.foundLetter) {
    f.foundLetter = true;
    addItem(state, 'letter');
    playPickup();
    say(state, 'Wren', 'On the desk, under the inkpot: a torn letter in the keeper\'s hand. Brine the parrot might know what it means.');
    state.hint = 'Show the torn letter to Brine the parrot.';
    return;
  }
  say(state, 'Wren', 'The desk: inkpot, a chewed quill, and a cold cup of tea. Nothing else.');
}

function lamp(state) {
  const f = state.flags;
  if (state.selectedItem === 'oil' && !f.lampOiled) {
    f.lampOiled = true;
    removeItem(state, 'oil');
    playSplash();
    say(state, 'Wren', 'I pour the oil into the lamp. It glugs, full and ready. Now — pull the chain.');
    state.hint = 'Pull the lamp chain to light it!';
    return;
  }
  if (state.selectedItem) {
    say(state, 'Wren', `The lamp does not want the ${ITEMS[state.selectedItem].name.toLowerCase()}.`);
    return;
  }
  if (f.lampLit) {
    say(state, 'Wren', 'The lamp burns bright and steady. The beam sweeps the sea.');
    return;
  }
  if (!f.lampOiled) {
    say(state, 'Wren', 'The lamp is dry as a bone. It needs oil first — the keeper kept a can in the sea-chest.');
    state.hint = 'The lamp needs oil. Find the oil can.';
    return;
  }
  f.lampLit = true;
  f.won = true;
  playWin();
  winLine(state);
  state.hint = 'You did it! Press R to play again.';
  note(state, 'WIN: the lamp is lit.');
}

function door(state) {
  if (state.selectedItem) {
    say(state, 'Wren', 'Not out there — the night is for the lamp, not for wandering.');
    return;
  }
  say(state, 'Wren', 'The door is barred against the sea wind. My work is in here: light the lamp.');
}

// id, label shown on hover, rect in scene pixels, stand x, action.
export const HOTSPOTS = [
  { id: 'chest', label: 'Sea-chest', verb: (s) => (s.flags.chestOpen ? 'Open' : 'Unlock'), x: 96, y: 470, w: 150, h: 90, standX: 190, run: chest },
  { id: 'chart', label: 'Tide chart', verb: () => 'Read', x: 300, y: 170, w: 130, h: 110, standX: 365, run: tideChart },
  { id: 'scope', label: 'Brass telescope', verb: () => 'Look', x: 560, y: 130, w: 150, h: 170, standX: 640, run: telescope },
  { id: 'parrot', label: 'Brine the parrot', verb: () => 'Talk', x: 830, y: 200, w: 110, h: 130, standX: 880, run: parrot },
  { id: 'rug', label: 'Hearth rug', verb: (s) => (s.flags.foundKey ? 'Look' : 'Lift'), x: 430, y: 560, w: 220, h: 60, standX: 540, run: rug },
  { id: 'desk', label: "Keeper's desk", verb: (s) => (s.flags.foundLetter ? 'Look' : 'Search'), x: 1000, y: 380, w: 170, h: 180, standX: 1060, run: desk },
  { id: 'lamp', label: 'The great lamp', verb: (s) => (s.flags.lampLit ? 'Look' : 'Light'), x: 1120, y: 60, w: 130, h: 200, standX: 1130, run: lamp },
  { id: 'door', label: 'Cottage door', verb: () => 'Open', x: 0, y: 300, w: 60, h: 260, standX: 90, run: door },
];

export function hotspotAt(x, y) {
  for (let i = HOTSPOTS.length - 1; i >= 0; i--) {
    const h = HOTSPOTS[i];
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function cursorFor(state, x, y) {
  const h = hotspotAt(x, y);
  if (!h) return null;
  const verb = state.selectedItem ? 'Use' : h.verb(state);
  return `${verb} ${h.label}`;
}
