// Tiny WebAudio synth: soft chimes for finds, a dull thock for misses.
// Created lazily on the first user gesture; M toggles mute.

let ctx = null;
let muted = false;

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, at, dur, type = 'sine', gain = 0.16) {
  const ac = ensure();
  if (!ac || muted) return;
  const t0 = ac.currentTime + at;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  amp.gain.setValueAtTime(0, t0);
  amp.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  get muted() { return muted; },
  toggleMute() {
    muted = !muted;
    return muted;
  },
  found(combo = 1) {
    const base = 660 * Math.pow(1.059, Math.min(combo - 1, 7));
    tone(base, 0, 0.28, 'sine', 0.18);
    tone(base * 1.5, 0.07, 0.34, 'sine', 0.14);
  },
  miss() {
    tone(150, 0, 0.18, 'triangle', 0.16);
    tone(110, 0.05, 0.2, 'triangle', 0.12);
  },
  hint() {
    tone(1046, 0, 0.22, 'sine', 0.1);
    tone(1568, 0.1, 0.3, 'sine', 0.08);
  },
  tick() {
    tone(880, 0, 0.06, 'square', 0.035);
  },
  win() {
    [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, i * 0.11, 0.5, 'sine', 0.16));
  },
  lose() {
    [392, 330, 262].forEach((f, i) => tone(f, i * 0.16, 0.42, 'triangle', 0.14));
  },
  click() {
    tone(520, 0, 0.07, 'sine', 0.07);
  },
};
