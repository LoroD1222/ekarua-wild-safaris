import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

const output = 'qa/results/interactive-route-map';
await fs.mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1021, height: 969 } });
  const errors = [], tiles = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('response', response => {
    if (response.url().includes('tile.openstreetmap.org')) tiles.push({ status: response.status(), url: response.url() });
  });
  await page.goto(`${process.env.PREVIEW_URL || 'http://localhost:3001'}/safaris/wildebeest-migration-mara-river-crossing`);
  await page.locator('.route-map').scrollIntoViewIfNeeded();
  await page.locator('.route-map-canvas[data-ready=true]').waitFor();
  await page.waitForFunction(() => {
    const tiles = [...document.querySelectorAll('.leaflet-tile')];
    return tiles.length > 0 && tiles.every(tile => tile.complete && tile.naturalWidth);
  });
  await page.evaluate(() => document.fonts.ready);
  await page.locator('[data-name="Route map card"]').screenshot({ path: `${output}/route-1021.png` });
  await page.locator('#trip-day-1 summary .meal-badges').screenshot({ path: `${output}/meals-day-1.png` });
  await page.locator('.route-map').getByRole('button', { name: /3\. Northern Serengeti/ }).click();
  await page.getByRole('region', { name: 'Selected route stop' }).waitFor();
  await page.waitForFunction(() => [...document.querySelectorAll('.route-map .leaflet-tile')].every(tile => tile.complete && tile.naturalWidth));
  await page.locator('[data-name="Route map card"]').screenshot({ path: `${output}/route-selected-1021.png` });
  await page.getByRole('button', { name: 'Expand map', exact: true }).click();
  const dialog = page.locator('.route-map-dialog');
  await dialog.locator('.route-map-canvas[data-ready=true]').waitFor();
  await dialog.getByRole('button', { name: 'Fit route', exact: true }).click();
  await page.waitForFunction(() => [...document.querySelectorAll('.route-map-dialog .leaflet-tile')].every(tile => tile.complete && tile.naturalWidth));
  await dialog.screenshot({ path: `${output}/route-expanded-1021.png` });
  await dialog.getByRole('button', { name: 'Close map' }).click();
  const state = { errors, tiles, markers: await page.locator('.route-map-marker').count(), zoom: await page.locator('.route-map-canvas').getAttribute('data-zoom') };
  await fs.writeFile(`${output}/initial-browser.json`, JSON.stringify(state, null, 2));
  console.log({ errors, tileCount: tiles.length, tileStatuses: [...new Set(tiles.map(tile => tile.status))], markers: state.markers, zoom: state.zoom });
} finally {
  await browser.close();
}
