import { chromium, test, expect } from '@playwright/test';
import { tripPath } from '../app/site';
import { itineraryHighlights, migrationHighlights } from '../content/itinerary-highlights';
import { itineraries } from '../content/itineraries';

test('saved itinerary highlights override the default selection', () => {
  const trip = itineraries.find(({ slug }) => tripPath.endsWith('/' + slug))!;
  expect(itineraryHighlights(trip, migrationHighlights)).toEqual(migrationHighlights);
  const highlights = [{ label: 'An afternoon in the northern plains', icon: 'wildlife' as const }];
  expect(itineraryHighlights({ ...trip, highlights }, migrationHighlights)).toEqual(highlights);
});

test('mobile itinerary highlights center the final row and the tabs stay above each section', async ({ page }) => {
  await page.setViewportSize({ width: 516, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(tripPath);
  const highlights = page.locator('#trip-highlights ul');
  const items = highlights.getByRole('listitem');
  await expect(items).toHaveCount(5);
  const [row, last] = await Promise.all([highlights.boundingBox(), items.last().boundingBox()]);
  expect(last!.x + last!.width / 2).toBeCloseTo(row!.x + row!.width / 2, 0);

  const nav = page.getByRole('navigation', { name: 'Itinerary sections' });
  await nav.scrollIntoViewIfNeeded();
  for (const [label, id] of [['Itinerary', 'itinerary'], ["What's included", 'included'], ['Reviews', 'guest-reviews']] as const) {
    const link = nav.getByRole('link', { name: label, exact: true });
    await link.click();
    await expect(link).toHaveAttribute('aria-current', 'location');
    const [bar, section] = await Promise.all([nav.boundingBox(), page.locator('#' + id).boundingBox()]);
    expect(bar!.y).toBeCloseTo(0, 0);
    expect(section!.y).toBeGreaterThanOrEqual(bar!.height);
  }
});

test('the itinerary explains overnight stays even when there is no accommodation photo', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(tripPath + '#itinerary');
  const day = page.locator('#trip-day-2');
  await day.locator('summary').click();
  const accommodation = day.locator('[data-name="Accommodation details"]');
  await expect(day.getByText('Lobo Wildlife Lodge', { exact: true })).toBeVisible();
  await expect(accommodation).toContainText('planned overnight stop');
  await expect(day.locator('[data-name="Stay and meals"] figure')).toHaveCount(0);

  await page.goto('/safaris/8-days-lemosho-route#itinerary');
  await expect(page.locator('#trip-day-1 [data-name="Accommodation details"]')).toContainText('a tent at Big Tree Camp');

  await page.goto('/safaris/3-days-serengeti-fly-in-fly-out-safari#itinerary');
  const lastDay = page.locator('#trip-day-3');
  await lastDay.locator('summary').click();
  await expect(lastDay.locator('[data-name="Accommodation details"]')).toContainText('The safari ends in Zanzibar after the return flight.');
  await expect(lastDay.getByText('Night 3 · Accommodation')).toHaveCount(0);
});

test('itinerary navigation, gallery and quote remain usable across mobile, tablet and desktop', async ({ page }) => {
  test.setTimeout(90_000);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const width of [320,375,430,768,900,901,1021,1024,1199,1366,1440,1920]) {
    await page.setViewportSize({ width, height: 969 });
    await page.goto(tripPath);
    await page.evaluate(() => document.fonts.ready);
    const nav = page.getByRole('navigation', { name: 'Itinerary sections' });
    await nav.scrollIntoViewIfNeeded();
    const bounds = await nav.locator('.trip-nav-inner').boundingBox();
    for (const link of await nav.getByRole('link').all()) {
      const box = await link.boundingBox();
      expect(box!.x, `link left at ${width}`).toBeGreaterThanOrEqual(bounds!.x - 1);
      expect(box!.x + box!.width, `link right at ${width}`).toBeLessThanOrEqual(bounds!.x + bounds!.width + 1);
      expect(box!.y, `link top at ${width}`).toBeGreaterThanOrEqual(bounds!.y - 1);
      expect(box!.y + box!.height, `link bottom at ${width}`).toBeLessThanOrEqual(bounds!.y + bounds!.height + 1);
      const label = await link.locator('p').first().boundingBox();
      expect(label!.x + label!.width, `nav label clipped at ${width}`).toBeLessThanOrEqual(box!.x + box!.width + 1);
    }
    if (width >= 901 && width <= 1199) expect(bounds!.height).toBeLessThanOrEqual(72);
    if (width <= 1199) {
      const overview = page.locator('#overview');
      const widthAvailable = await overview.evaluate(element => element.clientWidth - parseFloat(getComputedStyle(element).paddingLeft) - parseFloat(getComputedStyle(element).paddingRight));
      expect((await overview.locator('[data-name="Gallery"]').boundingBox())!.width).toBeCloseTo(widthAvailable, 0);
    }
    const quote = page.locator('[data-name="Plan card"]');
    const text = quote.locator('[data-node-id="144:222"]');
    const lineCount = await text.evaluate(element => { const range = document.createRange(); range.selectNodeContents(element); return range.getClientRects().length; });
    expect(lineCount, `quote label at ${width}`).toBe(1);
    const label = (await text.boundingBox())!;
    const arrow = (await quote.locator('[data-node-id="144:223"]').boundingBox())!;
    expect(label.x + label.width, `quote arrow collision at ${width}`).toBeLessThanOrEqual(arrow.x - 2);
    expect(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1)).toBe(false);
    if (width >= 1200) {
      const reviewsBand = page.locator('.trip-reviews-band');
      const artworkBottom = await reviewsBand.evaluate(element =>
        element.getBoundingClientRect().bottom - parseFloat(getComputedStyle(element, '::before').bottom) * element.currentCSSZoom,
      );
      const relatedHeading = (await page.locator('#related-itineraries').getByRole('heading', { name: 'You might also like' }).boundingBox())!;
      expect(artworkBottom, `review artwork overlaps the related itinerary heading at ${width}`).toBeLessThan(relatedHeading.y);
      const reviewLinks = page.locator('#guest-reviews').getByRole('link', { name: 'Read review on Tripadvisor' });
      await expect(reviewLinks).toHaveCount(3);
      for (const review of await reviewLinks.all()) {
        await review.evaluate(link => link.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await review.click({ trial: true, timeout: 4000 });
      }
    }
  }
});

