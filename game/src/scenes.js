// Six hand-painted twin dioramas. Each paint(c, changed) draws one picture;
// `changed` is the set of difference ids that are altered in the right-hand
// twin (the left twin always passes an empty set). A difference entry gives
// the click target (x, y, r in panel coordinates) and a label shown once found.

import {
  PANEL_W, PANEL_H, rr, fillRR, circle, ellipse, poly, line, skyGrad,
  cloud, star, sparkle, pine, gull, lantern, windowPane, text, vignette,
} from './art.js';

/* ---------------- 1 · Harbour at Dawn ---------------- */

function paintHarbour(c, d) {
  skyGrad(c, [[0, '#7fb2dd'], [0.45, '#c9d9e8'], [0.72, '#f7cf9b'], [1, '#f2a56b']]);
  // sun and its reflection path
  const sunR = d.has('sun') ? 30 : 42;
  const glow = c.createRadialGradient(430, 128, 6, 430, 128, 130);
  glow.addColorStop(0, 'rgba(255,214,130,0.85)');
  glow.addColorStop(1, 'rgba(255,214,130,0)');
  c.fillStyle = glow;
  c.fillRect(290, 0, 282, 270);
  circle(c, 430, 128, sunR, '#ffd873');
  circle(c, 430, 128, sunR - 9, '#ffe9a8');
  cloud(c, 120, 70, 1.05, '#ffffff', 0.92);
  cloud(c, 300, 46, 0.75, '#fdf3e3', 0.9);
  if (d.has('cloud')) cloud(c, 196, 128, 0.62, '#ffffff', 0.95);
  gull(c, 150, 150, 1, '#3d5a73');
  gull(c, 214, 118, 0.75, '#3d5a73');
  if (d.has('gull')) gull(c, 330, 176, 0.9, '#33506a');
  // distant headland + lighthouse
  poly(c, [[0, 300], [90, 238], [190, 262], [250, 300]], '#7d94a8');
  poly(c, [[0, 300], [70, 252], [150, 272], [210, 300]], '#68829c');
  const lx = 118;
  poly(c, [[lx - 17, 262], [lx + 17, 262], [lx + 12, 168], [lx - 12, 168]], '#f4efe4');
  if (!d.has('stripe')) {
    poly(c, [[lx - 15.4, 232], [lx + 15.4, 232], [lx + 14.2, 206], [lx - 14.2, 206]], '#d94f3d');
  }
  poly(c, [[lx - 13.4, 196], [lx + 13.4, 196], [lx + 12.4, 176], [lx - 12.4, 176]], '#d94f3d');
  fillRR(c, lx - 15, 150, 30, 20, 3, '#33475c');
  fillRR(c, lx - 9, 154, 18, 12, 2, '#ffd873');
  poly(c, [[lx - 19, 152], [lx + 19, 152], [lx, 130]], '#b03a2e');
  fillRR(c, lx - 8, 238, 16, 24, 7, '#33475c');
  circle(c, lx + 4, 251, 2.2, '#f2b134');
  // sea
  const sea = c.createLinearGradient(0, 296, 0, PANEL_H);
  sea.addColorStop(0, '#5d93b8');
  sea.addColorStop(0.35, '#3f769e');
  sea.addColorStop(1, '#26506e');
  c.fillStyle = sea;
  c.fillRect(0, 296, PANEL_W, PANEL_H - 296);
  for (let i = 0; i < 26; i++) {
    const y = 312 + i * 6.4;
    const x = ((i * 137) % 520) + 18;
    const w = 22 + ((i * 53) % 38);
    line(c, x, y, x + w, y, i % 3 ? 'rgba(255,255,255,0.30)' : 'rgba(255,214,140,0.55)', 2.6);
  }
  for (let i = 0; i < 9; i++) {
    line(c, 398 + (i % 3) * 22, 308 + i * 17, 438 + (i % 3) * 22, 308 + i * 17, 'rgba(255,220,150,0.75)', 4);
  }
  // fishing boat
  const bx = 352, by = 356;
  ellipse(c, bx + 8, by + 52, 96, 13, 'rgba(18,44,64,0.35)');
  line(c, bx, by - 118, bx, by + 8, '#6b4632', 6);
  const sail = d.has('sail') ? '#e86a4e' : '#2e8f86';
  poly(c, [[bx + 5, by - 112], [bx + 5, by - 6], [bx + 76, by - 6]], sail);
  poly(c, [[bx + 5, by - 112], [bx + 5, by - 6], [bx + 40, by - 6]], 'rgba(255,255,255,0.22)');
  poly(c, [[bx - 5, by - 100], [bx - 5, by - 6], [bx - 56, by - 6]], '#f6ecd7');
  if (!d.has('flag')) {
    poly(c, [[bx, by - 118], [bx + 34, by - 108], [bx, by - 98]], '#d94f3d');
  }
  poly(c, [[bx - 88, by + 6], [bx + 96, by + 6], [bx + 68, by + 44], [bx - 58, by + 44]], '#8a5a36');
  poly(c, [[bx - 88, by + 6], [bx + 96, by + 6], [bx + 88, by + 20], [bx - 78, by + 20]], '#a06a3e');
  fillRR(c, bx - 30, by - 14, 44, 20, 4, '#f0e2c8');
  windowPane(c, bx - 20, by - 10, 12, 12, true, '#6b4632');
  circle(c, bx + 44, by + 24, 9, '#f4efe4');
  circle(c, bx + 44, by + 24, 4.5, '#d94f3d');
  // distant sailboats on the horizon
  for (const [sx, ss] of [[492, 0.55], [238, 0.42]]) {
    poly(c, [[sx, 296], [sx, 296 - 34 * ss], [sx + 22 * ss, 296]], 'rgba(246,236,215,0.9)');
    poly(c, [[sx - 3, 296], [sx - 3, 296 - 26 * ss], [sx - 18 * ss, 296]], 'rgba(232,106,78,0.85)');
    fillRR(c, sx - 16 * ss, 296, 40 * ss, 6 * ss, 3, '#5d4030');
  }
  // round harbour buoy + crates on the quay
  const buoy = d.has('buoy') ? '#f2b134' : '#d94f3d';
  ellipse(c, 140, 452, 32, 6, 'rgba(18,44,64,0.35)');
  circle(c, 140, 430, 19, buoy);
  c.save();
  c.beginPath();
  c.arc(140, 430, 19, 0, Math.PI * 2);
  c.clip();
  c.fillStyle = '#f4efe4';
  c.fillRect(121, 424, 38, 11);
  c.restore();
  fillRR(c, 136, 402, 8, 14, 3, '#33475c');
  circle(c, 140, 400, 5, '#ffd873');
  c.fillStyle = '#4c3a2c';
  c.fillRect(0, 446, 150, 26);
  fillRR(c, 18, 414, 34, 32, 3, '#a9713f');
  fillRR(c, 56, 422, 28, 24, 3, '#8a5a36');
  line(c, 18, 430, 52, 430, '#7c4f2a', 3);
  vignette(c);
}

