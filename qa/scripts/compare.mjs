import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const routes = {
  home: '/', safaris: '/safaris', itinerary: '/safaris/wildebeest-migration-mara-river-crossing',
  reviews: '/reviews', about: '/about', climbing: '/climbing', zanzibar: '/zanzibar',
};
const sizes = ['320x568', '375x812', '430x932', '768x1024', '1024x1366', '1366x768', '1440x900', '1920x1080'];
const [round = 'baseline', selection = 'all', viewportSelection = '1440x900'] = process.argv.slice(2);
const dir = path.resolve(process.env.QA_OUTPUT || 'qa/results', round);
await fs.mkdir(dir, { recursive: true });
const browser = await chromium.launch();
const jobs = (selection === 'all' ? Object.keys(routes) : selection.split(',')).flatMap(route =>
  (viewportSelection === 'all' ? sizes : viewportSelection.split(',')).map(size => ({ route, size })));
const report = [];

async function compare(actual, reference, output, route) {
  const info = await sharp(actual).metadata();
  const ideal = await sharp(reference).metadata();
  const height = Math.min(info.height, ideal.height);
  const width = Math.min(info.width, ideal.width);
  const crop = { left: 0, top: 0, width, height };
  const current = await sharp(actual).extract(crop).removeAlpha().raw().toBuffer();
  const target = await sharp(reference).extract(crop).flatten({ background: '#f9f3e8' }).removeAlpha().raw().toBuffer();
  const visual = Buffer.alloc(current.length);
  const pixels = Buffer.alloc(current.length);
  const blocks = {};
  for (let row = 0; row < height; row++) {
    const key = `${Math.floor(row / 600) * 600}`;
    const bucket = blocks[key] ??= { changed: 0, pixels: 0 };
    for (let col = 0; col < width; col++) {
      const index = (row * width + col) * 3;
      const difference = Math.max(...[0, 1, 2].map(offset => Math.abs(current[index + offset] - target[index + offset])));
      bucket.changed += Number(difference > 28);
      bucket.pixels++;
      for (let channel = 0; channel < 3; channel++) pixels[index + channel] = difference > 28 ? (channel === 0 ? 220 : 30) : 245;
      const alpha = difference > 28 ? 0.55 : 0.16;
      visual[index] = Math.round(current[index] * (1 - alpha) + (difference > 28 ? 242 : target[index]) * alpha);
      visual[index + 1] = Math.round(current[index + 1] * (1 - alpha) + (difference > 28 ? 33 : target[index + 1]) * alpha);
      visual[index + 2] = Math.round(current[index + 2] * (1 - alpha) + (difference > 28 ? 110 : target[index + 2]) * alpha);
    }
  }
  await sharp(visual, { raw: { width, height, channels: 3 } }).resize({ width: 720 }).png().toFile(output);
  await sharp(pixels, { raw: { width, height, channels: 3 } }).png().toFile(output.replace('-overlay', '-pixels'));
  const targetImage = await sharp(reference).resize({ width: 720 }).png().toBuffer();
  const actualImage = await sharp(actual).resize({ width: 720 }).png().toBuffer();
  await sharp({ create: { width: 1440, height: Math.ceil(Math.max(info.height, ideal.height) / 2), channels: 3, background: '#f9f3e8' } })
    .composite([{ input: targetImage, left: 0, top: 0 }, { input: actualImage, left: 720, top: 0 }])
    .png().toFile(output.replace('-overlay', '-side-by-side'));
  const values = Object.values(blocks);
  const difference = values.reduce((sum, block) => sum + block.changed, 0) / (width * height);
  return { route, referenceHeight: ideal.height, actualHeight: info.height, changedPixelFraction: difference,
    changedBy600Pixels: Object.fromEntries(Object.entries(blocks).map(([block, { changed, pixels }]) => [block, changed / pixels])) };
}

