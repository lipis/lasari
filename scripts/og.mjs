// Renders public/og.png from the home page. Run `npm run build` first.
import { preview } from 'astro';
import { chromium } from 'playwright';

const server = await preview({ server: { port: 4399 } });
const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: 'reduce',
});
await page.goto('http://localhost:4399/', { waitUntil: 'networkidle' });
await page.addStyleTag({
  content: `
    nav, .lang, .hero > div, .arrive, .room, .more { display: none !important }
    header { padding-block: 22px 0 }
    .brand { font-size: 26px }
    .hero { display: block; padding-block: 8px 24px }
    h1 { font-size: 50px }
  `,
});
await page.screenshot({ path: 'public/og.png' });
await browser.close();
await server.stop();