/* ---------------- 2 · The Clockmaker ---------------- */

function gear(c, x, y, r, teeth, color, hole) {
  c.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.fillRect(r - 4, -5, 11, 10);
    c.restore();
  }
  circle(c, x, y, r, color);
  circle(c, x, y, r * 0.62, hole);
  circle(c, x, y, r * 0.2, color);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    circle(c, x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42, r * 0.13, hole);
  }
}

function paintClockmaker(c, d) {
  skyGrad(c, [[0, '#4a3a52'], [0.6, '#5d4763'], [1, '#3c2f45']]);
  for (let i = 0; i < 7; i++) line(c, 0, 60 + i * 62, PANEL_W, 60 + i * 62, 'rgba(0,0,0,0.13)', 2);
  // arched window with night sky
  fillRR(c, 36, 36, 150, 216, 70, '#2c2340');
  c.save();
  rr(c, 44, 44, 134, 200, 62);
  c.clip();
  skyGrad(c, [[0, '#1d2b52'], [1, '#3a4a7a']], 260);
  circle(c, 138, 92, 24, '#f6ecd7');
  circle(c, 128, 84, 20, '#26355e');
  for (let i = 0; i < 14; i++) sparkle(c, 58 + ((i * 47) % 112), 60 + ((i * 61) % 160), 5, '#ffe9a8', 0.9);
  poly(c, [[30, 250], [90, 196], [150, 226], [200, 250]], '#141d38');
  c.restore();
  c.strokeStyle = '#8a6a42';
  c.lineWidth = 7;
  rr(c, 36, 36, 150, 216, 70);
  c.stroke();
  line(c, 111, 40, 111, 252, '#8a6a42', 5);
  line(c, 40, 150, 182, 150, '#8a6a42', 5);
  // great wall clock
  const cx = 330, cy = 138;
  circle(c, cx, cy, 96, '#7c5433');
  circle(c, cx, cy, 86, '#96683f');
  circle(c, cx, cy, 76, '#f6ecd7');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    line(c, cx + Math.cos(a) * (big ? 60 : 66), cy + Math.sin(a) * (big ? 60 : 66),
      cx + Math.cos(a) * 72, cy + Math.sin(a) * 72, '#4a3626', big ? 5 : 3);
  }
  const hourA = d.has('hands') ? -0.5 : -2.25;
  const minA = d.has('hands') ? 2.5 : 0.65;
  line(c, cx, cy, cx + Math.cos(hourA) * 42, cy + Math.sin(hourA) * 42, '#33475c', 8);
  line(c, cx, cy, cx + Math.cos(minA) * 62, cy + Math.sin(minA) * 62, '#33475c', 6);
  circle(c, cx, cy, 8, '#d94f3d');
  // gears on the wall
  gear(c, 484, 92, 40, 10, d.has('gear') ? '#b87333' : '#c9a24d', '#4a3a52');
  gear(c, 512, 176, 27, 8, '#9aa5b1', '#4a3a52');
  gear(c, 452, 196, 21, 8, '#b87333', '#4a3a52');
  if (d.has('key')) {
    line(c, 500, 246, 500, 272, '#c9a24d', 5);
    circle(c, 500, 240, 11, '#c9a24d');
    circle(c, 500, 240, 5.5, '#4a3a52');
    line(c, 500, 272, 514, 272, '#c9a24d', 5);
    line(c, 500, 262, 512, 262, '#c9a24d', 5);
  }
  // shelf with books + jars
  fillRR(c, 216, 330, 322, 13, 4, '#6b4632');
  const bookCols = ['#b03a2e', '#2e6f8e', '#3f7d4e', d.has('book') ? '#e86a4e' : '#7a4a8e', '#c9862b', '#33506a'];
  bookCols.forEach((col, i) => {
    const bh = 54 + ((i * 29) % 18);
    fillRR(c, 232 + i * 27, 330 - bh, 22, bh, 3, col);
    line(c, 236 + i * 27, 330 - bh + 12, 250 + i * 27, 330 - bh + 12, 'rgba(255,255,255,0.55)', 3);
  });
  fillRR(c, 418, 282, 34, 48, 8, 'rgba(190,220,235,0.75)');
  circle(c, 435, 312, 11, '#d94f3d');
  fillRR(c, 462, 292, 28, 38, 7, 'rgba(190,220,235,0.65)');
  circle(c, 476, 314, 8, '#2e8f86');
  // pendulum, drawn over the shelf so its bob stays visible
  const swing = d.has('pendulum') ? 40 : -40;
  line(c, cx, cy + 88, cx + swing, cy + 158, '#c9a24d', 5);
  circle(c, cx + swing, cy + 172, 20, '#e3b959');
  circle(c, cx + swing - 6, cy + 165, 6, '#ffe9a8');
  // workbench
  c.fillStyle = '#54382a';
  c.fillRect(0, 404, PANEL_W, 68);
  fillRR(c, 0, 392, PANEL_W, 18, 4, '#7c5433');
  for (let i = 0; i < 6; i++) line(c, 30 + i * 96, 436, 96 + i * 96, 436, 'rgba(0,0,0,0.25)', 3);
  // desk lamp
  line(c, 92, 392, 118, 320, '#33475c', 8);
  line(c, 118, 320, 168, 292, '#33475c', 8);
  poly(c, [[146, 272], [196, 288], [180, 322], [140, 306]], d.has('lamp') ? '#5a6a7a' : '#2e8f86');
  if (!d.has('lamp')) {
    const g = c.createRadialGradient(178, 322, 4, 178, 322, 120);
    g.addColorStop(0, 'rgba(255,214,130,0.55)');
    g.addColorStop(1, 'rgba(255,214,130,0)');
    c.fillStyle = g;
    c.fillRect(50, 210, 260, 220);
    circle(c, 172, 314, 9, '#ffe9a8');
  }
  ellipse(c, 92, 396, 34, 8, '#26355e');
  // pocket watches + tools on the bench
  circle(c, 262, 380, 21, '#c9a24d');
  circle(c, 262, 380, 16, '#f6ecd7');
  line(c, 262, 380, 262, 368, '#33475c', 3.4);
  line(c, 262, 380, 271, 385, '#33475c', 3.4);
  gear(c, 330, 382, 17, 8, '#9aa5b1', '#54382a');
  line(c, 386, 388, 436, 372, '#9aa5b1', 6);
  fillRR(c, 432, 362, 30, 13, 6, '#b03a2e');
  // the cat, tail up or down
  const kx = 498, ky = 368;
  ellipse(c, kx, ky + 14, 42, 24, '#3a3f4a');
  circle(c, kx - 34, ky - 8, 21, '#3a3f4a');
  poly(c, [[kx - 52, ky - 20], [kx - 46, ky - 40], [kx - 34, ky - 24]], '#3a3f4a');
  poly(c, [[kx - 30, ky - 26], [kx - 20, ky - 42], [kx - 14, ky - 22]], '#3a3f4a');
  circle(c, kx - 41, ky - 10, 3.4, '#a8e063');
  circle(c, kx - 27, ky - 10, 3.4, '#a8e063');
  c.strokeStyle = '#3a3f4a';
  c.lineWidth = 11;
  c.lineCap = 'round';
  c.beginPath();
  if (d.has('cat')) {
    c.moveTo(kx + 38, ky + 16);
    c.quadraticCurveTo(kx + 66, ky + 22, kx + 62, ky + 2);
  } else {
    c.moveTo(kx + 38, ky + 8);
    c.quadraticCurveTo(kx + 62, ky - 16, kx + 50, ky - 44);
  }
  c.stroke();
  vignette(c);
}