async function capture({ route, size }) {
  const [width, height] = size.split('x').map(Number);
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400 && ['image','font','stylesheet','script'].includes(response.request().resourceType())) errors.push(response.status() + ' ' + response.url()); });
  try {
    const response = await page.goto((process.env.PREVIEW_URL || 'http://127.0.0.1:3001') + routes[route], { waitUntil: 'domcontentloaded' });
    if (response?.status() !== 200) throw Error(`HTTP ${response?.status()}`);
    await page.locator('.site-header[data-ready=true]').waitFor({ timeout: 18000 });
    await page.evaluate(async () => {
      await document.fonts.ready;
      document.querySelectorAll('img[loading="lazy"]').forEach(image => { image.loading = 'eager'; });
      await Promise.all(Array.from(document.images, image => image.decode().catch(() => {})));
    });
    const geometry = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      viewportWidth: innerWidth,
      height: document.documentElement.scrollHeight,
      heading: document.querySelector('h1')?.textContent?.trim(),
      h1Count: document.querySelectorAll('h1').length,
      text: [...document.querySelectorAll('p,h1,h2,h3,label,summary,a,button')].filter(el => el.checkVisibility({ checkVisibilityCSS: true })).map(el => ({node: el.getAttribute('data-node-id'), name: el.getAttribute('data-name'), tag: el.tagName, text: el.textContent.replace(/\s+/g, ' ').trim()})),
      clipped: [...document.querySelectorAll('p,h1,h2,h3,a,button,select,summary')].filter(el => {
        if (!el.checkVisibility({ checkVisibilityCSS: true }) || el.closest('dialog:not([open]),.carousel-viewport')) return false;
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.right > innerWidth + 2 || r.left < -2 || (el.scrollWidth > el.clientWidth + 4 && getComputedStyle(el).overflowX === 'hidden'));
      }).map(el => ({node: el.getAttribute('data-node-id'), text: el.textContent.trim().slice(0,80), width: Math.round(el.getBoundingClientRect().width)})),
      clippedByContainer: [...document.querySelectorAll('p,h1,h2,h3,button,select,summary')].filter(el => {
        if (!el.checkVisibility({ checkVisibilityCSS: true }) || el.closest('dialog:not([open])')) return false;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return false;
        for (let parent = el.parentElement; parent; parent = parent.parentElement) {
          const style = getComputedStyle(parent), box = parent.getBoundingClientRect();
          if (style.display === 'contents') continue;
          const horizontal = ['hidden','clip'].includes(style.overflowX) && !el.closest('.carousel-viewport');
          const vertical = ['hidden','clip'].includes(style.overflowY);
          if ((horizontal && (r.left < box.left - 4 || r.right > box.right + 4)) || (vertical && (r.top < box.top - 4 || r.bottom > box.bottom + 4))) return true;
        }
        return false;
      }).map(el => ({node: el.getAttribute('data-node-id'), text: el.textContent.trim().slice(0,100)})),
      collapsedText: [...document.querySelectorAll('p,h1,h2,h3')].filter(el => {
        if (!el.checkVisibility({ checkVisibilityCSS: true }) || el.closest('dialog:not([open])')) return false;
        const r = el.getBoundingClientRect();
        return el.textContent.trim().length > 12 && r.width < 40 && r.height > 80;
      }).map(el => ({node: el.getAttribute('data-node-id'), text: el.textContent.trim().slice(0,100)})),
      missing: [...document.querySelectorAll('[data-missing-asset]')].map(el => el.getAttribute('data-missing-asset')),
      broken: [...document.images].filter(image => !image.naturalWidth).map(image => image.getAttribute('src')),
      sections: [...document.querySelectorAll('section,footer,[data-name="Hero"]')].map(section => ({
        name: section.getAttribute('data-name'),
        top: Math.round(section.getBoundingClientRect().top),
        height: Math.round(section.getBoundingClientRect().height),
      })),
    }));
    const actual = path.join(dir, `${route}-${size}.png`);
    await page.screenshot({ path: actual, fullPage: true, animations: 'disabled' });
    const reference = width === 1440 ? await compare(actual, `${process.env.FIGMA_REFERENCES || "qa/references"}/${route}.png`, path.join(dir, `${route}-overlay.png`), route) : undefined;
    report.push({ route, size, errors, ...geometry, reference });
    console.log(route, size, geometry.height, `broken=${geometry.broken.length}`, `missing=${geometry.missing.length}`, reference ? `diff=${reference.changedPixelFraction.toFixed(3)}` : '');
  } catch (error) {
    report.push({ route, size, errors: [...errors, String(error)] });
    console.error(route, size, String(error));
  } finally {
    await page.close();
  }
}

try {
  await Promise.all(Array.from({ length: 3 }, async () => {
    while (jobs.length) await capture(jobs.shift());
  }));
} finally {
  await browser.close();
  await fs.writeFile(path.join(dir, 'report.json'), JSON.stringify(report, null, 2));
}
if (report.some(item => item.errors.length || item.broken?.length || item.missing?.length || !item.heading || item.h1Count !== 1 || item.width > item.viewportWidth)) process.exitCode = 1;
