import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { tripPath } from '../app/site';

const tile = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aYioAAAAASUVORK5CYII=', 'base64');

async function loadMap(page: Page) {
  // Deterministic controls tests; real OSM responses are checked by route-map-preview.mjs.
  await page.route('https://tile.openstreetmap.org/**', route => route.fulfill({ contentType: 'image/png', body: tile }));
  await page.goto(tripPath);
  const map = page.locator('.route-map');
  await map.scrollIntoViewIfNeeded();
  await expect(map.locator('.route-map-canvas')).toHaveAttribute('data-ready', 'true');
  return map;
}

test('route map pans, zooms, resets, selects stops and opens the correct day', async ({ page }) => {
  await page.setViewportSize({ width: 1021, height: 969 });
  const map = await loadMap(page);
  const canvas = map.locator('.route-map-canvas');
  await expect(map.locator('.route-map-marker')).toHaveCount(4);
  const zoom = Number(await canvas.getAttribute('data-zoom'));
  const center = await canvas.getAttribute('data-center');
  await map.getByRole('button', { name: 'Zoom in', exact: true }).click();
  await expect.poll(async () => Number(await canvas.getAttribute('data-zoom'))).toBe(zoom + 1);
  await map.getByRole('button', { name: 'Zoom out', exact: true }).click();
  await expect.poll(async () => Number(await canvas.getAttribute('data-zoom'))).toBe(zoom);
  const bounds = await canvas.boundingBox();
  await page.mouse.move(bounds!.x + 40, bounds!.y + 185);
  await page.mouse.down();
  await page.mouse.move(bounds!.x + 100, bounds!.y + 205, { steps: 12 });
  await page.mouse.up();
  await expect(canvas).not.toHaveAttribute('data-center', center!);
  await map.getByRole('button', { name: 'Fit route', exact: true }).click();
  // Leaflet rounds to a screen pixel after dragging (about .011° at zoom 7).
  const original = center!.split(',').map(Number);
  await expect.poll(async () => {
    const restored = (await canvas.getAttribute('data-center'))!.split(',').map(Number);
    return Math.max(...restored.map((value, index) => Math.abs(value - original[index])));
  }).toBeLessThan(.02);
  for (const marker of await map.locator('.route-map-marker').all()) await expect(marker).toBeInViewport();
  const north = map.getByRole('button', { name: /3\. Northern Serengeti/ });
  await north.focus();
  await page.keyboard.press('Enter');
  await expect(north).toHaveAttribute('aria-pressed', 'true');
  const popup = map.locator('.leaflet-popup');
  await expect(popup).toContainText('Northern Serengeti (Kogatende)');
  for (const day of [3, 4, 5]) await expect(popup.getByRole('link', { name: `View day ${day}`, exact: true })).toBeVisible();
  await popup.getByRole('link', { name: 'View day 4', exact: true }).click();
  await expect(page).toHaveURL(tripPath + '#trip-day-4');
  await expect(page.locator('#trip-day-4')).toHaveAttribute('open', '');
  await page.locator('[data-name="Your route"]').getByTitle('Arusha', { exact: true }).click();
  await expect(map.getByRole('button', { name: /1\. Arusha/ })).toHaveAttribute('aria-pressed', 'true');
  const central = map.getByRole('button', { name: /2\. Central Serengeti/ });
  await central.focus();
  await page.keyboard.press('Space');
  await expect(central).toHaveAttribute('aria-pressed', 'true');
});

