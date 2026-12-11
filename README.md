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
| `HOME_HERO_VIDEO_SRC` | Optional override for the bundled portrait hero video. Set to an empty value to use the still on every screen. |
| `HOME_HERO_VIDEO_POSTER` | Optional path to the matching portrait poster |
| `RESEND_API_KEY` | Server-only, sending-access key for the verified Resend domain |
| `INQUIRY_FROM` | Verified sender, such as `Ekarua Wild Safaris <inquiries@ekaruawildsafaris.com>` |
| `INQUIRY_TO` | Inbox for both forms. Defaults to `info@ekaruawildsafaris.com` |

The trip planner and inquiry dialog submit to `/api/inquiry`. The server validates the submission, assigns a form-specific email subject and tag, and sets the guest’s email as the reply address. Resend handles safe retries with an idempotency key. On Vercel, the route also limits sends per client IP and function instance. For a limit shared across instances, use a Vercel Firewall rate limit scoped to `POST /api/inquiry`. [Vercel Firewall rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

For a Resend smoke test, use synthetic trip details and set `INQUIRY_TO=delivered@resend.dev` in a preview or local environment only. Submit once through each form and check the `inquiry` and `planner` tags in Resend. The Playwright delivery tests intercept Resend and require no live credentials. [Resend test addresses](https://resend.com/docs/dashboard/emails/send-test-emails)

The phone hero ships with a 720 × 1280 H.264 MP4 and a matching WebP under `public/videos/`. The loop plays [Majestic Giraffe Walking in African Savanna by Joolsmagools](https://www.pexels.com/video/majestic-giraffe-walking-in-african-savanna-36698656/) followed by [A Lion Walkin in a Field by lifeofhicham](https://www.pexels.com/video/a-lion-walkin-in-a-field-11528208/). Both clips use the [Pexels License](https://www.pexels.com/license/). To replace the bundled assets, set both hero media variables before building. Export the replacement MP4 without audio and with fast start enabled.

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

Import the GitHub repository as a Next.js project and set `SITE_URL` to the final public origin. Verify the sending domain in Resend, add the three inquiry settings to the intended Vercel environment, and redeploy so the settings take effect. Set the API key as sensitive and keep it out of source control. Verify the sitemap, page metadata, optimized images, and the two form routes. [Resend domain verification](https://resend.com/docs/dashboard/domains/introduction)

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

## Edit itineraries in Sanity

Editors can sign in to the [Ekarua Wild Safaris Studio](https://ekarua-wild-safaris.sanity.studio/). It uses project `hi6h17j9` and the `production` dataset. The live catalog, itinerary pages and sitemap read published documents. A preview without a Sanity project uses bundled itinerary data.

To run the Studio locally:

```sh
npm install
npm run sanity:dev
```

Sign in to the hosted Studio or the [local editor](http://localhost:3333) with an account that has editing access. Open **Itineraries**, select a trip, edit its content and click **Publish**. Covers, prices, overview copy, day plans, accommodation details, map stops and inclusions are editable. Add a description of what the photo shows when uploading a cover. Published changes can take about a minute to appear. Imported page URLs are locked in Studio to preserve legacy links.

For another website environment, set `NEXT_PUBLIC_SANITY_PROJECT_ID=hi6h17j9` and `NEXT_PUBLIC_SANITY_DATASET=production` before building. Set the corresponding `SANITY_STUDIO_PROJECT_ID` and `SANITY_STUDIO_DATASET` in `studio/.env.local` for the editor. The public website reads the published dataset without a token.

The production dataset was seeded from the bundled itinerary records. Re-running the importer adds missing slugs and preserves published edits and drafts. For a repeat import, place a write-capable `SANITY_AUTH_TOKEN` in the ignored `studio/.env.local` file.

```sh
npm run sanity:import -- --dry-run
npm run sanity:import
npm run schema:check --workspace ekarua-studio
```

A project owner can deploy changes to the standalone editor with `npm run deploy --workspace ekarua-studio`. For a local Studio on a different origin, add that origin with credentials enabled in the project's Sanity API settings.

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
