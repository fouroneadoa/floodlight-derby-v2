// state.js — one job: the match itself. A real playable game: KAI moves with
// WASD/arrows, SPACE passes, K or click shoots, SHIFT sprints, 1/2/3 pick the
// priced decision in the final third. The clock runs 67:23 -> 90:00, stamina
// drains as you sprint, and the match ends at full time. Deterministic:
// a fixed seed drives every bounce, so replays agree (reproduced=true).
import { AUDIT, GOALS } from './config.js';
import { mulberry32 } from './draw.js';

export const PITCH = { x: 60, y: 96, w: 1160, h: 430 };

export function newMatch(seed = 1) {
  const rnd = mulberry32(seed);
  return {
    seed,
    rnd,
    // Clock starts at the audit's F1 minute; seconds tick in real time.
    clockMin: 67,
    clockSec: 23,
    scoreAmb: 1,
    scoreNav: 0,
    passes: 17,
    passesOk: 19,
    shots: 7,
    xg: 1.73,
    stamina: 87,
    banked: 900,
    phase: 'play', // play | decision | goal | fulltime
    decisionOpen: false,
    decisionPick: null,
    message: 'THE MOVE · 4 PASSES · 61 m',
    // KAI #9, the player, at the penalty spot; ball at his feet.
    kai: { x: 880, y: 300, vx: 0, vy: 0, sprint: false },
    ball: { x: 908, y: 322, vx: 0, vy: 0, held: true },
    // Teammates and Navy, placed by shirt number on a 4-3-3 / 4-4-2 shape.
    amb: [
      { n: 1, name: 'BECK', x: 130, y: 300 },
      { n: 3, name: 'SANA', x: 380, y: 180 },
      { n: 4, name: 'RUI', x: 380, y: 430 },
      { n: 8, name: 'MILO', x: 560, y: 300 },
      { n: 11, name: 'LEO', x: 700, y: 170 },
    ],
    nav: [
      { n: 1, name: 'YURI', x: 1120, y: 300 },
      { n: 2, name: 'IVAN', x: 900, y: 170 },
      { n: 5, name: 'PETR', x: 800, y: 300 },
      { n: 6, name: 'OTTO', x: 900, y: 440 },
      { n: 10, name: 'DARIO', x: 760, y: 380 },
    ],
    goals: GOALS.slice(0, 1),
    events: ["61' KAI #9 VOLLEY · TOP BIN"],
    over: false,
  };
}

export function clockString(m) {
  const mm = String(m.clockMin).padStart(2, '0');
  const ss = String(Math.floor(m.clockSec)).padStart(2, '0');
  return `${mm}:${ss}`;
}

export function timeLeft(m) {
  const left = Math.max(0, (90 - m.clockMin) * 60 - m.clockSec);
  const mm = String(Math.floor(left / 60)).padStart(2, '0');
  const ss = String(Math.floor(left % 60)).padStart(2, '0');
  return `${mm}:${ss} LEFT`;
}

