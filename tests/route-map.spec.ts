import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { tripPath } from '../app/site';
import { itineraries, tripStops, tripUrl } from '../content/itineraries';
import { itineraryVisits } from '../components/itinerary-route';

const trip = itineraries.find(trip => tripUrl(trip) === tripPath)!;
const stops = tripStops(trip);
const visits = itineraryVisits(stops);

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

test('a mobile route-list tap previews the stop without opening an itinerary day', async ({ page }) => {
  await page.setViewportSize({ width: 516, height: 1065 });
  const map = await loadMap(page);
  await page.getByRole('button', { name: 'Collapse all days' }).click();
  const routeList = page.locator('[data-name="Your route"]');
  const stop = page.getByRole('region', { name: 'Selected route stop' });
  await routeList.getByTitle('Northern Serengeti', { exact: true }).click();
  await expect(stop).toContainText('Northern Serengeti');
  const frame = (await map.boundingBox())!;
  for (const marker of await map.locator('.route-map-marker').all()) {
    const pin = (await marker.boundingBox())!;
    expect(pin.y).toBeGreaterThan(frame.y);
    expect(pin.y + pin.height).toBeLessThan(frame.y + frame.height);
  }

  const day = page.locator('#trip-day-2');
  await routeList.getByTitle('Central Serengeti', { exact: true }).click();
  await expect(stop).toContainText('Central Serengeti');
  await expect(day).not.toHaveAttribute('open', '');
  await expect(page).toHaveURL(tripPath);
  const [mapBounds, stopBounds] = await Promise.all([map.boundingBox(), stop.boundingBox()]);
  expect(stopBounds!.y).toBeGreaterThanOrEqual(mapBounds!.y + mapBounds!.height);

  await stop.getByRole('link', { name: 'View day 2' }).click();
  await expect(day).toHaveAttribute('open', '');
  await expect(page).toHaveURL(tripPath + '#trip-day-2');
});

