// The Twin Dioramas — a spot-the-difference game in six hand-painted scenes.
// Two near-identical pictures sit side by side; click (or steer the brass
// lens with the keyboard and press Enter) wherever they disagree. Seven
// differences hide in every scene. Finds ring both twins and count down the
// big counter; misses cost time; hints pulse around one unfound difference.

import { PANEL_W, PANEL_H, rr, fillRR, circle, ellipse, line, star, text } from './art.js';
import { LEVELS } from './scenes.js';
import { sfx } from './audio.js';

const W = 1280;
const H = 720;
const PANELS = [
  { x: 36, y: 118 },
  { x: W - 36 - PANEL_W, y: 118 },
];
const INK = '#2b2340';
const PAPER = '#f7f0dd';
const CORAL = '#e8573f';
const TEAL = '#2e8f86';
const GOLD = '#f2b134';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(location.search);
const SHOTS = {
  harbour: { level: 0, found: ['sail', 'stripe', 'gull'], score: 340, time: 187, hints: 3, msg: 'Found: an extra gull flew in' },
  market: { level: 2, found: ['lantern', 'fruit'], score: 620, time: 154, hints: 2, msg: 'Found: three fruits went missing' },
  desert: { level: 4, found: ['ring', 'telescope', 'flower'], score: 980, time: 121, hints: 3, msg: 'Found: the cactus flower vanished' },
  greenhouse: { level: 5, found: ['sunflower', 'butterfly', 'frog', 'pot'], score: 1240, time: 96, hints: 1, msg: 'Found: the frog found a tiny hat' },
};
const shotName = params.get('shot');
const shot = shotName ? SHOTS[shotName] : null;

const game = {
  state: shot ? 'play' : 'title',
  level: 0,
  found: new Set(),
  score: 0,
  levelScore: 0,
  timeLeft: 0,
  hints: 3,
  misses: 0,
  combo: 0,
  comboAt: -9,
  hintId: null,
  hintUntil: 0,
  message: '',
  messageUntil: 0,
  marks: [],        // wrong-click X marks {panel,x,y,until}
  particles: [],
  cursor: { x: PANELS[0].x + 286, y: PANELS[0].y + 236, seen: false },
  buttons: [],
  best: {},
  now: 0,
};

try {
  game.best = JSON.parse(localStorage.getItem('twin-dioramas-best') || '{}');
} catch { game.best = {}; }

function level() { return LEVELS[game.level]; }
function remaining() { return level().diffs.length - game.found.size; }

function startLevel(index, keepScore = true) {
  game.level = Math.max(0, Math.min(LEVELS.length - 1, index));
  game.found = new Set();
  game.timeLeft = level().time;
  game.hints = 3;
  game.misses = 0;
  game.combo = 0;
  game.hintId = null;
  game.marks = [];
  game.particles = [];
  game.levelScore = 0;
  if (!keepScore) game.score = 0;
  game.state = 'play';
  say(`${level().name} — find ${level().diffs.length} differences`, 3.2);
}

function say(msg, seconds = 2.6) {
  game.message = msg;
  game.messageUntil = game.now + seconds;
}

if (shot) {
  game.level = shot.level;
  game.found = new Set(shot.found);
  game.score = shot.score;
  game.timeLeft = shot.time;
  game.hints = shot.hints;
  game.message = shot.msg;
  game.messageUntil = Infinity;
  game.now = 12.4;
}

/* ---------------- gameplay ---------------- */

function panelAt(x, y) {
  for (let i = 0; i < 2; i++) {
    const p = PANELS[i];
    if (x >= p.x && x < p.x + PANEL_W && y >= p.y && y < p.y + PANEL_H) {
      return { panel: i, x: x - p.x, y: y - p.y };
    }
  }
  return null;
}

function burst(panel, x, y) {
  const p = PANELS[panel];
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2 + (i % 5) * 0.13;
    const sp = 46 + (i % 4) * 26;
    game.particles.push({
      x: p.x + x, y: p.y + y,
      vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 26,
      born: game.now, life: 0.75,
      color: [CORAL, GOLD, TEAL, '#ffffff'][i % 4],
      r: 3 + (i % 3),
    });
  }
}

