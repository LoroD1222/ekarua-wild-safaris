# Ekarua Wild Safaris · section audit

December 1, 2026. The seven-page production build was inspected in Chromium from 320 to 1920 CSS pixels. The original Figma exports served as the visual reference. At the owner's direction, the December 1 live Figma design served as the reference for Zanzibar’s Island stories. The gallery provides both revisions for comparison.

[Final screenshot gallery](13-verified/index.html) · [Section inspection inventory](section-inventory.md) · [Full capture measurements](13-verified/inventory.md) · [Figma design](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=0-1)

## Coverage

| Page | Route | Inspected sections and subregions | Section screenshots |
|---|---|---:|---:|
| Homepage | `/` | 13 | 104 |
| Safari catalog | `/safaris` | 9 | 72 |
| Mara River Crossing | `/safaris/wildebeest-migration-mara-river-crossing` | 16 | 128 |
| Reviews | `/reviews` | 9 | 72 |
| About | `/about` | 10 | 80 |
| Climbing guide | `/climbing` | 11 | 88 |
| Zanzibar | `/zanzibar` | 10 | 80 |
| **Total** | **7 routes** | **78** | **624** |

Every route was checked at 320×568, 375×812, 430×932, 768×1024, 1024×1366, 1366×768, 1440×900 and 1920×1080. The 56 combinations include every visible section element plus the navigation, galleries, card grids, landscape strips and footers listed in the inventory. Counts include route-specific occurrences of shared components.

The final run saved **624 complete section screenshots, 618 overlapping detail shots, 56 full pages and 60 interactive states**, for **1,358 browser screenshots**. All 56 combinations completed. The final inventories contain zero missing sections, failed captures, broken images, horizontal overflow findings and unexpected browser console errors. [Machine-readable totals](13-verified/coverage.json)

The [interactive state overview](12-final/detail-sheets/states-1.jpg) and [long section detail sheets](12-final/detail-sheets/) show the preceding inspection pass. The HTML gallery opens the original and current Figma crops beside each section’s evidence. The numbered links lead to full-resolution, overlapping slices of tall regions. Positions, heights, viewports, selectors and visible control counts are recorded for every section. Mobile and tablet layouts were judged by legibility, image composition, access to controls and reading order. The supplied design frames are 1440 px wide.

## Defects and corrections

