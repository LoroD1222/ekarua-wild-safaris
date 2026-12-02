import { expect, test } from '@playwright/test';
import { plannerPath } from '../app/site';

test('planner combines experiences, edits the summary and sends one retryable inquiry', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main navigation' }).waitFor();
  await page.locator('.site-header').getByRole('link', { name: 'Plan Your Trip' }).click();
  await expect(page).toHaveURL(plannerPath);

  const next = page.getByRole('button', { name: 'Next', exact: true });
  await expect(next).toBeDisabled();
  await page.getByRole('checkbox', { name: 'Wildlife safari' }).check();
  await page.getByRole('checkbox', { name: 'Kilimanjaro trek' }).check();
  await next.click();

  await page.getByRole('radio', { name: 'As a family' }).check();
  await page.getByRole('button', { name: 'Add children' }).click();
  await next.click();
  await page.getByRole('radio', { name: 'Specific dates' }).check();
  const year = new Date().getFullYear() + 1;
  await page.getByLabel('Trip start').fill(`${year}-08-07`);
  await page.getByLabel('Trip end').fill(`${year}-08-21`);
  await page.getByRole('radio', { name: '± 2 days' }).check();
  await next.click();
  await page.getByRole('group', { name: 'Wildlife safari' }).getByRole('radio', { name: /7–9 days/ }).check();
  await page.getByRole('group', { name: 'Kilimanjaro trek' }).getByRole('radio', { name: /7 days/ }).check();
  await next.click();
  await page.getByRole('radio', { name: /Mid-range/ }).check();
  await page.getByRole('radio', { name: 'Private climb' }).check();
  await next.click();
  await page.getByRole('radio', { name: 'Not sure yet' }).check();
  await next.click();
  await page.getByLabel('Your ideas').fill('We would love some time to watch the migration.');
  await next.click();

  await expect(page.locator('dl')).toContainText('2 adults, 1 child');
  await page.getByRole('button', { name: 'Edit preferences' }).click();
  await page.getByRole('radio', { name: /Luxury/ }).check();
  await page.getByRole('button', { name: 'Return to summary' }).click();
  await expect(page.locator('dl')).toContainText('Luxury · Private climb');
  await page.getByLabel('First name').fill('Travel');
  await page.getByLabel('Last name').fill('Example');
  await page.getByLabel('Email address').fill('traveller@example.com');
  await page.getByRole('radio', { name: 'WhatsApp' }).check();
  await page.getByLabel('Phone number').fill('+255 700 000 000');

  const requests: string[] = [];
  await page.route('**/api/inquiry', async route => {
    const payload = route.request().postData() || '';
    expect(payload).toContain('Wildlife safari: 7–9 days');
    expect(payload).toContain('Luxury · Private climb');
    expect(payload).toContain('Preferred contact: WhatsApp');
    requests.push(route.request().headers()['idempotency-key']);
    await route.fulfill(requests.length === 1
      ? { status: 503, json: { message: 'Try again in a moment.' } }
      : { status: 200, json: { message: 'Your inquiry was sent.' } });
  });

  const send = page.getByRole('button', { name: 'Send my trip request' });
  await send.click();
  await expect(page.getByRole('region', { name: 'Trip planner' }).getByRole('alert')).toHaveText('Try again in a moment.');
  const fallback = await page.getByRole('link', { name: 'Share these trip details on WhatsApp' }).getAttribute('href');
  expect(new URL(fallback!).searchParams.get('text')).toContain('Luxury · Private climb');
  await send.click();
  await expect(page.getByRole('heading', { name: 'Thank you, Travel!' })).toBeVisible();
  expect(requests).toHaveLength(2);
  expect(requests[0]).toBeTruthy();
  expect(requests[0]).toBe(requests[1]);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download your trip summary' }).click();
  expect((await download).suggestedFilename()).toBe('ekarua-trip-request.txt');
});

test('the mobile planner restores a draft and keeps the card grid within the screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(plannerPath);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const next = page.getByRole('button', { name: 'Next', exact: true });
  await page.getByRole('checkbox', { name: 'Zanzibar beach' }).check();
  await next.click();
  await page.getByRole('radio', { name: 'Solo' }).check();
  await next.click();
  await page.getByRole('radio', { name: 'I’m flexible' }).check();
  await next.click();
  await page.reload();
  await expect(page.getByRole('progressbar', { name: 'Trip planner progress' })).toHaveAttribute('value', '4');
  await expect(page.getByRole('group', { name: 'Zanzibar beach' })).toBeVisible();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
  await expect(page.getByRole('radio', { name: 'I’m flexible' })).toBeChecked();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});
