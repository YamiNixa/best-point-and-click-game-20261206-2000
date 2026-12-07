// The painted cottage: one dusk interior, drawn fresh every frame on canvas.
// Warm hearth light against a cold blue sea-window, with the great lamp
// glowing in the corner once it is lit. No images — every brush stroke is code.
import { W, H, FLOOR_Y } from './state.js';

function skyGradient(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#2b2350');
  g.addColorStop(0.45, '#4a3a6e');
  g.addColorStop(0.7, '#8a5a6e');
  g.addColorStop(1, '#1c1430');
  return g;
}

function drawWall(ctx, state) {
  ctx.fillStyle = '#3a2b3f';
  ctx.fillRect(0, 0, W, FLOOR_Y + 40);
  // Stone courses.
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  ctx.lineWidth = 2;
  for (let y = 60; y < FLOOR_Y; y += 52) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  for (let y = 60; y < FLOOR_Y; y += 52) {
    const off = ((y / 52) % 2) * 90;
    for (let x = off; x < W; x += 180) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 52);
      ctx.stroke();
    }
  }
  // Warm hearth glow on the left wall.
  const glow = ctx.createRadialGradient(180, 520, 10, 180, 520, 340);
  glow.addColorStop(0, 'rgba(255,170,80,0.28)');
  glow.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, FLOOR_Y + 40);
}

