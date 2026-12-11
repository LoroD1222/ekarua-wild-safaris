import { chromium } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';
import { communityPath, plannerPath, tripPath } from '../../app/site.ts';

export const routes = {
  home: '/', safaris: '/safaris', itinerary: tripPath, community: communityPath,
  reviews: '/reviews', about: '/about', climbing: '/climbing', zanzibar: '/zanzibar',
  planner: plannerPath, privacy: '/privacy', terms: '/terms-conditions',
};
const root = process.env.AUDIT_OUTPUT || 'reports/final-production-audit';
const phase = process.argv[2] || 'baseline';
const figmaText = process.env.FIGMA_TEXT ? JSON.parse(await fs.readFile(process.env.FIGMA_TEXT, 'utf8')) : {};
await fs.mkdir(path.join(root, phase), { recursive: true });
const browser = await chromium.launch();
const results = [];
try {
  for (const [name, route] of Object.entries(routes)) {
    for (const [device, width, height] of [['desktop', 1440, 900], ['mobile', 375, 812]]) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
      const page = await context.newPage();
      const url = (process.env.PREVIEW_URL || 'http://127.0.0.1:3002') + route;
      const browserErrors = [];
      page.on('pageerror', error => browserErrors.push(error.message));
      const response = await page.goto(url);
      await page.locator('.site-header[data-ready=true]').waitFor();
      await page.evaluate(async () => {
        await document.fonts.ready;
        for (const image of document.images) image.loading = 'eager';
        await Promise.all(Array.from(document.images, image => image.decode().catch(() => undefined)));
      });
      const data = await page.evaluate(() => {
        const visible = el => el.checkVisibility({ checkVisibilityCSS: true });
        return {
          metadata: Object.fromEntries([...document.querySelectorAll('meta[name],meta[property],link[rel=canonical]')].map(el => [el.getAttribute('name') || el.getAttribute('property') || 'canonical', el.getAttribute('content') || el.getAttribute('href')])),
          title: document.title,
          headings: [...document.querySelectorAll('h1,h2,h3,h4')].map(el => [el.tagName, el.textContent.trim()]),
          text: [...document.querySelectorAll('h1,h2,h3,h4,p,a,button,summary,label,legend')]
            .filter(element => visible(element) && element.innerText?.trim())
            .map(element => {
              const style = getComputedStyle(element);
              return {
                node: element.getAttribute('data-node-id'),
                tag: element.tagName.toLowerCase(), value: element.innerText.trim().replace(/\s+/g, ' '),
                font: style.fontFamily, size: style.fontSize, weight: style.fontWeight,
                lineHeight: style.lineHeight, letterSpacing: style.letterSpacing,
                color: style.color, background: style.backgroundColor,
              };
            }),
          schema: [...document.querySelectorAll('script[type="application/ld+json"]')].map(el => { try { return JSON.parse(el.textContent); } catch { return {error: el.textContent}; } }),
          elements: [...document.querySelectorAll('a,button,summary,input,select,textarea')].map((el, index) => ({
            index, tag: el.tagName.toLowerCase(), name: el.getAttribute('aria-label') || el.innerText?.replace(/\s+/g, ' ').trim() || el.getAttribute('name') || el.querySelector('img')?.alt,
            href: el.getAttribute('href'), type: el.getAttribute('type'), visible: Boolean(visible(el)), node: el.getAttribute('data-node-id'),
            width: Math.round(el.getBoundingClientRect().width), height: Math.round(el.getBoundingClientRect().height),
          })),
          emptyPhotoAlt: [...document.querySelectorAll('img[alt=""]')].filter(el => !el.src.endsWith('.svg') && !el.closest('[aria-hidden],.site-logo')).map(el => ({ src: el.currentSrc, node: el.closest('[data-node-id]')?.getAttribute('data-node-id') })),
          images: [...document.images].filter(visible).map(image => {
            const box = image.getBoundingClientRect();
            const style = getComputedStyle(image);
            return {
              src: image.currentSrc, alt: image.getAttribute('alt'),
              rendered: [Math.round(box.width), Math.round(box.height)],
              natural: [image.naturalWidth, image.naturalHeight],
              fit: style.objectFit, position: style.objectPosition,
              node: image.closest('[data-node-id]')?.getAttribute('data-node-id'),
            };
          }),
        };
      });
      const accessibility = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      const violations = accessibility.violations.map(({ id, impact, description, helpUrl, nodes }) => ({ id, impact, description, helpUrl, nodes }));
      for (const item of data.text) {
        if (figmaText[item.node]) item.figmaLayer = figmaText[item.node];
      }
      results.push({ name, route, device, status: response.status(), ...data, browserErrors, violations });
      await context.close();
      console.log(name, device, violations.map(v => v.id + '=' + v.nodes.length).join(','));
    }
  }
} finally {
  await browser.close();
  await fs.writeFile(path.join(root, phase, 'audit.json'), JSON.stringify(results, null, 2));
}
