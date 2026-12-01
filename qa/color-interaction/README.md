# Reproduce the color and interaction audit

Use a running local production build with empty Resend credentials. These commands record results inside `reports/color-interaction-audit`.

```sh
npm run typecheck
npm run lint
npm run build
RESEND_API_KEY= INQUIRY_FROM= npm run start -- --port 3011
```

In a second shell, run the browser checks and screenshot comparisons.

```sh
mkdir -p reports/color-interaction-audit/evidence/runs
export PREVIEW_URL=http://localhost:3011
PLAYWRIGHT_JSON_OUTPUT_NAME=reports/color-interaction-audit/evidence/runs/playwright.json npx playwright test --reporter=list,json
CHECK_CONTRAST=1 node qa/color-interaction/measure.mjs final
CHECK_CONTRAST=1 node qa/color-interaction/measure.mjs expanded all itinerary,home,safaris
node qa/color-interaction/states.mjs
node qa/color-interaction/carousel.mjs
node qa/color-interaction/external.mjs
node qa/color-interaction/comparison.mjs
node qa/color-interaction/report.mjs
node qa/color-interaction/documents.mjs
```

Run `measure.mjs baseline` against the earlier production snapshot to regenerate the pre-change inputs. Pass a comma-separated viewport width list and then a comma-separated route key list to restrict a capture. Set `RESUME=1` to reuse completed files in a previously interrupted batch.

The design exports came from the source page in Figma. The measurement uses painted Chromium glyph backgrounds, including photo crops and opacity, and records rows without eligible pixel samples separately. A matched paint from the original design can still require an accessibility adjustment.
