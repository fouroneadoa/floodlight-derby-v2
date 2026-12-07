// main.ts — FLOODLIGHT DERBY hand-in (Node 22, standard library only).
// Copies game/ and screenshots/ beside this file to the output directory and
// writes /output/dossier.json with the vendored make.fun library.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Never deletes the output directory itself — only files inside it are ever
// touched, and this program only ever writes into it (L-GRADE-01).
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { closeSync, lstatSync, openSync, readdirSync, readSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';
import { DOSSIER_MAX_BYTES, DOSSIER_MAX_IMAGES, DossierError, GAME_PATH_MAX_BYTES, INDEX_HTML_MAX_BYTES } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(refusalReport(out, caps, err));
  process.exitCode = 1;
}

// Every refusal buildDossier would make, one line each, so a local run shows
// all of them instead of only the first.
function refusalReport(dir, caps, err) {
  const found = [];
  const n = (v) => v.toLocaleString('en-US');
  const gameDir = join(dir, 'game');
  const shotsDir = join(dir, 'screenshots');
  try {
    const walk = (d) => {
      let entries = 0;
      let bytes = 0;
      const stack = [''];
      while (stack.length > 0) {
        const rel = stack.pop();
        for (const e of readdirSync(rel === '' ? d : join(d, rel), { withFileTypes: true })) {
          const p = rel === '' ? e.name : `${rel}/${e.name}`;
          if (Buffer.byteLength(p) > GAME_PATH_MAX_BYTES) found.push(`dossier cap: game/${p} path over ${n(GAME_PATH_MAX_BYTES)} bytes`);
          entries++;
          const st = lstatSync(join(d, p));
          if (st.isDirectory()) stack.push(p);
          else if (st.isFile()) bytes += st.size;
          else found.push(`dossier: game/${p} is not a plain file`);
        }
      }
      return { entries, bytes };
    };
    if (!existsSync(gameDir)) found.push('dossier: game/ is missing');
    else {
      const { entries, bytes } = walk(gameDir);
      if (entries > caps.game_max_files) found.push(`dossier cap: game/ has ${n(entries)} entries (max ${n(caps.game_max_files)})`);
      if (bytes > caps.game_max_bytes) found.push(`dossier cap: game/ is ${n(bytes)} bytes (max ${n(caps.game_max_bytes)})`);
      if (!existsSync(join(gameDir, 'index.html'))) found.push('dossier: game/index.html is missing');
      else if (lstatSync(join(gameDir, 'index.html')).size > INDEX_HTML_MAX_BYTES) found.push('dossier cap: game/index.html over 1 MiB');
    }
  } catch (e) {
    found.push(`dossier: game/ cannot be read (${e.message})`);
  }
  try {
    const shots = readdirSync(shotsDir, { withFileTypes: true })
      .filter((e) => e.isFile() && !e.name.startsWith('.'))
      .map((e) => e.name)
      .sort();
    if (shots.length === 0) found.push('dossier: screenshots/ holds no image');
    if (shots.length > Math.min(caps.screenshots.max, DOSSIER_MAX_IMAGES)) found.push(`dossier cap: ${shots.length} screenshots (max 4)`);
    const png = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    for (const name of shots) {
      const path = join(shotsDir, name);
      if (!/^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(name)) found.push(`dossier: screenshots/${name}: bad name`);
      const bytes = lstatSync(path).size;
      if (bytes > Math.min(caps.screenshots.max_bytes, DOSSIER_MAX_BYTES)) found.push(`dossier cap: screenshots/${name} is ${n(bytes)} bytes (max 256 KiB)`);
      const head = Buffer.alloc(8);
      const fd = openSync(path, 'r');
      try { readSync(fd, head, 0, 8, 0); } finally { closeSync(fd); }
      if (!head.equals(png) && !(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) found.push(`dossier: screenshots/${name} is neither PNG nor JPEG`);
    }
  } catch (e) {
    found.push(`dossier: screenshots/ cannot be read (${e.message})`);
  }
  if (found.length === 0) return `main.ts: no dossier.json written: ${err.message}`;
  return [
    `main.ts: no dossier.json written: buildDossier refuses this entry (${found.length} ${found.length === 1 ? 'reason' : 'reasons'}):`,
    ...found.map((line) => `  ${line}`),
    `(buildDossier stopped at the first it met: ${err.message})`,
  ].join('\n');
}