/* ---------------- 3 · Night Market ---------------- */

function paintMarket(c, d) {
  skyGrad(c, [[0, '#1d2447'], [0.55, '#33305e'], [1, '#5a3a5e']]);
  const mx = 478, my = 74;
  circle(c, mx, my, 34, '#f6ecd7');
  circle(c, mx + (d.has('moon') ? -17 : 17), my - 7, 29, '#232a52');
  for (let i = 0; i < 22; i++) {
    sparkle(c, 24 + ((i * 83) % 520), 26 + ((i * 47) % 150), 4.6, '#ffe9a8', 0.55 + (i % 3) * 0.2);
  }
  // rooftops silhouette
  poly(c, [[0, 210], [70, 158], [150, 196], [230, 150], [320, 192], [410, 156], [500, 196], [572, 168], [572, 240], [0, 240]], '#252040');
  windowPane(c, 84, 196, 20, 26, true, '#17122e');
  windowPane(c, 292, 188, 20, 26, true, '#17122e');
  windowPane(c, 452, 200, 20, 26, false, '#17122e');
  // string lights
  const bulbCols = ['#ffd873', '#ff9d76', '#8fe3d4', '#ffb3c8'];
  for (const [y0, sag] of [[118, 42], [168, 34]]) {
    c.strokeStyle = 'rgba(20,16,40,0.8)';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(-6, y0);
    c.quadraticCurveTo(PANEL_W / 2, y0 + sag * 2, PANEL_W + 6, y0 - 8);
    c.stroke();
    for (let i = 0; i < 11; i++) {
      const t = (i + 0.5) / 11;
      const x = t * PANEL_W;
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * (y0 - 8);
      const out = d.has('bulb') && y0 === 118 && i === 6;
      circle(c, x, y + 9, 6.4, out ? '#4a4468' : bulbCols[i % 4]);
      if (!out) circle(c, x - 2, y + 6.5, 2.2, 'rgba(255,255,255,0.85)');
      line(c, x, y, x, y + 4, '#17122e', 2.4);
    }
  }
  // ground
  c.fillStyle = '#3a2c4a';
  c.fillRect(0, 398, PANEL_W, 74);
  for (let i = 0; i < 8; i++) ellipse(c, 40 + i * 72, 438 + (i % 2) * 18, 30, 7, 'rgba(255,205,140,0.13)');
  // left stall
  const stall = (x, awnA, awnB, signCol) => {
    fillRR(c, x, 316, 196, 88, 6, '#6b4632');
    for (let i = 0; i < 6; i++) {
      fillRR(c, x + 8 + i * 32, 330, 22, 62, 4, i % 2 ? 'rgba(255,220,170,0.13)' : 'rgba(0,0,0,0.16)');
    }
    fillRR(c, x - 6, 306, 208, 16, 6, '#8a5a36');
    line(c, x + 8, 322, x + 8, 240, '#54382a', 8);
    line(c, x + 188, 322, x + 188, 240, '#54382a', 8);
    for (let i = 0; i < 7; i++) {
      poly(c, [[x - 14 + i * 32, 246], [x + 18 + i * 32, 246], [x + 8 + i * 32, 212], [x - 4 + i * 32, 212]],
        i % 2 ? awnB : awnA);
      circle(c, x + 2 + i * 32, 247, 8, i % 2 ? awnB : awnA);
    }
    fillRR(c, x + 62, 258, 72, 34, 6, signCol);
    star(c, x + 98, 275, 13, '#fff3d6');
  };
  stall(28, '#d94f3d', '#f6ecd7', '#2e6f8e');
  stall(348, d.has('awning') ? '#2e8f86' : '#7a4a8e', '#f6ecd7', '#b03a2e');
  if (d.has('sign')) {
    // the left stall's star sign becomes a crescent moon
    fillRR(c, 90, 258, 72, 34, 6, '#2e6f8e');
    circle(c, 126, 275, 13, '#fff3d6');
    circle(c, 133, 270, 11, '#2e6f8e');
  }
  // fruit crates (left), jars (right)
  const fruits = d.has('fruit') ? 5 : 8;
  for (let i = 0; i < fruits; i++) {
    const fx = 58 + (i % 4) * 30;
    const fy = 292 - Math.floor(i / 4) * 24;
    circle(c, fx, fy, 13, i % 3 === 0 ? '#e86a4e' : i % 3 === 1 ? '#f2b134' : '#a8c256');
    ellipse(c, fx + 6, fy - 13, 7, 4, '#3f7d4e', -0.5);
  }
  fillRR(c, 40, 300, 140, 14, 4, '#8a5a36');
  for (let i = 0; i < 4; i++) {
    fillRR(c, 372 + i * 42, 264, 30, 40, 9, ['#e86a4e', '#2e8f86', '#f2b134', '#7a4a8e'][i]);
    fillRR(c, 378 + i * 42, 256, 18, 10, 4, '#54382a');
  }
  // hanging lanterns between stalls
  lantern(c, 258, 262, 1.15, d.has('lantern') ? '#2e8f86' : '#e8573f');
  lantern(c, 316, 300, 0.9, '#f2b134');
  lantern(c, 286, 352, 0.72, '#ff8fab');
  // paper umbrella, centre foreground
  const ux = 262, uy = 420;
  line(c, ux, uy - 58, ux + 10, uy + 34, '#8a5a36', 6);
  poly(c, [[ux - 86, uy - 40], [ux + 86, uy - 40], [ux, uy - 104]], '#d94f3d');
  poly(c, [[ux - 86, uy - 40], [ux - 30, uy - 40], [ux, uy - 104]], '#e86a4e');
  poly(c, [[ux + 30, uy - 40], [ux + 86, uy - 40], [ux, uy - 104]], '#b03a2e');
  if (d.has('umbrella')) {
    circle(c, ux - 44, uy - 56, 7, '#fff3d6');
    circle(c, ux + 6, uy - 70, 7, '#fff3d6');
    circle(c, ux + 48, uy - 54, 7, '#fff3d6');
  }
  circle(c, ux, uy - 106, 6, '#f2b134');
  vignette(c);
}

