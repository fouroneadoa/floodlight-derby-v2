// data.js — one job: the named world of the derby (L78 mechanism: everything
// has a name). All lists are fixed literals, so the playbook and the league
// table always agree with each other and with the audit numbers.
export const CLUBS = [
  { name: 'AMBER', code: 'AMB', nick: 'THE AMBERS', kit: '#E8A33D', form: '4-3-3' },
  { name: 'NAVY', code: 'NAV', nick: 'THE BLUES', kit: '#1F3A5F', form: '4-4-2' },
  { name: 'EMBER ROVERS', code: 'EMB', nick: 'THE EMBERS', kit: '#C0392B', form: '4-2-3-1' },
  { name: 'HARVEST TOWN', code: 'HAR', nick: 'THE REAPERS', kit: '#7CB24E', form: '3-5-2' },
  { name: 'DUSK CITY', code: 'DUS', nick: 'THE OWLS', kit: '#7E57A6', form: '4-3-2-1' },
  { name: 'SUNSET ATHLETIC', code: 'SUN', nick: 'THE SUNDOWNERS', kit: '#E07856', form: '4-1-4-1' },
  { name: 'MEADOW UNITED', code: 'MEA', nick: 'THE MOWERS', kit: '#2E7A44', form: '5-3-2' },
  { name: 'COPPERFIELD', code: 'COP', nick: 'THE COPPERS', kit: '#B4623A', form: '3-4-3' },
  { name: 'LANTERN FC', code: 'LAN', nick: 'THE LIGHTS', kit: '#FFD166', form: '4-4-1-1' },
  { name: 'HAYSTACK', code: 'HAY', nick: 'THE STACKS', kit: '#C9A24B', form: '4-2-2-2' },
  { name: 'RIVERBEND', code: 'RIV', nick: 'THE BENDERS', kit: '#2E7A6B', form: '3-4-1-2' },
  { name: 'ORCHARD', code: 'ORC', nick: 'THE PICKERS', kit: '#8E4A2E', form: '4-5-1' },
];

// 264 players = 12 clubs x 22. Names are built from fixed first/last lists so
// the count is exact and KAI #9 of AMBER is always player 9 of club 1.
const FIRST = ['KAI', 'MILO', 'PETR', 'DARIO', 'SANA', 'RUI', 'IVAN', 'OTTO', 'YURI', 'BECK', 'LEO', 'NOA', 'ELI', 'FINN', 'HUGO', 'IVY', 'JUDE', 'LENA', 'MARA', 'NILS', 'OTIS', 'ROSA'];
const LAST = ['ASH', 'BAY', 'COLE', 'DUNN', 'ELM', 'FORD', 'GRAY', 'HALE', 'IVY', 'JOSS', 'KENT', 'LOOM', 'MARSH', 'NASH', 'OAK', 'PIKE', 'QUILL', 'REED', 'SHAW', 'TARN', 'VOSS', 'WREN'];
export const PLAYERS = [];
for (let c = 0; c < 12; c++) {
  for (let n = 1; n <= 22; n++) {
    PLAYERS.push({
      club: CLUBS[c].code,
      num: n,
      name: `${FIRST[(c * 7 + n * 3) % 22]} ${LAST[(c * 5 + n * 11) % 22]}`,
    });
  }
}
// KAI #9 of AMBER, the hero of the final ball, by name.
export const HERO = PLAYERS.find((p) => p.club === 'AMB' && p.num === 9);
HERO.name = 'KAI VOLK';

export const GROUNDS = [
  'GOLDEN ACRE', 'SUNSET PARK', 'EMBERFIELD', 'HARVEST BOWL', 'DUSK LANE',
  'MEADOW END', 'COPPER YARD', 'LANTERN GROUND', 'HAYFIELD', 'RIVERBEND PARK',
  'ORCHARD ROW', 'LONGSHADOW STADIUM',
];

export const WEATHERS = [
  { name: 'DRY', effect: 'TRUE ROLL' },
  { name: 'GOLDEN HOUR', effect: 'LONG SHADOWS' },
  { name: 'DRIZZLE', effect: 'BALL SKIDS +10%' },
  { name: 'FOG', effect: 'LONG PASSES DRIFT' },
  { name: 'GALE', effect: 'LOFTED BALLS CURL' },
  { name: 'FROST', effect: 'HIGH BOUNCE · STAMINA −15%' },
  { name: 'DUSK', effect: 'LONG SHADOWS' },
  { name: 'DOWNPOUR', effect: 'SLIDES +20% · PASS −5%' },
];

