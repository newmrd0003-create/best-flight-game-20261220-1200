// Aurora Courier: Night Mail Run — entry point (Node 22, standard library only).
//
// The game is the static game/ folder beside this file: one self-contained
// index.html (canvas 2D, inline CSS/JS, no libraries, no network requests)
// that a desktop browser plays offline. This program hands the entry in: it
// mirrors game/ and screenshots/ into the output directory (/output in the
// grader, or MAKEFUN_OUTPUT_DIR locally) and writes dossier.json there using
// the vendored make.fun library, under the scorer's caps.
//
// Local check:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play locally: node serve.ts   then open http://localhost:8080

import { cpSync, existsSync, lstatSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's caps: dossier text budget, at most 4 screenshots of 256 KiB
// each, and the game/ tree limits (file count, total bytes, path length).
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`Aurora Courier: dossier.json (${dossier.length.toLocaleString('en-US')} bytes) written to ${join(out, 'dossier.json')}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  for (const problem of spotProblems(out, caps)) console.error(`  ${problem}`);
  process.exitCode = 1;
}

/** Cheap pre-flight listing of cap violations in the copied entry. */
function spotProblems(dir: string, caps: DossierCaps): string[] {
  const found: string[] = [];
  const num = (v: number): string => v.toLocaleString('en-US');

  const walk = (root: string, rel: string, acc: { files: number; bytes: number }): void => {
    for (const e of readdirSync(join(root, rel), { withFileTypes: true })) {
      const path = rel === '' ? e.name : `${rel}/${e.name}`;
      if (Buffer.byteLength(path) > (caps.game_path_max_bytes ?? 1000)) {
        found.push(`game/${path}: path over ${num(caps.game_path_max_bytes ?? 1000)} bytes`);
      }
      if (e.isDirectory()) walk(root, path, acc);
      else if (e.isFile()) { acc.files++; acc.bytes += lstatSync(join(root, path)).size; }
      else found.push(`game/${path}: not a plain file`);
    }
  };

  const gameDir = join(dir, 'game');
  if (!existsSync(join(gameDir, 'index.html'))) found.push('game/index.html is missing');
  if (existsSync(gameDir)) {
    const acc = { files: 0, bytes: 0 };
    walk(gameDir, '', acc);
    if (acc.files > (caps.game_max_files ?? Infinity)) {
      found.push(`game/ has ${num(acc.files)} files (max ${num(caps.game_max_files ?? 0)})`);
    }
    if (acc.bytes > (caps.game_max_bytes ?? Infinity)) {
      found.push(`game/ files total ${num(acc.bytes)} bytes (max ${num(caps.game_max_bytes ?? 0)})`);
    }
  }

  const shotsDir = join(dir, 'screenshots');
  if (existsSync(shotsDir)) {
    const shots = readdirSync(shotsDir).filter(n => !n.startsWith('.')).sort();
    const maxShots = caps.screenshots?.max ?? 4;
    const maxBytes = caps.screenshots?.max_bytes ?? 262144;
    if (shots.length === 0) found.push('screenshots/ holds no image');
    if (shots.length > maxShots) found.push(`screenshots/ has ${shots.length} files (max ${maxShots})`);
    for (const name of shots) {
      const bytes = lstatSync(join(shotsDir, name)).size;
      if (bytes > maxBytes) found.push(`screenshots/${name} is ${num(bytes)} bytes (max ${num(maxBytes)})`);
      if (!/\.(png|jpe?g)$/i.test(name)) found.push(`screenshots/${name} is not a PNG or JPEG`);
    }
  } else {
    found.push('screenshots/ is missing');
  }
  return found;
}
