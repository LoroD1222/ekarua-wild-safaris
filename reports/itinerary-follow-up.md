# Itinerary map, Figma details and responsive follow-up

Date: 1 December 2026. Route: `/safaris/wildebeest-migration-mara-river-crossing`.

This supplements the completed full-site audit. Its old itinerary screenshots show the previous schematic map and tablet layout; the evidence linked here supersedes those components.

## Changes

- Replaced the schematic image with a lazy-loaded Leaflet geographic map. Drag, keyboard pan/zoom, native zoom buttons, route fitting, four numbered stops and stop popups work. Popup links open the matching itinerary day. Route-list selection and opening a day update the selected stop.
- Added an expanded native dialog with keyboard containment, Escape dismissal and focus restoration. Choosing a day closes the dialog and focuses that day's summary. All stop centers remain clear of the toolbar and zoom controls, including at 320px.
- Preserved the designed orange route and numbered markers, beige map container and source expand icon. Coordinates represent approximate destination areas, not road directions. OpenStreetMap attribution stays visible. If background tiles fail, the route and day links remain usable.
- Rebuilt all seven B/L/D badge groups from the actual Figma meal component: 28px circles, 4px gaps, 12px Sigmar glyphs, original included/excluded colors and accurate per-day meal states. The source uses letters, rather than utensil icons. Each badge has a descriptive accessible name.
- Replaced the oversized wrapping tablet anchor bar with compact controls. At 1021px the inner bar is 70px high. Smaller screens use balanced tab rows with all five links and the price/planning action visible. The bar is static on phones; tablet anchors land below the sticky bar.
- Made the overview gallery fill its available tablet width with one large image and two smaller images alongside it. Phones retain the stacked gallery and desktop retains the original two-column overview. Original photos and gallery behavior are preserved.
- Matched the plan card's Figma geometry, typography, spacing and source arrow/WhatsApp assets. The quote label remains on one line as its sidebar narrows. The desktop card is approximately 400 × 284px, matching the 400 × 283px source within font-rendering rounding. The WhatsApp link keeps a larger hit area without increasing the source layout height.

The earlier accessibility correction of dark text on orange CTA backgrounds is retained; Figma's white CTA text is the deliberate remaining color difference. No new stock photos were needed.

## Figma references

Fresh design context and screenshots were inspected for:

- [Map card, node 144:149](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=144-149).
- [Meal badges, node 144:256](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=144-256).
- [Plan card, node 144:216](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=144-216).

The requested geographic interaction extends the source's static map illustration. Layouts without a dedicated mobile Figma frame were reviewed as responsive adaptations.

## Evidence and repeatable checks

Final verification on the production build:

| Check | Result |
| --- | --- |
| TypeScript | Pass |
| ESLint | Pass |
| Next.js production build | Pass |
| Complete Playwright suite | 51 passed, 0 failed; 2.3 minutes |
| Responsive captures | 9 viewports; no horizontal overflow or browser JavaScript errors; quote labels stay on one line |
| Live map smoke | 27 tile responses, all HTTP 200; 4 markers; no browser JavaScript errors |
| Automated accessibility | Full-site SEO/WCAG checks and scoped map/meal scan pass |

The isolated itinerary performance run measured desktop LCP 324ms, sampled interaction 128ms and CLS 0; throttled mobile LCP 2236ms, sampled interaction 192ms and CLS 0. Mobile uses 4× CPU slowdown, 100ms latency and 1.6Mbps download, with a cold browser cache and warmed origin image transforms. These are local lab samples, not field Core Web Vitals or a proof of real-user INP. [Raw timing results](../qa/results/itinerary-performance/performance.json).

Saved [test log](itinerary-follow-up-evidence/ekarua-itinerary-full-tests.log) and [build log](itinerary-follow-up-evidence/ekarua-itinerary-build.log) correspond to the final application changes.

Production browser captures cover 320×568, 375×812, 430×932, 768×1024, 1021×969, 1024×1366, 1366×768, 1440×900 and 1920×1080. Geometry tests also exercise the 900/901 and 1199px boundaries.

