import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { plannerPath } from '../app/site';

test('the planner header gives the original logo a full-width dark background', async ({ page }) => {
  const header = page.getByRole('banner');
  await page.goto(plannerPath);
  const logo = header.getByRole('img', { name: 'Ekarua Wild Safaris' });
  await expect(logo).toHaveAttribute('src', /^\/figma\/ekarua-header-logo\.webp(?:\?|$)/);
  await expect(logo).toHaveCSS('filter', 'none');
  await page.setViewportSize({ width: 1440, height: 900 });
  const slot = (await header.getByRole('link', { name: 'Ekarua Wild Safaris home' }).boundingBox())!;
  const artwork = (await logo.boundingBox())!;
  expect(slot.width).toBe(195);
  expect(slot.height).toBe(68);
  expect(artwork.width / slot.width).toBeCloseTo(1.0048, 3);
  expect((artwork.y - slot.y) / slot.height).toBeCloseTo(-0.3051, 3);

  for (const width of [390, 1188, 1380, 2160]) {
    await page.setViewportSize({ width, height: 900 });
    const background = await header.evaluate(element => {
      const outer = element.closest('.stage')!.parentElement!;
      const { left, right } = outer.getBoundingClientRect();
      const root = document.documentElement;
      return {
        fullWidth: Math.abs(left) < 1 && Math.abs(right - root.clientWidth) < 1,
        noHorizontalOverflow: root.scrollWidth === root.clientWidth,
        headerColor: getComputedStyle(outer).backgroundColor,
      };
    });
    expect(background).toEqual({ fullWidth: true, noHorizontalOverflow: true, headerColor: 'rgb(42, 29, 19)' });
  }

  await expect(header.getByRole('navigation', { name: 'Main navigation' })).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.setViewportSize({ width: 390, height: 900 });
  await header.locator('.mobile-menu > summary').click();
  await expect(header.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Safaris' })).toBeVisible();
});

test('planner accents match the primary button and budget controls honor reduced motion', async ({ page }) => {
  await page.emulateMedia({ contrast: 'no-preference', reducedMotion: 'no-preference' });
  await page.goto(plannerPath);
  const controlOrange = 'rgb(254, 142, 1)';
  const progress = page.getByRole('progressbar', { name: 'Trip planner progress' });
  const next = page.getByRole('button', { name: 'Next', exact: true });
  await expect(next).toBeDisabled();
  await next.hover();
  await expect(next).toHaveCSS('translate', 'none');
  await page.getByRole('checkbox', { name: 'Zanzibar beach' }).check();
  await next.click();
  for (const option of ['Solo', 'I’m flexible', '6–9 days', /^Budget/]) {
    await page.getByRole('radio', { name: option }).check();
    await next.click();
  }

  await expect(progress).toHaveAttribute('value', '6');
  await expect(progress).toHaveCSS('color', controlOrange);
  const budget = page.getByRole('radio', { name: 'Under $2,000' });
  const choice = budget.locator('..');
  await choice.hover();
  await expect(choice).toHaveCSS('translate', '0px -2px');
  await expect(choice).toHaveCSS('background-color', 'rgb(255, 250, 242)');
  await expect(choice).toHaveCSS('border-color', controlOrange);
  await budget.check();
  await expect(choice).toHaveCSS('border-color', controlOrange);

  const back = page.getByRole('button', { name: 'Back', exact: true });
  await back.hover();
  await expect(back).toHaveCSS('translate', '0px -2px');
  await expect(back).toHaveCSS('background-color', 'rgb(255, 246, 233)');
  await next.hover();
  await expect(next).toHaveCSS('translate', '0px -2px');
  await expect(next).toHaveCSS('background-color', controlOrange);
  await expect(next).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(next).toHaveCSS('translate', 'none');
  await back.hover();
  await expect(back).toHaveCSS('translate', 'none');
  await choice.hover();
  await expect(choice).toHaveCSS('translate', 'none');
  await expect(budget).toBeChecked();
});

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
  const trekDurations = page.getByRole('group', { name: 'Kilimanjaro trek' });
  await expect(trekDurations.locator('svg')).toHaveCount(4);
  await trekDurations.getByRole('radio', { name: /7 days/ }).check();
  await next.click();
  const stays = page.getByRole('group', { name: 'What kind of accommodation do you prefer?' });
  await expect(stays.locator('svg')).toHaveCount(4);
  await stays.getByRole('radio', { name: /Luxury/ }).check();
  const climb = page.getByRole('group', { name: 'Would you prefer a group or private climb?' });
  await expect(climb.locator('[aria-hidden="true"] > svg')).toHaveCount(3);
  await climb.getByRole('radio', { name: 'Private climb', exact: true }).check();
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
  const phoneCode = page.getByRole('combobox', { name: 'Phone country calling code' });
  await expect(phoneCode).toHaveAccessibleDescription('Kenya +254');
  await phoneCode.click();
  const phoneCodes = page.getByRole('listbox', { name: 'Country calling codes' });
  await expect(phoneCodes.getByRole('option')).toHaveCount(245);
  await expect(phoneCodes.getByRole('option', { name: 'Japan +81' })).toBeAttached();
  await expect(phoneCodes.getByRole('option', { name: 'Jamaica +1' })).toBeAttached();
  const phoneCodeBox = (await phoneCode.boundingBox())!;
  expect((await phoneCodes.boundingBox())!.y).toBeGreaterThan(phoneCodeBox.y + phoneCodeBox.height);
  await phoneCodes.getByRole('option', { name: 'Tanzania +255' }).click();
  await expect(phoneCode).toHaveAccessibleDescription('Tanzania +255');
  await page.getByLabel('Email address').fill('traveller@example.com');
  await page.getByRole('radio', { name: 'WhatsApp' }).check();
  const phone = page.getByLabel('Phone number');
  await expect(phone).toHaveJSProperty('required', true);
  await phone.fill('0700 000 000');

  const requests: string[] = [];
  await page.route('**/api/inquiry', async route => {
    const payload = route.request().postData() || '';
    const fields = await new Response(payload, {
      headers: { 'Content-Type': route.request().headers()['content-type'] },
    }).formData();
    expect(fields.get('country')).toBe('Kenya');
    expect(fields.get('phone')).toBe('+255700000000');
    expect(fields.get('interested_in')).toBe('Wildlife safari, Kilimanjaro trek');
    expect(fields.get('travel_dates')).toBe(`${year}-08-07 to ${year}-08-21 · ± 2 days`);
    expect(fields.get('travellers')).toBe('With a group · 3 adults, 1 child');
    expect(payload).toMatch(/name="name"\r?\n\r?\nTravel\r?\n/);
    expect(payload).toMatch(/name="source"\r?\n\r?\nplanner\r?\n/);
    expect(payload).toContain('Wildlife safari: 7–9 days');
    expect(payload).toContain('Luxury · Private climb');
    expect(payload).toContain('With a group · 3 adults, 1 child');
    expect(payload).toContain('Budget: Under $2,000 per person');
    expect(payload).toContain('Country of residence: Kenya');
    expect(payload).toContain('Preferred contact: WhatsApp');
    expect(payload).toContain('Phone: +255700000000');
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
  await phoneCode.click();
  await phoneCodes.getByRole('option', { name: 'United Kingdom +44' }).click();
  await phone.fill('+255 700 000 000');
  await phone.blur();
  await expect(phoneCode).toHaveAccessibleDescription('Tanzania +255');
  await expect(phone).toHaveValue('700000000');
  await send.click();
  await expect(page.getByRole('heading', { name: 'Thank you, Travel!' })).toBeVisible();
  await expect(page.locator('dl')).toContainText('3 adults, 1 child');
  expect(requests).toHaveLength(2);
  expect(requests[0]).toBeTruthy();
  expect(requests[0]).toBe(requests[1]);
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download your trip summary PDF' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('ekarua-trip-summary.pdf');
  const path = test.info().outputPath('ekarua-trip-summary.pdf');
  await file.saveAs(path);
  const pdf = await readFile(path, 'latin1');
  expect(pdf).toMatch(/^%PDF-/);
  expect(pdf).toContain('/Subtype /Image');
});

test('the mobile planner restores a draft and keeps the card grid within the screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(plannerPath);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const next = page.getByRole('button', { name: 'Next', exact: true });
  const chat = page.getByRole('link', { name: /Chat with us on WhatsApp.*Ekarua/ });
  await expect(chat).toBeVisible();
  const nextBox = (await next.boundingBox())!;
  expect(nextBox.x + nextBox.width).toBeLessThan((await chat.boundingBox())!.x);
  await page.getByRole('checkbox', { name: 'Zanzibar beach' }).check();
  await next.click();
  await page.getByRole('radio', { name: 'Solo' }).check();
  await next.click();
  await page.getByRole('radio', { name: 'I’m flexible' }).check();
  await next.click();
  await page.reload();
  await expect(page.getByRole('progressbar', { name: 'Trip planner progress' })).toHaveAttribute('value', '4');
  const beachDurations = page.getByRole('group', { name: 'Zanzibar beach' });
  await expect(beachDurations).toBeVisible();
  await expect(beachDurations.locator('svg')).toHaveCount(3);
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
  await expect(page.getByLabel('Phone number (optional)')).toHaveJSProperty('required', false);
  await page.getByLabel('Country of residence').selectOption('AU');
  const phoneCode = page.getByRole('combobox', { name: 'Phone country calling code' });
  await expect(phoneCode).toHaveAccessibleDescription('Australia +61');
  await phoneCode.press('ArrowDown');
  const phoneCodes = page.getByRole('listbox', { name: 'Country calling codes' });
  await expect(phoneCodes).toBeInViewport({ ratio: 1 });
  const phoneCodeBox = (await phoneCode.boundingBox())!;
  const phoneCodesBox = (await phoneCodes.boundingBox())!;
  expect(phoneCodesBox.y).toBeGreaterThan(phoneCodeBox.y + phoneCodeBox.height);
  expect(phoneCodesBox.y + phoneCodesBox.height).toBeLessThanOrEqual(845);
  await phoneCode.press('End');
  await phoneCode.press('Escape');
  await expect(phoneCodes).not.toBeVisible();
  await expect(phoneCode).toHaveAccessibleDescription('Australia +61');
  await phoneCode.press('ArrowDown');
  await phoneCode.press('I');
  await phoneCode.press('n');
  await phoneCode.press('Enter');
  await expect(phoneCode).toHaveAccessibleDescription('India +91');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  const sendBox = (await page.getByRole('button', { name: 'Send my trip request' }).boundingBox())!;
  const backBox = (await page.getByRole('button', { name: 'Back', exact: true }).boundingBox())!;
  expect(backBox.y).toBe(sendBox.y);
  expect(sendBox.x + sendBox.width).toBeLessThan((await chat.boundingBox())!.x);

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
