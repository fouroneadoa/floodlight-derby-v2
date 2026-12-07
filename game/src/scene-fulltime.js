// scene-fulltime.js — one job: the full-time report (shot 3). No pitch, no
// play: three panels on warm paper — goals + shot-map, the match in numbers
// (every number from the audit), the league table + pennants. The ledger
// adds up on the frame: 1,200 + 1,400 WIN BONUS = 2,600.
import { PALETTE as P, LAW, AUDIT, GOALS } from './config.js';
import { LEAGUE, PENNANTS } from './data.js';
import { panel, text, grain, pennant, mulberry32 } from './draw.js';

function header(ctx) {
  ctx.fillStyle = P.cream;
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = P.amberDeep;
  ctx.fillRect(0, 0, 1280, 8);
  text(ctx, 'FULL TIME  90:00  ·  FLOODLIGHT DERBY LEAGUE  ·  MATCHDAY 9/23  ·  DRY  ·  GOLDEN HOUR', 640, 34, 16, P.ink, 900, 'center');
  text(ctx, 'AMBER  2  —  1  NAVY', 640, 84, 40, P.ink, 900, 'center');
  text(ctx, 'KAI WINS THE DERBY UNDER THE GOLDEN HOUR SUN  ·  ' + LAW, 640, 110, 13, P.amberDeep, 700, 'center');
}

export function drawFulltime(ctx) {
  header(ctx);
  const top = 128; const bot = 606; const ph = bot - top;

  // --- (a) GOALS + shot-map.
  panel(ctx, 16, top, 400, ph, P.paper, P.amberDeep);
  text(ctx, 'GOALS · THE SHOT BEHIND EACH', 32, top + 30, 15, P.ink, 900);
  GOALS.forEach((g, i) => {
    const y = top + 62 + i * 30;
    ctx.fillStyle = g.team === 'AMB' ? P.amber : P.navy;
    ctx.fillRect(32, y - 12, 6, 16);
    text(ctx, `${g.minute}  ${g.scorer}`, 48, y, 14, P.ink, 900);
    text(ctx, g.note, 400, y, 11, P.inkSoft, 700, 'right');
  });
  // Shot-map: mini pitch, 11 shots (7 on target amber, 4 off white).
  const mx = 32, my = top + 168, mw = 368, mh = 150;
  ctx.fillStyle = '#5E9A44';
  ctx.fillRect(mx, my, mw, mh);
  ctx.strokeStyle = P.chalk;
  ctx.lineWidth = 2;
  ctx.strokeRect(mx, my, mw, mh);
  ctx.beginPath(); ctx.moveTo(mx + mw / 2, my); ctx.lineTo(mx + mw / 2, my + mh); ctx.stroke();
  ctx.strokeRect(mx + mw - 60, my + 35, 60, 80);
  const rnd = mulberry32(53);
  for (let i = 0; i < 11; i++) {
    const on = i < 7;
    const x = mx + 30 + rnd() * (mw - 70);
    const y = my + 14 + rnd() * (mh - 28);
    ctx.fillStyle = on ? P.amber : '#FFF8E7';
    ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = P.ink;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  text(ctx, 'SHOT MAP · 11 SHOTS · 7 ON TARGET', 32, my + mh + 24, 12, P.ink, 900);
  text(ctx, '61′ KAI  ·  88′ DARIO  ·  89′ KAI', 32, my + mh + 46, 12, P.inkSoft, 700);
  // Pennants won under the goals.
  text(ctx, 'PENNANTS WON · 6/40', 32, top + ph - 78, 13, P.ink, 900);
  const won = ['TOP BIN', 'VOLLEY', 'COMEBACK', 'LAST-MINUTE', 'DERBY KING', 'GOLDEN HOUR'];
  won.forEach((w, i) => {
    const x = 32 + (i % 3) * 128;
    const y = top + ph - 62 + Math.floor(i / 3) * 26;
    pennant(ctx, x, y, 118, 18, [P.amber, P.red, P.teal, P.navy, P.amberDeep, '#7E57A6'][i], w);
  });

  // --- (b) THE MATCH IN NUMBERS: 10 rows, AMB left, NAV right.
  panel(ctx, 432, top, 416, ph, P.paper, P.amberDeep);
  text(ctx, 'THE MATCH IN NUMBERS', 640, top + 30, 15, P.ink, 900, 'center');
  const rows = [
    ['56%', 'POSSESSION', '44%'],
    ['7 (4)', 'SHOTS (ON TARGET)', '4 (2)'],
    ['29/34', 'PASSES COMPLETED', '24/31'],
    ['2.87', 'xG', '1.41'],
    ['14', 'TACKLES WON', '11'],
    ['6', 'CORNERS', '3'],
    ['9', 'FOULS', '12'],
    ['11', 'STAMINA LEFT', '23'],
    ['12,847', 'CROWD', '12,847'],
    ['2,600', 'COINS BANKED', '1,200'],
  ];
  rows.forEach(([l, mid, r], i) => {
    const y = top + 62 + i * 34;
    if (i % 2 === 0) { ctx.fillStyle = 'rgba(232,163,61,0.12)'; ctx.fillRect(444, y - 16, 392, 30); }
    text(ctx, l, 448, y, 14, P.ink, 900);
    text(ctx, mid, 640, y, 12, P.inkSoft, 700, 'center');
    text(ctx, r, 836, y, 14, P.ink, 900, 'right');
  });
  text(ctx, '2,600 = 1,200 + 1,400 WIN BONUS', 640, top + ph - 22, 13, P.red, 900, 'center');

  // --- (c) LEAGUE · MATCHDAY 9/23 + pennants strip.
  panel(ctx, 864, top, 400, ph, P.paper, P.amberDeep);
  text(ctx, 'LEAGUE · MATCHDAY 9/23', 880, top + 30, 15, P.ink, 900);
  text(ctx, 'POS  CLUB  P  GD  PTS', 880, top + 54, 11, P.inkSoft, 700);
  LEAGUE.forEach((row, i) => {
    const y = top + 78 + i * 26;
    if (row.club === 'AMBER') {
      ctx.fillStyle = 'rgba(232,163,61,0.35)';
      ctx.fillRect(876, y - 15, 376, 24);
    }
    text(ctx, String(row.pos), 880, y, 13, P.ink, 900);
    text(ctx, row.club, 912, y, 13, P.ink, row.club === 'AMBER' ? 900 : 700);
    text(ctx, `${row.p}   ${row.gd > 0 ? '+' : ''}${row.gd}   ${row.pts}`, 1252, y, 13, P.ink, 700, 'right');
  });
  text(ctx, 'PENNANTS · 40 IN THE BOOK', 880, top + ph - 52, 12, P.ink, 900);
  text(ctx, 'FIRST GOAL · HAT-TRICK HERO · CLEAN SHEET', 880, top + ph - 32, 10, P.inkSoft, 700);
  text(ctx, '…AND 37 MORE IN THE PLAYBOOK  (B)', 880, top + ph - 16, 10, P.inkSoft, 700);

  // --- Bottom bar: keys + the law, again.
  panel(ctx, 16, 622, 1248, 62, 'rgba(42,30,18,0.92)', P.amber);
  text(ctx, 'R = INSTANT RESTART  ·  N = NEXT FIXTURE v SUNSET ATHLETIC  ·  B = PLAYBOOK', 640, 648, 15, '#FFF8E7', 900, 'center');
  text(ctx, 'ESC = TITLE  ·  THE FINAL BALL — ONE KICK WINS THE DERBY', 640, 670, 12, P.gold, 700, 'center');
  grain(ctx, 7);
  void AUDIT;
}
