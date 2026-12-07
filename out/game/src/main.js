// main.js — one job: boot the game, run the loop, pick the scene.
// ?scene=final-ball|goal|fulltime|playbook freezes one shot for screenshots
// (deterministic: the same seed draws the same frame every time). With no
// ?scene= the game is live: move KAI, pass, shoot, watch the clock run to
// full time. ?seed=N fixes the bounce of every shot.
import { W, H, PALETTE as P, LAW, AUDIT, DECISION } from './config.js';
import { newMatch, tick, passBall, shoot, clockString, timeLeft, PITCH } from './state.js';
import { newInput, bindInput } from './input.js';
import { sky, sunDisc, stands, grain, pitchTop, panel, text, player, ball } from './draw.js';
import { drawFinalBall } from './scene-final-ball.js';
import { drawGoal } from './scene-goal.js';
import { drawFulltime } from './scene-fulltime.js';
import { drawPlaybook } from './scene-playbook.js';

const params = new URLSearchParams(location.search);
const scene = params.get('scene') || 'play';
const seed = Number(params.get('seed') || '1');

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');

const match = newMatch(seed);
const input = newInput();
const status = document.getElementById('status');

function setStatus(s) { status.textContent = s; }

// --- The live match view: golden-hour top-down pitch, same world as the shots.
function drawPlay() {
  sky(ctx);
  stands(ctx, 40, 46, 11, 0.8);
  sunDisc(ctx, 640, 30, 24);
  pitchTop(ctx, PITCH.x, PITCH.y, PITCH.w, PITCH.h);
  // Goals.
  ctx.strokeStyle = P.chalk;
  ctx.lineWidth = 3;
  ctx.strokeRect(PITCH.x, 250, 24, 130);
  ctx.strokeRect(PITCH.x + PITCH.w - 24, 250, 24, 130);
  // Players.
  for (const t of match.amb) player(ctx, t.x, t.y, 44, P.amber, t.n, t.name);
  for (const d of match.nav) player(ctx, d.x, d.y, 44, d.n === 1 ? P.red : P.navy, d.n, d.name);
  player(ctx, match.kai.x, match.kai.y, 52, P.amber, 9, 'KAI #9');
  ball(ctx, match.ball.x, match.ball.y, 11);
  // HUD: scoreboard top-left, banked top-right, clock centre.
  panel(ctx, 16, 8, 300, 34, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, `AMB ${match.scoreAmb}–${match.scoreNav} NAV · ${clockString(match)}`, 30, 31, 15, '#FFF8E7', 900);
  panel(ctx, 964, 8, 300, 34, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, `● ${match.banked.toLocaleString()} BANKED · ${timeLeft(match)}`, 1250, 31, 13, P.gold, 900, 'right');
  // The law, small, on its own dark pill above the pitch (readable over the crowd).
  panel(ctx, 430, 48, 420, 26, 'rgba(42,30,18,0.85)', null);
  text(ctx, LAW, 640, 66, 12, '#FFF8E7', 900, 'center');
  // Decision panel when KAI reaches the final third.
  if (match.decisionOpen) {
    panel(ctx, 340, 540, 600, 120, P.amber, P.amberDeep);
    text(ctx, 'THE FINAL BALL — PICK ONE', 640, 566, 15, P.ink, 900, 'center');
    DECISION.forEach((d, i) => {
      text(ctx, `[${d.key}] ${d.name} — ${d.line}`, 640, 590 + i * 22, 13, P.ink, 700, 'center');
    });
  }
  // Bottom strip: move summary + controls + formula.
  panel(ctx, 16, 676, 1248, 34, 'rgba(42,30,18,0.88)', P.amber);
  text(ctx, `${match.message} · PASSES ${match.passes}/${match.passesOk} · xG ${match.xg.toFixed(2)} · STAMINA ${Math.round(match.stamina)}`, 30, 698, 13, '#FFF8E7', 700);
  text(ctx, 'WASD MOVE · SPACE PASS · K SHOOT · SHIFT SPRINT · 1/2/3 DECIDE', 1250, 698, 12, P.gold, 700, 'right');
  grain(ctx, 7);
}

function draw() {
  if (scene === 'final-ball') drawFinalBall(ctx);
  else if (scene === 'goal') drawGoal(ctx);
  else if (scene === 'fulltime') drawFulltime(ctx);
  else if (scene === 'playbook') drawPlaybook(ctx);
  else drawPlay();
}

let last = performance.now();
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (scene === 'play') {
    tick(match, dt, input);
    if (input.pass) { passBall(match); input.pass = false; }
    if (input.shoot) { shoot(match); input.shoot = false; }
    if (input.pick) {
      const names = { 1: 'SHOOT', 2: 'BUILD', 3: 'CHIP' };
      shoot(match, names[input.pick]);
      input.pick = null;
    }
    if (input.click) {
      shoot(match);
      input.click = false;
    }
    if (match.phase === 'goal') {
      setStatus(`GOAL! KAI #9. AMB ${match.scoreAmb}–${match.scoreNav} NAV.`);
      match.phase = 'play';
    }
    setStatus(`AMB ${match.scoreAmb}–${match.scoreNav} NAV, ${clockString(match)}, KAI stamina ${Math.round(match.stamina)}.`);
  }
  draw();
  requestAnimationFrame(loop);
}

bindInput(input, canvas, (key) => {
  if (key === 'restart') { const m = newMatch(seed); Object.assign(match, m); }
  if (key === 'playbook') location.search = '?scene=playbook';
  if (key === 'next') location.search = '?scene=final-ball';
  if (key === 'title') location.search = '';
});
setStatus('FLOODLIGHT DERBY — the final ball. WASD to move, SPACE to pass, K to shoot.');
draw();
requestAnimationFrame(loop);
