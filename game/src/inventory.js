// The inventory strip along the bottom of the screen, and the dialogue box
// above it. Items are drawn as small canvas icons — a key, a letter, an oil
// can — so the strip reads in a screenshot without any image files.
import { W, H } from './state.js';
import { ITEMS } from './hotspots.js';

export const STRIP_Y = 628;
export const STRIP_H = 92;

export function drawItemIcon(ctx, id, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  if (id === 'key') {
    ctx.strokeStyle = '#c9a13a';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(-8, -6, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.lineTo(18, 8);
    ctx.moveTo(12, 3);
    ctx.lineTo(16, 9);
    ctx.moveTo(16, -1);
    ctx.lineTo(20, 5);
    ctx.stroke();
  } else if (id === 'letter') {
    ctx.fillStyle = '#f0e6cc';
    ctx.fillRect(-14, -16, 28, 32);
    ctx.strokeStyle = '#8a7a58';
    ctx.lineWidth = 2;
    ctx.strokeRect(-14, -16, 28, 32);
    ctx.strokeStyle = '#3a3a5a';
    ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-9, -8 + i * 8);
      ctx.lineTo(9, -8 + i * 8);
      ctx.stroke();
    }
  } else if (id === 'oil') {
    ctx.fillStyle = '#c9a13a';
    ctx.fillRect(-12, -10, 24, 22);
    ctx.fillRect(-16, -16, 10, 8);
    ctx.beginPath();
    ctx.moveTo(12, -6);
    ctx.lineTo(22, -14);
    ctx.lineTo(22, -2);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#8a6a2f';
    ctx.fillRect(-12, 12, 24, 4);
  }
  ctx.restore();
}

export function drawInventory(ctx, state, hover) {
  ctx.fillStyle = 'rgba(12,10,24,0.92)';
  ctx.fillRect(0, STRIP_Y, W, STRIP_H);
  ctx.strokeStyle = '#6e5630';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, STRIP_Y);
  ctx.lineTo(W, STRIP_Y);
  ctx.stroke();
  ctx.fillStyle = '#c9b896';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('INVENTORY', 16, STRIP_Y + 22);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#8a7a9a';
  ctx.fillText('click an item to use it  ·  Esc to put it away  ·  R to restart', 16, STRIP_Y + 74);
  const slots = state.inventory;
  for (let i = 0; i < 4; i++) {
    const x = 150 + i * 92;
    const y = STRIP_Y + 12;
    const selected = slots[i] && state.selectedItem === slots[i];
    ctx.fillStyle = selected ? 'rgba(232,185,58,0.35)' : 'rgba(255,255,255,0.06)';
    ctx.strokeStyle = selected ? '#e8b93a' : '#5a4a6a';
    ctx.lineWidth = selected ? 3 : 1.5;
    ctx.beginPath();
    ctx.roundRect(x, y, 68, 68, 8);
    ctx.fill();
    ctx.stroke();
    if (slots[i]) {
      drawItemIcon(ctx, slots[i], x + 34, y + 30, 1.1);
      ctx.fillStyle = '#e8dcc0';
      ctx.font = '11px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText(ITEMS[slots[i]].name, x + 34, y + 58);
    }
  }
  if (hover && hover.item) {
    ctx.fillStyle = '#e8dcc0';
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(ITEMS[hover.item].blurb, 560, STRIP_Y + 74);
  }
}

export function inventorySlotAt(state, x, y) {
  if (y < STRIP_Y + 12 || y > STRIP_Y + 80) return null;
  for (let i = 0; i < 4; i++) {
    const sx = 150 + i * 92;
    if (x >= sx && x <= sx + 68) {
      const id = state.inventory[i];
      return id ? { item: id, index: i } : { item: null, index: i };
    }
  }
  return null;
}

export function drawDialogue(ctx, state) {
  const boxY = 500;
  const boxH = 112;
  ctx.fillStyle = 'rgba(10,8,20,0.88)';
  ctx.beginPath();
  ctx.roundRect(280, boxY, 720, boxH, 10);
  ctx.fill();
  ctx.strokeStyle = '#6e5630';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#e8b93a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.dialogue.speaker, 304, boxY + 26);
  ctx.fillStyle = '#f0e6cc';
  ctx.font = '16px Georgia, serif';
  wrapText(ctx, state.dialogue.text, 304, boxY + 52, 672, 22);
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '13px Georgia, serif';
  ctx.fillText(state.hint, 304, boxY + 96);
}

export function wrapText(ctx, text, x, y, maxW, lh) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (ctx.measureText(test).width > maxW && line) {
      ctx.fillText(line, x, cy);
      line = w;
      cy += lh;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

export function drawHoverLabel(ctx, label, x, y) {
  if (!label) return;
  ctx.font = 'bold 14px Georgia, serif';
  const w = ctx.measureText(label).width + 20;
  const lx = Math.max(8, Math.min(W - w - 8, x + 14));
  const ly = Math.max(8, y - 34);
  ctx.fillStyle = 'rgba(10,8,20,0.9)';
  ctx.beginPath();
  ctx.roundRect(lx, ly, w, 26, 6);
  ctx.fill();
  ctx.strokeStyle = '#e8b93a';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#ffd97a';
  ctx.textAlign = 'left';
  ctx.fillText(label, lx + 10, ly + 18);
}

export function drawWinBanner(ctx, state, t) {
  if (!state.flags.won) return;
  const pulse = 0.75 + Math.sin(t / 400) * 0.1;
  ctx.fillStyle = `rgba(10,8,20,${0.82 * pulse + 0.1})`;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffd97a';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('THE LAMP IS LIT!', W / 2, 300);
  ctx.fillStyle = '#f0e6cc';
  ctx.font = '22px Georgia, serif';
  ctx.fillText('The beam sweeps the sea — the boat will see us.', W / 2, 350);
  ctx.fillText('Brine squawks with joy. The keeper would be proud.', W / 2, 384);
  ctx.fillStyle = '#8a7a9a';
  ctx.font = '16px Georgia, serif';
  ctx.fillText('Press R to play again', W / 2, 440);
}
