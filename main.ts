// DealHunt Black Friday — hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file: plain HTML, CSS and ES modules a
// browser opens at app/index.html, with every deal held in app/data.js and nothing loaded over
// the network at runtime. This program's one job is the hand-in: copy app/ and screenshots/ into
// the output directory and write dossier.json there with the vendored make.fun library
// (vendor/makefun-frontend.ts, copied from the bounty kit unchanged — the scorer requires the
// dossier to be byte for byte what its own copy of the library writes).
//
// Run it the way the grader does:
//   MAKEFUN_OUTPUT_DIR=/output node main.ts
// Outside the grader, MAKEFUN_OUTPUT_DIR can point at any folder.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const entryDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps for this bounty: at most 4 screenshots of 256 KiB each, at most 993 files and
// 16 MiB inside app/, and the dossier's text outline held to 163,840 bytes.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

copyTree(join(entryDir, 'app'), join(outputDir, 'app'));
if (existsSync(join(entryDir, 'screenshots'))) {
  copyTree(join(entryDir, 'screenshots'), join(outputDir, 'screenshots'));
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, DOSSIER_CAPS));
