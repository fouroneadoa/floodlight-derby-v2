// draw.js — one job: shared canvas helpers every scene uses. Deterministic:
// the same seed always draws the same frame (reproduced=true, L322).
import { PALETTE as P, W, H } from './config.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pre-baked grain tile, drawn over every frame at low alpha (hand-drawn texture).
let grainTile = null;
export function grain(ctx, seed = 7) {
  if (!grainTile) {
    grainTile = document.createElement('canvas');
    grainTile.width = 256; grainTile.height = 256;
    const g = grainTile.getContext('2d');
    const rnd = mulberry32(seed);
    for (let i = 0; i < 5200; i++) {
      const v = rnd();
      g.fillStyle = v > 0.5 ? 'rgba(255,240,200,0.10)' : 'rgba(40,20,5,0.10)';
      g.fillRect(rnd() * 256, rnd() * 256, 1.4, 1.4);
    }
  }
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = ctx.createPattern(grainTile, 'repeat');
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

// Golden-hour sky: peach top, rose middle, lavender low band.
// The sun itself is drawn separately (sunDisc), after the stands, so no
// panel or stand can ever cover it.
export function sky(ctx) {
  const grad = ctx.createLinearGradient(0, 0, 0, 300);
  grad.addColorStop(0, P.skyTop);
  grad.addColorStop(0.55, P.skyMid);
  grad.addColorStop(1, P.skyLow);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, 300);
  // Warm haze band above the stands.
  const haze = ctx.createLinearGradient(0, 210, 0, 300);
  haze.addColorStop(0, 'rgba(255,217,160,0)');
  haze.addColorStop(1, 'rgba(255,217,160,0.55)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 210, W, 90);
}

// Sun disc + flare, drawn after the stands so it is always visible.
export function sunDisc(ctx, sx, sy, r) {
  const flare = ctx.createRadialGradient(sx, sy, 4, sx, sy, r * 4);
  flare.addColorStop(0, 'rgba(255,246,216,0.95)');
  flare.addColorStop(0.25, 'rgba(255,223,142,0.55)');
  flare.addColorStop(1, 'rgba(255,223,142,0)');
  ctx.fillStyle = flare;
  ctx.fillRect(sx - r * 4, sy - r * 4, r * 8, r * 8);
  ctx.fillStyle = P.sun;
  ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = P.sunCore;
  ctx.beginPath(); ctx.arc(sx, sy, r * 0.72, 0, Math.PI * 2); ctx.fill();
}

// Terracotta stands with a warm crowd of dots and a few raised arms, in haze.
export function stands(ctx, y, h, seed = 11, dense = 1) {
  ctx.fillStyle = P.standBrick;
  ctx.fillRect(0, y, W, h);
  ctx.fillStyle = P.standRoof;
  ctx.fillRect(0, y, W, 10);
  const rnd = mulberry32(seed);
  const cols = ['#FFE9B8', '#FFD166', '#F5F0DC', '#E07856', '#FFF6D8', '#C96F7E', '#7CB24E'];
  for (let i = 0; i < 1500 * dense; i++) {
    ctx.fillStyle = cols[(rnd() * cols.length) | 0];
    ctx.globalAlpha = 0.55 + rnd() * 0.45;
    const x = rnd() * W; const yy = y + 14 + rnd() * (h - 22);
    ctx.beginPath(); ctx.arc(x, yy, 1.6 + rnd() * 1.8, 0, Math.PI * 2); ctx.fill();
    if (rnd() > 0.93) { ctx.fillRect(x - 0.8, yy - 7, 1.6, 6); }
  }
  ctx.globalAlpha = 1;
  // Haze over the crowd (atmospheric perspective).
  const haze = ctx.createLinearGradient(0, y, 0, y + h);
  haze.addColorStop(0, 'rgba(255,217,160,0.28)');
  haze.addColorStop(1, 'rgba(255,217,160,0.05)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, y, W, h);
}

// Floodlight masts, silhouetted against the sunset (the derby's namesake,
// present in the world even though the sun does the lighting now).
export function masts(ctx) {
  ctx.strokeStyle = 'rgba(60,30,15,0.75)';
  ctx.lineWidth = 5;
  for (const x of [70, 1210]) {
    ctx.beginPath(); ctx.moveTo(x, 285); ctx.lineTo(x, 120); ctx.stroke();
    ctx.fillStyle = 'rgba(60,30,15,0.8)';
    ctx.fillRect(x - 26, 100, 52, 20);
    ctx.fillStyle = 'rgba(255,246,216,0.85)';
    for (let i = 0; i < 4; i++) ctx.fillRect(x - 21 + i * 12, 104, 8, 12);
  }
}

// Warm mow stripes + worn patches + chalk lines, viewed from above.
export function pitchTop(ctx, x, y, w, h) {
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? P.grassMid : P.grassLight;
    ctx.fillRect(x + (w / 10) * i, y, w / 10 + 1, h);
  }
  // Sunlit wash from the right, shade from the left.
  const wash = ctx.createLinearGradient(x, 0, x + w, 0);
  wash.addColorStop(0, 'rgba(126,87,166,0.18)');
  wash.addColorStop(0.7, 'rgba(255,223,142,0.10)');
  wash.addColorStop(1, 'rgba(255,223,142,0.28)');
  ctx.fillStyle = wash;
  ctx.fillRect(x, y, w, h);
  const rnd = mulberry32(23);
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = 'rgba(201,162,75,0.25)';
    ctx.beginPath();
    ctx.ellipse(x + rnd() * w, y + rnd() * h, 14 + rnd() * 26, 5 + rnd() * 8, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = P.chalk;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(x, y, w, h);
  ctx.beginPath(); ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + w / 2, y + h / 2, 52, 0, Math.PI * 2); ctx.stroke();
}

// A player figure with a long shadow thrown to the lower left (sun at right).
// scale ~ height in px. kit = shirt colour, num on the shirt, name above.
export function player(ctx, x, y, scale, kit, num, name, opts = {}) {
  const s = scale / 52;
  ctx.save();
  ctx.translate(x, y);
  // Long cast shadow.
  ctx.fillStyle = 'rgba(40,20,5,0.35)';
  ctx.beginPath();
  ctx.ellipse(-26 * s, 24 * s, 30 * s, 6 * s, -0.12, 0, Math.PI * 2);
  ctx.fill();
  if (opts.diving) ctx.rotate(-0.5);
  // Legs, body, arms, head — hand-drawn, slightly uneven.
  ctx.strokeStyle = '#2A1E12';
  ctx.lineWidth = 4.5 * s;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4 * s, 6 * s); ctx.lineTo(-9 * s, 24 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(4 * s, 6 * s); ctx.lineTo(10 * s, 24 * s); ctx.stroke();
  ctx.fillStyle = kit;
  ctx.beginPath();
  ctx.moveTo(-9 * s, -12 * s);
  ctx.quadraticCurveTo(0, -16 * s, 9 * s, -12 * s);
  ctx.lineTo(7 * s, 8 * s);
  ctx.quadraticCurveTo(0, 11 * s, -7 * s, 8 * s);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(42,30,18,0.6)';
  ctx.lineWidth = 1.5 * s;
  ctx.stroke();
  ctx.strokeStyle = '#2A1E12';
  ctx.lineWidth = 3.5 * s;
  ctx.beginPath(); ctx.moveTo(-8 * s, -8 * s); ctx.lineTo(-15 * s, 2 * s); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8 * s, -8 * s); ctx.lineTo(15 * s, -14 * s); ctx.stroke();
  ctx.fillStyle = '#E8B98A';
  ctx.beginPath(); ctx.arc(0, -20 * s, 7.5 * s, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2A1E12';
  ctx.beginPath(); ctx.arc(0, -23 * s, 7.5 * s, Math.PI, 0); ctx.fill();
  // Shirt number, chalk white.
  ctx.fillStyle = '#FFF8E7';
  ctx.font = `900 ${Math.round(11 * s)}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(num), 0, -3 * s);
  if (name) {
    ctx.font = `700 ${Math.round(Math.min(12 * s, 24))}px Arial, sans-serif`;
    ctx.fillStyle = '#FFF8E7';
    ctx.strokeStyle = 'rgba(42,30,18,0.85)';
    ctx.lineWidth = 3;
    ctx.strokeText(name, 0, -34 * s);
    ctx.fillText(name, 0, -34 * s);
  }
  ctx.restore();
}

export function ball(ctx, x, y, r, blur = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = 'rgba(40,20,5,0.3)';
  ctx.beginPath(); ctx.ellipse(-r * 2.2, r * 1.6, r * 1.6, r * 0.5, 0, 0, Math.PI * 2); ctx.fill();
  if (blur > 0) {
    ctx.strokeStyle = 'rgba(255,248,231,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-r * 3, 0); ctx.lineTo(-r, 0); ctx.stroke();
  }
  ctx.fillStyle = '#FFF8E7';
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2A1E12';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(42,30,18,0.5)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.45, Math.sin(a) * r * 0.45);
    ctx.lineTo(Math.cos(a) * r * 0.9, Math.sin(a) * r * 0.9);
    ctx.stroke();
  }
  ctx.restore();
}

// Rounded panel with a soft warm shadow; returns nothing, caller draws text.
export function panel(ctx, x, y, w, h, fill, stroke = null) {
  ctx.save();
  ctx.shadowColor = 'rgba(40,20,5,0.35)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 10);
  ctx.fill();
  ctx.restore();
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.stroke();
  }
}

export function text(ctx, s, x, y, size, color, weight = 700, align = 'left') {
  ctx.font = `${weight} ${size}px Arial, sans-serif`;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(s, x, y);
}

export function bubble(ctx, s, x, y, w) {
  panel(ctx, x, y, w, 30, '#FFF8E7', '#2A1E12');
  ctx.beginPath();
  ctx.moveTo(x + 18, y + 30); ctx.lineTo(x + 28, y + 42); ctx.lineTo(x + 34, y + 30);
  ctx.closePath(); ctx.fillStyle = '#FFF8E7'; ctx.fill();
  text(ctx, s, x + w / 2, y + 21, 14, P.ink, 900, 'center');
}

// Small triangular pennant with a name.
export function pennant(ctx, x, y, w, h, colour, label) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y + h / 2); ctx.lineTo(x, y + h);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#FFF8E7';
  ctx.font = '700 9px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 4, y + h / 2 + 3);
}

// A club kit swatch: shirt block + code + formation line. Light shirts get
// dark ink for the code so it stays readable (LAN's pale yellow).
export function kitSwatch(ctx, x, y, w, club) {
  ctx.fillStyle = club.kit;
  ctx.beginPath(); ctx.roundRect(x, y, w, 26, 4); ctx.fill();
  ctx.strokeStyle = 'rgba(42,30,18,0.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.roundRect(x, y, w, 26, 4); ctx.stroke();
  const r = parseInt(club.kit.slice(1, 3), 16);
  const g = parseInt(club.kit.slice(3, 5), 16);
  const b = parseInt(club.kit.slice(5, 7), 16);
  const light = 0.299 * r + 0.587 * g + 0.114 * b > 150;
  ctx.fillStyle = light ? P.ink : '#FFF8E7';
  ctx.font = '900 11px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(club.code, x + w / 2, y + 17);
  text(ctx, club.name, x, y + 40, 11, P.ink, 900);
  text(ctx, `${club.nick} · ${club.form}`, x, y + 53, 9, P.inkSoft, 700);
}
