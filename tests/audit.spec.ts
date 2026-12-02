import { test, expect, type Locator } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { itineraries, tripUrl } from '../content/itineraries';
import { pages, tripPath } from '../app/site';

const output = process.env.FUNCTIONAL_OUTPUT || 'reports/final-production-audit/functional';
test.setTimeout(120_000);

for (const route of pages) {
  for (const device of ['desktop', 'mobile', 'keyboard']) {
    test.describe(() => {
      test.use({ hasTouch: device === 'mobile' });
      test(`complete controls ${device} ${route.path}`, async ({ page, request }) => {
        await page.setViewportSize(device === 'mobile' ? { width: 375, height: 812 } : { width: 1440, height: 900 });
        await page.goto(route.path);
        await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');
        async function activate(control: Locator) {
          if (device === 'mobile') await control.tap();
          else if (device === 'keyboard') { await control.focus(); await control.press('Enter'); }
          else await control.click();
        }
        const inventory: Record<string, unknown>[] = [];
        const summaries = page.locator('summary');
        for (let index = 0; index < await summaries.count(); index++) {
          const control = summaries.nth(index);
          if (!await control.isVisible()) continue;
          const previous = await control.evaluate(element => (element.parentElement as HTMLDetailsElement).open);
          await activate(control);
          expect(await control.evaluate(element => (element.parentElement as HTMLDetailsElement).open)).toBe(!previous);
          inventory.push({ type: 'summary', name: await control.innerText(), expected: 'Toggle content', actual: 'Content state toggled', result: 'pass' });
          await control.evaluate(element => { (element.parentElement as HTMLDetailsElement).open = true; });
        }

        // Verify every rendered anchor activation without sending requests to third parties.
        await page.evaluate(() => {
          document.addEventListener('click', event => {
            const anchor = (event.target as Element).closest('a');
            if (!anchor) return;
            event.preventDefault();
            document.documentElement.dataset.auditHref = anchor.getAttribute('href') || '';
          }, true);
        });
        const anchors = page.locator('a[href]');
        const checked = new Map<string, { status: number; html: string }>();
        for (let index = 0; index < await anchors.count(); index++) {
          const anchor = anchors.nth(index);
          await anchor.evaluate(element => {
            document.querySelectorAll<HTMLDetailsElement>('.site-header details[open]').forEach(disclosure => {
              if (!disclosure.contains(element)) disclosure.open = false;
            });
            let ancestor = element.parentElement;
            while (ancestor) {
              if (ancestor instanceof HTMLDetailsElement) ancestor.open = true;
              ancestor = ancestor.parentElement;
            }
          });
          if (!await anchor.isVisible()) continue;
          const href = await anchor.getAttribute('href');
          expect(href).toBeTruthy();
          expect(href).not.toBe('#');
          const name = (await anchor.innerText()).replace(/\s+/g, ' ').trim() || await anchor.getAttribute('aria-label');
          await anchor.focus();
          await activate(anchor);
          expect(await page.locator('html').getAttribute('data-audit-href')).toBe(href);
          const destination = new URL(href!, page.url());
          let actual = 'Activated correct destination';
          if (destination.origin === new URL(page.url()).origin) {
            const key = destination.pathname + destination.search;
            if (!checked.has(key)) {
              const response = await request.get(key);
              checked.set(key, { status: response.status(), html: await response.text() });
            }
            const response = checked.get(key)!;
            expect(response.status, href!).toBe(200);
            if (destination.hash && destination.hash !== '#inquiry') {
              expect(response.html, href!).toContain(`id="${decodeURIComponent(destination.hash.slice(1))}"`);
            }
            actual += ', internal route returned 200';
          }
          inventory.push({ type: 'link', name, href, expected: 'Activate destination and resolve internal target', actual, result: 'pass' });
        }

        const initialPhotos = page.locator('.photo-trigger');
        for (let index = 0; index < await initialPhotos.count(); index++) {
          const photo = initialPhotos.nth(index);
          if (!await photo.isVisible()) continue;
          await activate(photo);
          await expect(page.locator('dialog[open]')).toBeVisible();
          await page.keyboard.press('Escape');
          inventory.push({ type: 'photo button', name: await photo.getAttribute('aria-label'), expected: 'Open photo', actual: 'Opened and closed modal', result: 'pass' });
        }

        const buttons = page.locator('button');
        for (let index = 0; index < await buttons.count(); index++) {
          const button = buttons.nth(index);
          if (!await button.isVisible()) continue;
          const name = await button.getAttribute('aria-label') || (await button.innerText()).replace(/\s+/g, ' ').trim();
          if (await button.isDisabled()) {
            inventory.push({ type: 'button', name, expected: 'Disabled at component boundary', actual: 'Disabled', result: 'pass' });
            continue;
          }
          if ((await button.getAttribute('class'))?.includes('photo-trigger')) {
            await activate(button);
            await expect(page.locator('dialog[open]')).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(page.locator('dialog[open]')).toHaveCount(0);
          } else if (name === 'Expand map') {
            await activate(button);
            await expect(page.locator('.route-map-dialog')).toBeVisible();
            await page.keyboard.press('Escape');
            await expect(page.locator('.route-map-dialog')).not.toBeVisible();
          } else if (name === 'Fit route') {
            await activate(button);
            await expect(page.locator('.route-map .leaflet-popup')).toHaveCount(0);
          } else if (name === 'Zoom in' || name === 'Zoom out') {
            const canvas = page.locator('.route-map > .route-map-canvas');
            const zoom = Number(await canvas.getAttribute('data-zoom'));
            await activate(button);
            await expect.poll(async () => Number(await canvas.getAttribute('data-zoom'))).toBe(zoom + (name === 'Zoom in' ? 1 : -1));
          } else if (name === 'Close stop') {
            await activate(button);
            await expect(page.locator('.route-map .leaflet-popup')).toHaveCount(0);
          } else if (await button.getAttribute('aria-pressed') !== null) {
            await activate(button);
            await expect(button).toHaveAttribute('aria-pressed', 'true');
            if (route.path === '/' && name === 'Cultural') {
              const empty = page.getByRole('status');
              await expect(empty).toContainText('There are no featured trips in this category.');
              const browse = empty.getByRole('link', { name: 'View all safaris' });
              await expect(browse).toHaveAttribute('href', '/safaris');
              await activate(browse);
              await expect(page.locator('html')).toHaveAttribute('data-audit-href', '/safaris');
              inventory.push({ type: 'link', name: 'View all safaris (featured empty state)', href: '/safaris', expected: 'Open safari catalog', actual: 'Correct destination activated; same route verified 200 in inventory', result: 'pass' });
            }
          } else if (/^Page \d+$/.test(name)) {
            await activate(button);
            await expect(button).toHaveAttribute('aria-current', 'page');
          } else if (name === 'Search') {
            await activate(button);
            await expect(page.getByRole('status')).toContainText('Showing');
          } else if (name === 'Clear filters') {
            await activate(button);
            await expect(page.getByRole('status')).toHaveText('Showing 43 itineraries');
          } else if (name === 'Collapse all days') {
            await activate(button);
            await expect(page.locator('details.trip-day[open]')).toHaveCount(0);
            await activate(button);
            await expect(page.locator('details.trip-day[open]')).toHaveCount(7);
          } else if (name === 'Play safari video' || name === 'Pause safari video') {
            await button.scrollIntoViewIfNeeded();
            const video = page.locator('.home-hero-video');
            await video.evaluate(clip => (clip as HTMLVideoElement).pause());
            await expect(button).toHaveText('Play safari video');
            const bounds = (await button.boundingBox())!;
            expect(bounds.width).toBeGreaterThanOrEqual(44);
            expect(bounds.width).toBeLessThanOrEqual(56);
            expect(bounds.height).toBeGreaterThanOrEqual(44);
            expect(await button.evaluate(el => getComputedStyle(el).backgroundColor)).not.toBe('rgba(0, 0, 0, 0)');
            await activate(button);
            await expect.poll(() => video.evaluate(clip => (clip as HTMLVideoElement).paused)).toBe(false);
            await expect(button).toHaveText('Pause safari video');
            await activate(button);
            await expect.poll(() => video.evaluate(clip => (clip as HTMLVideoElement).paused)).toBe(true);
            await expect(button).toHaveText('Play safari video');
          } else if (name === 'Next slide' || name === 'Previous slide') {
            const viewport = button.locator('xpath=ancestor::section[1]').locator('.carousel-viewport').first();
            const previousPosition = await viewport.evaluate(element => element.scrollLeft);
            await activate(button);
            await expect.poll(() => viewport.evaluate(element => element.scrollLeft)).not.toBe(previousPosition);
          } else {
            throw new Error(`Unverified button on ${route.path}: ${name}`);
          }
          inventory.push({ type: 'button', name, expected: 'Operate its component', actual: 'Component action verified', result: 'pass' });
        }
        await fs.mkdir(output, { recursive: true });
        await page.screenshot({ path: path.join(output, `${device}-${route.path.replaceAll('/', '_') || 'home'}-states.png`), fullPage: true });
        await fs.writeFile(path.join(output, `${device}-${route.path.replaceAll('/', '_') || 'home'}.json`), JSON.stringify(inventory, null, 2));
      });
    });
  }
}