test('itinerary reviews show paired photos in a full-width band', async ({ baseURL }) => {
  const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] });
  try {
    const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' });
    const band = page.locator('#guest-reviews');
    await page.goto('/safaris/napuru-waterfalls');
    for (const width of [320, 390, 768, 1024, 1199, 1200, 1397, 1440, 1920, 2560]) {
      await page.setViewportSize({ width, height: 1065 });
      const layout = await band.evaluate(section => {
        const { left, right } = section.getBoundingClientRect();
        const { clientWidth, scrollWidth } = document.documentElement;
        return { left, right, clientWidth, scrollWidth };
      });
      expect(layout.left, `left edge at ${width}px`).toBeCloseTo(0, 0);
      expect(layout.right, `right edge at ${width}px`).toBeCloseTo(layout.clientWidth, 0);
      expect(layout.scrollWidth, `page overflow at ${width}px`).toBe(layout.clientWidth);
      await expect(band).toHaveCSS('background-color', 'rgb(42, 29, 19)');
    }

    for (const [path, width] of [
      ['/safaris/napuru-waterfalls', 390],
      ['/safaris/8-days-lemosho-route', 1397],
      [tripPath, 768],
    ] as const) {
      await page.setViewportSize({ width, height: 1065 });
      await page.goto(path);
      const cards = band.locator('[data-name="Review cards"] > div');
      await expect(cards).toHaveCount(3);
      for (const card of await cards.all()) {
        const strip = card.locator('[data-name="Safari photos"]');
        const photos = strip.getByRole('img');
        await expect(photos).toHaveCount(2);
        await strip.scrollIntoViewIfNeeded();
        await photos.evaluateAll(images => Promise.all(images.map(image => (image as HTMLImageElement).decode())));
        const [first, second] = await Promise.all([photos.nth(0).boundingBox(), photos.nth(1).boundingBox()]);
        const guest = (await card.locator('[data-name="Guest"]').boundingBox())!;
        expect(first!.y).toBeCloseTo(second!.y, 0);
        expect(first!.x + first!.width).toBeLessThan(second!.x);
        expect(second!.y + second!.height).toBeLessThan(guest.y);
      }
      await expect(band.getByText('Safari photos from Ekarua and')).toBeVisible();
      await expect(band.getByRole('link', { name: 'Read review on Tripadvisor' })).toHaveCount(3);
    }
  } finally {
    await browser.close();
  }
});

