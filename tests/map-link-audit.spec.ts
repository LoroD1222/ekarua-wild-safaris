import { test, expect, type Locator } from '@playwright/test';
import fs from 'node:fs/promises';
import { tripPath } from '../app/site';
import { itineraryVisits } from '../components/itinerary-route';
import { itineraries, tripStops, tripUrl } from '../content/itineraries';

const itineraryStops = tripStops(itineraries.find(trip => tripUrl(trip) === tripPath)!);

for (const method of ['mouse', 'touch', 'keyboard'] as const) {
  test.describe(method, () => {
    test.use({
      hasTouch: method === 'touch',
      reducedMotion: 'reduce',
      viewport: method === 'touch' ? { width: 375, height: 812 } : { width: 1440, height: 900 },
    });

    test('each selected stop link reveals its itinerary day in both map views', async ({ page }) => {
      test.setTimeout(150_000);
      await page.goto(tripPath);
      const inlineMap = page.locator('.route-map');
      const dialog = page.locator('.route-map-dialog');
      const results = [];

      async function activate(control: Locator) {
        if (method === 'touch') await control.tap();
        else if (method === 'keyboard') {
          await control.focus();
          await control.press('Enter');
        } else await control.click();
      }

      for (const expanded of [false, true]) {
        const stops = expanded ? itineraryVisits(itineraryStops) : itineraryStops;
        for (const [index, stop] of stops.entries()) {
          for (const day of stop.days) {
            const details = page.locator('#trip-day-' + day);
            if (await details.getAttribute('open') !== null) await activate(details.locator('summary'));
            await inlineMap.scrollIntoViewIfNeeded();
            await expect(inlineMap.locator('.route-map-canvas')).toHaveAttribute('data-ready', 'true');

            if (expanded) await activate(inlineMap.getByRole('button', { name: 'Expand map' }));
            const map = expanded ? dialog : inlineMap;
            await activate(map.getByRole('button', { name: 'Fit route' }));
            const marker = map.getByRole('button', { name: new RegExp('^' + (index + 1) + '\\. ') });
            await activate(marker);
            const panel = expanded ? dialog.getByRole('region', { name: 'Selected destination' }) : page.getByRole('region', { name: 'Selected route stop' });
            const link = panel.getByRole('link', { name: expanded ? `View itinerary day ${day}` : `View day ${day}`, exact: true });
            await expect(link).toHaveAttribute('href', '#trip-day-' + day);
            await activate(link);
            await expect(page).toHaveURL(new RegExp('#trip-day-' + day + '$'));
            await expect(details).toHaveAttribute('open', '');
            if (expanded) {
              await expect(dialog).not.toBeVisible();
              await expect(details.locator('summary')).toBeFocused();
            }
            results.push({ stop: stop.name, day, expanded, method, result: 'pass' });
          }
        }
      }
      const output = process.env.MAP_ACTION_OUTPUT || 'reports/color-interaction-audit/evidence/map-actions';
      await fs.mkdir(output, { recursive: true });
      await fs.writeFile(output + '/' + method + '.json', JSON.stringify(results));
    });
  });
}