test('all catalog filters, combinations, reset and empty state', async ({ page }) => {
  await page.goto('/safaris');
  const form = page.locator('form[data-name="Filter bar"]');
  for (const label of ['Trip type', 'Destination', 'Duration', 'Budget']) {
    const field = page.getByLabel(label, { exact: true });
    const options = await field.locator('option').evaluateAll(options => options.map(option => (option as HTMLOptionElement).value));
    for (const value of options) {
      await field.selectOption(value);
      await form.getByRole('button', { name: 'Search' }).click();
      await expect(page.getByRole('status')).toContainText('Showing');
      if (value) {
        await page.getByRole('button', { name: 'Clear filters' }).click();
        await expect(page.getByRole('status')).toHaveText('Showing 43 itineraries');
      }
    }
  }
  await page.getByRole('button', { name: 'Wildlife', exact: true }).click();
  await expect(page.getByLabel('Trip type', { exact: true })).toHaveValue('Wildlife');
  await page.getByLabel('Destination', { exact: true }).selectOption('Serengeti');
  await page.getByLabel('Duration', { exact: true }).selectOption('1–4 days');
  await page.getByLabel('Budget', { exact: true }).selectOption('Up to $3,000');
  await form.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('status')).toHaveText('Showing 1 itinerary');
  await expect(page.locator('.catalog-grid')).toContainText('Classic Safari');
  await page.getByLabel('Destination', { exact: true }).selectOption('Kilimanjaro');
  await form.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('status')).toHaveText('Showing 0 itineraries');
  await expect(page.getByText('There are no itineraries for these filters.')).toBeVisible();
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('status')).toHaveText('Showing 43 itineraries');
});

