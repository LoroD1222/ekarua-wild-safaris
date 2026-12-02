import { expect, test } from '@playwright/test';
import { plannerPath } from '../app/site';

test('planner combines experiences and sends a retryable inquiry with country and contact details', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('navigation', { name: 'Main navigation' }).waitFor();
  await page.locator('.site-header').getByRole('link', { name: 'Plan Your Trip' }).click();
  await expect(page).toHaveURL(plannerPath);

  const next = page.getByRole('button', { name: 'Next', exact: true });
  await expect(next).toBeDisabled();
  await page.getByRole('checkbox', { name: 'Wildlife safari' }).check();
  await page.getByRole('checkbox', { name: 'Kilimanjaro trek' }).check();
  await next.click();

  const group = page.getByRole('radio', { name: 'With a group' });
  await expect(group.locator('..').locator('img')).toHaveAttribute('src', /photo1-92f6220992/);
  await group.check();
  await page.getByRole('button', { name: 'Add adults' }).click();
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
  const stays = page.getByRole('group', { name: 'What kind of accommodation do you prefer?' });
  await expect(stays.locator('svg')).toHaveCount(4);
  await stays.getByRole('radio', { name: /Luxury/ }).check();
  await page.getByRole('radio', { name: 'Private climb' }).check();
  await next.click();
  await page.getByRole('radio', { name: 'Under $2,000' }).check();
  await next.click();
  await page.getByLabel('Your ideas').fill('We would love some time to watch the migration.');
  await next.click();

  await expect(page.getByRole('heading', { name: 'How can we reach you?' })).toBeVisible();
  await expect(page.locator('form dl')).toHaveCount(0);
  await expect(page.getByLabel('Last name')).toHaveCount(0);
  await expect(page.getByRole('radio', { name: 'Phone call' })).toHaveCount(0);
  await page.getByLabel('First name').fill('Travel');
  const country = page.getByLabel('Country of residence');
  await expect(country).toHaveJSProperty('required', true);
  await expect(country.locator('option[value="KE"]')).toHaveText('Kenya 🇰🇪');
  await country.selectOption('KE');
  await page.getByLabel('Email address').fill('traveller@example.com');
  await page.getByRole('radio', { name: 'WhatsApp' }).check();
  await page.getByLabel('Phone number').fill('+255 700 000 000');

  const requests: string[] = [];
  await page.route('**/api/inquiry', async route => {
    const payload = route.request().postData() || '';
    expect(payload).toMatch(/name="name"\r?\n\r?\nTravel\r?\n/);
    expect(payload).toMatch(/name="source"\r?\n\r?\nplanner\r?\n/);
    expect(payload).toContain('Wildlife safari: 7–9 days');
    expect(payload).toContain('Luxury · Private climb');
    expect(payload).toContain('With a group · 3 adults, 1 child');
    expect(payload).toContain('Budget: Under $2,000 per person');
    expect(payload).toContain('Country of residence: Kenya');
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
  await expect(page.locator('dl')).toContainText('3 adults, 1 child');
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
  await next.click();
  await page.getByRole('radio', { name: /6–9 days/ }).check();
  await next.click();
  await page.getByRole('radio', { name: /^Budget/ }).check();
  await next.click();
  await page.getByRole('radio', { name: 'Under $2,000' }).check();
  await next.click();
  await next.click();
  await expect(page.getByLabel('Country of residence')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);

  await page.evaluate(() => {
    const key = 'ekarua-trip-planner-v1';
    const draft = JSON.parse(sessionStorage.getItem(key)!);
    draft.values.budget = 'Under $2,500';
    sessionStorage.setItem(key, JSON.stringify(draft));
  });
  await page.reload();
  await expect(page.getByRole('progressbar', { name: 'Trip planner progress' })).toHaveAttribute('value', '6');
  await expect(next).toBeDisabled();
  await page.getByRole('radio', { name: 'Under $2,000' }).check();
  await expect(next).toBeEnabled();
});