function guess(x, y) {
  if (game.state !== 'play') return;
  const hit = panelAt(x, y);
  if (!hit) return;
  const diff = level().diffs.find((d) =>
    !game.found.has(d.id) && Math.hypot(d.x - hit.x, d.y - hit.y) <= d.r);
  if (diff) {
    game.found.add(diff.id);
    game.combo = game.now - game.comboAt < 9 ? game.combo + 1 : 1;
    game.comboAt = game.now;
    const gain = 100 + (game.combo - 1) * 25;
    game.score += gain;
    game.levelScore += gain;
    if (game.hintId === diff.id) game.hintId = null;
    burst(0, diff.x, diff.y);
    burst(1, diff.x, diff.y);
    sfx.found(game.combo);
    if (remaining() === 0) {
      const bonus = Math.round(game.timeLeft) * 2 + game.hints * 50;
      game.score += bonus;
      game.levelScore += bonus;
      game.state = 'won';
      const prev = game.best[game.level] || 0;
      if (game.levelScore > prev) {
        game.best[game.level] = game.levelScore;
        try { localStorage.setItem('twin-dioramas-best', JSON.stringify(game.best)); } catch { /* offline file */ }
      }
      sfx.win();
    } else {
      say(`Found: ${diff.label.charAt(0).toLowerCase()}${diff.label.slice(1)}  (+${gain})`);
    }
  } else {
    game.misses += 1;
    game.combo = 0;
    game.timeLeft = Math.max(0, game.timeLeft - 5);
    game.score = Math.max(0, game.score - 25);
    game.marks.push({ panel: hit.panel, x: hit.x, y: hit.y, until: game.now + 0.9 });
    say('Not there — minus 5 seconds', 1.6);
    sfx.miss();
    if (game.timeLeft <= 0) lose();
  }
}

function lose() {
  game.state = 'lost';
  sfx.lose();
}

function useHint() {
  if (game.state !== 'play' || game.hints <= 0) return;
  const open = level().diffs.filter((d) => !game.found.has(d.id));
  if (!open.length) return;
  game.hints -= 1;
  game.score = Math.max(0, game.score - 50);
  game.hintId = open[Math.floor(Math.random() * open.length)].id;
  game.hintUntil = game.now + 3.4;
  say('The brass lens glows near one difference…', 2.2);
  sfx.hint();
}

function stars() {
  let s = 1;
  if (game.timeLeft > level().time * 0.32) s += 1;
  if (game.misses <= 2 && game.hints >= 2) s += 1;
  return s;
}

/* ---------------- drawing ---------------- */

function drawBackground() {
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#241d3d');
  g.addColorStop(0.55, '#322850');
  g.addColorStop(1, '#1d1832');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 46; i++) {
    const x = (i * 173) % W;
    const y = (i * 97) % H;
    circle(ctx, x, y, 1.6, 'rgba(255,243,214,0.20)');
  }
}

function pill(x, y, w, h, fill, label, size = 21, color = '#ffffff') {
  fillRR(ctx, x, y, w, h, h / 2, fill);
  text(ctx, label, x + w / 2, y + h / 2 + 1, size, color);
  return { x, y, w, h };
}

function button(x, y, w, h, label, action, opts = {}) {
  const fill = opts.fill || 'rgba(247,240,221,0.13)';
  fillRR(ctx, x, y, w, h, 13, fill);
  ctx.strokeStyle = opts.stroke || 'rgba(247,240,221,0.35)';
  ctx.lineWidth = 2;
  rr(ctx, x, y, w, h, 13);
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 + 1, opts.size || 19, opts.color || PAPER, 'center', opts.weight || 750);
  game.buttons.push({ x, y, w, h, action });
}

