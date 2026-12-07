// Wren, the keeper's apprentice: a small figure in a yellow oilskin coat
// and a red scarf, drawn by silhouette so she reads at a glance. She walks
// to wherever you click, then does what you asked.
import { FLOOR_Y } from './state.js';

const WALK_SPEED = 260; // scene pixels per second

export function updateWalk(state, dt) {
  if (state.wrenTargetX === null) {
    state.walking = false;
    return;
  }
  const dx = state.wrenTargetX - state.wrenX;
  if (Math.abs(dx) < 4) {
    state.wrenX = state.wrenTargetX;
    state.wrenTargetX = null;
    state.walking = false;
    const action = state.pendingAction;
    state.pendingAction = null;
    if (action) action(state);
    return;
  }
  state.walking = true;
  state.wrenFacing = dx > 0 ? 1 : -1;
  state.wrenX += Math.sign(dx) * WALK_SPEED * dt;
}

export function drawWren(ctx, state, t) {
  const x = state.wrenX;
  const y = FLOOR_Y + 42;
  const bob = state.walking ? Math.abs(Math.sin(t / 90)) * 4 : Math.sin(t / 900) * 1.5;
  const legSwing = state.walking ? Math.sin(t / 90) * 10 : 0;
  ctx.save();
  ctx.translate(x, y - bob);
  ctx.scale(state.wrenFacing, 1);
  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, bob + 2, 26, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Legs.
  ctx.strokeStyle = '#2a2a3a';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, -34);
  ctx.lineTo(-6 + legSwing, 0);
  ctx.moveTo(6, -34);
  ctx.lineTo(6 - legSwing, 0);
  ctx.stroke();
  // Yellow oilskin coat.
  ctx.fillStyle = '#e8b93a';
  ctx.beginPath();
  ctx.moveTo(-16, -78);
  ctx.quadraticCurveTo(0, -88, 16, -78);
  ctx.lineTo(20, -30);
  ctx.quadraticCurveTo(0, -22, -20, -30);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#c89a2a';
  ctx.fillRect(-2, -78, 4, 48);
  // Red scarf, fluttering.
  ctx.fillStyle = '#b03030';
  ctx.fillRect(-12, -80, 24, 8);
  ctx.beginPath();
  ctx.moveTo(-10, -74);
  ctx.quadraticCurveTo(-26, -68 + Math.sin(t / 300) * 3, -30, -60);
  ctx.lineTo(-22, -58);
  ctx.quadraticCurveTo(-14, -64, -8, -72);
  ctx.closePath();
  ctx.fill();
  // Head and hair.
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath();
  ctx.arc(0, -92, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#4a2f1c';
  ctx.beginPath();
  ctx.arc(-2, -96, 13, Math.PI * 0.9, Math.PI * 1.9);
  ctx.fill();
  ctx.fillRect(-15, -96, 6, 14);
  // Eye.
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(6, -93, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
