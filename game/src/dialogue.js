// Every line anyone says. Brine the parrot remembers what Wren has done,
// so his lines change with the story flags — talk to him again after each
// discovery and he comments on it.
import { note } from './state.js';

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
  note(state, `${speaker}: ${text}`);
  const status = document.getElementById('status');
  if (status) status.textContent = `${speaker}: ${text}`;
}

export function parrotLine(state) {
  const f = state.flags;
  if (f.lampLit) return 'Brine puffs his chest. "Light! Light! The boat will see! Squawk!"';
  if (f.lampOiled) return '"Oil in the lamp, girl! Now pull the chain — twice, mind you. Twice!"';
  if (f.letterShown) {
    if (f.chestOpen) return '"The oil can is in the chest, I told you! Pour it in the lamp, then pull the chain!"';
    return '"Your letter says it plain: the oil is in the sea-chest. The key is under the rug, if you lost it again."';
  }
  if (f.chestOpen) return '"Open! Open! What did the old man hide in there? Something shiny, I bet."';
  if (f.foundLetter) return '"A letter! Letters are for reading, not for waving at parrots. Unless it is for me?"';
  if (f.foundKey) return '"A key! Keys open things, girl. Try the sea-chest, the big one by the door."';
  if (f.lookedScope) return '"Saw the boat, did you? It comes at midnight, high tide. The lamp must burn by then."';
  if (f.readChart) return '"Tide chart, tide chart. High tide at midnight — the boat cannot wait for a dark lamp."';
  if (f.metParrot) return '"Still here? The keeper rowed out at dawn and never came back. The lamp is yours now, girl."';
  return '"Squawk! A visitor! The keeper is gone, girl — rowed out at dawn and never came back."';
}

export function talkToParrot(state) {
  const f = state.flags;
  const first = !f.metParrot;
  f.metParrot = true;
  say(state, 'Brine the parrot', parrotLine(state));
  return first;
}

export function showLetterToParrot(state) {
  const f = state.flags;
  f.letterShown = true;
  f.metParrot = true;
  say(
    state,
    'Brine the parrot',
    '"That handwriting — that is the keeper\'s! He wrote: oil in the sea-chest, chain twice, mind the gulls. He planned this, girl!"',
  );
}

export function introLine(state) {
  say(
    state,
    'Wren',
    'The keeper is gone, the lamp is dark, and the boat comes at midnight. I have to light the lamp myself.',
  );
}

export function winLine(state) {
  say(
    state,
    'Wren',
    'The lamp is lit! The beam sweeps the sea — the boat will see us. The keeper would be proud.',
  );
}
