import { itineraries, tripUrl } from '../content/itineraries';
import { chromium, test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { pages, tripPath } from '../app/site';

const navigationLabels = ['Home', 'Safaris', 'Zanzibar', 'Kilimanjaro', 'Destinations', 'Reviews', 'About', 'Contact'];

for (const { path } of pages) {
  test(`route ${path} renders its content and assets`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('response', response => {
      if (response.status() >= 400 && ['image', 'stylesheet', 'font', 'script'].includes(response.request().resourceType())) errors.push(`${response.status()} ${response.url()}`);
    });
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');
    await page.evaluate(async () => {
      [...document.images].forEach(image => image.loading = 'eager');
      await Promise.all([...document.images].map(image => image.decode().catch(() => {})));
    });
    expect(await page.locator('img').evaluateAll(images => images.filter(image => !(image as HTMLImageElement).naturalWidth).length)).toBe(0);
    await expect(page.locator('[data-missing-asset]')).toHaveCount(0);
    await expect(page.getByText(/^(Photo credits|Image attributions)$/i)).toHaveCount(0);
    expect(errors).toEqual([]);
  });
}

test('Popular Safaris shows distinct trips per category and scrolls on mobile', async ({ page, request }) => {
  await page.setViewportSize({ width: 1302, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const popular = page.locator('#popular');
  const viewport = popular.locator('.carousel-viewport');
  const cards = viewport.locator('[data-name^="Card/Trip"]:visible');
  const next = popular.getByRole('button', { name: 'Next slide' });
  await expect(popular.locator('[data-name="Tabs"] button')).toHaveText([
    'All trips', 'Family safari', 'Honeymoon safari', 'Great Migration', 'Zanzibar',
  ]);
  const allTrips = await cards.evaluateAll(links => links.map(link => link.getAttribute('href')!));
  expect(allTrips.length).toBeGreaterThan(3);
  expect(new Set(allTrips).size).toBe(allTrips.length);
  await next.click();
  await expect.poll(() => viewport.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);

  const expectedTrips = {
    'Family safari': ['10-days-tanzania-luxury-family-safari'],
    'Honeymoon safari': ['7-days-private-luxury-tanzania-premier-parks', '12-days-northern-tanzania-safari-and-zanzibar'],
    'Great Migration': ['7-days-private-northern-serengeti-migration-safari', '3-days-ndutu-wildebeest-calving-safari', '5-days-private-great-migration-and-ngorongoro-safari'],
    Zanzibar: ['12-days-northern-tanzania-safari-and-zanzibar', '11-days-zanzibar-and-southern-national-parks', '4-days-beach-to-bush-luxury-fly-in-safari'],
  };
  for (const [category, slugs] of Object.entries(expectedTrips)) {
    const published = slugs.map(slug => '/safaris/' + slug).filter(href => allTrips.includes(href));
    expect(published.length, category).toBeGreaterThan(0);
    await popular.getByRole('button', { name: category, exact: true }).click();
    await expect.poll(() => viewport.evaluate(el => el.scrollLeft)).toBe(0);
    const hrefs = await cards.evaluateAll(links => links.map(link => link.getAttribute('href')!));
    expect(hrefs).toEqual(expect.arrayContaining(published));
    expect(new Set(hrefs).size).toBe(hrefs.length);
    const canScroll = await viewport.evaluate(el => el.scrollWidth > el.clientWidth + 2);
    if (canScroll) await expect(next).toBeEnabled();
    else await expect(next).toBeDisabled();
    for (const href of hrefs) {
      expect(href).toMatch(/^\/safaris\//);
      expect((await request.get(href)).ok(), href).toBe(true);
    }
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await expect(next).toBeEnabled();
  await next.click();
  await expect.poll(() => viewport.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await popular.getByRole('button', { name: 'All trips', exact: true }).click();
  await expect(cards).toHaveCount(allTrips.length);
  await expect.poll(() => viewport.evaluate(el => el.scrollLeft)).toBe(0);
});

test('the View all safaris button stays fully visible when hovered', async ({ page }) => {
  await page.setViewportSize({ width: 979, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/#view-all-safaris');
  const button = page.locator('#view-all-safaris').getByRole('link', { name: 'View all safaris', exact: true });
  await button.hover();
  await expect(button).toHaveCSS('translate', '0px -2px');
  expect(await button.evaluate(el => {
    const bounds = el.getBoundingClientRect();
    const center = bounds.left + bounds.width / 2;
    return [bounds.top + 0.75, bounds.bottom - 0.75].every(y => el.contains(document.elementFromPoint(center, y)));
  })).toBe(true);
});

test('the desktop homepage hero fits above the experiences and keeps its CTA labels white', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const hero = page.locator('.home-hero');
  const heroHeight = (await hero.boundingBox())!.height;
  expect(heroHeight).toBeCloseTo(824, 0);
  await expect(hero.locator('.home-hero-media')).toBeInViewport({ ratio: 1 });
  await expect.poll(() => hero.locator('.home-hero-poster').evaluate((image: HTMLImageElement) => image.currentSrc)).toContain('ekarua-home-safari-vehicle.webp');
  await expect(page.locator('#community + .home-reviews-band')).toHaveCount(1);
  await expect(hero.locator('.home-hero-primary')).toBeInViewport({ ratio: 1 });
  await expect(hero.locator('.desktop-nav')).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.11)');
  await expect(hero.locator('.desktop-nav')).toHaveCSS('backdrop-filter', 'blur(8px)');

  const primary = hero.locator('.home-hero-primary');
  const label = primary.locator('.home-hero-label');
  const experiences = page.locator('#experiences [data-name^="Button/"]');
  const headlineOrange = await hero.locator('.home-hero-accent').evaluate(el => getComputedStyle(el).color);
  expect(headlineOrange).toBe('rgb(254, 142, 1)');
  const community = page.locator('#community').getByRole('link', { name: 'Explore our community work' });
  for (const button of [hero.locator('.site-plan'), primary, experiences, community]) {
    await expect(button).toHaveCSS('background-color', headlineOrange);
  }
  await expect(community).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(hero.locator('.site-plan')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(experiences.locator('p')).toHaveCSS('color', 'rgb(255, 255, 255)');
  await primary.focus();
  await expect(primary).toHaveCSS('outline-style', 'solid');
  await expect(label).toHaveCSS('color', 'rgb(255, 255, 255)');
  await primary.hover();
  await expect(primary).toHaveCSS('background-color', headlineOrange);
  await expect(primary).toHaveCSS('filter', 'none');
  await expect(label).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(label).toHaveCSS('text-shadow', 'none');
  await expect(label).toHaveCSS('-webkit-text-stroke-width', '0px');
});

test('a narrow preview pane shows the safari photo and Community photos', async ({ page }) => {
  await page.setViewportSize({ width: 1188, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');

  const poster = page.locator('.home-hero-poster');
  await expect.poll(() => poster.evaluate((image: HTMLImageElement) => image.currentSrc)).toContain('ekarua-home-safari-vehicle.webp');
  await expect(page.locator('#community').getByRole('img')).toHaveCount(3);
  await expect(page.locator('#community + .home-reviews-band')).toHaveCount(1);
});

test('climbing goes directly from the seasons to the contact section', async ({ page }) => {
  await page.goto('/climbing#kilimanjaro-routes');
  await expect(page.locator('#booking-process')).toHaveCount(0);
  const routes = page.locator('#kilimanjaro-routes');
  await expect(routes.getByRole('link', { name: /View route/i })).toHaveCount(6);
  await expect(routes.getByText('Photo credits', { exact: true })).toHaveCount(0);
  const contact = page.locator('[data-name="Section/Best time to climb"] + #contact');
  await expect(contact.getByRole('link', { name: /Web form/ })).toHaveAttribute('href', '/plan-your-trip');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(contact).toBeVisible();
});

test('the team photo has room between its overlays on phones', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('/#contact');
  await page.evaluate(() => document.fonts.ready);

  const photo = page.locator('#contact [data-name="Photo side"]');
  for (const width of [320, 390, 516]) {
    await page.setViewportSize({ width, height: 844 });
    const visibleHeight = await photo.evaluate(element => {
      const badge = element.querySelector('[data-name="Badge/Online"]')!;
      const details = element.querySelector('[data-name="Bottom card"]')!;
      return details.getBoundingClientRect().top - badge.getBoundingClientRect().bottom;
    });
    expect(visibleHeight, `visible photo height at ${width}px`).toBeGreaterThanOrEqual(160);
  }
});

test('destination labels and the primary button are readable on desktop and mobile', async ({ page }) => {
  await page.goto('/#destinations');
  const destinations = page.locator('#destinations');
  const labels = destinations.locator('[data-name^="Card/Destination"] > [data-name="Title"] > p');
  await expect(labels).toHaveCount(6);
  const explore = destinations.getByRole('link', { name: 'Explore destinations' });
  for (const width of [1440, 1274, 390]) {
    await page.setViewportSize({ width, height: 1065 });
    const bounds = (await destinations.boundingBox())!;
    expect(bounds.x).toBeGreaterThanOrEqual(0);
    expect(bounds.x + bounds.width).toBeLessThanOrEqual(width);
    for (const contrast of ['no-preference', 'more'] as const) {
      await page.emulateMedia({ contrast, reducedMotion: 'reduce' });
      const buttonOrange = contrast === 'more' ? 'rgb(175, 80, 0)' : 'rgb(254, 142, 1)';
      await expect(explore).toHaveCSS('background-color', buttonOrange);
      await expect(explore.locator('p')).toHaveCSS('color', 'rgb(255, 255, 255)');
      for (const label of await labels.all()) await expect(label).toHaveCSS('color', 'rgb(254, 142, 1)');
    }
  }
});

test('homepage reviews show credited safari photos and destination hover uses the intended colors', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference', contrast: 'no-preference' });
  await page.setViewportSize({ width: 1304, height: 1065 });
  await page.goto('/');
  const reviews = page.locator('#guest-reviews');
  const initial = reviews.locator('[data-name="Guest"] [class~="bg-[#fe8e01]"]').first();
  await expect(initial).toHaveCSS('background-color', 'rgb(254, 142, 1)');
  const destination = page.getByRole('link', { name: /Africa's highest peak Kilimanjaro/ });
  await destination.hover();
  await expect(destination.locator('.destination-photo')).toHaveCSS('scale', '1.055');
  expect(await destination.evaluate(el => getComputedStyle(el, '::after').content)).toBe('none');

  await expect(reviews.getByRole('link', { name: 'Tripadvisor', exact: true })).toHaveAttribute('href', /tripadvisor.*d34311058/);
  await expect(reviews.getByRole('link', { name: 'Read review on Tripadvisor' })).toHaveCount(3);
  const cards = reviews.locator('[data-name^="Card/Review"]');
  await expect(cards).toHaveCount(3);
  const partialStar = reviews.locator('[data-name="Badge/Tripadvisor"] [data-name="Star 80%"]');
  for (const width of [1304, 979, 390]) {
    await page.setViewportSize({ width, height: 1065 });
    expect(await partialStar.evaluate(el => {
      const box = el.getBoundingClientRect();
      return Array.from(el.querySelectorAll('img')).every(image => {
        const imageBox = image.getBoundingClientRect();
        return imageBox.width === box.width && imageBox.height === box.height;
      });
    })).toBe(true);
    await expect(partialStar.locator(':scope > div:last-child')).toHaveCSS('clip-path', 'inset(0px 20% 0px 0px)');
    for (const card of await cards.all()) {
      const strip = card.locator('[data-name="Safari photos"]');
      await strip.scrollIntoViewIfNeeded();
      const photos = strip.getByRole('img');
      await expect(photos).toHaveCount(2);
      for (const photo of await photos.all()) {
        await expect(photo).toBeVisible();
        await expect.poll(() => photo.evaluate(el => (el as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
      }
      const stripBox = (await strip.boundingBox())!;
      const guestBox = (await card.locator('[data-name="Guest"]').boundingBox())!;
      expect(stripBox.y + stripBox.height).toBeLessThan(guestBox.y);
      expect((await photos.nth(0).boundingBox())!.y).toBeCloseTo((await photos.nth(1).boundingBox())!.y, 0);
    }
  }
});

test('home navigation has no text shadow and destination titles can render descenders', async ({ page }) => {
  await page.setViewportSize({ width: 1274, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  for (const label of await nav.getByRole('link').all()) {
    await expect(label).toHaveCSS('text-shadow', 'none');
  }
  const safaris = nav.getByRole('link', { name: 'Safaris', exact: true });
  await safaris.hover();
  await expect(safaris).toHaveCSS('text-shadow', 'none');

  const titles = page.locator('#destinations [data-name^="Card/Destination"] [data-name="Title"]');
  await expect(titles).toHaveCount(6);
  for (const width of [1274, 768, 390, 320]) {
    await page.setViewportSize({ width, height: 1065 });
    for (const title of await titles.all()) {
      await expect(title).toHaveCSS('overflow', 'visible');
    }
  }
});

test('both dark sections fit the usable width without horizontal scrolling', async ({ baseURL }) => {
  const browser = await chromium.launch({ ignoreDefaultArgs: ['--hide-scrollbars'] });
  try {
    const page = await browser.newPage({ baseURL, reducedMotion: 'reduce' });
    await page.goto('/');

    for (const width of [390, 1199, 1274, 1439, 1440, 1920, 2160, 2560]) {
      await page.setViewportSize({ width, height: 1065 });
      const layout = await page.evaluate(() => {
        const viewport = document.documentElement;
        const bands = Array.from(document.querySelectorAll('.home-about-band, .home-reviews-band, #guest-reviews'), el => {
          const { left, right } = el.getBoundingClientRect();
          return { left, right };
        });
        return { width: viewport.clientWidth, scrollWidth: viewport.scrollWidth, bands };
      });
      expect(layout.scrollWidth, `page overflow at ${width}px`).toBe(layout.width);
      expect(layout.bands).toHaveLength(3);
      for (const band of layout.bands) {
        expect(band.left, `left edge at ${width}px`).toBeCloseTo(0, 0);
        expect(band.right, `right edge at ${width}px`).toBeCloseTo(layout.width, 0);
      }
    }
  } finally {
    await browser.close();
  }
});

test('the footer trip and call buttons stay fully visible on hover', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/about');
  const strip = page.locator('.site-footer [data-name="CTA strip"]');

  for (const width of [1188, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    for (const name of ['Plan your trip', '+255 741 431 612']) {
      const button = strip.getByRole('link', { name, exact: true });
      await button.hover();
      await expect(button).toHaveCSS('translate', '0px -2px');
      expect(await button.evaluate(el => {
        const bounds = el.getBoundingClientRect();
        const center = bounds.left + bounds.width / 2;
        return el.contains(document.elementFromPoint(center, bounds.top + 0.75));
      })).toBe(true);
    }
  }
});

test('the shared footer shows the whole illustration at its original proportions', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const [path, width] of [['/plan-your-trip', 390], ['/', 1274], ['/', 2160]] as const) {
    await page.setViewportSize({ width, height: 1065 });
    await page.goto(path);
    const art = page.locator('.site-footer [data-name^="safari-footer"] img');
    await art.scrollIntoViewIfNeeded();
    const dimensions = await art.evaluate(async (image: HTMLImageElement) => {
      await image.decode();
      const { width, height } = image.getBoundingClientRect();
      return { width, height, naturalWidth: image.naturalWidth, naturalHeight: image.naturalHeight };
    });
    expect(dimensions.naturalWidth).toBe(2172);
    expect(dimensions.naturalHeight).toBe(574);
    expect(dimensions.height).toBeCloseTo(dimensions.width * 574 / 2172, 0);
  }
});

test('the mobile hero video loops and respects reduced motion and desktop layouts', async ({ page }) => {
  await page.setViewportSize({ width: 537, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');

  const media = page.locator('.home-hero-media');
  const video = media.locator('video');
  await expect(video).toHaveJSProperty('paused', false);
  await expect(video).toHaveAttribute('data-has-frame', 'true');
  await expect(media.locator('button')).toHaveCount(0);
  await expect(video).toHaveJSProperty('loop', true);
  await expect(video).toHaveJSProperty('muted', true);
  await expect(video).toHaveJSProperty('playsInline', true);

  // Let the browser cross the end of the clip and start the next pass itself.
  const duration = await video.evaluate((clip: HTMLVideoElement) => {
    clip.currentTime = clip.duration - 1;
    return clip.duration;
  });
  await expect.poll(() => video.evaluate((clip: HTMLVideoElement) => clip.currentTime))
    .toBeLessThan(duration / 2);
  await expect(video).toHaveJSProperty('paused', false);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(video).toHaveCount(0);
  await expect(media.locator('.home-hero-poster')).toBeVisible();
  await page.setViewportSize({ width: 1307, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(video).toHaveCount(0);
  await expect(media.locator('.home-hero-poster')).toBeVisible();
});

test('desktop pages share the same menu labels, destinations and layout', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  const items = nav.getByRole('link');
  let homeBounds: number[][] | undefined;

  for (const { path } of pages) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);
    await expect(items).toHaveText(navigationLabels);
    expect(await items.evaluateAll(anchors => anchors.map(a => a.getAttribute('href'))))
      .toEqual(['/', '/safaris', '/zanzibar', '/climbing', '/#destinations', '/reviews', '/about', '/#contact']);
    const bounds = await items.evaluateAll(nodes => nodes.map(node => {
      const { x, y, width, height } = node.getBoundingClientRect();
      return [x, y, width, height].map(Math.round);
    }));
    homeBounds ??= bounds;
    expect(bounds, path).toEqual(homeBounds);
  }
});

test('the full desktop menu fits between the logo and trip planner', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const header = page.locator('.site-header');
  const nav = header.getByRole('navigation', { name: 'Main navigation' });
  for (const width of [1200, 1280, 1440, 1920, 2160]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(nav.getByRole('link')).toHaveText(navigationLabels);
    const logo = (await header.locator('.site-logo').boundingBox())!;
    const menu = (await nav.boundingBox())!;
    const planner = (await header.locator('.site-plan').boundingBox())!;
    expect(logo.x + logo.width).toBeLessThan(menu.x);
    expect(menu.x + menu.width).toBeLessThan(planner.x);
    expect(planner.x + planner.width).toBeLessThanOrEqual(width);
    const links = await nav.getByRole('link').all();
    for (const link of links) {
      await expect(link).toBeInViewport({ ratio: 1 });
      await link.click({ trial: true });
    }
  }
});

test('desktop header links, itinerary navigation and accordion', async ({ page }) => {
  await page.setViewportSize({ width: 1210, height: 1065 });
  await page.goto('/');
  await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');
  const nav = page.getByRole('navigation', { name: 'Main navigation' });
  await expect(page.locator('.site-logo img')).toHaveAttribute('src', /^\/figma\/ekarua-header-logo\.webp(?:\?|$)/);
  await expect(nav.getByRole('link')).toHaveText(navigationLabels);
  for (const [label, path] of [['Kilimanjaro', '/climbing'], ['About', '/about'], ['Safaris', '/safaris']]) {
    const link = nav.getByRole('link', { name: label, exact: true });
    await link.press('Enter');
    await expect(page).toHaveURL(path, { timeout: 20_000 });
    await expect(link).toHaveAttribute('aria-current', 'page');
  }
  await page.getByRole('button', { name: 'Great Migration', exact: true }).click();
  await page.getByRole('link', { name: /Private Northern Serengeti Migration Safari/ }).first().click();
  await expect(page).toHaveURL(tripPath);
  await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');
  await page.getByRole('navigation', { name: 'Itinerary sections' }).getByText('Itinerary', { exact: true }).click();
  await expect(page).toHaveURL(tripPath + '#itinerary');
  await expect(page.locator('details.trip-day[open]')).toHaveCount(7);
  await page.getByRole('button', { name: 'Collapse all days' }).click();
  await expect(page.locator('details.trip-day[open]')).toHaveCount(0);
  await page.getByRole('button', { name: 'Expand all days' }).click();
  await expect(page.locator('details.trip-day[open]')).toHaveCount(7);
});

test('mobile navigation, FAQ and inquiry feedback', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await page.locator('.mobile-menu summary').first().click();
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
  await expect(nav.getByRole('link')).toHaveText([...navigationLabels, 'Plan Your Trip']);
  await expect(nav.getByRole('link', { name: 'About', exact: true })).toHaveAttribute('href', '/about');
  await nav.getByText('Reviews').click();
  await expect(page).toHaveURL('/reviews');
  await page.goto('/#faq');
  const faq = page.locator('.faq-item').first();
  await faq.locator('summary').click();
  await expect(faq).not.toHaveAttribute('open', '');
  await page.goto('/?trip=Tanzania#inquiry');
  const dialog = page.getByRole('dialog');
  await expect(dialog.locator('form')).toHaveAttribute('method', 'post');
  await expect(dialog.locator('form')).toHaveAttribute('action', '/api/inquiry');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByLabel('Tell us about your trip')).toHaveValue(/Tanzania/);
  await dialog.getByLabel('Your name').fill('Test Traveler');
  await dialog.getByLabel('Email').fill('bad address');
  await dialog.getByRole('button', { name: 'Send inquiry' }).click();
  expect(await dialog.getByLabel('Email').evaluate(input => (input as HTMLInputElement).validity.typeMismatch)).toBe(true);
  await dialog.getByLabel('Email').fill('test@example.com');
  await page.route('**/api/inquiry', route => route.fulfill({ status: 503, json: { message: 'The inquiry form is currently unavailable.' } }));
  await dialog.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(dialog.getByRole('status')).toContainText('currently unavailable');
  await page.keyboard.press('Escape');
  await expect(dialog).not.toBeVisible();
});

test('the mobile menu fits a short screen and keeps the trip planner visible', async ({ page }) => {
  await page.setViewportSize({ width: 402, height: 424 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');

  const toggle = page.locator('.mobile-menu > summary');
  const nav = page.getByRole('navigation', { name: 'Mobile navigation' });
  const planner = nav.getByRole('link', { name: 'Plan Your Trip' });
  const chat = page.getByRole('link', { name: 'Chat with us on WhatsApp — Ekarua Wild Safaris' });
  await expect(chat).toBeInViewport({ ratio: 1 });
  await toggle.click();
  await expect(nav).toBeInViewport({ ratio: 1 });
  await expect(nav.getByRole('link', { name: 'Contact', exact: true })).toBeInViewport({ ratio: 1 });
  await expect(planner).toBeInViewport({ ratio: 1 });
  await expect(planner).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(planner).toHaveCSS('background-color', 'rgb(254, 142, 1)');
  await expect(page.locator('.home-hero-primary')).toBeHidden();
  await expect(chat).toBeHidden();

  const safaris = nav.getByRole('link', { name: 'Safaris', exact: true });
  await expect(safaris).toHaveAttribute('href', '/safaris');
  await expect(nav.getByRole('link', { name: 'Kilimanjaro', exact: true })).toHaveAttribute('href', '/climbing');
  await expect(nav.locator('details')).toHaveCount(0);
  await safaris.focus();
  await expect(safaris).toBeInViewport({ ratio: 1 });
  await expect(planner).toBeInViewport({ ratio: 1 });
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await expect(nav).toBeHidden();
  await toggle.click();
  await planner.click();
  await expect(page).toHaveURL('/plan-your-trip');
  await expect(chat).toBeInViewport({ ratio: 1 });
});

test('safari catalog responds to hover, keyboard, filtering, sorting and pagination', async ({ page }) => {
  await page.setViewportSize({ width: 1302, height: 1065 });
  await page.emulateMedia({ reducedMotion: 'no-preference', contrast: 'no-preference' });
  await page.goto('/safaris?type=Great+Migration');
  await expect(page.getByRole('status')).toHaveText('Showing 5 itineraries');
  const wildlife = page.getByRole('button', { name: 'Wildlife', exact: true });
  await wildlife.hover();
  await expect(wildlife).toHaveCSS('background-color', 'rgb(255, 244, 228)');
  await wildlife.click();
  await expect(wildlife).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status')).toHaveText('Showing 16 itineraries');

  const field = page.locator('[data-name="Filter/Duration"]');
  const duration = field.getByLabel('Duration');
  await field.hover({ position: { x: 24, y: 24 } });
  await expect(field.locator('.catalog-field-icon')).toHaveCSS('translate', '0px -2px');
  await field.click({ position: { x: 24, y: 24 } });
  await expect(duration).toBeFocused();
  await expect(field.locator('select:open')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await page.keyboard.press('Tab');
  await expect(page.locator('[data-name="Filter/Budget"]')).toHaveCSS('outline-style', 'solid');
  await duration.selectOption('1–4 days');
  await expect(field).toHaveAttribute('data-selected', 'true');
  await expect(field.locator('.catalog-field-copy')).toContainText('1–4 days');
  const search = page.getByRole('button', { name: 'Search' });
  await search.hover();
  await expect(search).toHaveCSS('translate', '0px -2px');
  await search.click();
  await expect(page.getByRole('status')).toHaveText('Showing 7 itineraries');

  const sort = page.getByLabel('Sort by:');
  const selectedSort = page.locator('.catalog-sort-value');
  await expect(selectedSort).toHaveText('Most popular');
  await expect(selectedSort).toHaveCSS('font-weight', '600');
  await sort.click({ position: { x: 21, y: 21 } });
  await expect(page.locator('.catalog-sort select:open')).toHaveCount(1);
  await page.keyboard.press('Escape');
  await sort.selectOption('Price low to high');
  await expect(selectedSort).toHaveText('Price low to high');
  const firstTrip = page.locator('.catalog-grid a').first();
  await expect(firstTrip).toContainText('Affordable Safari to the Northern Circuit Wonders');
  const categoryBadge = firstTrip.locator('[data-name="Category chip"]');
  const durationBadge = firstTrip.locator('[data-name="Days pill"]');
  await expect(categoryBadge).toHaveCSS('background-color', 'rgba(255, 255, 255, 0.2)');
  await expect(categoryBadge).toHaveCSS('backdrop-filter', 'blur(7px)');
  await expect(durationBadge).toHaveCSS('background-color', 'rgb(254, 142, 1)');
  await expect(durationBadge.locator('p')).toHaveCSS('color', 'rgb(255, 255, 255)');

  await firstTrip.hover();
  await expect(firstTrip).toHaveCSS('text-decoration-line', 'none');
  await expect(firstTrip.getByText('VIEW ITINERARY', { exact: true })).toHaveCSS('text-decoration-line', 'none');
  await expect(firstTrip.locator('.catalog-card-photo')).toHaveCSS('scale', '1.05');

  await page.getByRole('button', { name: 'Clear filters' }).click();
  await expect(page.getByRole('status')).toBeFocused();
  await expect(page.getByRole('status')).toHaveText(`Showing ${itineraries.length} itineraries`);
  const firstPageTrip = await firstTrip.getAttribute('href');
  const pageTwo = page.getByRole('button', { name: 'Page 2', exact: true });
  await pageTwo.hover();
  await expect(pageTwo).toHaveCSS('background-color', 'rgb(255, 244, 228)');
  await pageTwo.click();
  await expect(pageTwo).toHaveAttribute('aria-current', 'page');
  await expect(firstTrip).not.toHaveAttribute('href', firstPageTrip!);
  const secondPageTrip = await firstTrip.getAttribute('href');
  await firstTrip.click();
  await expect(page).toHaveURL(secondPageTrip!);
});

test('the safari catalog filters fit touch screens and respect reduced motion', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  try {
    const page = await context.newPage();
    await page.goto('/safaris');
    const field = page.locator('[data-name="Filter/Trip type"]');
    await field.tap({ position: { x: 24, y: 24 } });
    await expect(field.getByLabel('Trip type')).toBeFocused();
    await page.keyboard.press('Escape');
    const kilimanjaro = page.getByRole('button', { name: 'Kilimanjaro', exact: true });
    await kilimanjaro.tap();
    await expect(kilimanjaro).toHaveAttribute('aria-pressed', 'true');
    await expect(field.locator('.catalog-field-copy')).toContainText('Kilimanjaro');
    await expect(page.getByRole('status')).toHaveText('Showing 6 itineraries');
    await expect(kilimanjaro).toHaveCSS('transition-duration', '0s');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  } finally {
    await context.close();
  }
});

test('the safari catalog uses a distinct cover for every itinerary', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/safaris');
  const cards = page.locator('.catalog-grid a[data-name^="Card/Itinerary"]');
  const pages = await page.getByRole('button', { name: /^Page \d+$/ }).all();
  const covers = new Map<string, string>();
  for (const button of pages) {
    await button.click();
    await expect(button).toHaveAttribute('aria-current', 'page');
    const entries = await cards.evaluateAll(links => links.map(link => {
      const image = link.querySelector<HTMLImageElement>('.catalog-card-photo')!;
      const src = new URL(image.src);
      return [link.getAttribute('href')!, src.searchParams.get('url') ?? src.pathname] as const;
    }));
    for (const [href, cover] of entries) covers.set(href, cover);
  }
  expect(covers.size).toBe(itineraries.length);
  expect(new Set(covers.values()).size).toBe(covers.size);
  expect(covers.get('/safaris/8-days-lemosho-route')).toBe('/itinerary/lemosho-camp.webp');
  expect(covers.get('/safaris/7-days-machame-route')).toBe('/figma/card-itinerary-machame-route-7f4a06f276.webp');
  expect(covers.get('/safaris/chemka-hot-spring')).toBe('/itinerary/chemka-hot-spring.webp');
  expect(covers.get('/safaris/lake-chala')).toBe('/itinerary/lake-chala.webp');

  await page.goto('/safaris/lake-chala');
  await expect(page.getByText(/^(Photo credits|Image attributions)$/i)).toHaveCount(0);
});

test('review filtering and gallery', async ({ page }) => {
  await page.emulateMedia({ contrast: 'no-preference' });
  await page.goto('/reviews');
  await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');
  const list = page.locator('.catalog-grid');
  await expect(page.locator('.catalog-sort-value')).toHaveText('Most recent');
  await expect(list.getByText('Safari + Zanzibar · 8 days', { exact: true })).toHaveCSS('color', 'rgb(156, 71, 0)');
  await expect(page.getByRole('link', { name: 'Load more reviews' })).toHaveAttribute('href', /tripadvisor/);
  await expect(list.locator('[data-name^="Card/Review"]')).toHaveCount(9);
  await expect(list.getByRole('button', { name: /^View all photos, enlarge .+/ })).toHaveCount(18);
  await page.getByRole('button', { name: 'Family', exact: true }).click();
  const photo = list.getByRole('button', { name: /^View all photos, enlarge .+/ }).first();
  const description = await photo.locator('img').getAttribute('alt');
  expect(description?.trim()).toBeTruthy();
  await photo.click();
  const dialog = page.getByRole('dialog', { name: description!, exact: true });
  await expect(dialog.getByRole('img', { name: description!, exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).not.toBeVisible();
});

test('unmatched pages and missing itineraries show the branded 404', async ({ page }) => {
  for (const [path, width, link, destination] of [
    ['/a-page-that-does-not-exist', 1397, 'Back to home', '/'],
    ['/image-attributions', 390, 'Back to home', '/'],
    ['/safaris/a-missing-itinerary', 390, 'Browse safaris', '/safaris'],
  ] as const) {
    await page.setViewportSize({ width, height: 900 });
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle('Page not found | Ekarua Wild Safaris');
    await expect(page.locator('meta[name="robots"][content*="noindex"]').first()).toBeAttached();
    const main = page.getByRole('main');
    await expect(main.getByRole('heading', { name: 'Page not found', exact: true })).toBeVisible();
    await expect(main.getByRole('img', { name: /elephants.*Tarangire/ })).toBeVisible();
    await page.getByRole('link', { name: 'Skip to content' }).press('Enter');
    await expect(main).toBeFocused();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    await main.getByRole('link', { name: link, exact: true }).click();
    await expect(page).toHaveURL(destination);
  }
});

test('the old Arusha destination and the footer lead to active Arusha trips', async ({ page, request }) => {
  const oldDestination = await request.get('/destination/arusha-national-park', { maxRedirects: 0 });
  expect(oldDestination.status()).toBe(308);
  expect(new URL(oldDestination.headers().location, 'https://www.ekaruawildsafaris.com').searchParams.get('destination')).toBe('Arusha');

  await page.goto('/community');
  await page.getByRole('contentinfo').getByRole('link', { name: 'Arusha', exact: true }).click();
  await expect(page).toHaveURL('/safaris?destination=Arusha');
  await expect(page.getByLabel('Destination', { exact: true })).toHaveValue('Arusha');
  await expect(page.locator('.catalog-grid a').first()).toBeVisible();
});

test('server rejects invalid inquiries', async ({ request }) => {
  const response = await request.post('/api/inquiry', { form: { name: 'X', email: 'bad', message: 'Short' } });
  expect(response.status()).toBe(400);
});

test('keyboard skip link and accessibility inventory', async ({ page }, info) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByText('Skip to content')).toBeFocused();
  await page.emulateMedia({ contrast: 'more', reducedMotion: 'reduce' });
  const result = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  await info.attach('axe-results', { body: JSON.stringify(result.violations, null, 2), contentType: 'application/json' });
  expect(result.violations.map(violation => violation.id)).toEqual([]);
});

test('carousel and link targets', async ({ page }, info) => {
  await page.goto('/');
  await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');
  const experiences = page.getByRole('region', { name: 'Safari experiences' });
  await experiences.getByRole('button', { name: 'Next slide' }).click();
  await expect.poll(() => experiences.locator('.carousel-viewport').evaluate(panel => panel.scrollLeft)).toBeGreaterThan(0);
  await info.attach('experience-carousel', { body: await experiences.screenshot(), contentType: 'image/png' });

  const internalPaths = new Set<string>([...pages.map(page => page.path), ...itineraries.map(tripUrl)]);
  for (const route of pages) {
    await page.goto(route.path);
    const hrefs = await page.locator('a[href]').evaluateAll(links => links.map(link => (link as HTMLAnchorElement).href));
    const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(node => node.id));
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.origin !== new URL(page.url()).origin) continue;
      expect(internalPaths.has(url.pathname), href).toBe(true);
      if (url.pathname === route.path && url.hash && url.hash !== '#inquiry') expect(ids, href).toContain(url.hash.slice(1));
    }
  }
});

test('itinerary map stops and inquiry success state', async ({ page }, info) => {
  await page.goto(tripPath);
  await expect(page.locator('.site-header')).toHaveAttribute('data-ready', 'true');
  await page.locator('.route-map').scrollIntoViewIfNeeded();
  await page.locator('.route-map-canvas[data-ready="true"]').waitFor();
  await page.locator('.route-map').getByRole('button', { name: /^\d+\. Northern Serengeti,/ }).click();
  await page.getByRole('region', { name: 'Selected route stop' }).getByRole('link', { name: 'View day 4', exact: true }).click();
  await expect(page).toHaveURL(tripPath + '#trip-day-4');
  await expect(page.locator('#trip-day-4')).toHaveAttribute('open', '');
  await info.attach('itinerary-stop', { body: await page.locator('#trip-day-4').screenshot(), contentType: 'image/png' });
  await page.goto('/#inquiry');
  const dialog = page.getByRole('dialog');
  await dialog.getByLabel('Your name').fill('Test Traveler');
  await dialog.getByLabel('Email').fill('test@example.com');
  await dialog.getByLabel('Tell us about your trip').fill('I would like to discuss a private safari.');
  await page.route('**/api/inquiry', route => route.fulfill({ status: 200, json: { message: 'Your inquiry was sent.' } }));
  await dialog.getByRole('button', { name: 'Send inquiry' }).click();
  await expect(dialog.getByRole('status')).toContainText('Your inquiry was sent');
  await info.attach('inquiry-success', { body: await dialog.screenshot(), contentType: 'image/png' });
});
