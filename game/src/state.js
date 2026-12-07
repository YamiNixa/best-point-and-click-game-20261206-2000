// The single source of truth for a play session of The Keeper's Lamp.
// Everything the scene, dialogue and inventory render reads from here.
export const W = 1280;
export const H = 720;
export const FLOOR_Y = 560;

export function freshState() {
  return {
    // Where Wren (the player character) stands, in scene pixels.
    wrenX: 300,
    wrenTargetX: null,
    wrenFacing: 1,
    walking: false,
    // What Wren is walking toward; runs when she arrives.
    pendingAction: null,
    // Story flags. The parrot remembers these and comments on them.
    flags: {
      metParrot: false,
      readChart: false,
      lookedScope: false,
      foundKey: false,
      foundLetter: false,
      chestOpen: false,
      tookOil: false,
      letterShown: false,
      lampOiled: false,
      lampLit: false,
      won: false,
    },
    // Inventory: item ids in the order they were picked up.
    inventory: [],
    selectedItem: null,
    // The dialogue box: who is speaking and what they say.
    dialogue: {
      speaker: 'Wren',
      text: 'The keeper is gone, the lamp is dark, and the boat comes at midnight. I have to light the lamp myself.',
    },
    // Toast line under the dialogue box for small feedback.
    hint: 'Click somewhere to walk. Hover over things to see what they do.',
    log: [],
  };
}

export function addItem(state, id) {
  if (!state.inventory.includes(id)) state.inventory.push(id);
}

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selectedItem === id) state.selectedItem = null;
}

export function note(state, line) {
  state.log.push(line);
  if (state.log.length > 40) state.log.shift();
}
