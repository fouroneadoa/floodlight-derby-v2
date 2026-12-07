// config.js — one job: every fixed number and colour of FLOODLIGHT DERBY.
// The world is GOLDEN HOUR (chosen 08/12 after the user rejected the dark-night
// default): a low sun from the right, long shadows to the lower left, a peach
// to rose to lavender sky, warm sunlit grass, terracotta stands in haze.
// The audit numbers below are the law (L322/L317): they never change.
export const W = 1280;
export const H = 720;

export const PALETTE = {
  skyTop: '#FFD9A0',
  skyMid: '#FF9E6B',
  skyLow: '#C96F7E',
  dusk: '#7E57A6',
  sun: '#FFDF8E',
  sunCore: '#FFF6D8',
  grassLight: '#7CB24E',
  grassMid: '#5E9A44',
  grassDark: '#3F7A34',
  grassWorn: '#C9A24B',
  mud: '#8A6B45',
  chalk: '#FFF8E7',
  standBrick: '#B4623A',
  standRoof: '#8E4A2E',
  standShadow: '#6E3524',
  crowdDot: '#FFE9B8',
  amber: '#E8A33D',
  amberDeep: '#B97A1E',
  gold: '#FFC46B',
  ink: '#2A1E12',
  inkSoft: '#5A4632',
  cream: '#FFF3D6',
  creamDeep: '#F5DFAC',
  paper: '#FFF8E4',
  red: '#C0392B',
  navy: '#1F3A5F',
  teal: '#2E7A6B',
};

export const LAW = 'THE FINAL BALL — ONE KICK WINS THE DERBY';

// One-run audit table (L322/L317). Score, passes, xG, banked, clock and stamina
// are monotone across the four shots; the ledger adds up exactly.
export const AUDIT = {
  f1: { clock: '67:23', score: '1–0', passes: '17/19', xg: '1.73', shots: 7, stamina: 87, banked: 900, crowd: 12847 },
  f2: { clock: '89:12', score: '2–1', passes: '23/27', xg: '2.41', shots: 9, stamina: 41, banked: 1200, crowd: 12847 },
  f3: { clock: '90:00', score: '2–1', passes: '29/34', xg: '2.87', shots: 11, stamina: 11, banked: 2600, crowd: 12847 },
};
// Ledger lines, printed on the frames themselves (L377):
//   F2: 900 + 300 GOAL = 1,200   F3: 1,200 + 1,400 WIN BONUS = 2,600
export const LEDGER = {
  f2goal: 300,
  f3win: 1400,
};

// The priced decision (L348/L505). Every option carries a number payoff.
export const DECISION = [
  { key: '1', name: 'SHOOT', line: 'POWER 73 · 41% · BANK 900 · MISS = COUNTER' },
  { key: '2', name: 'BUILD', line: 'KEEP THE MOVE · NEXT SHOT 63% · BANK 1,200' },
  { key: '3', name: 'CHIP', line: 'POWER 41 · 27% · BANK 1,800 · MISS = SAVE' },
];
// Live formula on the HUD (L349): 73 POWER x 1.3 TOP BIN = 95 SHOT RATING.
export const FORMULA = '73 POWER × 1.3 TOP BIN = 95 SHOT RATING';

export const GOALS = [
  { minute: "61'", scorer: 'KAI #9', team: 'AMB', note: 'VOLLEY · TOP BIN' },
  { minute: "88'", scorer: 'DARIO #10', team: 'NAV', note: 'HEADER · FAR POST' },
  { minute: "89'", scorer: 'KAI #9', team: 'AMB', note: 'VOLLEY 22 m · TOP BIN' },
];

export const CLUBS_AMB = { name: 'AMBER', code: 'AMB', nick: 'THE AMBERS', colour: '#E8A33D', formation: '4-3-3' };
export const CLUBS_NAV = { name: 'NAVY', code: 'NAV', nick: 'THE BLUES', colour: '#1F3A5F', formation: '4-4-2' };
