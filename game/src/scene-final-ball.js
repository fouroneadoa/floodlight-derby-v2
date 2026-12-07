// scene-final-ball.js — one job: the cover (shot 1). Low wide angle from
// behind the striker at golden hour: sky, stands, a perspective pitch, the
// goal far away, KAI #9 big in the foreground (scale 230 ≈ 40% of frame
// height), the priced decision as the hero panel. Six info panels max.
import { PALETTE as P, LAW, AUDIT, FORMULA, W, H } from './config.js';
import { sky, sunDisc, stands, grain, panel, text, bubble, player, ball, mulberry32 } from './draw.js';

export function drawFinalBall(ctx) {
  const a = AUDIT.f1;
  // --- Warm dusk under everything: no black voids beside the pitch.
  const under = ctx.createLinearGradient(0, 0, 0, H);
  under.addColorStop(0, P.skyLow);
  under.addColorStop(0.5, '#6E3524');
  under.addColorStop(1, '#2A1E12');
  ctx.fillStyle = under;
  ctx.fillRect(0, 0, W, H);
  // --- Backdrop: golden-hour sky, stands, then the sun (layers: far -> near).
  // (No masts on the cover: their heads would hide behind the side panels.)
  sky(ctx);
  stands(ctx, 168, 92, 11, 1);
  sunDisc(ctx, 500, 138, 40);

  // --- Perspective pitch: far edge narrow, near edge full width.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(340, 260); ctx.lineTo(940, 260);
  ctx.lineTo(1280, 608); ctx.lineTo(0, 608);
  ctx.closePath(); ctx.clip();
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? P.grassMid : P.grassLight;
    const y0 = 260 + i * 44; const y1 = y0 + 44;
    ctx.fillRect(0, y0, W, 44);
    void y1;
  }
  const wash = ctx.createLinearGradient(0, 260, 0, 608);
  wash.addColorStop(0, 'rgba(126,87,166,0.10)');
  wash.addColorStop(1, 'rgba(255,223,142,0.30)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 260, W, 348);
  // Chalk: penalty box + spot, drawn in perspective.
  ctx.strokeStyle = P.chalk;
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(520, 260); ctx.lineTo(470, 420); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(760, 260); ctx.lineTo(810, 420); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(470, 420); ctx.lineTo(810, 420); ctx.stroke();
  ctx.beginPath(); ctx.arc(640, 330, 26, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  // --- Goal, far centre, with the red keeper set in it.
  ctx.save();
  ctx.strokeStyle = '#FFF8E7';
  ctx.lineWidth = 4;
  ctx.strokeRect(556, 296, 168, 62);
  ctx.strokeStyle = 'rgba(255,248,231,0.6)';
  ctx.lineWidth = 1;
  for (let x = 566; x < 724; x += 12) { ctx.beginPath(); ctx.moveTo(x, 296); ctx.lineTo(x, 358); ctx.stroke(); }
  for (let y = 306; y < 358; y += 12) { ctx.beginPath(); ctx.moveTo(556, y); ctx.lineTo(724, y); ctx.stroke(); }
  ctx.restore();
  player(ctx, 640, 356, 58, P.red, 1, 'YURI');

  // --- KAI #9, the human moment: planted foot, ball on the spot, long shadow.
  player(ctx, 790, 468, 230, P.amber, 9, 'KAI #9');
  ball(ctx, 872, 580, 15, 1);
  // Mud spray at the boot + grass tufts in the foreground.
  const rnd = mulberry32(31);
  for (let i = 0; i < 26; i++) {
    ctx.fillStyle = i % 3 ? P.mud : P.grassDark;
    ctx.beginPath();
    ctx.arc(830 + rnd() * 110, 566 + rnd() * 34, 1.5 + rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = P.grassDark;
  ctx.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const x = 20 + rnd() * 1240;
    ctx.beginPath(); ctx.moveTo(x, 608); ctx.lineTo(x + 4, 592 + rnd() * 8); ctx.stroke();
  }

  // --- Speech (each <= 6 words), placed in empty sky/stands, never on a name.
  bubble(ctx, 'SHOOT!', 300, 176, 96);
  bubble(ctx, 'NOT PAST ME.', 396, 300, 132);
  bubble(ctx, 'TOP BIN.', 946, 392, 104);

  // --- (1) Headline band: the law + the score + the clock, one band.
  panel(ctx, 16, 10, 1248, 46, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, 'AMB 1–0 NAV', 36, 40, 22, P.gold, 900);
  text(ctx, 'THE FINAL BALL — 67:23 ON THE CLOCK, ONE KICK WINS THE DERBY', 640, 40, 21, '#FFF8E7', 900, 'center');
  text(ctx, '● 900 BANKED', 1244, 40, 18, P.gold, 900, 'right');

  // --- (2) Route bar: 5 phases, current one lit, distance to goal.
  const phases = ['KICK-OFF', 'BUILD-UP', 'FINAL BALL', 'GOAL', 'FULL TIME'];
  const bw = 208;
  phases.forEach((ph, i) => {
    const x = 16 + i * (bw + 8);
    const cur = i === 2;
    panel(ctx, x, 64, bw, 30, cur ? P.amber : 'rgba(42,30,18,0.72)', cur ? null : 'rgba(255,248,231,0.35)');
    text(ctx, ph, x + bw / 2, 84, 13, cur ? P.ink : '#FFF8E7', 900, 'center');
    if (i < 4) text(ctx, '›', x + bw + 1, 84, 14, '#FFF8E7', 900, 'center');
  });
  panel(ctx, 1080, 64, 184, 30, P.red, null);
  text(ctx, '12 m TO GOAL', 1172, 84, 13, '#FFF8E7', 900, 'center');

  // --- (3) Derby checklist, 1 of 3 done (L78 component 5).
  panel(ctx, 16, 104, 252, 96, 'rgba(255,243,214,0.95)', P.amber);
  text(ctx, 'DERBY CHECKLIST  1/3', 30, 126, 13, P.ink, 900);
  text(ctx, '☑  WIN THE DERBY  +900', 30, 150, 13, P.ink, 700);
  text(ctx, '☐  TOP BIN ×1.3', 30, 172, 13, P.inkSoft, 700);
  text(ctx, '☐  CLEAN SHEET', 30, 192, 13, P.inkSoft, 700);

  // --- (4) Navy status panel: 5 states + the countdown (L78 component 3, L378).
  panel(ctx, 1004, 104, 260, 96, 'rgba(31,58,95,0.92)', '#FFF8E7');
  text(ctx, 'NAVY · BACK LINE SET', 1018, 126, 13, '#FFF8E7', 900);
  text(ctx, 'PRESS HIGH · KEEPER SET · STAMINA 64', 1018, 150, 12, '#D8E4F0', 700);
  text(ctx, 'CROWD 12,847 ON THEIR FEET', 1018, 172, 12, '#D8E4F0', 700);
  text(ctx, '22:37 LEFT', 1018, 192, 13, P.gold, 900);

  // --- (5) Bottom-left: the move + the player card + the live formula (L349).
  panel(ctx, 16, 600, 560, 68, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, 'THE MOVE · 4 PASSES · 61 m', 30, 624, 14, '#FFF8E7', 900);
  text(ctx, FORMULA, 556, 624, 13, '#FFF8E7', 900, 'right');
  text(ctx, 'KAI #9 · STAMINA 87 · VOLLEY 73', 30, 650, 13, P.gold, 700);
  ctx.fillStyle = 'rgba(255,248,231,0.25)';
  ctx.fillRect(300, 642, 110, 8);
  ctx.fillStyle = P.amber;
  ctx.fillRect(300, 642, 96, 8);

  // --- (6) Decision panel, gold: 3 priced choices, one line each (L505/L348).
  panel(ctx, 592, 600, 672, 68, P.amber, P.amberDeep);
  text(ctx, '1  SHOOT — POWER 73 · 41% · BANK 900', 606, 624, 13, P.ink, 700);
  text(ctx, 'MISS = COUNTER', 1250, 624, 13, P.red, 900, 'right');
  text(ctx, '2  BUILD — KEEP THE MOVE · NEXT SHOT 63% · BANK 1,200', 606, 646, 13, P.ink, 700);
  text(ctx, '3  CHIP — POWER 41 · 27% · BANK 1,800', 606, 666, 13, P.ink, 700);
  text(ctx, 'MISS = SAVE', 1250, 666, 13, P.red, 900, 'right');

  // --- Footer strip: the whole world in one line.
  text(ctx, 'FLOODLIGHT DERBY · 12 CLUBS · 264 PLAYERS · 12 GROUNDS · 8 WEATHERS · 14 PATTERNS · 18 FORMATIONS · 6 CUPS', 640, 694, 13, '#FFE9B8', 700, 'center');
  grain(ctx, 7);
  void a; void LAW; void H;
}
