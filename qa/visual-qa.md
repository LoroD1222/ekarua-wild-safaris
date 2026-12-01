# Visual QA

The seven 1440px Figma references are saved in `qa/references`. The navigation explorations are included as separate references. `qa/scripts/compare.mjs` captures Chromium at device scale factor 1 with reduced motion, waits for fonts and photographs, and produces a color overlay and a JSON geometry report. Differences are counted when any RGB channel differs by more than 28, across the shared rectangle of the two captures. The report records frame dimensions separately, so a short screenshot cannot pass by hiding the missing portion.

| Round | Pages and widths | Findings and corrections | Status |
| --- | --- | --- | --- |
| 01 Initial baseline | All seven routes at the eight brief viewport sizes | The first capture found a missing provider for the homepage tabs, invalid heading markup, and hydration errors on linked panels. Corrected the provider and markup and recaptured the routes in round 02. | Baseline failed |
| 02 Layout and geometry | All seven routes at 1440px | Found a zero-height footer illustration, a missing safari hero image caused by a negative Figma width, and shifts in the itinerary and climbing flow. Restored the footer illustration, mirrored the elephant photo with valid dimensions, and aligned the major section heights. | Corrected and recaptured in round 03 |
| 03 Typography and content | All seven routes at 1440px | Restored intentional line breaks and highlighted words, fixed H1 markup, and extracted the repeated script heading into a shared component. | Corrected and recaptured in round 04 |
| 04 Imagery and crops | All seven routes at 1440px | Repositioned the about and Zanzibar dark brush backgrounds, which originally covered the hero, and restored the trip testimonial brush treatment. Every requested in-use asset resolved locally. | Pass with measured crop and rendering differences |
| 05 Components and details | Home, itinerary and climbing at 1440px | Replaced decorative carousel arrows with operable controls, connected itinerary map markers to day details and route-finder tiles to climb cards, and routed unsupported brochure-only trips to a prefilled inquiry. | Corrected and captured |
| 06 Mobile and tablet | All seven routes at 320, 375, 430, 768 and 1024px | Stacked the contact, itinerary inclusion, route-map and overview layouts, resized photo crops, adapted the destinations mosaic, and fixed clipped mobile CTA text. Confirmed the horizontal document bounds. | Recaptured in round 10 |
| 07 Interactions and states | Chrome at desktop and 375px | Tested dropdown, carousel, mobile menu, review gallery, itinerary details, and inquiry feedback. An itinerary map label nested a second link inside the waypoint. Made the label plain text and reran the tests. | See final Playwright report |
| 08 Cross-page consistency | All seven routes at 1440px | Consolidated the plan-your-trip panel while retaining its Figma spacing variants. Checked the shared navigation, footer, and contact links. | Captured |
| 09 Visual regression | All seven routes at 1440px | Used 600px overlay bands to locate persistent differences. Shifted the homepage destination content, reviews, and contact panel, corrected itinerary testimonials spacing, and moved the climbing brush edge. | Captured and inspected |
| 10 Final acceptance | All seven routes at 320×568, 375×812, 430×932, 768×1024, 1024×1366, 1366×768, 1440×900 and 1920×1080 | Production build, final captures, application tests, and lab performance sampling. | See verification results below |

## Round 09 comparison

| Route | Figma height | Browser height | Changed pixels in shared area |
| --- | ---: | ---: | ---: |
| Home | 9,237 | 9,235 | 3.5% |
| Safari itineraries | 4,748 | 4,745 | 5.8% |
| Mara River Crossing | 8,909 | 8,910 | 6.9% |
| Reviews | 4,174 | 4,172 | 5.5% |
| About | 5,957 | 5,952 | 6.0% |
| Climbing | 7,274 | 7,275 | 7.7% |
| Zanzibar | 6,861 | 6,858 | 5.3% |

Differences include image resampling and crop positioning, typography rasterization, active navigation and form states, stronger CTA label contrast, and the catalog pager showing the single page of supplied products. The climbing screenshot downloaded from Figma measures 7,274px high. The navigation study is a separate component exploration.

## Publication details to confirm

- The Figma design includes review photographs labeled temporary. Confirm publication permission or supply approved guest photos.
- Review summaries and ratings follow the design. Confirm they are current and approved for publication. The public SafariBookings listing showed a different aggregate score at the time of verification.
- The supplied canvas has one detailed safari itinerary. Other products without a detail frame open a prefilled inquiry or the relevant climbing page. The catalog contains the nine supplied products. Additional catalog pages require product details.
- The brief and design do not provide a production privacy policy or confirmed Facebook and YouTube profile URLs. The footer retains the design labels and icon artwork. Instagram links to the identified profile.
- Inquiry delivery requires a verified Resend sender and API key. Browser tests simulate success and failure responses and check the server's validation.
- No Git remote or connected Vercel project was available in this workspace. Deployment and a live inquiry test remain pending.

The seven legacy and third-party destinations checked by HTTP returned 200 for the business contact page, Arusha National Park, terms, Instagram, Google Maps, SafariBookings, and WhatsApp. The Tripadvisor public listing was available through search, while its direct automated request returned 403. No external forms were submitted. Preserve or redirect the legacy business URLs when moving the production domain.

## Final verification

- Production build, regenerated TypeScript checks, and ESLint passed.
- Playwright passed all 15 tests against the production server. The suite covered route availability, internal link targets, keyboard navigation, menu controls, carousel, safari filters, itinerary markers and accordions, gallery, and form feedback.
- Chromium captured 56 route/viewport combinations and seven desktop overlays. All combinations had a single page heading, successful assets, and no document-level horizontal overflow or reported page errors.
- Axe reported no non-contrast WCAG A/AA violations on the homepage. The original orange palette still produces contrast findings in some text treatments. The site includes higher-contrast styles for browsers configured to request them.

| Route | Final 1440px browser height | Changed pixels vs. Figma |
| --- | ---: | ---: |
| home | 9,235 | 3.5% |
| safaris | 4,745 | 5.8% |
| itinerary | 8,910 | 6.9% |
| reviews | 4,172 | 5.5% |
| about | 5,952 | 6.2% |
| climbing | 7,275 | 7.7% |
| zanzibar | 6,858 | 5.3% |

Local verification artifacts are under `qa/results/10-final`. The interaction state screenshots are under `qa/results/07-interactions`. The Playwright HTML report is `playwright-report/index.html`.

### Production lab performance

Chromium used a warm local production origin with the browser cache disabled. The mobile profile used a 375×812 viewport, 2× pixel density, 100ms latency, 1.6 Mbps download bandwidth, and 4× CPU slowdown.

Desktop LCP was at most 148 ms. Six of seven mobile routes met the 2.5s LCP target. The About hero exceeded it at 4.08s. Its throttled trace showed the hero image completing after the initial text and brush divider. The largest observed CLS was 0.086, within the 0.1 target. Field INP and field Core Web Vitals require a live deployment with traffic.

| Route | Desktop LCP | Mobile LCP | Mobile CLS |
| --- | ---: | ---: | ---: |
| / | 128 ms | 1036 ms | 0.036 |
| /safaris | 124 ms | 2284 ms | 0.044 |
| /safaris/wildebeest-migration-mara-river-crossing | 148 ms | 992 ms | 0.076 |
| /reviews | 132 ms | 2476 ms | 0.086 |
| /about | 108 ms | 4084 ms | 0.032 |
| /climbing | 108 ms | 1428 ms | 0.054 |
| /zanzibar | 112 ms | 1092 ms | 0.013 |

See `qa/results/10-final/performance.json` for the recorded measurements.
