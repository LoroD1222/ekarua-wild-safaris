# Production performance

The previous 4.08-second About result was independently investigated. A fresh early refinement run measured **4.31 seconds** on throttled mobile. The request waterfall showed the full 180 KB unoptimized header logo competing with the 161 KB hero response, fonts and below-fold photos. Font preloading alone did not solve it.

Corrections: responsive optimization of the same logo, explicit hero fetch priority, local-font preload, AVIF with WebP fallback, original photo dimensions/crops retained, and gallery images loaded only when the dialog opens. The About mobile hero response decreased from approximately 161 KB WebP to 78 KB AVIF. Photography was not replaced, masked or reduced to a different image for the benchmark. The WebP source and fallback remain available.

## Repeatable protocol

`qa/scripts/performance.mjs` uses Chromium PerformanceObserver metrics and CDP throttling, an equivalent repeatable lab measurement rather than a Lighthouse score. Production Next server, warm origin/image transformations, **cold browser cache in a new context per measured page**. A separate unthrottled context warms image transforms before each measurement. Desktop: 1440×900, DPR 1, unthrottled. Mobile: 375×812, DPR 2, 1.6 Mbps down, 750 Kbps up, 100ms latency, CPU 4× slowdown. No visual/functional browser jobs run concurrently with measurements.

LCP includes the actual largest painted element; CLS uses the maximum layout-shift session window. A menu-open/Escape interaction is sampled using Event Timing. A zero sample means no reported event at the 16ms reporting threshold, not measured zero field INP. There is **no CrUX or real-user INP measurement** because no live deployment or traffic sample exists.

## Desktop results

| Route | LCP ms | Repeat LCP ms | CLS | Sampled interaction ms | TTFB ms |
| --- | --- | --- | --- | --- | --- |
| / | 112 | 140 | 0 | 88 | 9 |
| /safaris | 116 | 108 | 0 | 0 | 25 |
| /safaris/wildebeest-migration-mara-river-crossing | 224 | 184 | 0 | 72 | 9 |
| /reviews | 84 | 92 | 0 | 0 | 9 |
| /about | 92 | 92 | 0 | 0 | 9 |
| /climbing | 96 | 148 | 0 | 80 | 10 |
| /zanzibar | 88 | 96 | 0 | 64 | 9 |

## Throttled mobile results

| Route | LCP ms | Repeat LCP ms | CLS | Sampled interaction ms | TTFB ms |
| --- | --- | --- | --- | --- | --- |
| / | 1332 | 1308 | 0.0354 | 88 | 101 |
| /safaris | 1700 | 1700 | 0.0021 | 120 | 101 |
| /safaris/wildebeest-migration-mara-river-crossing | 1600 | 1532 | 0.0342 | 104 | 101 |
| /reviews | 1644 | 1624 | 0.0592 | 104 | 101 |
| /about | 2496 | 2468 | 0.0023 | 88 | 101 |
| /climbing | 1260 | 1264 | 0.0557 | 112 | 101 |
| /zanzibar | 1172 | 1168 | 0.003 | 96 | 101 |

First final-format run: all seven mobile pages meet the 2500ms LCP target; About is closest to the limit. Every desktop result is below 2500ms. CLS is below 0.1 on every measured route. Menu samples are below 200ms. These menu samples do not establish the real-user 75th-percentile INP target.

Repeat: 7/7 mobile routes meet 2500ms; full values above. Treat any near-threshold or failing repeat as a performance margin risk before launch.

The app has no external analytics or payment scripts. Most sections remain server-rendered; client JavaScript is used for shared navigation, filters, carousels, dialogs and controls. Browser logs showed no critical asset failures. Source SVGs stay vector, photo thumbnails are optimized and late content remains lazy. The raw imageBytes field counts resources initiated as img; preloaded link-initiated hero transfers are examined in the About waterfall instead of being treated as the total image payload. Existing dependency installation was retained.

Raw values: `performance-run-1/`, `performance-run-2/`, `performance-final/`, `performance-repeat/`; the About request trace is `performance-run-1/about-waterfall.json`. Initial runs retain the pre-AVIF results rather than hiding failed measurements. This is local lab evidence, not evidence of edge cold-start speed, deployed network latency or real-user Core Web Vitals. Check field metrics after launch and retain the About performance margin as an item to monitor.

```sh
PREVIEW_URL=http://127.0.0.1:3002 PERFORMANCE_OUTPUT=reports/final-production-audit/performance-repeat npm run performance
```
