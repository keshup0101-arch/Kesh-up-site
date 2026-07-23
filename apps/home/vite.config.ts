import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';
import fs from 'node:fs';

// In dev, the home app runs on its own Vite server (localhost:5173).
// The 3 case studies are separate Vite projects and are NOT part of this
// dev server by default, so /casos/<slug>/ would 404 unless we serve
// their pre-built dist/ ourselves. This plugin makes /casos/* behave the
// same in `npm run dev` as it does in the final production build: it
// serves each case study's built files as static assets.
// Run `npm run build:casos` (from the repo root) at least once before
// `npm run dev` so these dist folders exist.
function serveCaseStudies(): Plugin {
  const cases = ['atelier-nomada', 'pan-tinta', 'pixel-forge'];
  const mime: Record<string, string> = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.json': 'application/json',
    '.woff2': 'font/woff2',
  };

  return {
    name: 'serve-case-studies',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (!req.url || !req.url.startsWith('/casos/')) return next();

        const slug = cases.find(
          (c) => req.url === `/casos/${c}` || req.url!.startsWith(`/casos/${c}/`),
        );
        if (!slug) return next();

        const distDir = path.resolve(__dirname, `../${slug}/dist`);
        if (!fs.existsSync(distDir)) {
          res.statusCode = 500;
          res.end(
            `El caso de estudio "${slug}" aún no tiene un build. Corré "npm run build:casos" desde la raíz del monorepo y recargá.`,
          );
          return;
        }

        let relPath = req.url.slice(`/casos/${slug}`.length).split('?')[0];
        if (relPath === '' || relPath === '/') relPath = '/index.html';

        let filePath = path.join(distDir, relPath);
        if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
          filePath = path.join(distDir, 'index.html');
        }

        const ext = path.extname(filePath);
        res.setHeader('Content-Type', mime[ext] ?? 'application/octet-stream');
        fs.createReadStream(filePath).pipe(res);
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), serveCaseStudies()],
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
});