function fmtTime(s) {
  const t = Math.max(0, Math.ceil(s));
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`;
}

function drawHeader() {
  // logo mark: two overlapping frames
  fillRR(ctx, 34, 26, 40, 34, 7, TEAL);
  fillRR(ctx, 52, 20, 40, 34, 7, CORAL);
  circle(ctx, 66, 33, 6, '#ffffff');
  circle(ctx, 84, 33, 6, 'rgba(255,255,255,0.55)');
  text(ctx, 'THE TWIN DIORAMAS', 108, 34, 27, PAPER, 'left', 900);
  text(ctx, `${level().name} · ${level().sub}`, 108, 66, 18, 'rgba(247,240,221,0.72)', 'left', 650);

  // the big remaining counter, dead centre
  const left = remaining();
  const pulse = 1 + Math.sin(game.now * 3.2) * 0.012;
  ctx.save();
  ctx.translate(W / 2, 52);
  ctx.scale(pulse, pulse);
  fillRR(ctx, -118, -34, 236, 68, 34, left === 0 ? TEAL : CORAL);
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 3;
  rr(ctx, -118, -34, 236, 68, 34);
  ctx.stroke();
  text(ctx, left === 0 ? 'ALL FOUND!' : `${left} TO FIND`, 0, -8, 36, '#ffffff', 'center', 950);
  text(ctx, `found ${game.found.size} of ${level().diffs.length}`, 0, 20, 16, 'rgba(255,255,255,0.92)', 'center', 700);
  ctx.restore();

  const urgent = game.timeLeft <= 30 && game.state === 'play';
  pill(906, 24, 128, 54, urgent ? CORAL : 'rgba(247,240,221,0.14)', `◷ ${fmtTime(game.timeLeft)}`, 27);
  pill(1048, 24, 196, 54, 'rgba(247,240,221,0.14)', `★ ${game.score}`, 27, GOLD);
  text(ctx, game.combo > 1 ? `combo ×${game.combo}` : `hints left: ${game.hints}`, 1150, 94, 16,
    game.combo > 1 ? GOLD : 'rgba(247,240,221,0.65)', 'center', 700);
}

function drawPanel(index) {
  const p = PANELS[index];
  // frame + shadow
  fillRR(ctx, p.x - 8, p.y - 6, PANEL_W + 16, PANEL_H + 16, 20, 'rgba(0,0,0,0.42)');
  fillRR(ctx, p.x - 6, p.y - 8, PANEL_W + 12, PANEL_H + 12, 18, index === 0 ? '#8a6a42' : '#a87c4c');
  ctx.save();
  rr(ctx, p.x, p.y, PANEL_W, PANEL_H, 12);
  ctx.clip();
  ctx.translate(p.x, p.y);
  const changed = index === 1 ? new Set(level().diffs.map((d) => d.id)) : new Set();
  level().paint(ctx, changed);
  ctx.restore();

  // found markers ring both twins, numbered in find order
  const order = [...game.found];
  order.forEach((id, i) => {
    const d = level().diffs.find((v) => v.id === id);
    const x = p.x + d.x;
    const y = p.y + d.y;
    const r = Math.max(26, Math.min(44, d.r * 0.78));
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = CORAL;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, x + r * 0.72, y - r * 0.72, 14, CORAL);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(x + r * 0.72, y - r * 0.72, 14, 0, Math.PI * 2);
    ctx.stroke();
    text(ctx, String(i + 1), x + r * 0.72, y - r * 0.72 + 1, 17, '#ffffff', 'center', 900);
  });

  // hint glow
  if (game.hintId && game.now < game.hintUntil) {
    const d = level().diffs.find((v) => v.id === game.hintId);
    const x = p.x + d.x;
    const y = p.y + d.y;
    const r = 54 + Math.sin(game.now * 6) * 10;
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 5;
    ctx.setLineDash([12, 9]);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  // wrong-click X marks
  for (const m of game.marks) {
    if (m.panel !== index) continue;
    const a = Math.max(0, Math.min(1, (m.until - game.now) / 0.5));
    ctx.save();
    ctx.globalAlpha = a;
    line(ctx, p.x + m.x - 15, p.y + m.y - 15, p.x + m.x + 15, p.y + m.y + 15, CORAL, 8);
    line(ctx, p.x + m.x + 15, p.y + m.y - 15, p.x + m.x - 15, p.y + m.y + 15, CORAL, 8);
    ctx.restore();
  }

  // corner tag
  pill(p.x + 14, p.y + 12, 92, 34, 'rgba(29,24,50,0.72)', index === 0 ? 'ORIGINAL' : 'THE TWIN', 15);
}

function drawFooter() {
  const y = 612;
  // progress dots
  const total = level().diffs.length;
  for (let i = 0; i < total; i++) {
    const x = W / 2 + (i - (total - 1) / 2) * 34;
    if (i < game.found.size) {
      circle(ctx, x, y + 16, 12, TEAL);
      text(ctx, '✓', x, y + 17, 15, '#ffffff', 'center', 900);
    } else {
      ctx.strokeStyle = 'rgba(247,240,221,0.55)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y + 16, 11, 0, Math.PI * 2);
      ctx.stroke();
      text(ctx, '?', x, y + 17, 14, 'rgba(247,240,221,0.8)', 'center', 800);
    }
  }
  if (game.message && game.now < game.messageUntil) {
    text(ctx, game.message, W / 2, y + 52, 21, PAPER, 'center', 750);
  } else {
    text(ctx, 'Click a difference in either picture · H hint · P pause · arrows + Enter also work',
      W / 2, y + 52, 18, 'rgba(247,240,221,0.62)', 'center', 600);
  }
  button(36, y, 128, 46, `💡 Hint ×${game.hints}`, useHint, { size: 18 });
  button(176, y, 104, 46, game.state === 'paused' ? '▶ Play' : '❚❚ Pause', togglePause, { size: 18 });
  button(292, y, 118, 46, '↺ Restart', () => startLevel(game.level), { size: 18 });
  LEVELS.forEach((lv, i) => {
    const x = 868 + i * 62;
    button(x, y, 52, 46, String(i + 1), () => startLevel(i), {
      fill: i === game.level ? CORAL : 'rgba(247,240,221,0.13)',
      size: 20, weight: 850,
    });
  });
}

function drawParticles(dt) {
  game.particles = game.particles.filter((pt) => game.now - pt.born < pt.life);
  for (const pt of game.particles) {
    if (!shot) {
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.vy += 190 * dt;
    }
    const a = 1 - (game.now - pt.born) / pt.life;
    ctx.save();
    ctx.globalAlpha = Math.max(0, a);
    circle(ctx, pt.x, pt.y, pt.r, pt.color);
    ctx.restore();
  }
}

function drawCursor() {
  if (!game.cursor.seen || game.state !== 'play') return;
  const { x, y } = game.cursor;
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(x, y, 24, 0, Math.PI * 2);
  ctx.stroke();
  line(ctx, x + 17, y + 17, x + 34, y + 34, GOLD, 7);
  circle(ctx, x, y, 3, '#ffffff');
}

function overlayCard(title, lines, actions) {
  ctx.fillStyle = 'rgba(20,16,40,0.66)';
  ctx.fillRect(0, 0, W, H);
  const w = 620;
  const h = 330;
  const x = (W - w) / 2;
  const y = (H - h) / 2;
  fillRR(ctx, x, y + 8, w, h, 26, 'rgba(0,0,0,0.4)');
  fillRR(ctx, x, y, w, h, 26, PAPER);
  text(ctx, title, W / 2, y + 62, 44, INK, 'center', 950);
  lines.forEach((ln, i) => text(ctx, ln, W / 2, y + 118 + i * 34, 21, '#5a4f78', 'center', 650));
  actions.forEach((act, i) => {
    const bw = 230;
    const bx = W / 2 + (i - (actions.length - 1) / 2) * (bw + 22) - bw / 2;
    button(bx, y + h - 82, bw, 56, act.label, act.fn, {
      fill: i === 0 ? CORAL : TEAL, size: 21, weight: 850, stroke: 'rgba(0,0,0,0)',
    });
  });
}

function drawOverlays() {
  if (game.state === 'title') {
    ctx.fillStyle = 'rgba(20,16,40,0.45)';
    ctx.fillRect(0, 0, W, H);
    text(ctx, 'THE TWIN DIORAMAS', W / 2, 196, 68, PAPER, 'center', 950);
    text(ctx, 'Two pictures. Seven differences. One brass lens.', W / 2, 252, 26, GOLD, 'center', 750);
    text(ctx, 'Click wherever the twins disagree — in either picture. Misses cost 5 seconds,', W / 2, 312, 21, PAPER, 'center', 600);
    text(ctx, 'hints glow gold, and quick finds build your combo. Six scenes await.', W / 2, 344, 21, PAPER, 'center', 600);
    button(W / 2 - 150, 396, 300, 64, '▶  Start finding', () => startLevel(0, false),
      { fill: CORAL, size: 25, weight: 900, stroke: 'rgba(0,0,0,0)' });
    text(ctx, 'mouse or arrows + Enter · H hint · P pause · M mute', W / 2, 502, 18, 'rgba(247,240,221,0.75)', 'center', 600);
  } else if (game.state === 'won') {
    const s = stars();
    overlayCard('Scene complete!', [
      `${level().name} — every difference found with ${fmtTime(game.timeLeft)} to spare.`,
      `Level score ${game.levelScore} · total ${game.score}${game.best[game.level] ? ` · best ${game.best[game.level]}` : ''}`,
      `Misses ${game.misses} · hints left ${game.hints}`,
    ], game.level < LEVELS.length - 1
      ? [
        { label: 'Next scene ▶', fn: () => startLevel(game.level + 1) },
        { label: 'Replay scene', fn: () => startLevel(game.level) },
      ]
      : [
        { label: 'Play again', fn: () => startLevel(0, false) },
        { label: 'Replay scene', fn: () => startLevel(game.level) },
      ]);
    for (let i = 0; i < 3; i++) {
      star(ctx, W / 2 + (i - 1) * 74, (H - 330) / 2 + 236, 30, i < s ? GOLD : 'rgba(90,79,120,0.3)');
    }
  } else if (game.state === 'lost') {
    overlayCard('Out of time', [
      `${remaining()} difference${remaining() === 1 ? '' : 's'} stayed hidden in ${level().name}.`,
      'The twins keep their secrets — this time.',
    ], [
      { label: 'Try again', fn: () => startLevel(game.level) },
      { label: 'Scene 1', fn: () => startLevel(0, false) },
    ]);
  } else if (game.state === 'paused') {
    overlayCard('Paused', ['The dioramas wait, perfectly still.'], [
      { label: '▶ Resume', fn: togglePause },
      { label: 'Restart scene', fn: () => startLevel(game.level) },
    ]);
  }
}

function togglePause() {
  if (game.state === 'play') game.state = 'paused';
  else if (game.state === 'paused') game.state = 'play';
  sfx.click();
}

/* ---------------- loop + input ---------------- */

let last = performance.now();
let lastTickSecond = -1;

function frame(tms) {
  const dt = Math.min(0.05, (tms - last) / 1000);
  last = tms;
  if (!shot) {
    game.now += dt;
    if (game.state === 'play') {
      game.timeLeft -= dt;
      const sec = Math.ceil(game.timeLeft);
      if (sec <= 10 && sec !== lastTickSecond && sec > 0) {
        lastTickSecond = sec;
        sfx.tick();
      }
      if (game.timeLeft <= 0) {
        game.timeLeft = 0;
        lose();
      }
    }
    game.marks = game.marks.filter((m) => game.now < m.until);
  }
  game.buttons = [];
  drawBackground();
  drawHeader();
  drawPanel(0);
  drawPanel(1);
  drawFooter();
  drawParticles(dt);
  drawCursor();
  drawOverlays();
  requestAnimationFrame(frame);
}

function toGame(ev) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((ev.clientX - r.left) / r.width) * W,
    y: ((ev.clientY - r.top) / r.height) * H,
  };
}

canvas.addEventListener('pointermove', (ev) => {
  const p = toGame(ev);
  game.cursor.x = p.x;
  game.cursor.y = p.y;
  game.cursor.seen = true;
});

canvas.addEventListener('pointerdown', (ev) => {
  const p = toGame(ev);
  game.cursor.x = p.x;
  game.cursor.y = p.y;
  game.cursor.seen = true;
  const btn = [...game.buttons].reverse().find((b) =>
    p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h);
  if (btn) {
    sfx.click();
    btn.action();
    return;
  }
  if (game.state === 'title') {
    startLevel(0, false);
    return;
  }
  guess(p.x, p.y);
});

window.addEventListener('keydown', (ev) => {
  const k = ev.key.toLowerCase();
  const step = ev.shiftKey ? 42 : 18;
  if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) ev.preventDefault();
  if (k === 'arrowleft' || k === 'a') game.cursor.x -= step;
  else if (k === 'arrowright' || k === 'd') game.cursor.x += step;
  else if (k === 'arrowup' || k === 'w') game.cursor.y -= step;
  else if (k === 'arrowdown' || k === 's') game.cursor.y += step;
  else if (k === 'enter' || k === ' ') {
    if (game.state === 'title') startLevel(0, false);
    else if (game.state === 'won') startLevel(Math.min(LEVELS.length - 1, game.level + 1));
    else if (game.state === 'lost') startLevel(game.level);
    else guess(game.cursor.x, game.cursor.y);
    return;
  } else if (k === 'h') { useHint(); return; }
  else if (k === 'p' || k === 'escape') { togglePause(); return; }
  else if (k === 'r') { startLevel(game.level); return; }
  else if (k === 'm') { say(sfx.toggleMute() ? 'Sound off' : 'Sound on', 1.4); return; }
  else if (/^[1-6]$/.test(k)) { startLevel(Number(k) - 1); return; }
  else return;
  game.cursor.x = Math.max(10, Math.min(W - 10, game.cursor.x));
  game.cursor.y = Math.max(10, Math.min(H - 10, game.cursor.y));
  game.cursor.seen = true;
});

function resize() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(W * scale * dpr);
  canvas.height = Math.round(H * scale * dpr);
  canvas.style.width = `${Math.round(W * scale)}px`;
  canvas.style.height = `${Math.round(H * scale)}px`;
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);
}
window.addEventListener('resize', resize);
resize();
requestAnimationFrame(frame);

// Test hook: lets the local playtest drive real guesses and read state.
window.__twinDioramas = { game, guess, startLevel, useHint, LEVELS, PANELS };
