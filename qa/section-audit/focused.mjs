import fs from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';

const manifest = JSON.parse(await fs.readFile(new URL('./sections.json', import.meta.url)));
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:3001';
const root = process.env.AUDIT_OUTPUT || 'reports/section-visual-audit';
const phase = process.argv[2] || 'current';
const routes = Object.entries(manifest);
const section = (name, id) => manifest[name].sections.find(item => item.name === id).selector;
const job = (cycle, name, label, selector, width = 1440, height = 900) => ({ cycle, name, label, selector, width, height });
const jobs = [
  ...routes.map(([name]) => job('02-layout', name, 'hero', section(name, 'hero'))),
  ...routes.map(([name]) => job('03-typography', name, 'intro-heading', 'main h1', 430, 932)),
  ...routes.map(([name]) => job('04-colors', name, 'navigation-cta', '.site-header .site-plan')),
  ...['home', 'safaris', 'about', 'climbing', 'zanzibar'].map(name => job('05-images', name, 'hero', section(name, 'hero'), 375, 812)),
  job('06-components', 'home', 'trip-cards', '#popular .carousel-viewport'),
  job('06-components', 'safaris', 'filters', '[data-name="Filter bar"]'),
  job('06-components', 'itinerary', 'plan-card', section('itinerary', 'plan-this-trip')),
  job('06-components', 'reviews', 'rating-links', section('reviews', 'platform-ratings')),
  job('06-components', 'zanzibar', 'packages', section('zanzibar', 'packages')),
  ...[320, 768, 1024].flatMap(width => routes.map(([name]) => job('07-responsive', name, 'mobile-navigation', '.mobile-menu > nav', width, width === 320 ? 568 : 1024))),
  job('08-interactions', 'home', 'video-playing', '.home-hero', 375, 812),
  job('08-interactions', 'home', 'video-paused', '.home-hero', 375, 812),
  job('08-interactions', 'itinerary', 'map-selected', '.route-map-dialog'),
  job('08-interactions', 'itinerary', 'map-mobile-selected', '.route-map-dialog', 375, 812),
  ...routes.map(([name]) => job('09-consistency', name, 'footer', 'footer')),
];
const browser = await chromium.launch();
const records = [];

async function capture(item) {
  const { cycle, name, label, selector, width, height } = item;
  const isVideo = label.startsWith('video-');
  const context = await browser.newContext({
    viewport: { width, height },
    reducedMotion: isVideo ? 'no-preference' : 'reduce',
    hasTouch: width <= 1024,
  });
  const page = await context.newPage();
  const folder = path.join(root, 'focused', phase, cycle);
  await fs.mkdir(folder, { recursive: true });
  const result = { ...item, file: path.join(cycle, name + '-' + label + '-' + width + '.jpg') };
  try {
    await page.goto(origin + manifest[name].route);
    await page.locator('.site-header[data-ready=true]').waitFor();
    if (label === 'mobile-navigation') await page.locator('.mobile-menu > summary').tap();
    if (isVideo) {
      await page.locator('.home-hero-video[data-has-frame="true"]').waitFor();
      if (label === 'video-paused') {
        await page.locator('.home-hero-playback').focus();
        await page.keyboard.press('Enter');
      }
      await page.getByRole('button', { name: label === 'video-paused' ? 'Play safari video' : 'Pause safari video' }).waitFor();
    }
    if (label.startsWith('map-')) {
      await page.getByRole('button', { name: 'Expand map' }).click();
      const dialog = page.getByRole('dialog');
      await dialog.getByRole('button', { name: /^2\. Central Serengeti/ }).click();
      await dialog.getByRole('region', { name: 'Selected destination' }).getByRole('link', { name: 'View itinerary day 2' }).waitFor();
    }
    const target = page.locator(selector).first();
    await target.scrollIntoViewIfNeeded();
    await target.evaluate(async node => {
      await document.fonts.ready;
      const images = Array.from(node.querySelectorAll('img')).filter(image => image.getClientRects().length);
      for (const image of images) image.loading = 'eager';
      await Promise.all(images.map(image => image.decode().catch(() => undefined)));
    });
    await target.screenshot({ path: path.join(root, 'focused', phase, result.file), quality: 88, animations: 'disabled' });
    result.rect = await target.boundingBox();
    result.text = (await target.innerText()).trim().replace(/\s+/g, ' ').slice(0, 550);
  } catch (error) {
    result.error = error.message;
  } finally {
    await context.close();
    records.push(result);
  }
}

try {
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (jobs.length) await capture(jobs.shift());
  }));
} finally {
  await browser.close();
  await fs.writeFile(path.join(root, 'focused', phase, 'inventory.json'), JSON.stringify(records, null, 2));
}
for (const row of records.filter(row => row.error)) console.error(row.cycle, row.name, row.label, row.error);
console.log(phase, records.length, 'focused captures,', records.filter(row => row.error).length, 'failures');
if (records.some(row => row.error)) process.exitCode = 1;