test('gallery navigation, form loading, errors, success and focus', async ({ page }) => {
  await page.goto(tripPath);
  const photo = page.locator('.photo-trigger').first();
  await photo.click();
  const gallery = page.locator('dialog[open]');
  await gallery.getByRole('button', { name: 'Close photo' }).focus();
  await page.keyboard.press('Shift+Tab');
  await expect(gallery.getByRole('button', { name: 'Next photo' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(gallery.getByRole('button', { name: 'Close photo' })).toBeFocused();
  const image = gallery.locator('img');
  const first = await image.getAttribute('src');
  await gallery.getByRole('button', { name: 'Next photo' }).click();
  await expect(image).not.toHaveAttribute('src', first!);
  await page.keyboard.press('ArrowLeft');
  await expect(image).toHaveAttribute('src', first!);
  await gallery.getByRole('button', { name: 'Close photo' }).click();
  await expect(photo).toBeFocused();
  await page.goto('/#inquiry');
  const dialog = page.locator('.inquiry-dialog');
  await dialog.getByRole('button', { name: 'Send inquiry' }).click();
  expect(await dialog.getByLabel('Your name').evaluate(element => (element as HTMLInputElement).validity.valueMissing)).toBe(true);
  await dialog.getByLabel('Your name').fill('Audit Traveler');
  await dialog.getByLabel('Email', { exact: true }).fill('test@example.com');
  await dialog.getByLabel('Tell us about your trip').fill('Please discuss my safari plans with me.');
  let finish: (() => Promise<void>) | undefined;
  await page.route('**/api/inquiry', async route => {
    await new Promise<void>(resolve => { finish = async () => { await route.fulfill({ status: 503, json: { message: 'Service unavailable' } }); resolve(); }; });
  });
  await dialog.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(dialog.getByRole('button', { name: 'Sending…' })).toBeDisabled();
  await expect.poll(() => Boolean(finish)).toBe(true);
  await finish!();
  await expect(dialog.getByRole('status')).toHaveText('Service unavailable');
  await page.unroute('**/api/inquiry');
  await page.route('**/api/inquiry', route => route.fulfill({ json: { message: 'Your inquiry was sent.' } }));
  await dialog.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(dialog.getByRole('status')).toHaveText('Your inquiry was sent.');
});

test('server validation, origin, size, honeypot and missing service', async ({ request }) => {
  expect((await request.post('/api/inquiry', { form: { name: 'AB', email: 'bad', message: 'Long enough message' } })).status()).toBe(400);
  expect((await request.post('/api/inquiry', { form: { name: 'AB', email: 'a@example.com', message: 'Long enough message' }, headers: { Origin: 'https://unrelated.example' } })).status()).toBe(403);
  expect((await request.post('/api/inquiry', { data: 'x'.repeat(20_000), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })).status()).toBe(413);
  expect((await request.post('/api/inquiry', { form: { company: 'bot' } })).status()).toBe(200);
  expect((await request.post('/api/inquiry', { form: { name: 'Audit Traveler', email: 'audit@example.com', message: 'Please discuss a safari itinerary.' } })).status()).toBe(503);
});

for (const route of pages) {
  test(`SEO and WCAG ${route.path}`, async ({ page, request }, info) => {
    await page.goto(route.path);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const selector of ['title', 'meta[name="description"]', 'link[rel="canonical"]', 'meta[property="og:title"]', 'meta[property="og:description"]', 'meta[property="og:image"]', 'meta[name="twitter:card"]']) {
      await expect(page.locator(selector)).toHaveCount(1);
    }
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(new URL(canonical!).href).toBe(new URL(route.path, 'https://ekaruawildsafaris.com').href);
    const shareImage = new URL((await page.locator('meta[property="og:image"]').getAttribute('content'))!);
    if (shareImage.origin === new URL(canonical!).origin) {
      const image = await request.head(shareImage.pathname + shareImage.search);
      expect(image.status(), shareImage.pathname).toBe(200);
      expect(image.headers()['content-type']).toMatch(/^image\//);
    }
    const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
    for (const schema of schemas) expect(JSON.parse(schema)['@context']).toBe('https://schema.org');
    const robots = await request.get('/robots.txt');
    expect(await robots.text()).toContain('Sitemap: https://ekaruawildsafaris.com/sitemap.xml');
    const result = await new AxeBuilder({ page }).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
    await info.attach('accessibility', { body: JSON.stringify(result.violations, null, 2), contentType: 'application/json' });
    expect(result.violations.map(violation => violation.id)).toEqual([]);
  });
}

test('unique metadata, sitemap, robots and response headers', async ({ request }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const route of pages) {
    const response = await request.get(route.path);
    const html = await response.text();
    const title = html.match(/<title>([^<]+)<\/title>/)?.[1] || '';
    const description = html.match(/name="description" content="([^"]+)"/)?.[1] || '';
    expect(title).not.toBe('');
    expect(description).not.toBe('');
    titles.add(title);
    descriptions.add(description);
    expect(html).not.toContain('content="noindex');
    expect(sitemap).toContain('https://ekaruawildsafaris.com' + (route.path === '/' ? '/' : route.path));
    expect(response.headers()['x-content-type-options']).toBe('nosniff');
    expect(response.headers()['x-frame-options']).toBe('DENY');
  }
  expect(titles.size).toBe(pages.length);
  expect(descriptions.size).toBe(pages.length);
  const sitemapPaths = new Set([...pages.map(page => page.path), ...itineraries.map(tripUrl)]);
  expect((sitemap.match(/<loc>/g) || []).length).toBe(sitemapPaths.size);
});

test('all review categories and catalog sort modes show the expected content', async ({ page }) => {
  await page.goto('/reviews');
  const reviews = page.locator('.catalog-grid [data-name^="Card/Review"]');
  for (const [label, count] of [['All reviews', 9], ['Safaris', 9], ['Kilimanjaro & Meru', 1], ['Honeymoon', 1], ['Family', 3], ['Zanzibar', 1]] as const) {
    await page.getByRole('button', { name: label, exact: true }).click();
    await expect(reviews).toHaveCount(count);
  }
  await expect(reviews.first()).toContainText('Michael M');
  await page.getByLabel('Sort by:').selectOption('Highest rated');
  await expect(reviews).toHaveCount(1);
  await page.getByRole('button', { name: 'All reviews', exact: true }).click();
  await expect(reviews).toHaveCount(9);
  await page.getByLabel('Sort by:').selectOption('Most recent');
  await expect(reviews).toHaveCount(9);
  await page.goto('/safaris');
  for (const [label, count] of [['All', 43], ['Wildlife', 8], ['Great Migration', 6], ['Kilimanjaro', 6], ['Honeymoon', 4], ['Cultural', 4], ['Day trips', 6]] as const) {
    await page.getByRole('button', { name: label, exact: true }).click();
    await expect(page.getByRole('status')).toHaveText(`Showing ${count} itineraries`);
  }
  await page.getByRole('button', { name: 'Clear filters' }).click();
  await page.getByLabel('Sort by:').selectOption('Shortest first');
  await expect(page.locator('.catalog-grid a').first()).toContainText('Arusha City Tour');
  await page.getByLabel('Sort by:').selectOption('Price low to high');
  await expect(page.locator('.catalog-grid a').first()).toContainText('Classic Safari');
  await page.getByLabel('Sort by:').selectOption('Most popular');
  await expect(page.locator('.catalog-grid a').first()).toContainText('Mara River Crossing');
});

test('mobile submenu keyboard dismissal and modal keyboard containment', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/');
  const menu = page.locator('.mobile-menu');
  await menu.locator('> summary').focus();
  await page.keyboard.press('Enter');
  const submenu = menu.locator('.safari-menu');
  await submenu.locator('summary').focus();
  await page.keyboard.press('Space');
  await expect(submenu).toHaveAttribute('open', '');
  await page.keyboard.press('Escape');
  await expect(submenu).not.toHaveAttribute('open', '');
  await expect(submenu.locator('summary')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).not.toHaveAttribute('open', '');
  await expect(menu.locator('> summary')).toBeFocused();
  await page.keyboard.press('Enter');
  await submenu.locator('summary').click();
  const plan = menu.getByRole('link', { name: 'Plan Your Trip' });
  await plan.click();
  await expect(page).toHaveURL('/plan-your-trip');
  await expect(page.getByRole('heading', { name: 'What would you like to experience?' })).toBeVisible();
  await page.goto('/#inquiry');
  const dialog = page.locator('.inquiry-dialog');
  await expect(dialog).toBeVisible();
  for (const key of ['Tab', 'Shift+Tab']) {
    for (let index = 0; index < 10; index++) {
      await page.keyboard.press(key);
      expect(await dialog.evaluate(element => element.contains(document.activeElement))).toBe(true);
    }
  }
  await dialog.getByRole('button', { name: 'Close inquiry' }).click();
  await expect(dialog).not.toBeVisible();
});