| Page and section | Viewport affected | What the screenshots showed | Cause and repair | Checked result |
|---|---|---|---|---|
| Home hero | 768, 1024 | The planning button overprinted the introduction. | The paragraph’s flex item could shrink to a single pixel. It now reserves its full text height. | Button clears the last line. [Tablet capture](13-verified/home/768x1024/home-hero-768x1024.jpg) |
| Home destinations | 768, 1024 | Place names broke in the middle of a word. | Desktop heading size and aggressive wrapping survived the change to tablet cards. Set a width-responsive size and wrap at words. | Readable captions in both tablet columns. [Destination mosaic](13-verified/home/768x1024/home-destinations-768x1024.jpg) |
| Home and About travel reasons | 1024 | An image or narrow column occupied only part of a full-width row. | Desktop child widths survived the intermediate layout. Put the image and reasons into balanced grid columns. | Both routes use the available width. [About](13-verified/about/1024x1366/about-why-travel-1024x1366.jpg) |
| About introduction | 1024 | The portrait collage and experience badge sat apart from the copy. | Independently positioned artwork retained the desktop dimensions. The collage now scales as one unit and the badge aligns to its corner. | All artwork and text fit the column. [About introduction](13-verified/about/1024x1366/about-who-we-are-1024x1366.jpg) |
| Climbing introduction and Mount Meru | 1024 | A narrow diagram left unused space and the comparison text was squeezed. | Rigid illustration widths competed with the text. The comparison now fits alongside the altitude image and Meru uses a proportional photo column. | Photo, facts and text fit together. [Introduction](13-verified/climbing/1024x1366/climbing-intro-1024x1366.jpg) · [Meru](13-verified/climbing/1024x1366/climbing-mount-meru-1024x1366.jpg) |
| Climbing route grid | 768, 1024 | Empty cells interrupted the six cards. | Two desktop groups of three broke separately. All six now participate in the same tablet grid. | Three complete rows of two, in reading order. [Routes](13-verified/climbing/768x1024/climbing-routes-768x1024.jpg) |
| Climbing Mount Meru day badges | 320–430 | The number and DAYS label sat on the left edge of the orange square. | The mobile description-width rule also matched badge text. Scoped it to the text column. | Both route labels center in their original badges. [Before](12-final/climbing/320x568/climbing-mount-meru-320x568.jpg) · [After](13-verified/climbing/320x568/climbing-mount-meru-320x568.jpg) |
| Reviews hero | 320–430 | The script title, heading and description used different alignment. | A desktop flex alignment persisted as the copy wrapped. Applied one center alignment to the phone composition. | Heading and supporting copy share a center line. [Reviews](13-verified/reviews/430x932/reviews-hero-430x932.jpg) |
| Catalog empty state | Phone and desktop | A page-one badge remained under an empty search. | Pagination lived outside the results component. Its rendering now follows the filtered results. | The empty message and reset action stand alone. [Filtered state](13-verified/safaris/375x812/state-empty-filter-375x812.jpg) |
| Mara itinerary price card | 320 | The arrow extended beyond its planning button. | Oversized desktop insets and icon consumed the text width. Scaled the inset, type and arrow. | Label and arrow fit within the pill. [Price card](13-verified/itinerary/320x568/itinerary-hero-320x568.jpg) |
| Mara itinerary section navigation | All sizes | Overview stayed highlighted after moving to another section. | Selection was hardcoded. The active anchor now follows the document position and exposes its state to assistive technology. | Link clicks and manual scrolling update exactly one selected tab. [Included selected](13-verified/itinerary/1440x900/state-sticky-nav-included-1440x900.jpg) |
| Mara itinerary route map | Stacked tablet card, particularly 768 | The 372 px map was centered in a 708 px card. Attribution broke over three lines. | An earlier diagram width cap survived replacement with Leaflet. Removed the cap and applied the attribution width constraint to its containing corner. | The map fills the card and attribution fits one line. [Before](09-regression/itinerary/768x1024/itinerary-route-map-768x1024.jpg) · [After](13-verified/itinerary/768x1024/itinerary-route-map-768x1024.jpg) |
| Zanzibar highlights and Island stories | 320–1024, plus revised desktop frame | Two gallery photos collapsed almost completely on phones. | Corrected the original flex gallery, then implemented the owner-selected replacement from node 176:221. Three photographic cards now contain six facts and six original icon stamps. The responsive image sizes account for the portrait crop. | All three stories remain visible on phones and tablets. Compared the desktop with the live source. [Original](01-baseline/zanzibar/320x568/zanzibar-highlights-320x568.jpg) · [Phone](13-verified/zanzibar/320x568/zanzibar-highlights-320x568.jpg) · [Desktop](13-verified/zanzibar/1440x900/zanzibar-highlights-1440x900.jpg) |
| Zanzibar safari and beach offer | 320–430 | White price text crossed a light area of sand. | The desktop photo blend offered insufficient separation when cropped vertically. Added a lower gradient on phones. | Price and action read over the photograph. [Offer](13-verified/zanzibar/375x812/zanzibar-safari-and-beach-375x812.jpg) |
| Zanzibar accommodation band | Desktop | Changing story height would move the content away from its decorative band. | The band used an absolute page coordinate. It now moves with the accommodation section. | The dark artwork follows the stay cards. [Stays](13-verified/zanzibar/1440x900/zanzibar-stays-1440x900.jpg) |
| Shared navigation and footers | Short screens and tablets | The open menu could exceed the screen height. Footer branding, links and contact details collided or left an isolated column. | Added internal vertical scrolling to the menu and a three-column tablet footer with a wider brand area and wrapping contact links. | The final option is reachable and all seven footers reflow. [Menu](13-verified/home/375x812/state-mobile-menu-open-375x812.jpg) · [Footer](13-verified/home/768x1024/home-footer-768x1024.jpg) |

## Audit cycles

