import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

const output = 'qa/results/itinerary-responsive';
const viewports = [[320,568],[375,812],[430,932],[768,1024],[1021,969],[1024,1366],[1366,768],[1440,900],[1920,1080]];
const tile = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aYioAAAAASUVORK5CYII=', 'base64');
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
const results = [];
try {
  for (const [width,height] of viewports) {
    const page = await browser.newPage({ viewport: { width,height }, reducedMotion: 'reduce' });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    // The separate live-map smoke checks OSM. These captures isolate layout from external tiles.
    await page.route('https://tile.openstreetmap.org/**', route => route.fulfill({ contentType: 'image/png', body: tile }));
    await page.goto(`${process.env.PREVIEW_URL || 'http://localhost:3001'}/safaris/wildebeest-migration-mara-river-crossing`);
    await page.evaluate(() => document.fonts.ready);
    const nav = page.locator('.trip-nav');
    await nav.scrollIntoViewIfNeeded();
    await nav.screenshot({ path: `${output}/nav-${width}.png` });
    const overview = page.locator('#overview');
    await overview.screenshot({ path: `${output}/overview-${width}.png` });
    await page.locator('[data-name="Plan card"]').screenshot({ path: `${output}/quote-${width}.png` });
    const geometry = await page.evaluate(() => {
      const rect = selector => {
        const box = document.querySelector(selector).getBoundingClientRect();
        return { x: box.x, y: box.y, width: box.width, height: box.height };
      };
      const label = document.querySelector('[data-node-id="144:222"]');
      const range = document.createRange(); range.selectNodeContents(label);
      return {
        nav: rect('.trip-nav-inner'), gallery: rect('#overview > [data-name="Gallery"]'),
        quote: rect('[data-name="Plan card"]'), quoteLabel: rect('[data-node-id="144:222"]'),
        quoteLines: range.getClientRects().length,
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
      };
    });
    results.push({ width,height,errors,...geometry });
    await page.close();
  }
  await fs.writeFile(`${output}/geometry.json`, JSON.stringify(results, null, 2));
  console.log(results.map(({width,nav,quoteLines,overflow,errors}) => ({width,navHeight:nav.height,quoteLines,overflow,errors})));
} finally { await browser.close(); }
