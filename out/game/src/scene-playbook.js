// scene-playbook.js — one job: the playbook (shot 4). The encyclopedia of
// the world: 12 kits, 14 patterns with diagrams + bonuses, 12 grounds,
// 8 weathers with a numbered effect each, 18 formations, 6 cups, 40 pennants.
// Every line carries a number or a diagram; no empty region, no bare list.
import { PALETTE as P, LAW } from './config.js';
import { CLUBS as CLUB_LIST } from './data.js';
import { GROUNDS as G, WEATHERS as WTH, PATTERNS as PAT, FORMATIONS as FORMS, CUPS as CUP_LIST, PENNANTS as PEN_LIST } from './data.js';
import { panel, text, grain, kitSwatch, mulberry32 } from './draw.js';

function section(ctx, label, x, y) {
  text(ctx, label, x, y, 14, P.amberDeep, 900);
  ctx.strokeStyle = P.amberDeep;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y + 6); ctx.lineTo(1264, y + 6); ctx.stroke();
}

// One pattern diagram: a small pitch with a dashed run, bonus beside it.
function patternCell(ctx, x, y, w, h, pat, i) {
  ctx.fillStyle = '#5E9A44';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = P.chalk;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, y, w, h);
  const rnd = mulberry32(100 + i);
  const pts = [];
  for (let k = 0; k < 4; k++) pts.push([x + 8 + rnd() * (w - 16), y + 6 + rnd() * (h - 12)]);
  ctx.strokeStyle = P.gold;
  ctx.lineWidth = 2;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  pts.forEach(([px, py], k) => (k === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
  ctx.stroke();
  ctx.setLineDash([]);
  pts.forEach(([px, py]) => {
    ctx.fillStyle = '#FFF8E7';
    ctx.beginPath(); ctx.arc(px, py, 3, 0, Math.PI * 2); ctx.fill();
  });
  text(ctx, pat.name, x, y + h + 14, 10, P.ink, 900);
  text(ctx, `${pat.bonus} · ${pat.rule}`, x, y + h + 26, 8, P.inkSoft, 700);
}

export function drawPlaybook(ctx) {
  ctx.fillStyle = P.cream;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = P.amberDeep;
  ctx.fillRect(0, 0, 1280, 8);
  text(ctx, 'THE PLAYBOOK', 16, 40, 30, P.ink, 900);
  text(ctx, '12 CLUBS · 264 PLAYERS · 12 GROUNDS · 8 WEATHERS · 14 PATTERNS · 18 FORMATIONS · 6 CUPS · 40 PENNANTS', 16, 60, 12, P.inkSoft, 700);
  text(ctx, LAW, 1264, 40, 13, P.red, 900, 'right');

  // --- Clubs: 12 kits, 6 per row.
  section(ctx, 'CLUBS · 12 KITS', 16, 88);
  CLUB_LIST.forEach((club, i) => {
    const x = 16 + (i % 6) * 210;
    const y = 100 + Math.floor(i / 6) * 62;
    kitSwatch(ctx, x, y, 190, club);
  });

  // --- Patterns: 14 diagrams, 7 per row.
  section(ctx, 'PATTERNS · 14  (BONUS TO SHOT ×)', 16, 236);
  PAT.forEach((pat, i) => {
    const x = 16 + (i % 7) * 180;
    const y = 248 + Math.floor(i / 7) * 88;
    patternCell(ctx, x, y, 168, 48, pat, i);
  });

  // --- Grounds: 12 strips in one row.
  section(ctx, 'GROUNDS · 12', 16, 428);
  G.forEach((g, i) => {
    const x = 16 + i * 105;
    ctx.fillStyle = i % 2 ? '#5E9A44' : '#7CB24E';
    ctx.fillRect(x, 440, 97, 26);
    ctx.strokeStyle = P.chalk;
    ctx.lineWidth = 1;
    ctx.strokeRect(x, 440, 97, 26);
    ctx.beginPath(); ctx.moveTo(x + 48, 440); ctx.lineTo(x + 48, 466); ctx.stroke();
    text(ctx, g, x + 48, 480, 8, P.ink, 700, 'center');
  });

  // --- Weathers: 8, 4 per row, each with a numbered effect.
  section(ctx, 'WEATHERS · 8', 16, 508);
  WTH.forEach((w, i) => {
    const x = 16 + (i % 4) * 316;
    const y = 522 + Math.floor(i / 4) * 22;
    ctx.fillStyle = P.amber;
    ctx.fillRect(x, y - 10, 14, 14);
    text(ctx, w.name, x + 20, y + 2, 11, P.ink, 900);
    text(ctx, w.effect, x + 150, y + 2, 10, P.inkSoft, 700);
  });

  // --- Formations, cups, pennants: compact rows; cups over 2 lines,
  // pennants over 3 lines so nothing ever runs past the right edge.
  section(ctx, 'FORMATIONS · 18', 16, 566);
  text(ctx, FORMS.join('   '), 16, 584, 11, P.ink, 700);
  section(ctx, 'CUPS · 6', 16, 602);
  text(ctx, CUP_LIST.slice(0, 3).map((c) => `${c.name} → ${c.prize}`).join('   ·   '), 16, 620, 10, P.ink, 700);
  text(ctx, CUP_LIST.slice(3).map((c) => `${c.name} → ${c.prize}`).join('   ·   '), 16, 634, 10, P.ink, 700);
  section(ctx, 'PENNANTS · 40', 16, 652);
  for (let r = 0; r < 3; r++) {
    text(ctx, PEN_LIST.slice(r * 14, r * 14 + 14).join(' · '), 16, 670 + r * 14, 9, P.inkSoft, 700);
  }
  grain(ctx, 7);
}
