import { uniqueStagePhotos } from '../content/itinerary-photos';
import { expect, test } from '@playwright/test';
import { itineraries, tripCover, tripUrl } from '../content/itineraries';
import retiredItineraries from '../content/retired-itineraries.json';

test('published itineraries appear in the sitemap and legacy URLs redirect', async ({ request }) => {
  test.setTimeout(90_000);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  expect((sitemap.match(/<image:loc>/g) || []).length).toBe((sitemap.match(/<loc>/g) || []).length);
  expect(itineraries).toHaveLength(36);
  expect(itineraries.filter(trip => trip.source)).toHaveLength(14);
  expect(retiredItineraries).toHaveLength(29);
  const base = 'http://localhost';
  for (const retired of retiredItineraries) {
    const retiredPath = tripUrl(retired);
    expect(sitemap).not.toContain(retiredPath + '</loc>');
    for (const path of [retiredPath, retired.source]) {
      const response = await request.get(path, { maxRedirects: 0 });
      expect(response.status(), path).toBe(308);
      const location = new URL(response.headers().location, base);
      const expected = new URL(retired.destination, base);
      expect(location.pathname).toBe(expected.pathname);
      expect([...location.searchParams]).toEqual([...expected.searchParams]);
    }
  }
  for (const trip of itineraries) {
    if (trip.source) {
      const redirect = await request.get(trip.source, { maxRedirects: 0 });
      expect(redirect.status(), trip.source).toBe(308);
      expect(new URL(redirect.headers().location, 'http://localhost').pathname).toBe(tripUrl(trip));
    }
    const page = await request.get(tripUrl(trip));
    expect(page.status(), trip.slug).toBe(200);
    const html = await page.text();
    expect(html).toContain('rel="canonical"');
    expect(html, trip.slug).toContain('data-name="Price card"');
    expect(html, trip.slug).toContain('aria-label="Itinerary sections"');
    const quoteLinks = [...html.matchAll(/href="([^"]*\?itinerary=[^"]+#inquiry)"/g)];
    expect(quoteLinks, trip.slug).toHaveLength(trip.stages.length ? 3 : 2);
    for (const [, href] of quoteLinks) {
      const quote = new URL(href, new URL(tripUrl(trip), base));
      expect(quote.pathname, trip.slug).toBe(tripUrl(trip));
      expect(quote.searchParams.get('itinerary'), trip.slug).toBe(trip.title);
    }
    expect(html.match(/<details id="trip-day-\d+"[^>]* open=""/g) ?? [], trip.slug).toHaveLength(trip.stages.length);
    const overview = html.split('id="overview"')[1]?.split('</section>')[0] || '';
    expect(overview.match(/data-name="Fact\//g), trip.slug).toHaveLength(6);
    expect(overview.match(/class="photo-trigger /g), trip.slug).toHaveLength(3);
    expect(html, trip.slug).toContain('id="trip-highlights"');
    expect(html).not.toContain('Accordion Content');
    for (let i = 0; i < trip.stages.length; i++) expect(html, trip.slug).toContain('id="trip-day-' + (i + 1) + '"');
    expect(sitemap).toContain(tripUrl(trip) + '</loc>');
  }
});

test('Lemosho matches the overview composition and opens its own gallery', async ({ page }) => {
  await page.setViewportSize({ width: 1243, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/safaris/8-days-lemosho-route#overview');
  const overview = page.locator('#overview');
  const copy = overview.locator('[data-name="Left"]');
  const gallery = overview.locator('[data-name="Gallery"]');
  const photos = gallery.getByRole('button', { name: /View all photos, enlarge/ });
  const facts = overview.locator('[data-name^="Fact/"]');
  await expect(copy.getByRole('heading')).toHaveText('Kilimanjaro via the Lemosho Route');
  await expect(facts).toHaveCount(6);
  await expect(facts.filter({ hasText: 'Start / end' })).toContainText('Moshi');
  await expect(photos).toHaveCount(3);
  const positions = await Promise.all((await photos.all()).map(photo => photo.boundingBox()));
  expect(positions[0]!.x).toBeGreaterThan((await copy.boundingBox())!.x);
  expect(positions[0]!.width).toBeGreaterThan(positions[1]!.width);
  expect(positions[1]!.y).toBeCloseTo(positions[2]!.y, 0);
  expect(positions[1]!.y).toBeGreaterThan(positions[0]!.y + positions[0]!.height);
  const sources = await photos.locator('img[srcset]').evaluateAll(images => images.map(image => new URL((image as HTMLImageElement).src).searchParams.get('url')));
  expect(new Set(sources).size).toBe(3);
  await expect(page.locator('#overview + #trip-highlights')).toContainText('Uhuru Peak');
  await photos.last().click();
  const dialog = page.getByRole('dialog');
  await expect(dialog.getByRole('img')).toHaveAttribute('alt', /Kilimanjaro/);
  await page.keyboard.press('Escape');
  await expect(photos.last()).toBeFocused();

  await page.setViewportSize({ width: 390, height: 844 });
  const firstFact = (await facts.nth(0).boundingBox())!;
  const secondFact = (await facts.nth(1).boundingBox())!;
  expect(firstFact.y).toBeCloseTo(secondFact.y, 0);
  expect(secondFact.x).toBeGreaterThan(firstFact.x + firstFact.width);
  expect((await gallery.boundingBox())!.y).toBeGreaterThan((await copy.boundingBox())!.y);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('catalog pagination reaches every itinerary and resets when filters change', async ({ page }) => {
  await page.goto('/safaris');
  const cards = page.locator('.catalog-grid a');
  const links = new Set<string>();
  for (const button of await page.getByRole('button', { name: /^Page \d+$/ }).all()) {
    await button.click();
    await expect(button).toHaveAttribute('aria-current', 'page');
    for (const url of await cards.evaluateAll(items => items.map(item => item.getAttribute('href')!))) links.add(url);
  }
  expect([...links].sort()).toEqual(itineraries.map(tripUrl).sort());
  await page.getByRole('button', { name: 'Day trips', exact: true }).click();
  await expect(cards).toHaveCount(6);
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('button', { name: 'Page 1', exact: true })).toHaveAttribute('aria-current', 'page');
});

test('Lake Eyasi itinerary opens the right day, fits mobile, and sends the trip name to inquiry', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/safaris/7-days-group-safari-lake-eyasi-and-mulala');
  const heading = page.getByRole('heading', { level: 1 });
  await expect(heading).toContainText('Group Safari with Lake Eyasi & Mulala Village');
  const itinerary = (await heading.innerText()).trim();
  await expect(page.locator('details[open].trip-day')).toHaveCount(7);
  await page.getByRole('button', { name: 'Collapse all days' }).click();
  await expect(page.locator('details[open].trip-day')).toHaveCount(0);
  const map = page.locator('.route-map');
  await map.scrollIntoViewIfNeeded();
  await map.getByRole('button', { name: /^\d+\. Lake Eyasi,/ }).click();
  await page.getByRole('region', { name: 'Selected route stop' }).getByRole('link', { name: 'View day 6' }).click();
  await expect(page.locator('#trip-day-6')).toHaveAttribute('open', '');
  await expect(page.locator('#trip-day-6')).toContainText('Datoga');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(375);
  const quote = page.getByRole('link', { name: 'Request a quote' });
  await quote.scrollIntoViewIfNeeded();
  const url = page.url();
  const timeOrigin = await page.evaluate(() => performance.timeOrigin);
  await quote.click();
  const dialog = page.getByRole('dialog', { name: 'Plan Your Trip' });
  const selected = dialog.getByLabel('Selected itinerary');
  await expect(selected).toHaveValue(itinerary);
  await expect(selected).not.toBeEditable();
  await expect(page).toHaveURL(url);
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(timeOrigin);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(quote).toBeFocused();
  await quote.press('Enter');
  await expect(selected).toHaveValue(itinerary);
  await dialog.getByLabel('Your name').fill('Quote test');
  await dialog.getByLabel('Email').fill('quote@example.com');
  await dialog.getByLabel('Tell us about your trip').fill('Please tell us the price for two travellers.');
  await page.route('**/api/inquiry', async route => {
    const payload = await new Response(route.request().postData(), {
      headers: { 'Content-Type': route.request().headers()['content-type'] },
    }).formData();
    expect(payload.get('interested_in')).toBe(itinerary);
    expect(payload.get('message')).toBe('Please tell us the price for two travellers.');
    await route.fulfill({ status: 200, json: { message: 'Your inquiry was sent.' } });
  });
  await dialog.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(dialog.getByRole('status')).toHaveText('Your inquiry was sent.');
});

test('Northern Circuit map includes the return to Arusha and opens the departure day', async ({ page }) => {
  await page.setViewportSize({ width: 1304, height: 1065 });
  await page.goto('/safaris/4-days-affordable-northern-circuit-wonders');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Affordable Safari to the Northern Circuit Wonders');
  await expect(page.locator('[data-name="Price card"]')).toContainText('On request');
  await expect(page.getByRole('navigation', { name: 'Itinerary sections' }).getByRole('link', { name: 'Overview' })).toBeVisible();
  const map = page.getByRole('region', { name: 'Interactive safari route map' });
  await map.scrollIntoViewIfNeeded();
  await map.getByRole('button', { name: /^1\. Arusha,/ }).click();
  const stop = page.getByRole('region', { name: 'Selected route stop' });
  await expect(stop.getByRole('link', { name: 'View day 1' })).toBeVisible();
  await stop.getByRole('link', { name: 'View day 4' }).click();
  await expect(page.locator('#trip-day-4')).toHaveAttribute('open', '');
  await expect(page.locator('#trip-day-4')).toContainText('return to Arusha');
  await page.setViewportSize({ width: 390, height: 844 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test('published photo choices keep their descriptions across repeated uses', () => {
  const imported = { ...itineraries[0], cover: undefined, coverAlt: 'Edited description of the imported cover' };
  expect(tripCover(imported).alt).toBe(imported.coverAlt);
  const cover = { src: 'https://cdn.sanity.io/images/example/production/photo.jpg', alt: 'Cover description', uploaded: true };
  expect(tripCover({ ...imported, cover })).toEqual(cover);
  const day = { ...cover, alt: 'Day description' };
  const stay = { ...cover, alt: 'Lodge description' };
  const [stage] = uniqueStagePhotos([{ photo: day, stay: { lodge: 'Lodge', photo: stay } }], [cover.src]);
  expect(stage.photo).toEqual(day);
  expect(stage.stay?.photo).toEqual(stay);
});