test('tablet section links reveal their section below the sticky bar', async ({ page }) => {
  await page.setViewportSize({ width: 1021, height: 969 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(tripPath);
  const nav = page.getByRole('navigation', { name: 'Itinerary sections' });
  for (const [label,id] of [['Itinerary','itinerary'],["What's included",'included'],['Reviews','guest-reviews'],['FAQ','faq'],['Overview','overview']]) {
    await nav.getByRole('link', { name: label, exact: true }).click();
    await expect(page).toHaveURL(`${tripPath}#${id}`);
    const bar = await nav.boundingBox();
    const section = await page.locator(`#${id}`).boundingBox();
    expect(section!.y, `${label} is covered by the bar`).toBeGreaterThanOrEqual(bar!.y + bar!.height - 1);
  }
});

test('the full Lemosho sidebar stays under the navigation as the itinerary scrolls', async ({ page }) => {
  await page.setViewportSize({ width: 1302, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/safaris/8-days-lemosho-route');
  const columns = page.locator('#itinerary > [data-name="Columns"]');
  const sidebar = columns.locator('[data-name="Sidebar (sticky)"]');
  const mapCard = sidebar.locator('[data-name="Route map card"]');
  const quote = sidebar.locator('[data-name="Plan card"]');
  const navigation = page.getByRole('navigation', { name: 'Itinerary sections' });
  await expect(sidebar).toHaveCSS('position', 'sticky');
  await expect(page.getByRole('button', { name: 'Collapse all days' })).toBeVisible();

  await columns.evaluate(el => {
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + 120, behavior: 'instant' });
  });
  const first = (await sidebar.boundingBox())!;
  const mapTop = (await mapCard.boundingBox())!.y;
  const quoteTop = (await quote.boundingBox())!.y;
  const nav = (await navigation.boundingBox())!;
  expect(first.y).toBeGreaterThanOrEqual(nav.y + nav.height);
  await expect(quote).toBeInViewport({ ratio: 1 });
  await page.evaluate(() => window.scrollBy({ top: 260, behavior: 'instant' }));
  expect((await mapCard.boundingBox())!.y).toBeCloseTo(mapTop, 0);
  expect((await quote.boundingBox())!.y).toBeCloseTo(quoteTop, 0);

  await columns.evaluate(el => {
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().bottom - 160, behavior: 'instant' });
  });
  const released = (await sidebar.boundingBox())!;
  const section = (await columns.boundingBox())!;
  expect(released.y).toBeLessThan(first.y);
  expect(released.y + released.height).toBeLessThanOrEqual(section.y + section.height + 1);

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(sidebar).toHaveCSS('position', 'relative');
});

