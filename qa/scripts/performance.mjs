import { chromium } from '@playwright/test';
import fs from 'node:fs/promises';

const browser = await chromium.launch();
const performanceOutput = process.env.PERFORMANCE_OUTPUT || 'qa/results/10-final';
const origin = process.env.PREVIEW_URL || 'http://127.0.0.1:3001';
const paths = process.env.PERFORMANCE_ROUTES?.split(',') || ['/', '/safaris', '/safaris/wildebeest-migration-mara-river-crossing', '/reviews', '/about', '/climbing', '/zanzibar'];
const report = [];
try {
  for (const [device, width, height, dpr] of [['desktop', 1440, 900, 1], ['mobile', 375, 812, 2]]) {
    for (const path of paths) {
      // Warm the origin image transformations; each measured context still has a cold browser cache.
      const warm = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: dpr });
      await warm.goto(origin + path, { waitUntil: 'networkidle' });
      await warm.close();
      const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: dpr });
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled', { cacheDisabled: true });
      if (device === 'mobile') {
        await cdp.send('Network.emulateNetworkConditions', {
          offline: false, latency: 100, downloadThroughput: 1.6 * 1024 * 1024 / 8, uploadThroughput: 750 * 1024 / 8,
        });
        await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      }
      await page.addInitScript(() => {
        window.ekaruaVitals = { lcp: 0, lcpElement: '', interaction: 0, interactionBreakdown: null, cls: 0, sessionValue: 0, sessionStart: 0, lastShift: 0 };
        const vitals = window.ekaruaVitals;
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) { vitals.lcp = entry.startTime; vitals.lcpElement = entry.element?.tagName + ' ' + (entry.url || entry.element?.textContent?.slice(0, 80) || ''); }
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) {
            if (!entry.interactionId || entry.duration <= vitals.interaction) continue;
            vitals.interaction = entry.duration;
            vitals.interactionBreakdown = {
              event: entry.name,
              inputDelayMs: Math.round(entry.processingStart - entry.startTime),
              processingMs: Math.round(entry.processingEnd - entry.processingStart),
              presentationMs: Math.max(0, Math.round(entry.startTime + entry.duration - entry.processingEnd)),
            };
          }
        }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) {
            if (entry.hadRecentInput) continue;
            if (!vitals.sessionStart || entry.startTime - vitals.lastShift > 1000 || entry.startTime - vitals.sessionStart > 5000) {
              vitals.sessionStart = entry.startTime;
              vitals.sessionValue = 0;
            }
            vitals.sessionValue += entry.value;
            vitals.lastShift = entry.startTime;
            vitals.cls = Math.max(vitals.cls, vitals.sessionValue);
          }
        }).observe({ type: 'layout-shift', buffered: true });
      });
      await page.goto(origin + path, { waitUntil: 'networkidle' });
      const menu = page.locator(device === 'mobile' ? '.mobile-menu > summary' : '.desktop-nav .safari-menu > summary');
      await menu.click();
      await page.keyboard.press('Escape');
      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const timing = await page.evaluate(() => {
        const nav = performance.getEntriesByType('navigation')[0];
        const images = performance.getEntriesByType('resource').filter(entry => entry.initiatorType === 'img');
        return {
          lcpMs: Math.round(window.ekaruaVitals.lcp),
          lcpElement: window.ekaruaVitals.lcpElement,
          sampledInteractionMs: window.ekaruaVitals.interaction,
          interactionBreakdown: window.ekaruaVitals.interactionBreakdown,
          cls: Number(window.ekaruaVitals.cls.toFixed(4)),
          ttfbMs: Math.round(nav.responseStart),
          imageBytes: images.reduce((bytes, image) => bytes + image.transferSize, 0),
        };
      });
      console.log(device, path, timing);
      report.push({ device, path, ...timing });
      await page.close();
    }
  }
} finally {
  await browser.close();
  await fs.mkdir(performanceOutput, { recursive: true });
  await fs.writeFile(`${performanceOutput}/performance.json`, JSON.stringify(report, null, 2));
}