/* ---------------- 4 · Alpine Cabin ---------------- */

function paintAlpine(c, d) {
  skyGrad(c, [[0, '#8fc3e8'], [0.55, '#cfe6f5'], [1, '#eef6fb']]);
  circle(c, 84, 76, 34, '#ffd873');
  circle(c, 84, 76, 26, '#ffe9a8');
  cloud(c, 300, 64, 0.9, '#ffffff', 0.95);
  cloud(c, 470, 104, 0.7, '#ffffff', 0.9);
  if (d.has('star')) star(c, 196, 96, 15, '#f2b134');
  // mountains
  poly(c, [[-20, 300], [130, 120], [290, 300]], '#7d94b8');
  poly(c, [[96, 168], [130, 120], [166, 170], [146, 158], [128, 176], [112, 156]], '#ffffff');
  poly(c, [[210, 300], [380, 96], [560, 300]], '#6882ab');
  poly(c, [[336, 152], [380, 96], [428, 154], [402, 140], [380, 162], [356, 138]], '#ffffff');
  poly(c, [[420, 300], [520, 176], [600, 300]], '#7d94b8');
  poly(c, [[496, 208], [520, 176], [546, 210], [530, 198], [518, 214], [506, 196]], '#ffffff');
  // snow field
  const snow = c.createLinearGradient(0, 292, 0, PANEL_H);
  snow.addColorStop(0, '#ffffff');
  snow.addColorStop(1, '#d7e9f5');
  c.fillStyle = snow;
  c.beginPath();
  c.moveTo(0, 316);
  c.quadraticCurveTo(180, 286, 360, 308);
  c.quadraticCurveTo(480, 322, 572, 306);
  c.lineTo(572, 472);
  c.lineTo(0, 472);
  c.fill();
  ellipse(c, 120, 436, 110, 16, 'rgba(140,180,220,0.25)');
  ellipse(c, 470, 452, 96, 14, 'rgba(140,180,220,0.22)');
  // pines
  pine(c, 52, 372, 1.15, '#2c5f4a', '#35755a');
  pine(c, 104, 398, 0.85, '#2c5f4a', '#3d8266');
  if (!d.has('pine')) pine(c, 528, 384, 1.0, '#2c5f4a', '#35755a');
  pine(c, 478, 410, 0.72, '#2c5f4a', '#3d8266');
  for (const [x, y, s] of [[52, 372, 1.15], [104, 398, 0.85], [478, 410, 0.72]]) {
    poly(c, [[x - 16 * s, y - 84 * s], [x + 16 * s, y - 84 * s], [x, y - 104 * s]], '#ffffff');
  }
  // cabin
  const hx = 196, hy = 300;
  fillRR(c, hx, hy, 196, 118, 6, '#8a5a36');
  for (let i = 0; i < 5; i++) line(c, hx + 4, hy + 22 + i * 22, hx + 192, hy + 22 + i * 22, 'rgba(60,36,20,0.35)', 3);
  poly(c, [[hx - 26, hy + 6], [hx + 222, hy + 6], [hx + 98, hy - 84]], '#6b4632');
  poly(c, [[hx - 26, hy + 6], [hx + 222, hy + 6], [hx + 196, hy - 14], [hx, hy - 14]], '#ffffff');
  poly(c, [[hx + 30, hy - 40], [hx + 98, hy - 84], [hx + 166, hy - 40], [hx + 140, hy - 48], [hx + 98, hy - 66], [hx + 56, hy - 48]], '#ffffff');
  // icicles
  const icicles = d.has('icicles') ? 3 : 6;
  for (let i = 0; i < icicles; i++) {
    const ix = hx - 8 + i * 38;
    poly(c, [[ix, hy + 8], [ix + 11, hy + 8], [ix + 5.5, hy + 34 + (i % 2) * 12]], 'rgba(190,226,245,0.95)');
  }
  // chimney + smoke
  fillRR(c, hx + 140, hy - 92, 30, 52, 4, '#9a5a4a');
  fillRR(c, hx + 136, hy - 98, 38, 12, 4, '#ffffff');
  const puffs = d.has('smoke') ? 2 : 4;
  for (let i = 0; i < puffs; i++) {
    cloud(c, hx + 160 + i * 22, hy - 118 - i * 26, 0.42 + i * 0.13, '#ffffff', 0.92 - i * 0.14);
  }
  // door + windows (curtains differ)
  fillRR(c, hx + 78, hy + 44, 42, 74, 16, '#54382a');
  circle(c, hx + 110, hy + 84, 4.4, '#f2b134');
  star(c, hx + 99, hy + 34, 11, '#3f7d4e');
  windowPane(c, hx + 18, hy + 34, 38, 42, true);
  windowPane(c, hx + 140, hy + 34, 38, 42, true);
  if (d.has('curtain')) {
    poly(c, [[hx + 140, hy + 34], [hx + 156, hy + 34], [hx + 140, hy + 76]], '#d94f3d');
    poly(c, [[hx + 178, hy + 34], [hx + 162, hy + 34], [hx + 178, hy + 76]], '#d94f3d');
  }
  // snowman
  const sx = 452, sy = 424;
  ellipse(c, sx, sy + 26, 44, 12, 'rgba(140,180,220,0.35)');
  circle(c, sx, sy + 8, 34, '#ffffff');
  circle(c, sx, sy - 40, 24, '#ffffff');
  circle(c, sx - 8, sy - 46, 3.4, '#33475c');
  circle(c, sx + 8, sy - 46, 3.4, '#33475c');
  poly(c, [[sx, sy - 40], [sx + 26, sy - 34], [sx, sy - 31]], '#e86a4e');
  fillRR(c, sx - 22, sy - 24, 44, 13, 6, d.has('scarf') ? '#2e8f86' : '#d94f3d');
  fillRR(c, sx + 8, sy - 14, 13, 30, 5, d.has('scarf') ? '#2e8f86' : '#d94f3d');
  line(c, sx - 30, sy - 2, sx - 58, sy - 26, '#6b4632', 5);
  line(c, sx + 30, sy - 2, sx + 56, sy - 30, '#6b4632', 5);
  circle(c, sx, sy + 2, 4, '#33475c');
  circle(c, sx, sy + 18, 4, '#33475c');
  // sled
  const sled = d.has('sled') ? '#2e6f8e' : '#b03a2e';
  line(c, 96, 452, 196, 452, '#8a5a36', 6);
  line(c, 196, 452, 210, 438, '#8a5a36', 6);
  fillRR(c, 104, 428, 84, 13, 6, sled);
  line(c, 118, 441, 118, 452, '#6b4632', 6);
  line(c, 172, 441, 172, 452, '#6b4632', 6);
  circle(c, 146, 416, 15, '#f2b134');
  fillRR(c, 124, 402, 44, 12, 6, '#7a4a8e');
  vignette(c);
}

