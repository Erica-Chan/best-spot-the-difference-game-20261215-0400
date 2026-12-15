// Shared drawing helpers for The Twin Dioramas.
// Every scene is painted with plain canvas vector shapes: no images, no fonts
// beyond the system stack, nothing fetched from the network.

export const PANEL_W = 572;
export const PANEL_H = 472;

export function rr(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.arcTo(x + w, y, x + w, y + h, rad);
  c.arcTo(x + w, y + h, x, y + h, rad);
  c.arcTo(x, y + h, x, y, rad);
  c.arcTo(x, y, x + w, y, rad);
  c.closePath();
}

export function fillRR(c, x, y, w, h, r, color) {
  c.fillStyle = color;
  rr(c, x, y, w, h, r);
  c.fill();
}

export function circle(c, x, y, r, color) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}

export function ellipse(c, x, y, rx, ry, color, rot = 0) {
  c.fillStyle = color;
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  c.fill();
}

export function poly(c, pts, color) {
  c.fillStyle = color;
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  c.fill();
}

export function line(c, x1, y1, x2, y2, color, w = 3, cap = 'round') {
  c.strokeStyle = color;
  c.lineWidth = w;
  c.lineCap = cap;
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.stroke();
}

export function skyGrad(c, stops, h = PANEL_H) {
  const g = c.createLinearGradient(0, 0, 0, h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, h);
}

export function cloud(c, x, y, s, color, alpha = 1) {
  c.save();
  c.globalAlpha = alpha;
  ellipse(c, x, y, 44 * s, 17 * s, color);
  ellipse(c, x - 30 * s, y + 6 * s, 30 * s, 13 * s, color);
  ellipse(c, x + 32 * s, y + 6 * s, 32 * s, 14 * s, color);
  ellipse(c, x + 2 * s, y - 12 * s, 28 * s, 15 * s, color);
  c.restore();
}

export function star(c, x, y, r, color, alpha = 1) {
  c.save();
  c.globalAlpha = alpha;
  c.fillStyle = color;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fill();
  c.restore();
}

export function sparkle(c, x, y, r, color, alpha = 1) {
  c.save();
  c.globalAlpha = alpha;
  poly(c, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22],
    [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], color);
  c.restore();
}

export function pine(c, x, y, s, dark, light, trunk = '#6b4632') {
  fillRR(c, x - 4 * s, y - 14 * s, 8 * s, 16 * s, 3 * s, trunk);
  poly(c, [[x - 30 * s, y - 8 * s], [x + 30 * s, y - 8 * s], [x, y - 58 * s]], dark);
  poly(c, [[x - 24 * s, y - 36 * s], [x + 24 * s, y - 36 * s], [x, y - 84 * s]], light);
  poly(c, [[x - 17 * s, y - 62 * s], [x + 17 * s, y - 62 * s], [x, y - 104 * s]], dark);
}

export function gull(c, x, y, s, color) {
  c.strokeStyle = color;
  c.lineWidth = 3.2 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.arc(x - 11 * s, y, 11 * s, Math.PI * 1.15, Math.PI * 1.95);
  c.stroke();
  c.beginPath();
  c.arc(x + 11 * s, y, 11 * s, Math.PI * 1.05, Math.PI * 1.85);
  c.stroke();
}

export function lantern(c, x, y, s, body, glow = true) {
  if (glow) {
    const g = c.createRadialGradient(x, y, 2, x, y, 46 * s);
    g.addColorStop(0, 'rgba(255,196,86,0.55)');
    g.addColorStop(1, 'rgba(255,196,86,0)');
    c.fillStyle = g;
    c.beginPath();
    c.arc(x, y, 46 * s, 0, Math.PI * 2);
    c.fill();
  }
  line(c, x, y - 34 * s, x, y - 16 * s, '#3a2c22', 2.4 * s);
  ellipse(c, x, y, 17 * s, 21 * s, body);
  c.strokeStyle = 'rgba(90,40,20,0.35)';
  c.lineWidth = 1.6 * s;
  for (const k of [-0.62, -0.3, 0, 0.3, 0.62]) {
    c.beginPath();
    c.ellipse(x, y, Math.max(2, 17 * s * Math.cos(k * 1.2)), 21 * s, 0, 0, Math.PI * 2);
    c.stroke();
  }
  fillRR(c, x - 8 * s, y - 24 * s, 16 * s, 6 * s, 2 * s, '#8a5a2b');
  fillRR(c, x - 8 * s, y + 18 * s, 16 * s, 6 * s, 2 * s, '#8a5a2b');
  line(c, x, y + 24 * s, x, y + 38 * s, '#d94f3d', 3 * s);
  circle(c, x, y + 41 * s, 3.4 * s, '#f2b134');
}

export function windowPane(c, x, y, w, h, lit, frame = '#5d4030') {
  fillRR(c, x - 4, y - 4, w + 8, h + 8, 5, frame);
  fillRR(c, x, y, w, h, 3, lit ? '#ffd873' : '#9fc6d8');
  if (lit) {
    const g = c.createRadialGradient(x + w / 2, y + h / 2, 2, x + w / 2, y + h / 2, w);
    g.addColorStop(0, 'rgba(255,214,110,0.5)');
    g.addColorStop(1, 'rgba(255,214,110,0)');
    c.fillStyle = g;
    c.fillRect(x - w / 2, y - h / 2, w * 2, h * 2);
  } else {
    poly(c, [[x + 4, y + h - 4], [x + w * 0.45, y + 4], [x + w * 0.68, y + 4], [x + w * 0.28, y + h - 4]],
      'rgba(255,255,255,0.45)');
  }
  line(c, x + w / 2, y, x + w / 2, y + h, frame, 3);
  line(c, x, y + h / 2, x + w, y + h / 2, frame, 3);
}

export function text(c, str, x, y, size, color, align = 'center', weight = 800) {
  c.fillStyle = color;
  c.font = `${weight} ${size}px "Avenir Next", "Segoe UI", system-ui, sans-serif`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillText(str, x, y);
}

export function vignette(c) {
  const g = c.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_W * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(20,16,40,0.20)');
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
}
