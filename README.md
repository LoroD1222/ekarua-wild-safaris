# Ekarua Wild Safaris

Next.js App Router site based on the supplied Ekarua Wild Safaris Figma canvas. The site includes the homepage, safari catalog, Mara River Crossing itinerary, reviews, about page, climbing page, and Zanzibar page.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local` to set the public canonical domain and inquiry configuration.

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Canonical public origin |
| `RESEND_API_KEY` | Resend API key for the inquiry endpoint |
| `INQUIRY_FROM` | Sender on a verified Resend domain |
| `INQUIRY_TO` | Inbox for inquiries. Defaults to the business email in the design |

The inquiry form validates on the server and has a honeypot. Without the mail configuration it displays an availability message and provides the business email and WhatsApp as contact options.

## Verify

```sh
npm run typecheck
npm run lint
npm run build
npx playwright install chromium
PREVIEW_URL=http://127.0.0.1:3000 npm test
PREVIEW_URL=http://127.0.0.1:3000 npm run visual -- acceptance all all
```

Start the preview or production server before running the browser checks. Saved Figma references are in `qa/references`. The visual script writes screenshots, overlays, and a JSON report under `qa/results/<round>`. Desktop overlays compare against the 1440px Figma frames. The other widths are tested as responsive adaptations.

See [design inventory](qa/design-inventory.md), [visual QA](qa/visual-qa.md), and [search intent and metadata](qa/seo.md).

## Deploy to Vercel

Import the GitHub repository as a Next.js project, configure the environment variables above, and set `SITE_URL` to the final public origin. Verify the sitemap, page metadata, optimized images, and an actual inquiry after connecting the verified sender domain.

Confirm the publication details listed in the QA report before launch.

## Final production audit

See the [final acceptance report](reports/final-production-audit/final-acceptance-report.md) for the fresh Figma mapping, ten QA rounds, complete control inventory, content gaps, SEO, accessibility, security and repeatable performance results. Public launch remains on hold until approved content and live inquiry delivery are verified.

Run the production server in a separate terminal with `npm run start -- --port 3002` after building. Then:

```sh
PREVIEW_URL=http://127.0.0.1:3002 npm test
PREVIEW_URL=http://127.0.0.1:3002 QA_OUTPUT=reports/final-production-audit/evidence FIGMA_REFERENCES=reports/final-production-audit/references npm run visual -- 10-final all all
PREVIEW_URL=http://127.0.0.1:3002 node qa/scripts/audit.mjs final
node qa/scripts/text-audit.mjs 10-final
PREVIEW_URL=http://127.0.0.1:3002 PERFORMANCE_OUTPUT=reports/final-production-audit/performance-repeat npm run performance
```

Keep performance measurements separate from other browser jobs. The repository includes the Figma reference exports used by the audit. Generated screenshots, overlays, raw DOM records and scan JSON are saved locally under `reports/final-production-audit/`. Retain an archive of that evidence for handoff. Live email delivery and deployment require separate verification.

## Itinerary map and responsive follow-up

The Mara River itinerary uses a lazy-loaded Leaflet map with OpenStreetMap tiles. It supports pan, zoom, route fitting, numbered stops, itinerary-day links and an expanded dialog. Tile requests go directly to OpenStreetMap with visible attribution; no API key is required. Coordinates show approximate destination areas, not driving directions. If tiles fail, route markers and day links remain available.

See [the follow-up report](reports/itinerary-follow-up.md) for the map, Figma meal badges, navigation, gallery and quote-card checks. Reproduce the focused screenshots with a running preview:

```sh
PREVIEW_URL=http://localhost:3001 node qa/scripts/itinerary-responsive.mjs
PREVIEW_URL=http://localhost:3001 node qa/scripts/route-map-preview.mjs
```

## Section screenshot audit

Open the [section audit report](reports/section-visual-audit/final-report.md) for the final screenshots, findings and verification. With a production server running locally, the following command captures the seven routes at eight viewport sizes.

```sh
PREVIEW_URL=http://localhost:3003 npm run audit:visual -- my-audit
```

The report is written to `reports/section-visual-audit/my-audit/index.html`. It links each section to its source design, measurements, complete screenshot and overlapping slices. It also includes full pages and the mobile and desktop interaction states. The route map needs access to OpenStreetMap. Inquiry submission states use an intercepted local request.

For a focused run, pass page and viewport lists, for example `npm run audit:visual -- tablet-check itinerary,zanzibar 768x1024,1024x1366`. Focused runs produce a Markdown inventory. Compare two complete runs with `node qa/section-audit/regression.mjs first-cycle second-cycle`.

Keep the original design exports in `reports/final-production-audit/references` and the December 1 exports and geometry in `reports/section-visual-audit/references`. Use `FIGMA_REFERENCES`, `FIGMA_LIVE_REFERENCES`, and `AUDIT_OUTPUT` to select alternate directories. Archive the local capture folders with the report.
