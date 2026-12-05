// Word Sprout hand-in program (Node 22, standard library only).
//
// What it does: takes the static game in game/ plus the staged pictures in
// screenshots/, places both in the output directory, and writes the
// dossier.json summary there with the vendored make.fun library. Judges run
// this file; everything it needs sits beside it in this repository.
//
// Run it locally the same way the grader does:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The competition's dossier limits, mirrored here so an entry the scorer
// would refuse fails loudly at hand-in time instead of silently.
const limits: DossierCaps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 262_144 },
  game_max_files: 993,
  game_max_bytes: 50_331_648,
  game_path_max_bytes: 1_000,
};

mkdirSync(outputDir, { recursive: true });
// Mirror, don't merge: clear each destination first, so a re-run into a
// used output directory can never leave stale files behind for the
// dossier to describe.
for (const name of ['game', 'screenshots']) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}
cpSync(join(entryDir, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(entryDir, 'screenshots'))) {
  cpSync(join(entryDir, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, limits));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`main.ts: dossier refused (${err.limit}): ${err.message}`);
  process.exitCode = 1;
}
