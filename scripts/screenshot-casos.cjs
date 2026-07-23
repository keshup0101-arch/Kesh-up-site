const { chromium } = require('/home/claude/.npm-global/lib/node_modules/playwright');
const path = require('path');

const shots = [
  { slug: 'atelier-nomada', url: 'http://localhost:8899/casos/atelier-nomada/', out: 'atelier-nomada.jpg' },
  { slug: 'pan-tinta', url: 'http://localhost:8899/casos/pan-tinta/', out: 'pan-tinta.jpg' },
  { slug: 'pixel-forge', url: 'http://localhost:8899/casos/pixel-forge/', out: 'pixel-forge.jpg' },
];

const outDir = '/home/claude/portfolio/apps/home/public/covers';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  for (const shot of shots) {
    await page.goto(shot.url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(800); // let entrance animations settle
    await page.screenshot({
      path: path.join(outDir, shot.out),
      clip: { x: 0, y: 0, width: 1400, height: 1000 },
      type: 'jpeg',
      quality: 88,
    });
    console.log('Captured', shot.slug);
  }
  await browser.close();
})();