function drawWindow(ctx, state) {
  // The round sea-window: dusk sky, a sliver of moon, the dark sea.
  const cx = 640;
  const cy = 210;
  const r = 105;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  const sky = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  sky.addColorStop(0, '#1d2a55');
  sky.addColorStop(0.55, '#c96a4a');
  sky.addColorStop(1, '#0e1a33');
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Moon.
  ctx.fillStyle = '#f4e8c8';
  ctx.beginPath();
  ctx.arc(cx + 42, cy - 48, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(29,42,85,0.55)';
  ctx.beginPath();
  ctx.arc(cx + 48, cy - 52, 14, 0, Math.PI * 2);
  ctx.fill();
  // Sea.
  ctx.fillStyle = '#12233f';
  ctx.fillRect(cx - r, cy + 38, r * 2, r);
  // Gulls crossing the dusk sky, drifting with time.
  ctx.strokeStyle = 'rgba(20,16,33,0.8)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    const gx = cx - 70 + ((Date.now() / 40 + i * 70) % 160);
    const gy = cy - 62 + i * 14 + Math.sin(Date.now() / 500 + i) * 3;
    ctx.beginPath();
    ctx.moveTo(gx - 8, gy);
    ctx.quadraticCurveTo(gx - 2, gy - 5, gx, gy);
    ctx.quadraticCurveTo(gx + 2, gy - 5, gx + 8, gy);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(244,232,200,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 4; i++) {
    const y = cy + 52 + i * 14;
    ctx.beginPath();
    ctx.moveTo(cx - 80 + i * 8, y);
    ctx.quadraticCurveTo(cx - 20, y - 5, cx + 40 - i * 6, y);
    ctx.stroke();
  }
  // The boat, a small lantern swinging — visible once you look through the scope.
  if (state.flags.lookedScope || state.flags.lampLit) {
    ctx.fillStyle = '#0a0f1e';
    ctx.beginPath();
    ctx.moveTo(cx - 30, cy + 62);
    ctx.lineTo(cx + 30, cy + 62);
    ctx.lineTo(cx + 18, cy + 74);
    ctx.lineTo(cx - 18, cy + 74);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd97a';
    ctx.beginPath();
    ctx.arc(cx, cy + 50, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  // Window frame: brass ring + crossbars.
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
}

function drawHearth(ctx) {
  // Fireplace on the left, a low fire burning.
  ctx.fillStyle = '#241a20';
  ctx.fillRect(60, 420, 170, 140);
  ctx.fillStyle = '#4a3430';
  ctx.fillRect(80, 440, 130, 110);
  const fire = ctx.createRadialGradient(145, 530, 4, 145, 530, 70);
  fire.addColorStop(0, '#ffd97a');
  fire.addColorStop(0.5, '#e8703a');
  fire.addColorStop(1, 'rgba(232,112,58,0)');
  ctx.fillStyle = fire;
  ctx.beginPath();
  ctx.ellipse(145, 525, 46, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b1d22';
  ctx.fillRect(55, 400, 180, 22);
  // A kettle on the mantel.
  ctx.fillStyle = '#6e6a72';
  ctx.beginPath();
  ctx.arc(200, 388, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(192, 372, 16, 8);
}

function drawChest(ctx, state) {
  const open = state.flags.chestOpen;
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(100, 500, 140, 62);
  ctx.fillStyle = '#6e4a2c';
  ctx.fillRect(100, 500, 140, 14);
  ctx.strokeStyle = '#2e1c0e';
  ctx.lineWidth = 3;
  ctx.strokeRect(100, 500, 140, 62);
  // Brass bands.
  ctx.fillStyle = '#a8842f';
  ctx.fillRect(118, 500, 10, 62);
  ctx.fillRect(212, 500, 10, 62);
  if (open) {
    // Lid swung open, oil can gone or waiting inside.
    ctx.fillStyle = '#5a3a22';
    ctx.save();
    ctx.translate(100, 500);
    ctx.rotate(-0.9);
    ctx.fillRect(0, -46, 140, 46);
    ctx.restore();
    ctx.fillStyle = '#1c1208';
    ctx.fillRect(106, 506, 128, 20);
    if (!state.flags.tookOil) {
      // The brass oil can peeking out.
      ctx.fillStyle = '#c9a13a';
      ctx.fillRect(150, 492, 34, 26);
      ctx.fillRect(184, 496, 16, 6);
    }
    ctx.fillStyle = '#a8842f';
    ctx.fillRect(162, 524, 16, 14);
  } else {
    ctx.fillStyle = '#a8842f';
    ctx.fillRect(162, 512, 16, 20);
    ctx.beginPath();
    ctx.arc(170, 522, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#2e1c0e';
    ctx.fill();
  }
}

function drawChart(ctx) {
  // The tide chart, pinned to the wall.
  ctx.save();
  ctx.translate(365, 225);
  ctx.rotate(-0.02);
  ctx.fillStyle = '#e8dcc0';
  ctx.fillRect(-65, -55, 130, 110);
  ctx.strokeStyle = '#8a7a58';
  ctx.lineWidth = 3;
  ctx.strokeRect(-65, -55, 130, 110);
  ctx.strokeStyle = '#3a5a8a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let x = -55; x <= 55; x += 5) {
    const y = Math.sin(x / 18) * 22;
    if (x === -55) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = '#7a2a2a';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HIGH TIDE', 0, -32);
  ctx.fillText('MIDNIGHT', 0, 44);
  ctx.restore();
}

function drawTelescope(ctx) {
  // Brass telescope on a tripod by the window.
  ctx.strokeStyle = '#5a4630';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(640, 300);
  ctx.lineTo(600, 420);
  ctx.moveTo(640, 300);
  ctx.lineTo(680, 420);
  ctx.moveTo(640, 300);
  ctx.lineTo(640, 420);
  ctx.stroke();
  ctx.save();
  ctx.translate(640, 240);
  ctx.rotate(-0.5);
  ctx.fillStyle = '#a8842f';
  ctx.fillRect(-70, -14, 140, 28);
  ctx.fillStyle = '#c9a13a';
  ctx.fillRect(-78, -18, 22, 36);
  ctx.fillStyle = '#2a3a55';
  ctx.beginPath();
  ctx.arc(72, 0, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawParrotPerch(ctx, state, t) {
  // Brine's perch: a brass stand by the window.
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(885, 330);
  ctx.lineTo(885, 430);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(885, 330, 34, Math.PI, 0);
  ctx.stroke();
  // Brine himself: a green parrot with a red tail and a yellow beak.
  const bob = Math.sin(t / 450) * 3;
  const x = 885;
  const y = 300 + bob;
  ctx.fillStyle = '#3f8a3a';
  ctx.beginPath();
  ctx.ellipse(x, y, 22, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c0392b';
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 22);
  ctx.lineTo(x + 12, y + 22);
  ctx.lineTo(x, y + 52);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2f6e2c';
  ctx.beginPath();
  ctx.ellipse(x - 18, y - 4, 12, 20, -0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3f8a3a';
  ctx.beginPath();
  ctx.arc(x, y - 34, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f4c542';
  ctx.beginPath();
  ctx.moveTo(x + 12, y - 36);
  ctx.lineTo(x + 30, y - 30);
  ctx.lineTo(x + 12, y - 26);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(x + 6, y - 38, 3, 0, Math.PI * 2);
  ctx.fill();
  // A speech wisp when he has something to say.
  if (state.dialogue.speaker.startsWith('Brine')) {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(x + 46, y - 66, 5, 0, Math.PI * 2);
    ctx.arc(x + 58, y - 78, 8, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawDesk(ctx, state) {
  ctx.fillStyle = '#4a2f1c';
  ctx.fillRect(1000, 470, 170, 18);
  ctx.fillRect(1010, 488, 12, 74);
  ctx.fillRect(1148, 488, 12, 74);
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(1000, 458, 170, 14);
  // Inkpot, quill, cold tea.
  ctx.fillStyle = '#1a1a24';
  ctx.beginPath();
  ctx.arc(1030, 452, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8dcc0';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1060, 458);
  ctx.quadraticCurveTo(1080, 430, 1105, 438);
  ctx.stroke();
  ctx.fillStyle = '#7a6a5a';
  ctx.fillRect(1120, 444, 18, 14);
  if (!state.flags.foundLetter) {
    // The torn letter, half under the inkpot.
    ctx.save();
    ctx.translate(1075, 462);
    ctx.rotate(0.12);
    ctx.fillStyle = '#f0e6cc';
    ctx.fillRect(-26, -14, 52, 28);
    ctx.strokeStyle = '#3a3a5a';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-20, -6 + i * 8);
      ctx.lineTo(20, -6 + i * 8);
      ctx.stroke();
    }
    ctx.restore();
  }
}

function drawLamp(ctx, state, t) {
  // The great lamp in the corner: brass, glass, and — once lit — a beam.
  const lit = state.flags.lampLit;
  const oiled = state.flags.lampOiled;
  if (lit) {
    const beam = ctx.createLinearGradient(1185, 160, 640, 120);
    beam.addColorStop(0, 'rgba(255,220,130,0.5)');
    beam.addColorStop(1, 'rgba(255,220,130,0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(1185, 140);
    ctx.lineTo(1185, 190);
    ctx.lineTo(620, 60);
    ctx.lineTo(620, 260);
    ctx.closePath();
    ctx.fill();
    const halo = ctx.createRadialGradient(1185, 165, 4, 1185, 165, 190);
    halo.addColorStop(0, 'rgba(255,230,150,0.75)');
    halo.addColorStop(1, 'rgba(255,230,150,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(990, 0, 290, 360);
  }
  ctx.fillStyle = '#6e5630';
  ctx.fillRect(1172, 260, 26, 60);
  ctx.fillStyle = '#a8842f';
  ctx.fillRect(1158, 250, 54, 12);
  ctx.fillStyle = oiled || lit ? 'rgba(255,220,130,0.85)' : 'rgba(180,200,220,0.35)';
  ctx.beginPath();
  ctx.ellipse(1185, 195, 34, 52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(1185, 195, 34, 52, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(1151, 195);
  ctx.lineTo(1219, 195);
  ctx.stroke();
  // The pull chain, swaying gently.
  const sway = Math.sin(t / 700) * 3;
  ctx.strokeStyle = '#c9a13a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(1219, 240);
  ctx.lineTo(1219 + sway, 268);
  ctx.stroke();
  ctx.fillStyle = '#c9a13a';
  ctx.beginPath();
  ctx.arc(1219 + sway, 272, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2b2350';
  ctx.beginPath();
  ctx.moveTo(1158, 130);
  ctx.lineTo(1212, 130);
  ctx.lineTo(1204, 148);
  ctx.lineTo(1166, 148);
  ctx.closePath();
  ctx.fill();
}

function drawRug(ctx, state) {
  ctx.save();
  ctx.translate(540, 590);
  ctx.fillStyle = state.flags.foundKey ? '#7a2a2a' : '#8a2f2f';
  ctx.beginPath();
  ctx.ellipse(0, 0, 110, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e8c86a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 88, 18, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 60, 11, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawDoor(ctx) {
  ctx.fillStyle = '#3a2416';
  ctx.fillRect(0, 300, 58, 262);
  ctx.strokeStyle = '#241408';
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 306, 50, 250);
  ctx.fillStyle = '#a8842f';
  ctx.beginPath();
  ctx.arc(44, 430, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(8, 420, 30, 8);
}

function drawFloor(ctx) {
  const g = ctx.createLinearGradient(0, FLOOR_Y, 0, H);
  g.addColorStop(0, '#5a3f28');
  g.addColorStop(1, '#33220f');
  ctx.fillStyle = g;
  ctx.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = FLOOR_Y + 28; y < H; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
}

export function drawScene(ctx, state, t) {
  ctx.fillStyle = '#141021';
  ctx.fillRect(0, 0, W, H);
  drawWall(ctx, state);
  drawWindow(ctx, state);
  drawHearth(ctx);
  drawChart(ctx);
  drawTelescope(ctx);
  drawDoor(ctx);
  drawFloor(ctx);
  drawRug(ctx, state);
  drawChest(ctx, state);
  drawDesk(ctx, state);
  drawLamp(ctx, state, t);
  drawParrotPerch(ctx, state, t);
}
