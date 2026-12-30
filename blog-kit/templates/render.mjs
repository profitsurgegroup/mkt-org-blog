// Render a template HTML file to a PNG at 2x.
// Usage: node templates/render.mjs <input.html> <output.png> [width] [height]
//   cover:       node templates/render.mjs cover.html cover.png 1200 630
//   infographic: node templates/render.mjs info.html info.png 1200 675
// Needs: npm i -D playwright && npx playwright install chromium
import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const [, , input, output, w = '1200', h = '630'] = process.argv;
const width = Number(w), height = Number(h);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
await page.goto(pathToFileURL(path.resolve(input)).href);
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
await page.screenshot({ path: output, clip: { x: 0, y: 0, width, height } });
await browser.close();
console.log('saved', output);