/* ---------------- 5 · Desert Observatory ---------------- */

function paintDesert(c, d) {
  skyGrad(c, [[0, '#141c3f'], [0.5, '#2c3560'], [0.78, '#7a4a6e'], [1, '#c97a5a']]);
  for (let i = 0; i < 34; i++) {
    sparkle(c, 18 + ((i * 97) % 536), 20 + ((i * 53) % 210), 4.2, '#fff3d6', 0.45 + (i % 4) * 0.15);
  }
  // ringed planet
  const px = 96, py = 96;
  circle(c, px, py, 40, '#e8b07d');
  c.save();
  c.beginPath();
  c.arc(px, py, 40, 0, Math.PI * 2);
  c.clip();
  ellipse(c, px, py - 14, 44, 10, '#d99a63');
  ellipse(c, px, py + 12, 44, 9, '#c9854f');
  ellipse(c, px - 16, py + 2, 15, 8, '#f2c894');
  c.restore();
  if (!d.has('ring')) {
    c.strokeStyle = 'rgba(246,236,215,0.9)';
    c.lineWidth = 7;
    c.beginPath();
    c.ellipse(px, py + 6, 72, 17, -0.32, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = 'rgba(217,154,99,0.8)';
    c.lineWidth = 3;
    c.beginPath();
    c.ellipse(px, py + 6, 84, 20, -0.32, 0, Math.PI * 2);
    c.stroke();
  }
  // constellation (one star joins in the twin)
  const cons = [[330, 66], [376, 96], [420, 74], [462, 118], [512, 92]];
  c.strokeStyle = 'rgba(255,243,214,0.55)';
  c.lineWidth = 2;
  c.beginPath();
  cons.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.stroke();
  cons.forEach(([x, y]) => sparkle(c, x, y, 9, '#ffe9a8'));
  if (d.has('constellation')) {
    line(c, 462, 118, 486, 162, 'rgba(255,243,214,0.55)', 2);
    sparkle(c, 486, 162, 10, '#ffe9a8');
  }
  // dunes
  poly(c, [[0, 330], [160, 282], [340, 326], [572, 292], [572, 472], [0, 472]], '#c9854f');
  c.fillStyle = '#e0a266';
  c.beginPath();
  c.moveTo(0, 380);
  c.quadraticCurveTo(200, 330, 400, 376);
  c.quadraticCurveTo(500, 398, 572, 380);
  c.lineTo(572, 472);
  c.lineTo(0, 472);
  c.fill();
  c.fillStyle = '#edb87e';
  c.beginPath();
  c.moveTo(0, 436);
  c.quadraticCurveTo(240, 398, 572, 440);
  c.lineTo(572, 472);
  c.lineTo(0, 472);
  c.fill();
  for (let i = 0; i < 12; i++) {
    line(c, 30 + ((i * 71) % 500), 402 + ((i * 29) % 52), 66 + ((i * 71) % 500), 398 + ((i * 29) % 52),
      'rgba(160,96,52,0.4)', 3);
  }
  // observatory dome
  const ox = 356, oy = 356;
  fillRR(c, ox - 86, oy - 66, 172, 86, 8, '#e8ddcb');
  fillRR(c, ox - 86, oy - 66, 172, 16, 8, '#c9b896');
  c.fillStyle = '#f4efe4';
  c.beginPath();
  c.arc(ox, oy - 66, 88, Math.PI, 0);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(120,100,80,0.35)';
  c.lineWidth = 3;
  for (const k of [-0.6, -0.3, 0.3, 0.6]) {
    c.beginPath();
    c.ellipse(ox, oy - 66, Math.abs(Math.cos(k)) * 88, 88, 0, Math.PI, Math.PI * 2);
    c.stroke();
  }
  // dome slit, open or shut
  if (d.has('slit')) {
    poly(c, [[ox + 6, oy - 152], [ox + 40, oy - 140], [ox + 34, oy - 66], [ox + 2, oy - 66]], '#1d2447');
  } else {
    poly(c, [[ox + 6, oy - 152], [ox + 40, oy - 140], [ox + 34, oy - 66], [ox + 2, oy - 66]], '#d8cbb2');
    line(c, ox + 20, oy - 146, ox + 17, oy - 66, 'rgba(120,100,80,0.5)', 3);
  }
  windowPane(c, ox - 62, oy - 38, 26, 32, true, '#8a6a42');
  fillRR(c, ox + 34, oy - 34, 34, 54, 14, '#6b4632');
  circle(c, ox + 60, oy - 6, 3.6, '#f2b134');
  // telescope on a tripod
  const tx = 150, ty = 372;
  const tilt = d.has('telescope') ? -0.28 : -0.62;
  line(c, tx, ty - 34, tx - 34, ty + 44, '#33475c', 7);
  line(c, tx, ty - 34, tx + 36, ty + 44, '#33475c', 7);
  line(c, tx, ty - 34, tx + 2, ty + 46, '#26355e', 7);
  c.save();
  c.translate(tx, ty - 44);
  c.rotate(tilt);
  fillRR(c, -14, -17, 128, 34, 15, '#2e6f8e');
  fillRR(c, 84, -21, 34, 42, 10, '#f2b134');
  fillRR(c, -34, -10, 24, 20, 8, '#33475c');
  circle(c, 112, 0, 13, '#bfe6f5');
  c.restore();
  // cactus with (or without) a flower
  const kx = 512, ky = 428;
  fillRR(c, kx - 13, ky - 104, 26, 104, 13, '#3f7d4e');
  fillRR(c, kx - 44, ky - 72, 16, 44, 8, '#35755a');
  fillRR(c, kx - 44, ky - 40, 34, 15, 7, '#35755a');
  fillRR(c, kx + 28, ky - 88, 16, 52, 8, '#35755a');
  fillRR(c, kx - 2, ky - 48, 36, 15, 7, '#35755a');
  for (let i = 0; i < 6; i++) circle(c, kx - 6 + (i % 2) * 12, ky - 88 + i * 15, 2, '#a8c256');
  if (!d.has('flower')) {
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ellipse(c, kx + Math.cos(a) * 11, ky - 112 + Math.sin(a) * 11, 9, 6, '#ff8fab', a);
    }
    circle(c, kx, ky - 112, 7, '#ffd873');
  }
  // little rover with a lamp
  const rx = 238, ry = 430;
  fillRR(c, rx - 40, ry - 26, 80, 30, 9, '#e8ddcb');
  fillRR(c, rx - 26, ry - 46, 52, 24, 7, '#2e6f8e');
  for (let i = 0; i < 4; i++) line(c, rx - 14 + i * 10, ry - 44, rx - 14 + i * 10, ry - 24, 'rgba(255,255,255,0.5)', 2.4);
  circle(c, rx - 26, ry + 8, 13, '#33475c');
  circle(c, rx + 26, ry + 8, 13, '#33475c');
  circle(c, rx - 26, ry + 8, 5, '#9aa5b1');
  circle(c, rx + 26, ry + 8, 5, '#9aa5b1');
  line(c, rx + 34, ry - 24, rx + 48, ry - 58, '#33475c', 5);
  circle(c, rx + 50, ry - 62, 8, d.has('rover') ? '#5a6a7a' : '#ffd873');
  if (!d.has('rover')) {
    const g = c.createRadialGradient(rx + 50, ry - 62, 2, rx + 50, ry - 62, 44);
    g.addColorStop(0, 'rgba(255,214,130,0.6)');
    g.addColorStop(1, 'rgba(255,214,130,0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(rx + 50, ry - 62, 44, 0, Math.PI * 2);
    c.fill();
  }
  // flag on the dune
  line(c, 66, 392, 66, 336, '#6b4632', 5);
  poly(c, [[66, 336], [66 + (d.has('flag') ? -38 : 38), 347], [66, 358]], '#d94f3d');
  vignette(c);
}

/* ---------------- 6 · Rainy Greenhouse ---------------- */

function paintGreenhouse(c, d) {
  skyGrad(c, [[0, '#b8d4de'], [0.6, '#d9e8dd'], [1, '#eef3e2']]);
  // glass panes
  c.strokeStyle = 'rgba(90,130,140,0.45)';
  c.lineWidth = 4;
  for (let i = 0; i <= 4; i++) line(c, i * 143, 0, i * 143 - 40, 300, 'rgba(90,130,140,0.45)', 4);
  for (let i = 0; i < 3; i++) line(c, 0, 84 + i * 92, PANEL_W, 84 + i * 92, 'rgba(90,130,140,0.4)', 4);
  poly(c, [[0, 84], [286, 0], [572, 84], [572, 0], [0, 0]], 'rgba(255,255,255,0.18)');
  // rain streaks on the glass
  const drops = d.has('rain') ? 26 : 12;
  for (let i = 0; i < drops; i++) {
    const x = 26 + ((i * 89) % 520);
    const y = 30 + ((i * 67) % 230);
    line(c, x, y, x - 5, y + 26, 'rgba(90,150,180,0.55)', 3);
    circle(c, x - 5, y + 30, 3.2, 'rgba(90,150,180,0.7)');
  }
  cloud(c, 120, 66, 0.85, '#ffffff', 0.75);
  cloud(c, 440, 52, 0.7, '#ffffff', 0.7);
  // back foliage, kept low so the potted plants read in front of it
  for (let i = 0; i < 9; i++) {
    ellipse(c, 30 + i * 66, 338 - (i % 3) * 20, 50, 58, i % 2 ? '#6aa873' : '#578f68');
  }
  for (let i = 0; i < 7; i++) {
    circle(c, 52 + i * 78, 330 - (i % 3) * 24, 7, i % 2 ? '#ffb3c8' : '#ffd873');
    circle(c, 52 + i * 78, 330 - (i % 3) * 24, 3, '#fff3d6');
  }
  // soil bench
  c.fillStyle = '#6b4a30';
  c.fillRect(0, 398, PANEL_W, 74);
  fillRR(c, 0, 386, PANEL_W, 18, 5, '#8a5f3a');
  for (let i = 0; i < 10; i++) ellipse(c, 36 + i * 58, 432 + (i % 2) * 16, 18, 6, 'rgba(0,0,0,0.22)');
  // big monstera-style plant, left
  const leaf = (x, y, s, rot, col) => {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    ellipse(c, 0, -34 * s, 26 * s, 40 * s, col);
    line(c, 0, 8 * s, 0, -70 * s, 'rgba(255,255,255,0.35)', 3 * s);
    c.restore();
  };
  line(c, 104, 392, 104, 296, '#2c6e48', 9);
  leaf(72, 312, 1.25, -0.55, '#2f7d4f');
  leaf(138, 304, 1.3, 0.5, '#2c6e48');
  leaf(104, 284, 1.45, 0.05, '#37965c');
  if (!d.has('leaf')) leaf(54, 348, 0.95, -1.0, '#256b41');
  poly(c, [[66, 392], [142, 392], [130, 446], [78, 446]], '#c96a45');
  fillRR(c, 60, 380, 88, 18, 6, '#b85a38');
  if (d.has('pot')) {
    line(c, 74, 414, 136, 414, '#f6ecd7', 7);
    line(c, 80, 430, 130, 430, '#f6ecd7', 7);
  }
  // sunflower, centre
  const fx = 286, fy = 196;
  line(c, fx, 392, fx, fy + 30, '#35755a', 9);
  leaf(fx - 34, 330, 0.8, -1.15, '#3f8a5a');
  leaf(fx + 36, 306, 0.75, 1.1, '#35755a');
  const petal = d.has('sunflower') ? '#ff8fab' : '#f2b134';
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    ellipse(c, fx + Math.cos(a) * 46, fy + Math.sin(a) * 46, 24, 11, petal, a);
  }
  circle(c, fx, fy, 34, '#7a4a24');
  for (let i = 0; i < 12; i++) {
    circle(c, fx - 20 + (i % 4) * 13, fy - 14 + Math.floor(i / 4) * 14, 3.4, '#5d3a1a');
  }
  poly(c, [[248, 392], [324, 392], [312, 446], [260, 446]], '#2e6f8e');
  fillRR(c, 242, 380, 88, 18, 6, '#265a74');
  // hanging planter, right
  line(c, 452, 0, 452, 96, '#6b4632', 4);
  line(c, 452, 96, 410, 138, '#6b4632', 3.4);
  line(c, 452, 96, 494, 138, '#6b4632', 3.4);
  poly(c, [[404, 138], [500, 138], [484, 182], [420, 182]], '#7a4a8e');
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    ellipse(c, 452 + Math.cos(a) * 40, 132 + Math.sin(a) * 30, 17, 10, i % 2 ? '#46a065' : '#3f8a5a', a);
  }
  circle(c, 424, 118, 9, '#ff8fab');
  circle(c, 480, 112, 9, '#ffd873');
  // watering can (moves in the twin)
  const wx = d.has('can') ? 392 : 356;
  fillRR(c, wx, 404, 62, 44, 10, '#2e8f86');
  poly(c, [[wx + 58, 412], [wx + 96, 388], [wx + 104, 400], [wx + 62, 432]], '#278075');
  ellipse(c, wx + 102, 392, 13, 8, '#1f6a61', -0.6);
  c.strokeStyle = '#278075';
  c.lineWidth = 8;
  c.beginPath();
  c.arc(wx + 8, 420, 20, Math.PI * 0.5, Math.PI * 1.6);
  c.stroke();
  // frog on a stone
  ellipse(c, 508, 448, 46, 14, '#9aa5a0');
  const gx = 508, gy = 420;
  ellipse(c, gx, gy + 12, 30, 19, '#5da653');
  circle(c, gx - 14, gy - 6, 10, '#5da653');
  circle(c, gx + 14, gy - 6, 10, '#5da653');
  circle(c, gx - 14, gy - 8, 4.6, '#ffffff');
  circle(c, gx + 14, gy - 8, 4.6, '#ffffff');
  circle(c, gx - 14, gy - 8, 2.4, '#22301f');
  circle(c, gx + 14, gy - 8, 2.4, '#22301f');
  if (d.has('frog')) {
    circle(c, gx, gy - 26, 10, '#d94f3d');
    fillRR(c, gx - 13, gy - 30, 26, 6, 3, '#b03a2e');
  }
  ellipse(c, gx, gy + 20, 17, 10, '#d9ecc8');
  // butterfly
  if (!d.has('butterfly')) {
    const bx = 176, by = 150;
    ellipse(c, bx - 17, by - 8, 19, 12, '#b07fd4', -0.6);
    ellipse(c, bx + 17, by - 8, 19, 12, '#b07fd4', 0.6);
    ellipse(c, bx - 13, by + 11, 14, 9, '#8e5cb8', 0.5);
    ellipse(c, bx + 13, by + 11, 14, 9, '#8e5cb8', -0.5);
    ellipse(c, bx, by, 5, 17, '#3a2c4a');
    line(c, bx, by - 14, bx - 13, by - 30, '#3a2c4a', 2.6);
    line(c, bx, by - 14, bx + 13, by - 30, '#3a2c4a', 2.6);
  }
  vignette(c);
}