| Cycle | Scope and observations |
|---|---|
| [1 · Baseline](01-baseline/inventory.md) | All 56 combinations captured. Compared 624 sections with the original Figma. A preliminary capture exposed blank offscreen browser layers. The baseline used stitched, painted viewport pixels. Three early tile requests on the 320 px map were recorded before loading completed. |
| [2 · Layout](02-layout/inventory.md) | Eight targeted tablet combinations. Two About geometry flags and a climbing flag identified containers needing further adjustment. |
| [3 · Typography](03-type/inventory.md) | Six selected combinations. Checked mobile hero and controls and tablet captions. Two itinerary runs timed out during map readiness and were covered by later complete passes. |
| [4 · Images](04-images/inventory.md) | Six targeted combinations. Inspected Zanzibar gallery crops and contrast, and image-heavy tablet sections. |
| [5 · Components](05-components/inventory.md) | Eight targeted combinations on phone and desktop, including interactive states. Corrected navigation selection and the catalog empty-state marker. |
| [6 · Mobile](06-mobile/inventory.md) | All seven pages at all three phone widths, 234 section captures. |
| [7 · Tablet](07-tablet/inventory.md) | All seven pages at both tablet widths, 156 section captures. |
| [8 · Desktop](08-desktop/inventory.md) | All seven pages at laptop, desktop and large desktop widths, 234 section captures. |
| [9 · Regression](09-regression/index.html) | Full production matrix. Compared against the baseline. Added two guest-photo states. The resized Zanzibar tablet section no longer needed two of the earlier overlapping slices. |
| [10 · Repeat](10-final/index.html) | Repeated all 56 combinations on that build. Across 1,359 outputs, 1,345 were byte-identical. Small renderer differences and in-progress map tiles accounted for the other captures. |
| [11 · Approved Figma update](11-live-design/inventory.md) | Implemented the live Island stories and widened the map. Chromium timed out taking the 768 px itinerary screenshot during concurrent tests. Increased the capture timeout and waited for all expanded map tiles. Close-up review also prompted a higher-resolution photo selection and matching tablet fact-panel heights. |
| [12 · Production capture](12-final/index.html) | Captured all 56 combinations after the story-image refinements and map correction. Checking the individual phone slices exposed a left-aligned 3/4-day badge on Mount Meru. |
| [13 · Verified build](13-verified/index.html) | Scoped the phone text wrapping rule to the route description, then repeated the complete production matrix. A supplemental map recapture exposed a desktop tile timeout and a still-open dialog. The audit now waits for visible expanded-map tiles, waits for the stop popup to settle, and closes the dialog before checking days. [Recorded timeout](checks/map-popup-timeout.log) |

Across the final two production captures, 1,329 of 1,358 paired screenshots were byte-identical. Every pair had matching dimensions. The changed captures include the corrected Meru badges, Leaflet tile and popup positioning, and browser-native form feedback. [Final regression comparison](13-verified/comparison-with-12-final.json)

## Visual differences from Figma

The updated Island stories measures 944 CSS pixels high at 1440 px, within one pixel of the 943 px live design section. The screenshot gallery includes its current-source overlay. [Island stories overlay](13-verified/figma/zanzibar/highlights-overlay.jpg)

The original and current Figma exports of the homepage, catalog and reviews match. The newer Zanzibar frame also changes hero copy, decorative spacing, lodging spacing and contact spacing. The site implements the approved Island stories replacement and preserves the original content and spacing in the other Zanzibar sections. The newer About frame changes the experience badge and spacing around licensing and contact, the climbing frame revises calendar swatches, and itinerary day-marker positions vary slightly. These differences are visible in the paired source crops.

The interactive route map uses actual geographic tiles, numbered markers, keyboard controls and a full-screen dialog. Its predecessor in Figma is a static illustration. The expanded itinerary includes complete activity and accommodation details, so its height differs from the static design. Font rasterization, accessible button areas and responsive image crops also produce pixel differences. The overlays register sections at their own origins and compare common pixels. A percentage difference alone does not establish a defect. [Section comparisons](13-verified/section-comparisons.json) · [Live Figma geometry](references/frame-bounds.json)

## Functional checks

The capture set includes navigation and dropdown states, hover and keyboard focus, carousel navigation, applied and empty catalog filters, review categories, the guest-photo and itinerary lightboxes, map stops and expanded map, all seven expanded itinerary days, collapsed days, FAQ states and inquiry form states. Content-local WhatsApp links were present in the contact and planning sections. There is no page-wide floating WhatsApp control in these seven implementations.

| Production check | Result |
|---|---|
| TypeScript | Passed. [Type check](checks/ekarua-section-13-types.log) |
| ESLint | Passed. [Lint output](checks/ekarua-section-13-lint.log) |
| Next.js production build | Passed. [Build output](checks/ekarua-section-13-build.log) |
| Complete Playwright suite | 61 passed. Includes mobile and desktop control checks, SEO and automated accessibility scans, all seven day panels, responsive breakpoints, map interactions, navigation, galleries, forms and catalog filtering. [Test output](checks/ekarua-section-13-tests.log) |
| Local services | The development server at port 3001 and production preview at port 3003 both returned the revised Zanzibar page with HTTP 200. |

## Publication dependencies

The Zanzibar cards use the photographs and six icon assets from the live Figma file. Four previously imported itinerary photographs still need Ekarua-specific Envato licensing confirmation. Guest-photo permission, current review ratings, five FAQ answers, the seventh advertised climbing route and final privacy/social links remain business-owner items. The About badge also needs a choice between the two Figma versions. The seven day panels contain the existing operator itinerary, with six overnight stays and a departure day. [Itinerary photo provenance and content](../itinerary-follow-up.md) · [Earlier publication checklist](../final-production-audit/final-acceptance-report.md)

The inquiry UI was exercised with intercepted success, error and loading responses. Live delivery requires a configured mail key, a verified sender and a delivery check. The audit used local Chromium viewports. Physical devices, Safari, Firefox and a public deployment were outside these checks.