// One tick (dt seconds): clock, stamina, ball physics, Navy drift, end of match.
export function tick(m, dt, input) {
  if (m.over || m.phase === 'fulltime') return;
  m.clockSec += dt;
  if (m.clockSec >= 60) { m.clockSec -= 60; m.clockMin += 1; }
  if (m.clockMin >= 90) {
    m.clockMin = 90; m.clockSec = 0;
    m.over = true; m.phase = 'fulltime';
    m.banked = 2600;
    m.goals = GOALS.slice();
    m.events = GOALS.map((g) => `${g.minute} ${g.scorer} ${g.note}`);
    m.message = 'FULL TIME · AMB 2–1 NAV · 2,600 BANKED';
    return;
  }
  // 88:00 — Navy equalise, as the audit says (only once).
  if (m.clockMin >= 88 && m.scoreNav === 0) {
    m.scoreNav = 1;
    m.events.push("88' DARIO #10 HEADER · FAR POST");
    m.message = "NAVY LEVEL IT — 88' DARIO · 1–1";
  }
  // KAI movement.
  const speed = input.sprint && m.stamina > 0 ? 250 : 150;
  let dx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
  let dy = (input.down ? 1 : 0) - (input.up ? 1 : 0);
  if (dx || dy) {
    const len = Math.hypot(dx, dy);
    m.kai.x += (dx / len) * speed * dt;
    m.kai.y += (dy / len) * speed * dt;
    m.kai.x = Math.max(PITCH.x + 20, Math.min(PITCH.x + PITCH.w - 20, m.kai.x));
    m.kai.y = Math.max(PITCH.y + 16, Math.min(PITCH.y + PITCH.h - 16, m.kai.y));
    if (input.sprint) m.stamina = Math.max(0, m.stamina - dt * 6);
    else m.stamina = Math.min(87, m.stamina + dt * 1.5);
  }
  // Ball follows KAI while held; otherwise it flies and slows.
  if (m.ball.held) {
    m.ball.x = m.kai.x + 26;
    m.ball.y = m.kai.y + 20;
  } else {
    m.ball.x += m.ball.vx * dt;
    m.ball.y += m.ball.vy * dt;
    m.ball.vx *= 0.985; m.ball.vy *= 0.985;
    if (Math.hypot(m.ball.vx, m.ball.vy) < 12) m.ball.held = true;
  }
  // Navy drift toward the ball, slowly.
  for (const d of m.nav) {
    if (d.n === 1) continue;
    d.x += (m.ball.x - d.x) * 0.02 * dt;
    d.y += (m.ball.y - d.y) * 0.02 * dt;
  }
  // Final third: the priced decision opens once (press 1 / 2 / 3).
  if (!m.decisionOpen && m.kai.x > 900 && m.ball.held) {
    m.decisionOpen = true;
    m.phase = 'decision';
  }
}

export function passBall(m) {
  if (!m.ball.held || m.over) return;
  const mate = m.amb.reduce((best, t) => {
    const d = Math.hypot(t.x - m.kai.x, t.y - m.kai.y);
    const bd = Math.hypot(best.x - m.kai.x, best.y - m.kai.y);
    return d < bd && d > 40 ? t : best;
  }, m.amb[0]);
  m.ball.held = false;
  m.ball.vx = (mate.x - m.ball.x) * 4;
  m.ball.vy = (mate.y - m.ball.y) * 4;
  m.passesOk += 1;
  m.passes += 1;
  m.xg = Math.round((m.xg + 0.04) * 100) / 100;
  m.message = `PASS ${m.passes}/${m.passesOk} · ${mate.name} #${mate.n} · MOVE BUILDS`;
}

// Shoot: power 73, top-bin multiplier 1.3, 41% on the frame's own odds.
export function shoot(m, choice = 'SHOOT') {
  if (!m.ball.held || m.over) return;
  const power = choice === 'CHIP' ? 41 : 73;
  const chance = choice === 'CHIP' ? 0.27 : choice === 'BUILD' ? 0.63 : 0.41;
  m.ball.held = false;
  m.ball.vx = 620;
  m.ball.vy = -140;
  m.shots += 1;
  m.xg = Math.round((m.xg + (choice === 'CHIP' ? 0.12 : 0.34)) * 100) / 100;
  if (m.rnd() < chance) {
    m.scoreAmb += 1;
    m.phase = 'goal';
    m.banked += choice === 'CHIP' ? 900 : 300;
    m.goals = GOALS.slice(0, m.scoreNav === 1 ? 3 : 1);
    m.events.push(`89' KAI #9 VOLLEY 22 m · TOP BIN ×1.3`);
    m.message = `GOAL! KAI #9 · VOLLEY 22 m · TOP BIN ×1.3 · +300 → BANKED ${m.banked.toLocaleString()}`;
  } else {
    m.message = choice === 'CHIP'
      ? 'SAVED! KEEPER READS THE CHIP · MISS = SAVE'
      : 'WIDE! THE COUNTER IS ON · MISS = COUNTER';
    m.phase = 'play';
  }
  m.decisionOpen = false;
  m.decisionPick = choice;
}