test('Northern Serengeti keeps the map and quote together until the itinerary ends', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/safaris/6-days-northern-serengeti-tanzania-safari-experience');
  const section = page.locator('#itinerary');
  const sidebar = section.locator('[data-name="Sidebar (sticky)"]');
  const map = sidebar.locator('[data-name="Route map card"]');
  const quote = sidebar.locator('[data-name="Plan card"]');

  for (const viewport of [{ width: 1380, height: 1065 }, { width: 1366, height: 768 }]) {
    await page.setViewportSize(viewport);
    await page.evaluate(() => document.fonts.ready);
    await expect(sidebar).toHaveCSS('position', 'sticky');
    await section.evaluate(el => window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + 170, behavior: 'instant' }));
    const bar = (await page.locator('.trip-nav').boundingBox())!;
    const pinned = (await map.boundingBox())!.y;
    const quoteTop = (await quote.boundingBox())!.y;
    expect(pinned).toBeGreaterThan(bar.y + bar.height);
    await expect(quote).toBeInViewport({ ratio: 1 });

    // Approach the next section with the default accordion state, then reverse scroll.
    const height = (await sidebar.boundingBox())!.height;
    await section.locator('[data-name="Columns"]').evaluate((el, distance) => window.scrollTo({
      top: window.scrollY + el.getBoundingClientRect().bottom - distance, behavior: 'instant',
    }), height + pinned + 32);
    expect((await map.boundingBox())!.y).toBeCloseTo(pinned, 0);
    expect((await quote.boundingBox())!.y).toBeCloseTo(quoteTop, 0);
    await page.evaluate(() => window.scrollBy({ top: -100, behavior: 'instant' }));
    expect((await map.boundingBox())!.y).toBeCloseTo(pinned, 0);
    await quote.getByRole('link', { name: 'Request a quote' }).click({ trial: true });
    await page.locator('#included').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
    const released = (await sidebar.boundingBox())!;
    expect(released.y + released.height).toBeLessThanOrEqual(bar.y + bar.height);
  }
});

test('the full Fly-in Safari quote card and map controls are reachable on short desktop screens', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 820 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/safaris/4-days-beach-to-bush-luxury-fly-in-safari');
  const columns = page.locator('#itinerary > [data-name="Columns"]');
  const sidebar = columns.locator('[data-name="Sidebar (sticky)"]');
  const quote = sidebar.locator('[data-name="Plan card"]');
  const chat = quote.getByRole('link', { name: /chat with us/i });
  await page.getByRole('navigation', { name: 'Itinerary sections' }).getByRole('link', { name: 'Itinerary', exact: true }).click();
  await expect(sidebar).toHaveCSS('overflow-y', 'visible');
  await columns.evaluate(el => {
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().bottom - 620, behavior: 'instant' });
  });
  await quote.evaluate(el => el.scrollIntoView({ block: 'nearest', behavior: 'instant' }));
  await expect(quote).toBeInViewport({ ratio: 1 });
  await quote.getByRole('link', { name: 'Request a quote' }).click({ trial: true });
  await chat.click({ trial: true });

  await page.setViewportSize({ width: 1440, height: 600 });
  await columns.evaluate(el => {
    window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top + 160, behavior: 'instant' });
  });
  await expect(sidebar).toHaveCSS('position', 'relative');
  await expect(sidebar).toHaveCSS('overflow-y', 'visible');
  expect(await sidebar.evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  const top = (await sidebar.boundingBox())!.y;
  await page.evaluate(() => window.scrollBy({ top: 150, behavior: 'instant' }));
  expect((await sidebar.boundingBox())!.y).toBeCloseTo(top - 150, 0);
  await chat.focus();
  await expect(chat).toBeInViewport({ ratio: 1 });
  await chat.click({ trial: true });
  const expand = sidebar.getByRole('button', { name: 'Expand map' });
  await expand.focus();
  await expect(expand).toBeInViewport({ ratio: 1 });
  await expand.press('Enter');
  const mapDialog = page.getByRole('dialog', { name: /fly-in/i });
  await expect(mapDialog).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(expand).toBeFocused();
});
