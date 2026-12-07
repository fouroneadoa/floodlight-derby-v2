// scene-goal.js — one job: the climax (shot 2). A different camera from the
// cover: a wide side view, stands full of a crowd on its feet, the whole
// pitch below, the pass-map drawn on the grass (1 -> 4), the keeper beaten,
// the ball in the net. Ledger on the frame: 900 + 300 GOAL = 1,200.
import { PALETTE as P, LAW, AUDIT } from './config.js';
import { sky, sunDisc, stands, masts, grain, pitchTop, panel, text, player, ball, mulberry32 } from './draw.js';

export function drawGoal(ctx) {
  const a = AUDIT.f2;
  sky(ctx);
  stands(ctx, 44, 150, 17, 1.4);
  sunDisc(ctx, 520, 42, 28);
  masts(ctx);
  // Raised arms in the crowd: short vertical strokes above the dots.
  const rnd = mulberry32(41);
  ctx.strokeStyle = 'rgba(255,233,184,0.9)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 90; i++) {
    const x = rnd() * 1280; const y = 70 + rnd() * 110;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 3, y - 12); ctx.stroke();
  }

  // --- GOAL banner over the stands.
  panel(ctx, 300, 96, 680, 84, 'rgba(46,122,107,0.95)', '#FFF8E7');
  text(ctx, 'GOAL!', 640, 148, 44, '#FFF8E7', 900, 'center');
  text(ctx, "KAI #9 · 89:12 · VOLLEY 22 m · TOP BIN ×1.3 · +300 → BANKED 1,200", 640, 172, 14, '#FFE9B8', 700, 'center');

  // --- Scoreboard + ground chips, top corners.
  panel(ctx, 16, 10, 330, 34, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, 'AMB 2–1 NAV · 89:12 · 0:48 LEFT', 30, 33, 15, '#FFF8E7', 900);
  panel(ctx, 900, 10, 364, 34, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, 'GOLDEN ACRE · MATCHDAY 9/23 · GOLDEN HOUR', 1248, 33, 12, '#FFE9B8', 700, 'right');

  // --- The pitch, wide and top-down, with the pass-map on it.
  pitchTop(ctx, 40, 210, 1200, 400);
  // Goals at both ends.
  ctx.strokeStyle = P.chalk;
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 330, 26, 160);
  ctx.strokeRect(1214, 330, 26, 160);
  // Pass-map: 1 -> 4, dashed amber, from midfield to the right box.
  const route = [[620, 520], [760, 430], [900, 330], [1080, 380]];
  ctx.strokeStyle = P.amber;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 7]);
  ctx.beginPath();
  route.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  ctx.setLineDash([]);
  route.forEach(([x, y], i) => {
    ctx.fillStyle = P.amber;
    ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.fill();
    text(ctx, String(i + 1), x, y + 4, 13, P.ink, 900, 'center');
  });
  text(ctx, 'THE MOVE OF 4 · 61 m', 700, 560, 13, P.ink, 900);
  // Players on the move.
  player(ctx, 620, 520, 40, P.amber, 8, 'MILO');
  player(ctx, 760, 430, 40, P.amber, 11, 'LEO');
  player(ctx, 900, 330, 40, P.amber, 3, 'SANA');
  player(ctx, 1080, 380, 46, P.amber, 9, 'KAI #9');
  player(ctx, 800, 300, 40, P.navy, 5, 'PETR');
  player(ctx, 980, 470, 40, P.navy, 6, 'OTTO');
  player(ctx, 700, 250, 40, P.navy, 2, 'IVAN');
  player(ctx, 300, 300, 40, P.navy, 10, 'DARIO');
  player(ctx, 180, 410, 40, P.amber, 1, 'BECK');
  // Keeper beaten, diving the wrong way; ball in the net.
  player(ctx, 1170, 460, 44, P.red, 1, 'YURI', { diving: true });
  ball(ctx, 1222, 400, 11);
  text(ctx, 'TOP BIN ×1.3', 1150, 340, 12, P.red, 900, 'center');
  text(ctx, 'PEAK 1.8 m', 1120, 300, 11, P.ink, 700, 'center');

  // --- Bottom bar: the move, the press, the law.
  panel(ctx, 16, 626, 400, 62, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, 'THE MOVE OF 4 · BANKED ×1.3', 30, 650, 14, '#FFF8E7', 900);
  text(ctx, '900 + 300 GOAL = 1,200 BANKED', 30, 672, 13, P.gold, 700);
  panel(ctx, 432, 626, 416, 62, 'rgba(46,122,107,0.95)', '#FFF8E7');
  text(ctx, 'PRESS · HIGH PRESS', 448, 650, 14, '#FFF8E7', 900);
  text(ctx, 'RUN THROUGH THEIR MIDFIELD TO BREAK', 448, 672, 12, '#D8EFE8', 700);
  panel(ctx, 864, 626, 400, 62, P.amber, P.amberDeep);
  text(ctx, 'THE FINAL BALL', 880, 650, 14, P.ink, 900);
  text(ctx, 'ONE KICK WINS THE DERBY', 880, 672, 12, P.ink, 700);
  grain(ctx, 7);
  void a; void LAW;
}
