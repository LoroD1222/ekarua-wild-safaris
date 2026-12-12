import { test, expect } from '@playwright/test';
import { tripPath } from '../app/site';

test('the Safaris hero leaves room for the catalog and keeps its text above the divider', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/safaris');
  await page.evaluate(() => document.fonts.ready);
  const hero = page.locator('.safari-catalog-hero');
  for (const viewport of [{ width: 1380, height: 1065 }, { width: 1366, height: 768 }, { width: 2160, height: 1200 }, { width: 820, height: 1024 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    await page.setViewportSize(viewport);
    const box = (await hero.boundingBox())!;
    const divider = (await hero.locator('[data-name="Divider/Brush edge"]').boundingBox())!;
    const copy = (await hero.locator('[data-name="Hero content"] > p').boundingBox())!;
    const filters = (await page.locator('form[data-name="Filter bar"]').boundingBox())!;
    expect(box.height).toBeLessThanOrEqual(viewport.width < 1200 ? 600 : 660);
    expect(divider.y + divider.height).toBeCloseTo(box.y + box.height, 0);
    expect(copy.y + copy.height).toBeLessThan(divider.y);
    expect(filters.y).toBeGreaterThanOrEqual(box.y + box.height);
    if (viewport.width === 1380) {
      const firstCard = (await page.locator('.catalog-card-photo').first().boundingBox())!;
      expect(firstCard.y).toBeLessThan(viewport.height);
    }
  }
});

test('the itinerary brush reaches the bottom of the photograph at each breakpoint', async ({ page }) => {
  await page.goto('/safaris/6-days-northern-serengeti-tanzania-safari-experience');
  const hero = page.locator('.page-hero');
  const brush = hero.locator('[data-name="Divider/Brush edge"] img');
  await brush.evaluate(image => (image as HTMLImageElement).decode());
  for (const width of [390, 1199, 1396, 1440, 2160]) {
    await page.setViewportSize({ width, height: 950 });
    const bounds = (await hero.boundingBox())!;
    const edge = (await brush.boundingBox())!;
    expect(edge.y + edge.height).toBeCloseTo(bounds.y + bounds.height, 0);
    expect(edge.width).toBeCloseTo(bounds.width, 0);
  }
});

test('all three island story photographs, six facts and their icons fit at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto('/zanzibar');
  const gallery = page.locator('[data-name="Island stories"]');
  const images = gallery.locator('.island-story-photo');
  await expect(images).toHaveCount(3);
  const bounds = (await gallery.boundingBox())!;
  await expect(gallery.locator('h3')).toHaveText(['The beaches', 'Stone Town', 'Spice & flavour']);
  await expect(gallery.locator('dt')).toHaveCount(6);
  const icons = gallery.locator('dt img');
  await expect(icons).toHaveCount(6);
  for (const icon of await icons.all()) {
    await icon.scrollIntoViewIfNeeded();
    await expect.poll(() => icon.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  }
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    const box = (await image.boundingBox())!;
    expect(box.width).toBeGreaterThan(100);
    expect(box.x + box.width).toBeLessThanOrEqual(bounds.x + bounds.width + 1);
  }
});

test('the inline route map fills the tablet card and shows attribution on one line', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto(tripPath);
  const map = page.locator('.route-map');
  await map.scrollIntoViewIfNeeded();
  const attribution = map.locator('.leaflet-control-attribution');
  await expect(attribution).toBeVisible();
  const card = await page.locator('[data-name="Route map card"]').boundingBox();
  expect((await map.boundingBox())!.width).toBeGreaterThan(card!.width - 35);
  expect((await attribution.boundingBox())!.height).toBeLessThan(24);
});

test('tablet hero copy clears its CTA and mountain routes form three complete rows', async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const copy = page.locator('.home-copy > div > p');
  const textBottom = await copy.evaluate(el => {
    const range = document.createRange();
    range.selectNodeContents(el);
    return range.getBoundingClientRect().bottom;
  });
  expect((await page.locator('.home-copy').getByRole('link', { name: 'Plan Your Trip' }).boundingBox())!.y).toBeGreaterThan(textBottom);
  await page.goto('/climbing');
  const boxes = await page.locator('[data-name="Route grid"] a').evaluateAll(links => links.map(a => a.getBoundingClientRect().top));
  expect(boxes).toHaveLength(6);
  expect(boxes[0]).toBe(boxes[1]);
  expect(boxes[2]).toBe(boxes[3]);
  expect(boxes[4]).toBe(boxes[5]);
  expect(boxes[2]).toBeGreaterThan(boxes[0]);
});

test('itinerary location indicator follows anchors and manual scrolling', async ({ page }) => {
  await page.goto(tripPath);
  const tabs = page.locator('.trip-nav-tabs');
  await tabs.getByRole('link', { name: 'FAQ' }).click();
  await expect(tabs.getByRole('link', { name: 'FAQ' })).toHaveAttribute('aria-current', 'location');
  await page.locator('#included').evaluate(el => el.scrollIntoView({ behavior: 'instant' }));
  await expect(tabs.getByRole('link', { name: "What's included" })).toHaveAttribute('aria-current', 'location');
  await expect(tabs.locator('[aria-current]')).toHaveCount(1);
});

test('the climbing route finder has a full-width dark background when its brush image is unavailable', async ({ page }) => {
  await page.route('**/rectangle52-bfcb459356.svg', route => route.abort());
  await page.setViewportSize({ width: 2048, height: 1000 });
  await page.goto('/climbing#route-finder');
  const band = page.locator('#route-finder');
  for (const width of [2048, 979, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    await expect(band).toHaveCSS('background-color', 'rgb(26, 18, 11)');
    const layout = await band.evaluate(el => {
      const { left, right } = el.getBoundingClientRect();
      const content = el.querySelector('section')!.getBoundingClientRect();
      const stage = el.closest('.stage')!.getBoundingClientRect();
      const { clientWidth, scrollWidth } = document.documentElement;
      return { left, right, clientWidth, scrollWidth, contentLeft: content.left, stageLeft: stage.left };
    });
    expect(layout.left).toBeCloseTo(0, 0);
    expect(layout.right).toBeCloseTo(layout.clientWidth, 0);
    expect(layout.scrollWidth).toBe(layout.clientWidth);
    expect(layout.contentLeft).toBeCloseTo(layout.stageLeft, 0);
  }
  await band.getByRole('link', { name: /first climb/i }).click();
  await expect(page).toHaveURL('/climbing#machame');
});