for (const width of [320, 1021, 1366, 1440]) {
  test(`expanded map remains usable and restores focus at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 969 });
    const map = await loadMap(page);
    // No inline stop may sit underneath a zoom button or the toolbar.
    for (const marker of await map.locator('.route-map-marker').all()) {
      expect(await marker.evaluate(element => {
        const box = element.getBoundingClientRect();
        return element.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
      })).toBe(true);
    }
    const expand = map.getByRole('button', { name: 'Expand map' });
    await expand.click();
    const dialog = page.locator('.route-map-dialog');
    await expect(dialog).toBeVisible();
    const canvas = dialog.locator('.route-map-canvas');
    await expect(canvas).toHaveAttribute('data-ready', 'true');
    const bounds = await dialog.boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
    await dialog.getByRole('button', { name: 'Zoom in', exact: true }).click();
    await dialog.getByRole('button', { name: 'Fit route', exact: true }).click();
    await dialog.getByRole('button', { name: /2\. Central Serengeti/ }).click();
    await expect(dialog.locator('.leaflet-popup')).toContainText('Day 2');
    await info.attach('expanded-map', { body: await dialog.screenshot(), contentType: 'image/png' });
    await canvas.focus();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(expand).toBeFocused();
    await expand.click();
    await expect(dialog.locator('.route-map-canvas')).toHaveAttribute('data-ready', 'true');
    await dialog.getByRole('button', { name: /2\. Central Serengeti/ }).click();
    await dialog.locator('.leaflet-popup').getByRole('link', { name: 'View day 2', exact: true }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page.locator('#trip-day-2')).toHaveAttribute('open', '');
    await expect(page.locator('#trip-day-2 > summary')).toBeFocused();
  });
}

test('meal badges match the Figma dimensions and actual included meal states', async ({ page }) => {
  await page.setViewportSize({ width: 1021, height: 969 });
  await loadMap(page);
  const first = page.locator('#trip-day-1 .meal-badges');
  await expect(first.getByRole('img', { name: 'Breakfast: not included', exact: true })).toBeVisible();
  await expect(first.getByRole('img', { name: 'Lunch: not included', exact: true })).toBeVisible();
  await expect(first.getByRole('img', { name: 'Dinner: included', exact: true })).toBeVisible();
  const geometry = await first.evaluate(element => ({ width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height, gap: getComputedStyle(element).gap, circles: [...element.children].map(child => ({ width: child.getBoundingClientRect().width, font: getComputedStyle(child).fontSize })) }));
  expect(geometry.width).toBe(92);
  expect(geometry.height).toBe(28);
  expect(geometry.gap).toBe('4px');
  expect(geometry.circles).toEqual(Array(3).fill({ width: 28, font: '12px' }));
  for (const day of [2, 3, 4, 5, 6]) await expect(page.locator(`#trip-day-${day} .meal-badge.is-included`)).toHaveCount(3);
  await expect(page.locator('#trip-day-7 .meal-badges').getByRole('img', { name: 'Dinner: not included', exact: true })).toBeVisible();
  const result = await new AxeBuilder({ page }).include('.route-map').include('.meal-badges').withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
  expect(result.violations.map(violation => violation.id)).toEqual([]);
});

test('route controls and stops remain available if map tiles are unavailable', async ({ page }) => {
  await page.route('https://tile.openstreetmap.org/**', route => route.abort());
  await page.goto(tripPath);
  const map = page.locator('.route-map');
  await map.scrollIntoViewIfNeeded();
  await expect(map.locator('.route-map-canvas')).toHaveAttribute('data-ready', 'true');
  await expect(map.getByRole('status')).toContainText('Map background unavailable');
  await expect(map.locator('.route-map-marker')).toHaveCount(4);
  await map.getByRole('button', { name: /4\. Ngorongoro/ }).click();
  await expect(map.locator('.leaflet-popup')).toContainText('Days 6–7');
});

test('desktop itinerary sidebar follows the page without its own scrolling region', async ({ page }) => {
  await page.setViewportSize({ width: 1146, height: 969 });
  await loadMap(page);
  await page.getByRole('button', { name: 'Expand all days' }).click();
  const sidebar = page.locator('#itinerary [data-name="Sidebar (sticky)"]');
  await expect(sidebar).toHaveCSS('position', 'sticky');
  await expect(sidebar).toHaveCSS('overflow-y', 'visible');
  await page.locator('#trip-day-4').evaluate(day => day.scrollIntoView({ block: 'start', behavior: 'instant' }));
  const before = await sidebar.boundingBox();
  await page.evaluate(() => window.scrollBy({ top: 350, behavior: 'instant' }));
  await expect.poll(async () => (await sidebar.boundingBox())!.y).toBeCloseTo(before!.y, 0);
  expect(before!.y).toBeGreaterThanOrEqual((await page.locator('.trip-nav').boundingBox())!.height);
  await sidebar.getByRole('link', { name: /chat with us/i }).scrollIntoViewIfNeeded();
  await expect(sidebar.getByRole('link', { name: /chat with us/i })).toBeInViewport();
  await page.locator('#included').evaluate(section => section.scrollIntoView({ behavior: 'instant' }));
  await expect(sidebar).not.toBeInViewport();
  await page.setViewportSize({ width: 375, height: 812 });
  await expect(sidebar).not.toHaveCSS('position', 'sticky');
});
