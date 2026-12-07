// Synthesized sounds only — no audio files. WebAudio oscillators and noise,
// started on the first user gesture so browsers allow them.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return null;
    }
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function unlockAudio() {
  ac();
}

export function setMuted(m) {
  muted = m;
}

function tone(freq, dur, type = 'sine', vol = 0.08, when = 0, slideTo = null) {
  if (muted) return;
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime + when;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

export function playClick() {
  tone(620, 0.07, 'triangle', 0.05);
}

export function playPickup() {
  tone(523, 0.1, 'sine', 0.09);
  tone(784, 0.14, 'sine', 0.09, 0.09);
}

export function playSquawk() {
  // A parrot squawk: two fast descending chirps.
  tone(1400, 0.12, 'sawtooth', 0.05, 0, 700);
  tone(1500, 0.1, 'sawtooth', 0.045, 0.13, 800);
}

export function playUnlock() {
  tone(330, 0.08, 'square', 0.04);
  tone(440, 0.08, 'square', 0.04, 0.09);
  tone(660, 0.16, 'square', 0.05, 0.18);
}

export function playSplash() {
  tone(300, 0.35, 'sine', 0.05, 0, 90);
}

export function playWin() {
  // A small rising arpeggio when the lamp lights.
  [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, 'sine', 0.09, i * 0.13));
}

export function playThud() {
  tone(120, 0.12, 'sine', 0.09, 0, 60);
}
