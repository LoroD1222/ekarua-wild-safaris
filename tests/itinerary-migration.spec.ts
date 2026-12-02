import { expect, test } from '@playwright/test';
import { classicSafariSlug, itineraries, tripUrl } from '../content/itineraries';

test('all 43 published itineraries resolve through their old URLs and appear in the sitemap', async ({ request }) => {
  test.setTimeout(90_000);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect(itineraries).toHaveLength(43);
  for (const trip of itineraries) {
    const redirect = await request.get(trip.source, { maxRedirects: 0 });
    expect(redirect.status(), trip.source).toBe(308);
    expect(new URL(redirect.headers().location, 'http://localhost').pathname).toBe(tripUrl(trip));
    const page = await request.get(tripUrl(trip));
    expect(page.status(), trip.slug).toBe(200);
    const html = await page.text();
    expect(html).toContain('rel="canonical"');
    expect(html).not.toContain('Accordion Content');
    for (let i = 0; i < trip.stages.length; i++) expect(html, trip.slug).toContain('id="trip-day-' + (i + 1) + '"');
    expect(sitemap).toContain(tripUrl(trip) + '</loc>');
  }
});

test('catalog pagination reaches all 43 trips and resets when filters change', async ({ page }) => {
  await page.goto('/safaris');
  const cards = page.locator('.catalog-grid a');
  const links = new Set<string>();
  for (let n = 1; n <= 5; n++) {
    await page.getByRole('button', { name: 'Page ' + n, exact: true }).click();
    for (const url of await cards.evaluateAll(items => items.map(item => item.getAttribute('href')!))) links.add(url);
  }
  expect([...links].sort()).toEqual(itineraries.map(tripUrl).sort());
  await page.getByRole('button', { name: 'Day trips', exact: true }).click();
  await expect(cards).toHaveCount(6);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('button', { name: 'Page 1', exact: true })).toHaveAttribute('aria-current', 'page');
});

test('Wildlife and Bushmen route opens the right day, fits mobile, and sends the trip name to inquiry', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/tanzania-wildlife-safari/4-days-wildlife-bushmen-experience/');
  await expect(page.getByRole('heading', { name: 'Wildlife & Bushmen Experience' })).toBeVisible();
  await page.getByRole('button', { name: 'Expand all days' }).click();
  await expect(page.locator('details[open].trip-day')).toHaveCount(4);
  await page.getByRole('button', { name: 'Collapse all days' }).click();
  const map = page.locator('.route-map');
  await map.scrollIntoViewIfNeeded();
  await map.getByRole('button', { name: /2\. Lake Eyasi/ }).click();
  await map.getByRole('link', { name: 'View day 3' }).click();
  await expect(page.locator('#trip-day-3')).toHaveAttribute('open', '');
  await expect(page.locator('#trip-day-3')).toContainText('Datoga');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  await page.getByRole('link', { name: 'Request a quote' }).click();
  await expect(page.getByLabel('Tell us about your trip')).toHaveValue(/Wildlife & Bushmen Experience/);
});

test('Classic Safari map includes the return to Arusha and opens the departure day', async ({ page }) => {
  await page.goto(tripUrl({ slug: classicSafariSlug }));
  const map = page.getByRole('region', { name: 'Interactive safari route map' });
  const route = map.locator('.leaflet-overlay-pane path');
  await expect(route).toHaveAttribute('d', /^M([^L]+)(?:L[^L]+){2}L\1$/);
  await map.getByRole('button', { name: '1. Arusha, Days 1 & 3' }).click();
  const popup = map.locator('.leaflet-popup');
  await expect(popup.getByRole('link', { name: 'View day 1' })).toBeVisible();
  await popup.getByRole('link', { name: 'View day 3' }).click();
  await expect(page.locator('#trip-day-3')).toHaveAttribute('open', '');
  await expect(page.locator('#trip-day-3')).toContainText('return to Arusha');
});