export const LEVELS = [
  {
    name: 'Harbour at Dawn', sub: 'Level 1 · the fishing boat', time: 240, paint: paintHarbour,
    diffs: [
      { id: 'sail', x: 386, y: 300, r: 52, label: 'The big sail changed colour' },
      { id: 'flag', x: 369, y: 247, r: 34, label: 'The red flag is gone' },
      { id: 'stripe', x: 118, y: 219, r: 34, label: 'A lighthouse stripe vanished' },
      { id: 'sun', x: 430, y: 128, r: 50, label: 'The sun shrank' },
      { id: 'gull', x: 330, y: 176, r: 36, label: 'An extra gull flew in' },
      { id: 'cloud', x: 196, y: 128, r: 48, label: 'A new cloud drifted over' },
      { id: 'buoy', x: 140, y: 428, r: 34, label: 'The buoy turned yellow' },
    ],
  },
  {
    name: 'The Clockmaker', sub: 'Level 2 · tick, tock, cat', time: 240, paint: paintClockmaker,
    diffs: [
      { id: 'hands', x: 330, y: 138, r: 62, label: 'The clock tells another time' },
      { id: 'pendulum', x: 330, y: 318, r: 52, label: 'The pendulum swung over' },
      { id: 'lamp', x: 168, y: 298, r: 46, label: 'The desk lamp went out' },
      { id: 'cat', x: 540, y: 340, r: 44, label: 'The cat lowered its tail' },
      { id: 'gear', x: 484, y: 92, r: 46, label: 'The brass gear turned copper' },
      { id: 'book', x: 324, y: 300, r: 36, label: 'One book changed its cover' },
      { id: 'key', x: 504, y: 256, r: 36, label: 'A key appeared on the wall' },
    ],
  },
  {
    name: 'Night Market', sub: 'Level 3 · lanterns & fruit', time: 225, paint: paintMarket,
    diffs: [
      { id: 'lantern', x: 258, y: 262, r: 44, label: 'The big lantern turned teal' },
      { id: 'moon', x: 478, y: 74, r: 46, label: 'The crescent moon flipped' },
      { id: 'awning', x: 446, y: 230, r: 58, label: 'The right awning changed colour' },
      { id: 'fruit', x: 100, y: 282, r: 48, label: 'Three fruits went missing' },
      { id: 'bulb', x: 336, y: 158, r: 36, label: 'One string bulb went dark' },
      { id: 'umbrella', x: 262, y: 362, r: 58, label: 'The umbrella grew spots' },
      { id: 'sign', x: 126, y: 275, r: 40, label: 'The stall sign became a moon' },
    ],
  },
  {
    name: 'Alpine Cabin', sub: 'Level 4 · snow day', time: 225, paint: paintAlpine,
    diffs: [
      { id: 'smoke', x: 380, y: 150, r: 56, label: 'The chimney smoke thinned' },
      { id: 'scarf', x: 452, y: 406, r: 44, label: 'The snowman swapped scarves' },
      { id: 'pine', x: 528, y: 330, r: 50, label: 'A pine tree disappeared' },
      { id: 'icicles', x: 280, y: 322, r: 56, label: 'Half the icicles melted' },
      { id: 'curtain', x: 356, y: 355, r: 40, label: 'Red curtains appeared' },
      { id: 'sled', x: 146, y: 424, r: 48, label: 'The sled turned blue' },
      { id: 'star', x: 196, y: 96, r: 36, label: 'A gold star popped up' },
    ],
  },
  {
    name: 'Desert Observatory', sub: 'Level 5 · ringed planet', time: 210, paint: paintDesert,
    diffs: [
      { id: 'ring', x: 96, y: 102, r: 66, label: 'The planet lost its ring' },
      { id: 'slit', x: 378, y: 250, r: 52, label: 'The dome slit opened' },
      { id: 'telescope', x: 190, y: 310, r: 58, label: 'The telescope tilted down' },
      { id: 'flower', x: 512, y: 316, r: 40, label: 'The cactus flower vanished' },
      { id: 'constellation', x: 486, y: 162, r: 38, label: 'A star joined the constellation' },
      { id: 'rover', x: 288, y: 368, r: 40, label: 'The rover lamp went out' },
      { id: 'flag', x: 66, y: 347, r: 42, label: 'The dune flag flipped' },
    ],
  },
  {
    name: 'Rainy Greenhouse', sub: 'Level 6 · after the shower', time: 210, paint: paintGreenhouse,
    diffs: [
      { id: 'sunflower', x: 286, y: 196, r: 62, label: 'The sunflower turned pink' },
      { id: 'butterfly', x: 176, y: 150, r: 44, label: 'The butterfly fluttered away' },
      { id: 'can', x: 392, y: 420, r: 56, label: 'The watering can slid over' },
      { id: 'frog', x: 508, y: 400, r: 42, label: 'The frog found a tiny hat' },
      { id: 'leaf', x: 58, y: 330, r: 46, label: 'A monstera leaf is missing' },
      { id: 'pot', x: 104, y: 420, r: 46, label: 'The pot grew white stripes' },
      { id: 'rain', x: 452, y: 120, r: 60, label: 'More rain streaked the glass' },
    ],
  },
];