export const PATTERNS = [
  { name: 'OVERLAP', bonus: '+0.10', rule: 'full-back runs past winger' },
  { name: 'ONE-TWO', bonus: '+0.25', rule: 'pass and run straight back' },
  { name: 'THIRD MAN', bonus: '+0.30', rule: '3 passes close a triangle' },
  { name: 'DIAMOND', bonus: '+0.45', rule: '4 passes close a diamond' },
  { name: 'ZIGZAG', bonus: '+0.30', rule: '4 passes switch sides' },
  { name: 'CROSS-FIELD', bonus: '+0.25', rule: 'one pass across 30 m' },
  { name: 'LONG BALL', bonus: '+0.20', rule: 'one pass over 35 m' },
  { name: 'THROUGH BALL', bonus: '+0.35', rule: 'pass into space first' },
  { name: 'WALL PASS', bonus: '+0.30', rule: 'passer runs past, gets it back' },
  { name: 'LADDER', bonus: '+0.30', rule: '4 passes up the pitch' },
  { name: 'SWITCH', bonus: '+0.40', rule: '6 passes, no tackle' },
  { name: 'HOLD-UP', bonus: '+0.50', rule: '8 passes, keep the ball' },
  { name: 'PRESS TRAP', bonus: '+0.40', rule: 'win it back in 6 s' },
  { name: 'TOP BIN', bonus: '+0.30', rule: 'top corner · shot ×1.3' },
];

export const FORMATIONS = [
  '4-3-3', '4-4-2', '4-2-3-1', '3-5-2', '5-3-2', '4-1-4-1', '3-4-3',
  '4-3-2-1', '4-4-1-1', '4-2-2-2', '3-4-1-2', '4-5-1', '4-3-1-2',
  '5-4-1', '3-6-1', '4-2-4', '2-3-5', '4-1-3-2',
];

export const CUPS = [
  { name: 'FLOODLIGHT DERBY LEAGUE', prize: 'THE GOLDEN BOOT' },
  { name: 'SUNSET CUP', prize: 'THE AMBER CUP' },
  { name: 'HARVEST SHIELD', prize: 'THE WHEAT SHEAF' },
  { name: 'EMBER TROPHY', prize: 'THE COAL CUP' },
  { name: 'DUSK PLATE', prize: 'THE LANTERN PLATE' },
  { name: 'GOLDEN HOUR FRIENDLY', prize: 'A WARM SCARF' },
];

export const PENNANTS = [
  'FIRST GOAL', 'HAT-TRICK HERO', 'CLEAN SHEET', 'MOVE OF FIVE', 'MOVE OF EIGHT',
  'DIAMOND MOVE', 'ZIGZAG MOVE', 'LONG BALL', 'TOP BIN', 'VOLLEY', 'HEADER',
  'COMEBACK', 'LAST-MINUTE WINNER', 'KEEPER WALL', 'STAMINA SAVER', 'NEVER BEATEN',
  'FULL SPOOL FINISH', 'THROUGH BALL', 'LOFTED FINISH', 'TEN-PASS MOVE',
  'ONE MORE MOVE', 'TOP CORNER', 'PRESS TRAP', 'CORNER KICKER', 'THROWN-IN ACE',
  'NINETY MINUTES', 'GOLDEN BOOT', 'AMBER CUP', 'HARVEST SHIELD', 'EMBER TROPHY',
  'DUSK PLATE', 'DOWNPOUR WINNER', 'GALE RIDER', 'FROST BITE', 'GOLDEN HOUR HERO',
  'DERBY KING', 'AWAY DAY', 'HOME ROAR', 'TWELVE CLUBS', 'FLOODLIGHT LEGEND',
];

// League table, matchday 9/23. AMB sit 6th on 15 points; every row adds up:
// P 9, GD and PTS are the table's own numbers, AMB highlighted on the frame.
export const LEAGUE = [
  { pos: 1, club: 'EMBER ROVERS', p: 9, gd: 8, pts: 19 },
  { pos: 2, club: 'SUNSET ATHLETIC', p: 9, gd: 6, pts: 18 },
  { pos: 3, club: 'DUSK CITY', p: 9, gd: 5, pts: 17 },
  { pos: 4, club: 'HARVEST TOWN', p: 9, gd: 3, pts: 16 },
  { pos: 5, club: 'RIVERBEND', p: 9, gd: 2, pts: 16 },
  { pos: 6, club: 'AMBER', p: 9, gd: 1, pts: 15 },
  { pos: 7, club: 'MEADOW UNITED', p: 9, gd: 0, pts: 14 },
  { pos: 8, club: 'COPPERFIELD', p: 9, gd: -1, pts: 13 },
  { pos: 9, club: 'NAVY', p: 9, gd: -2, pts: 12 },
  { pos: 10, club: 'LANTERN FC', p: 9, gd: -3, pts: 11 },
  { pos: 11, club: 'HAYSTACK', p: 9, gd: -4, pts: 8 },
  { pos: 12, club: 'ORCHARD', p: 9, gd: -9, pts: 5 },
];
