// Builds just the 3 case studies (not home). Used as a `predev` step so
// that /casos/<slug>/ resolves correctly even when running `npm run dev`,
// via the dev-server middleware in apps/home/vite.config.ts.

import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const rootDir = path.dirname(fileURLToPath(new URL('.', import.meta.url)));

const cases = ['atelier-nomada', 'pan-tinta', 'pixel-forge'];

// Call vite directly via `node <vite-bin>.js build`, bypassing npm/npm.cmd
// entirely. This avoids Windows-specific issues with spawning .cmd files
// and always shows the real Vite error output if something fails.
function findViteBin(appDir) {
  const local = path.join(appDir, 'node_modules', 'vite', 'bin', 'vite.js');
  if (fs.existsSync(local)) return local;
  const hoisted = path.join(rootDir, 'node_modules', 'vite', 'bin', 'vite.js');
  if (fs.existsSync(hoisted)) return hoisted;
  return null;
}

for (const slug of cases) {
  console.log(`\n> Building ${slug}...`);
  const appDir = path.join(rootDir, 'apps', slug);
  const viteBin = findViteBin(appDir);
  if (!viteBin) {
    console.error(
      `No encontré Vite instalado para "${slug}". Corré "npm install" en la raíz del monorepo primero.`,
    );
    process.exit(1);
  }

  const result = spawnSync(process.execPath, [viteBin, 'build'], {
    cwd: appDir,
    stdio: 'inherit',
  });

  if (result.error) {
    console.error(`No se pudo iniciar el build de ${slug}:`, result.error.message);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`\nEl build de ${slug} falló (ver el error de Vite arriba).`);
    process.exit(result.status ?? 1);
  }
}

console.log('\nCase studies built. /casos/* will now work in `npm run dev`.');
