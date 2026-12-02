import { test, expect } from '@playwright/test';
import { tripPath } from '../app/site';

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