test('desktop stop details keep the entire map and its controls clear while viewing a day', async ({ page }) => {
  await page.setViewportSize({ width: 1380, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const map = await loadMap(page);
  const canvas = map.locator('.route-map-canvas');
  const selected = map.getByRole('button', { name: /^\d+\. Northern Serengeti,/ });
  const stop = page.getByRole('region', { name: 'Selected route stop' });
  const sidebar = page.locator('#itinerary [data-name="Sidebar (sticky)"]');
  await expect(page.getByRole('button', { name: 'Collapse all days' })).toBeVisible();
  await selected.click();
  await stop.getByRole('link', { name: 'View day 4' }).click();
  await expect(page.locator('#trip-day-4')).toHaveAttribute('open', '');
  await expect(selected).toHaveAttribute('aria-pressed', 'true');
  expect(await sidebar.evaluate(el => {
    const mapBounds = el.querySelector('.route-map')!.getBoundingClientRect();
    const stopBounds = el.querySelector('.route-map-selection')!.getBoundingClientRect();
    return stopBounds.top >= mapBounds.bottom;
  })).toBe(true);
  await expect(map.locator('.leaflet-popup-pane > *')).toHaveCount(0);
  await expect(sidebar).toHaveCSS('position', 'sticky');
  const sidebarTop = (await sidebar.boundingBox())!.y;
  await page.evaluate(() => window.scrollBy({ top: 120, behavior: 'instant' }));
  expect((await sidebar.boundingBox())!.y).toBeCloseTo(sidebarTop, 0);
  for (const marker of await map.locator('.route-map-marker').all()) {
    expect(await marker.evaluate(element => {
      const { x, y, width, height } = element.getBoundingClientRect();
      return element.contains(document.elementFromPoint(x + width / 2, y + height / 2));
    })).toBe(true);
  }
  const fittedZoom = Number(await canvas.getAttribute('data-zoom'));
  await map.getByRole('button', { name: 'Zoom in', exact: true }).click();
  const zoomed = String(fittedZoom + 1);
  await expect(canvas).toHaveAttribute('data-zoom', zoomed);
  await stop.getByRole('button', { name: 'Close stop' }).click();
  await expect(stop).toBeHidden();
  await expect(canvas).toHaveAttribute('data-zoom', zoomed!);
  await expect(map.getByRole('button', { name: 'Fit route' })).toBeFocused();
});

test('route map pans, zooms, resets, selects stops and opens the correct day', async ({ page }) => {
  await page.setViewportSize({ width: 1021, height: 969 });
  const map = await loadMap(page);
  const canvas = map.locator('.route-map-canvas');
  await expect(map.locator('.route-map-marker')).toHaveCount(stops.length);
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
  const north = map.getByRole('button', { name: /^\d+\. Northern Serengeti,/ });
  await north.focus();
  await page.keyboard.press('Enter');
  await expect(north).toHaveAttribute('aria-pressed', 'true');
  const stop = page.getByRole('region', { name: 'Selected route stop' });
  await expect(stop).toContainText('Northern Serengeti');
  for (const day of [2, 3, 4]) await expect(stop.getByRole('link', { name: `View day ${day}`, exact: true })).toBeVisible();
  await stop.getByRole('link', { name: 'View day 4', exact: true }).click();
  await expect(page).toHaveURL(tripPath + '#trip-day-4');
  await expect(page.locator('#trip-day-4')).toHaveAttribute('open', '');
  await page.locator('[data-name="Your route"]').getByTitle('Arusha', { exact: true }).click();
  await expect(map.getByRole('button', { name: /1\. Arusha/ })).toHaveAttribute('aria-pressed', 'true');
  const central = map.getByRole('button', { name: /^\d+\. Central Serengeti,/ });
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
    await expect(dialog.getByRole('heading', { level: 2 })).toContainText(trip.title);
    const canvas = dialog.locator('.route-map-canvas');
    await expect(canvas).toHaveAttribute('data-ready', 'true');
    const bounds = await dialog.boundingBox();
    expect(bounds!.x).toBeGreaterThanOrEqual(0);
    expect(bounds!.x + bounds!.width).toBeLessThanOrEqual(width + 1);
    const mapBounds = (await canvas.boundingBox())!;
    const sidebar = dialog.getByRole('complementary');
    const sidebarBounds = (await sidebar.boundingBox())!;
    expect(sidebarBounds.x + sidebarBounds.width).toBeLessThanOrEqual(bounds!.x + bounds!.width);
    if (width <= 760) {
      expect(sidebarBounds.y).toBeGreaterThan(mapBounds.y + mapBounds.height);
    } else {
      expect(sidebarBounds.x).toBeGreaterThan(mapBounds.x + mapBounds.width);
      expect(mapBounds.width / (mapBounds.width + sidebarBounds.width)).toBeGreaterThan(.7);
    }
    const markers = dialog.locator('.route-map-marker');
    await expect(markers).toHaveCount(visits.length);
    for (const marker of await markers.all()) {
      const box = (await marker.boundingBox())!;
      expect(box.x).toBeGreaterThan(mapBounds.x);
      expect(box.y).toBeGreaterThan(mapBounds.y);
      expect(box.x + box.width).toBeLessThan(mapBounds.x + mapBounds.width);
      expect(box.y + box.height).toBeLessThan(mapBounds.y + mapBounds.height);
    }
    await dialog.getByRole('button', { name: 'Zoom in', exact: true }).click();
    await dialog.getByRole('button', { name: 'Fit route', exact: true }).click();
    const centralMarker = dialog.getByRole('button', { name: /^\d+\. Central Serengeti, Day 2$/ });
    const centralRow = sidebar.getByRole('button', { name: /\d+\s+Central Serengeti\s+Day 2$/ });
    const card = sidebar.getByRole('region', { name: 'Selected destination' });
    await centralMarker.click();
    await expect(centralRow).toHaveAttribute('aria-pressed', 'true');
    await expect(card.getByRole('heading')).toHaveText('Central Serengeti');
    await expect(card).toContainText('Day 2');
    await expect(canvas.locator('.leaflet-popup-pane > *')).toHaveCount(0);
    const description = trip.stages[1].paragraphs[0];
    expect(description).toBeTruthy();
    await expect(card).toContainText(description!);
    if (width === 1366) {
      await page.emulateMedia({ contrast: 'more' });
      const result = await new AxeBuilder({ page }).include('.route-map-dialog')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(result.violations.map(violation => violation.id)).toEqual([]);
      await page.emulateMedia({ contrast: 'no-preference' });
    }
    await info.attach('expanded-map', { body: await dialog.screenshot(), contentType: 'image/png' });
    await canvas.focus();
    await page.keyboard.press('Escape');
    await expect(dialog).not.toBeVisible();
    await expect(expand).toBeFocused();
    await expand.click();
    await expect(dialog.locator('.route-map-canvas')).toHaveAttribute('data-ready', 'true');
    await centralRow.click();
    await expect(centralMarker).toHaveAttribute('aria-pressed', 'true');
    await expect(card.getByRole('link', { name: 'View itinerary day 2' })).toHaveAttribute('href', '#trip-day-2');
    await card.getByRole('link', { name: 'View itinerary day 2' }).click();
    await expect(dialog).not.toBeVisible();
    await expect(page.locator('#trip-day-2')).toHaveAttribute('open', '');
    await expect(page.locator('#trip-day-2 > summary')).toBeFocused();
  });
}

test('Arusha outbound and return visits have distinct selectable markers and details', async ({ page }) => {
  const map = await loadMap(page);
  await map.getByRole('button', { name: 'Expand map' }).click();
  const dialog = page.getByRole('dialog');
  const first = dialog.getByRole('button', { name: '1. Arusha, Day 1', exact: true });
  const last = dialog.getByRole('button', { name: /^\d+\. Arusha, Day 7$/ });
  const card = dialog.getByRole('region', { name: 'Selected destination' });
  await first.click();
  const sidebar = dialog.getByRole('complementary');
  await expect(sidebar.getByRole('button', { name: /1\s+Arusha\s+Day 1/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(card.getByRole('link')).toHaveAttribute('href', '#trip-day-1');
  await dialog.getByRole('button', { name: 'Fit route' }).click();
  await last.click();
  await expect(sidebar.getByRole('button', { name: /\d+\s+Arusha\s+Day 7$/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(first).toHaveAttribute('aria-pressed', 'false');
  await expect(card).toContainText('Day 7');
  await card.getByRole('link', { name: 'View itinerary day 7' }).click();
  await expect(dialog).not.toBeVisible();
  await expect(page.locator('#trip-day-7 > summary')).toBeFocused();
});

test('meal badges match the Figma dimensions and actual included meal states', async ({ page }) => {
  await page.setViewportSize({ width: 1021, height: 969 });
  await loadMap(page);
  const first = page.locator('#trip-day-1 .meal-badges');
  await expect(first.getByRole('img', { name: 'Breakfast: not included', exact: true })).toBeVisible();
  await expect(first.getByRole('img', { name: 'Lunch: included', exact: true })).toBeVisible();
  await expect(first.getByRole('img', { name: 'Dinner: included', exact: true })).toBeVisible();
  const geometry = await first.evaluate(element => ({ width: element.getBoundingClientRect().width, height: element.getBoundingClientRect().height, gap: getComputedStyle(element).gap, circles: [...element.children].map(child => ({ width: child.getBoundingClientRect().width, font: getComputedStyle(child).fontSize })) }));
  expect(geometry.width).toBe(92);
  expect(geometry.height).toBe(28);
  expect(geometry.gap).toBe('4px');
  expect(geometry.circles).toEqual(Array(3).fill({ width: 28, font: '12px' }));
  for (const day of [2, 3, 4, 5, 6]) await expect(page.locator(`#trip-day-${day} .meal-badge.is-included`)).toHaveCount(3);
  await expect(page.locator('#trip-day-7 .meal-badges').getByRole('img', { name: 'Dinner: not included', exact: true })).toBeVisible();
  await page.emulateMedia({ contrast: 'more' });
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
  await expect(map.locator('.route-map-marker')).toHaveCount(stops.length);
  await map.getByRole('button', { name: /^\d+\. Ngorongoro Crater,/ }).click();
  await expect(page.getByRole('region', { name: 'Selected route stop' })).toContainText('Days 2, 6');
});

test('desktop itinerary sidebar follows the page without its own scrolling region', async ({ page }) => {
  await page.setViewportSize({ width: 1146, height: 1100 });
  await loadMap(page);
  await expect(page.getByRole('button', { name: 'Collapse all days' })).toBeVisible();
  const sidebar = page.locator('#itinerary [data-name="Sidebar (sticky)"]');
  await expect(sidebar).toHaveCSS('position', 'sticky');
  await expect(sidebar).toHaveCSS('overflow-y', 'visible');
  expect(await sidebar.evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  await page.locator('#trip-day-4').evaluate(day => day.scrollIntoView({ block: 'start', behavior: 'instant' }));
  const before = await sidebar.boundingBox();
  await page.evaluate(() => window.scrollBy({ top: 350, behavior: 'instant' }));
  await expect.poll(async () => (await sidebar.boundingBox())!.y).toBeCloseTo(before!.y, 0);
  expect(before!.y).toBeGreaterThanOrEqual((await page.locator('.trip-nav').boundingBox())!.height);
  await sidebar.getByRole('link', { name: /chat with us/i }).scrollIntoViewIfNeeded();
  await expect(sidebar.getByRole('link', { name: /chat with us/i })).toBeInViewport();
  await page.locator('#included').evaluate(section => section.scrollIntoView({ behavior: 'instant' }));
  await expect(sidebar).not.toBeInViewport();
  await page.setViewportSize({ width: 1163, height: 865 });
  await expect(sidebar).toHaveCSS('position', 'sticky');
  await expect(sidebar).toHaveCSS('overflow-y', 'visible');
  expect(await sidebar.evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);

  const mapCard = sidebar.locator('[data-name="Route map card"]');
  await page.locator('#trip-day-3').evaluate(day => day.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await expect(sidebar.locator('[data-name="Plan card"]')).toBeInViewport({ ratio: 1 });
  await mapCard.getByRole('button', { name: /^\d+\. Northern Serengeti,/ }).click();
  await expect(mapCard.getByRole('region', { name: 'Selected route stop' })).toBeVisible();
  const mapTop = (await mapCard.boundingBox())!.y;
  const navigation = (await page.locator('.trip-nav').boundingBox())!;
  expect(mapTop).toBeGreaterThanOrEqual(navigation.y + navigation.height);
  await page.evaluate(() => window.scrollBy({ top: 240, behavior: 'instant' }));
  await expect.poll(async () => (await mapCard.boundingBox())!.y).toBeCloseTo(mapTop, 0);
  await expect(mapCard).toBeInViewport({ ratio: 1 });

  const chat = sidebar.getByRole('link', { name: /chat with us/i });
  await chat.scrollIntoViewIfNeeded();
  await expect(chat).toBeInViewport({ ratio: 1 });
  expect(await sidebar.evaluate(el => el.scrollTop)).toBe(0);
  expect((await mapCard.boundingBox())!.y + (await mapCard.boundingBox())!.height)
    .toBeLessThan((await chat.boundingBox())!.y);

  await page.setViewportSize({ width: 375, height: 812 });
  await expect(sidebar).toHaveCSS('position', 'relative');
  await expect(sidebar).toHaveCSS('overflow-y', 'visible');
  await expect(mapCard).toHaveCSS('position', 'relative');
});