- [Responsive geometry and browser errors](../qa/results/itinerary-responsive/geometry.json).
- [1021px navigation](../qa/results/itinerary-responsive/nav-1021.png), [overview](../qa/results/itinerary-responsive/overview-1021.png), [quote card](../qa/results/itinerary-responsive/quote-1021.png).
- [320px navigation](../qa/results/itinerary-responsive/nav-320.png) and [desktop quote card](../qa/results/itinerary-responsive/quote-1440.png).
- [Live map](../qa/results/interactive-route-map/route-1021.png), [selected stop](../qa/results/interactive-route-map/route-selected-1021.png), [expanded map](../qa/results/interactive-route-map/route-expanded-1021.png), [meal badges](../qa/results/interactive-route-map/meals-day-1.png).
- [Live tile responses and JavaScript errors](../qa/results/interactive-route-map/initial-browser.json).

The control tests use deterministic tile fixtures; the separate live smoke uses actual OpenStreetMap responses. It verifies loaded tiles in the inline and expanded maps, rather than relying on fixture screenshots as proof of network access.

```sh
npm run typecheck
npm run lint
npm run build
npm run start -- --port 3002
PREVIEW_URL=http://localhost:3002 npx playwright test
PREVIEW_URL=http://localhost:3002 node qa/scripts/itinerary-responsive.mjs
PREVIEW_URL=http://localhost:3002 node qa/scripts/route-map-preview.mjs
PREVIEW_URL=http://localhost:3002 PERFORMANCE_ROUTES=/safaris/wildebeest-migration-mara-river-crossing PERFORMANCE_OUTPUT=qa/results/itinerary-performance node qa/scripts/performance.mjs
```

The performance script now accepts an optional comma-separated `PERFORMANCE_ROUTES` list; its default full-site behavior is unchanged. Run performance measurements without competing browser jobs. Existing publication, content-approval and live-mail limitations remain documented in the full-site acceptance report.

## Day cards, guest reviews and related itineraries

The seven expandable day cards now follow the operator’s published Mara River itinerary. The five inquiry-only panels have been replaced. Each day includes its route, activities, meals and a photograph. Nights one through six name the published accommodation. Day seven covers the crater drive and return to Arusha. [Ekarua itinerary](https://ekaruawildsafaris.com/great-migration-safari/7-days-wildbeest-migration-mara-river-crossing/)

Four destination photographs came from locally saved Envato exports in the BBM and Gapi projects. These were used for the local preview. The source projects document their own Envato registrations. An Ekarua-specific registration has not been verified. The remaining images come from Ekarua’s supplied Figma assets. Captions identify the setting shown in each overnight card.

| Local asset | Envato item |
| --- | --- |
| arusha-mount-meru.webp | [Mountain vista](https://app.envato.com/photos/25f15173-46fb-45fe-9455-ead5bf06bc03) |
| ngorongoro-elephant.webp | [Elephant in green grassland](https://app.envato.com/photos/a1eaea1f-d5cb-4291-95e3-d4a88c55fb97) |
| serengeti-giraffe.webp | [Giraffe on the Serengeti plain](https://app.envato.com/photos/a078f45b-7d79-4119-8f8d-3603b526dc5f) |
| serengeti-herd-landscape.webp | [Serengeti zebra and wildebeest](https://app.envato.com/search/photos/119cb2a7-8e02-406a-958b-b431e292415c) |

Screenshots at the reported 909px width cover the [day card](../qa/results/itinerary-day-cards/ekarua-days-909.png), [ratings](../qa/results/itinerary-day-cards/ekarua-ratings-909.png), [reviews](../qa/results/itinerary-day-cards/ekarua-reviews-909.png) and [related safaris](../qa/results/itinerary-day-cards/ekarua-related-909.png). The [375px day card](../qa/results/itinerary-day-cards/ekarua-days-375.png) shows the stacked photo, accommodation and meal details.

The production build, TypeScript and lint passed. The initial 57-test run found a stretched meal-badge group. After its width was corrected, all 15 itinerary, map and responsive tests passed against the final build. Each day opened by keyboard and its photographs decoded at 320, 375, 768, 909, 1021 and 1440px.
