// The Keeper's Lamp — boot, game loop, input. Click to walk: Wren walks to
// the hotspot and the interaction runs when she arrives, so walking and using
// answer at once. Hovering a hotspot shows what the click will do.
import { W, H, freshState } from './state.js';
import { drawScene } from './scene.js';
import { drawWren, updateWalk } from './characters.js';
import { hotspotAt, cursorFor } from './hotspots.js';
import { say, introLine } from './dialogue.js';
import {
  drawInventory, drawDialogue, drawHoverLabel, drawWinBanner,
  inventorySlotAt, STRIP_Y,
} from './inventory.js';
import { applyShot } from './shots.js';
import { unlockAudio, playClick, playPickup } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

let state = freshState();
let mouse = { x: -1, y: -1 };
let hoverLabel = null;
let hoverSlot = null;
let lastT = performance.now();

// Test hook: the headless play-test drives the game through this.
window.__game = {
  get state() { return state; },
  clickAt(x, y) { handleClick(x, y); },
  reset() { state = freshState(); introLine(state); },
};

function toScene(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * W,
    y: ((e.clientY - r.top) / r.height) * H,
  };
}

function handleClick(x, y) {
  unlockAudio();
  if (state.flags.won) {
    // After the win, any click restarts the story.
    state = freshState();
    introLine(state);
    return;
  }
  // Inventory clicks select (or put away) an item.
  if (y >= STRIP_Y) {
    const slot = inventorySlotAt(state, x, y);
    if (slot && slot.item) {
      state.selectedItem = state.selectedItem === slot.item ? null : slot.item;
      playClick();
      state.hint = state.selectedItem
        ? `Holding the ${slot.item === 'key' ? 'rusty key' : slot.item === 'letter' ? 'torn letter' : 'oil can'} — click something to use it on.`
        : 'Put it away. Click somewhere to walk.';
    }
    return;
  }
  const h = hotspotAt(x, y);
  if (h) {
    state.wrenTargetX = h.standX;
    state.pendingAction = h.run;
    playClick();
    return;
  }
  // Empty floor: just walk there.
  state.wrenTargetX = Math.max(40, Math.min(W - 40, x));
  state.pendingAction = null;
  playClick();
}

canvas.addEventListener('click', (e) => {
  const p = toScene(e);
  handleClick(p.x, p.y);
});

canvas.addEventListener('mousemove', (e) => {
  const p = toScene(e);
  mouse = p;
  hoverLabel = cursorFor(state, p.x, p.y);
  hoverSlot = p.y >= STRIP_Y ? inventorySlotAt(state, p.x, p.y) : null;
  canvas.style.cursor = hoverLabel ? 'pointer' : 'default';
});

canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  state.selectedItem = null;
});

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') state.selectedItem = null;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    // Keyboard walking: nudge Wren along the floor, cancelling any errand.
    state.pendingAction = null;
    state.wrenTargetX = Math.max(
      40,
      Math.min(W - 40, state.wrenX + (e.key === 'ArrowRight' ? 60 : -60)),
    );
    return;
  }
  if (e.key === 'r' || e.key === 'R') {
    state = freshState();
    introLine(state);
  }
  if (e.key >= '1' && e.key <= '4') {
    const id = state.inventory[Number(e.key) - 1];
    if (id) {
      state.selectedItem = state.selectedItem === id ? null : id;
      playPickup();
    }
  }
  if (e.key === 'm' || e.key === 'M') {
    import('./audio.js').then((m) => m.setMuted(true));
  }
});

function frame(now) {
  const dt = Math.min(0.05, (now - lastT) / 1000);
  lastT = now;
  updateWalk(state, dt);
  drawScene(ctx, state, now);
  drawWren(ctx, state, now);
  drawDialogue(ctx, state);
  drawInventory(ctx, state, hoverSlot);
  drawHoverLabel(ctx, hoverLabel, mouse.x, mouse.y);
  drawWinBanner(ctx, state, now);
  requestAnimationFrame(frame);
}

// A staged screenshot (?shot=cover|parrot|chest|win) sets the story state
// before the first frame, exactly as a player would reach it.
const shot = new URLSearchParams(location.search).get('shot');
if (shot) applyShot(state, shot);
else introLine(state);
window.__gameReady = true;
requestAnimationFrame(frame);
