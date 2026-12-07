import { test, expect } from '@playwright/test';
import { tripPath } from '../app/site';

test('Romantic Safari inclusions fill the card and exclusions wrap at each width', async ({ page }) => {
  await page.goto('/safaris/7-days-romantic-safari-and-beach-escape#included');
  await page.evaluate(() => document.fonts.ready);

  const included = page.locator('#included [data-name="Included"]');
  const list = included.getByRole('list');
  const excluded = page.locator('#included [data-name="Not included"]');
  await expect(list.getByText('Domestic flights from Arusha to Zanzibar.')).toBeVisible();
  await expect(excluded.getByText('Optional activities (e.g., hot air balloon rides, cultural visits).')).toBeVisible();

  for (const [width, columns] of [[1920, 2], [1440, 2], [1024, 1], [921, 2], [390, 1]]) {
    await page.setViewportSize({ width, height: 960 });
    const layout = await list.evaluate(element => {
      const card = element.parentElement!;
      const { paddingLeft, paddingRight } = getComputedStyle(card);
      return {
        listWidth: element.getBoundingClientRect().width,
        contentWidth: card.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight),
        columns: getComputedStyle(element).gridTemplateColumns.split(' ').length,
      };
    });
    expect(Math.abs(layout.listWidth - layout.contentWidth), `inclusions width at ${width}px`).toBeLessThan(1);
    expect(layout.columns, `inclusion columns at ${width}px`).toBe(columns);

    const includedBox = (await included.boundingBox())!;
    const excludedBox = (await excluded.boundingBox())!;
    if (width < 1024) {
      expect(excludedBox.y).toBeGreaterThan(includedBox.y + includedBox.height);
      expect(excludedBox.width).toBeCloseTo(includedBox.width, 0);
    } else {
      expect(excludedBox.x).toBeGreaterThan(includedBox.x + includedBox.width);
    }

    const overflowing = await excluded.locator(':scope > div > p').evaluateAll(items => items.filter(item => {
      const box = item.getBoundingClientRect();
      const text = document.createRange();
      text.selectNodeContents(item);
      return [...text.getClientRects()].some(line => line.left < box.left - 1 || line.right > box.right + 1);
    }).map(item => item.textContent));
    expect(overflowing, `exclusions at ${width}px`).toEqual([]);
  }
});

for (const width of [320, 375, 768, 909, 1021, 1440]) {
  test(`all seven itinerary days and lower-page cards fit at ${width}px`, async ({ page }) => {
    await page.setViewportSize({width, height: 969});
    await page.emulateMedia({reducedMotion: 'reduce'});
    await page.goto(tripPath);
    await page.evaluate(() => document.fonts.ready);
    const days = page.locator('#trip-timeline details');
    await expect(days).toHaveCount(7);
    const photoSources = new Set(await page.locator('.page-hero > div:first-child img, #overview button.photo-trigger img').evaluateAll(images =>
      images.map(image => new URL((image as HTMLImageElement).src).searchParams.get('url'))));
    for (const [index, day] of (await days.all()).entries()) {
      const summary = day.locator('summary');
      if (await day.getAttribute('open') !== null) await summary.click();
      await summary.focus();
      await page.keyboard.press('Enter');
      await expect(day).toHaveAttribute('open', '');
      const content = day.locator('.day-content');
      await expect(content).not.toContainText('Ask for the detailed plan');
      await expect(content.locator('img[alt]:not([alt=""])').first()).toBeVisible();
      for (const photo of await content.locator('img[alt]:not([alt=""])').all()) {
        const src = await photo.evaluate(image => new URL((image as HTMLImageElement).src).searchParams.get('url'));
        expect(src).toBeTruthy();
        expect(photoSources.has(src)).toBe(false);
        photoSources.add(src);
        await photo.scrollIntoViewIfNeeded();
        await photo.evaluate(image => (image as HTMLImageElement).decode());
        expect((await photo.boundingBox())!.height).toBeGreaterThan(105);
      }
      if (index < 6) await expect(content).toContainText(`Night ${index + 1} · Accommodation`);
      // Every header icon and the full meal group must be inside the summary.
      const box = (await summary.boundingBox())!;
      for (const icon of await summary.locator('img,.meal-badges,span[aria-hidden="true"]:last-child').all()) {
        const ib = (await icon.boundingBox())!;
        expect(ib.x).toBeGreaterThanOrEqual(box.x - 1);
        expect(ib.x + ib.width).toBeLessThanOrEqual(box.x + box.width + 1);
      }
      await summary.click();
      await expect(content).toBeHidden();
    }
    const ratings = page.locator('#guest-reviews [data-name="Ratings"] a');
    await expect(ratings).toHaveCount(3);
    for (const group of [ratings, page.locator('#guest-reviews [data-name="Review cards"] > div'), page.locator('#related-itineraries [data-name="Row"] > a')]) {
      const boxes = await Promise.all((await group.all()).map(card => card.boundingBox()));
      for (const box of boxes) {
        expect(box!.x).toBeGreaterThanOrEqual(0);
        expect(box!.x + box!.width).toBeLessThanOrEqual(width + 1);
        expect(Math.abs(box!.width - boxes[0]!.width)).toBeLessThan(width < 1200 ? 2 : 70);
      }
    }
    if (width === 909) {
      const badges = await Promise.all((await ratings.all()).map(badge => badge.boundingBox()));
      expect(Math.abs(badges[0]!.y - badges[2]!.y)).toBeLessThan(1);
      expect((await page.locator('#related-itineraries [data-name="Row"] > a').first().boundingBox())!.width).toBeGreaterThan(width * .8);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });
}
