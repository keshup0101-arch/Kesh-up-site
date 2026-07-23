// Builds the main site and the 3 case studies, then assembles everything
// into a single ./dist folder ready to deploy as one static site:
//
//   dist/                     <- home (página principal)
//   dist/casos/atelier-nomada
//   dist/casos/pan-tinta
//   dist/casos/pixel-forge
//
// Each case study is a fully independent Vite build (its own JS/CSS bundle),
// simply placed as static files under /casos/<slug>/. There is no shared
// React tree or shared Tailwind config between them and the home app.

import { spawnSync } from 'node:child_process';
import { existsSync, rmSync, mkdirSync, cpSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const rootDir = path.dirname(fileURLToPath(new URL('.', import.meta.url)));

const apps = [
  { name: 'home', workspace: 'apps/home', outDir: '.' },
  { name: 'atelier-nomada', workspace: 'apps/atelier-nomada', outDir: 'casos/atelier-nomada' },
  { name: 'pan-tinta', workspace: 'apps/pan-tinta', outDir: 'casos/pan-tinta' },
  { name: 'pixel-forge', workspace: 'apps/pixel-forge', outDir: 'casos/pixel-forge' },
];

const distFinal = path.join(rootDir, 'dist');

// Call vite directly via `node <vite-bin>.js build`, bypassing npm/npm.cmd
// entirely. This avoids Windows-specific issues with spawning .cmd files
// and always shows the real Vite error output if something fails.
function findViteBin(appDir) {
  const local = path.join(appDir, 'node_modules', 'vite', 'bin', 'vite.js');
  if (existsSync(local)) return local;
  const hoisted = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
  if (existsSync(hoisted)) return hoisted;
  return null;
}

console.log('--- Building all apps ---');
for (const app of apps) {
  console.log(`\n> Building ${app.name}...`);
  const appDir = path.join(rootDir, app.workspace);
  const viteBin = findViteBin(appDir);
  if (!viteBin) {
    console.error(
      `No encontré Vite instalado para "${app.name}". Corré "npm install" en la raíz del monorepo primero.`,
    );
    process.exit(1);
  }

  const result = spawnSync(process.execPath, [viteBin, 'build'], {
    cwd: appDir,
    stdio: 'inherit',
  });

  if (result.error) {
    console.error(`No se pudo iniciar el build de ${app.name}:`, result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`\nEl build de ${app.name} falló (ver el error de Vite arriba).`);
    process.exit(result.status ?? 1);
  }
}

console.log('\n--- Assembling final dist/ ---');
if (existsSync(distFinal)) rmSync(distFinal, { recursive: true, force: true });
mkdirSync(distFinal, { recursive: true });

for (const app of apps) {
  const appDist = path.join(rootDir, app.workspace, 'dist');
  const target = path.join(distFinal, app.outDir);
  mkdirSync(target, { recursive: true });
  cpSync(appDist, target, { recursive: true });
  console.log(`Copied ${app.workspace}/dist -> dist/${app.outDir}`);
}

console.log('\nDone. Final static site is in ./dist');
