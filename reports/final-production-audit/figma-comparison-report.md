# Fresh Figma comparison — 30 November 2026

Authoritative source: [Ekarua Figma canvas](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=0-1). A new authenticated Figma session read the actual canvas metadata, exported the seven full frames and navigation study, and fetched design context for page sections. The source was accessible. This audit did not rely on the previous QA reference images.

## Exact page mapping

| Page | Route | Figma frame | Dimensions |
| --- | --- | --- | --- |
| home | / | 78:332 | 1440 × 9237 |
| safaris | /safaris | 140:134 | 1440 × 4748 |
| itinerary | /safaris/wildebeest-migration-mara-river-crossing | 143:141 | 1440 × 8909 |
| reviews | /reviews | 149:156 | 1440 × 4174 |
| about | /about | 151:159 | 1440 × 5957 |
| climbing | /climbing | 154:214 | 1440 × 7274 |
| zanzibar | /zanzibar | 156:231 | 1440 × 6861 |

The canvas has one design page. Navigation study 89:261 is 1560 × 1408. No matching mobile/tablet frames or expanded versions of five FAQ answers and five itinerary day descriptions were supplied. The inquiry dialog, gallery keyboard controls, hover/focus treatment and responsive adaptations therefore receive behavior/a11y review rather than a fabricated pixel match.

Fresh exports are in `references/`; metadata, design context and text/asset manifests are in `source/`. The climbing frame now includes the mountain comparison and labeled photograph; six Zanzibar photographs also differed from the previous implementation.

## Discrepancies and corrections

| Page | Section / element | Observed problem | Correction |
| --- | --- | --- | --- |
| Climbing | Introduction | Missing comparison cards and peak labels from the current source | Restored the full Figma mountain comparison and annotated photograph |
| Zanzibar | Package and accommodation images | Five photos differed from the current source, plus the blended safari photograph | Downloaded and placed the current Figma photographs locally |
| All pages | Contrast | 180 desktop contrast instances in the baseline | Adjusted foreground colors on the existing surfaces and retained the orange backgrounds |
| All pages | Fonts | Font files were requested after stylesheet discovery | Preloaded local fonts with next/font while retaining the actual typefaces |
| Safari catalog | Filters | Tabs and form values could disagree | Synchronized the controls and added Clear filters |
| Safari catalog | Combined filters | Submitting a duration reset the selected trip type | Preserved the selected trip type and tested filter intersections |
| Home and itinerary | Mobile reviews | A review link was covered by the next card | Corrected intrinsic card sizing and verified every link activation |
| Zanzibar | Mobile safari and beach CTA | A blank layout spacer and photo layers covered the CTA | Removed the spacer from the responsive layout and isolated the decorative layers |
| All pages | Phone and tablet content | Tabs, feature cards, review badges and footer CTAs clipped within containers | Wrapped or stacked desktop columns and recaptured the responsive pages |
| Itinerary | Day panels | One panel was empty and another rendered undefined | Removed unsupported descriptions and supplied inquiry actions for the five days lacking approved detail copy |
| Itinerary | Map and day summary | A link was nested inside a summary and waypoint names disagreed with visible text | Made summaries single controls and aligned accessible names |
| Itinerary | Photo gallery | View all photos opened only one photograph | Added previous and next controls and arrow-key navigation for all three supplied photos |
| Navigation | Mobile submenu | Escape did not dismiss the inner mobile submenu first | Added submenu focus and dismissal handling |
| Navigation | Safari active state | The Safari section had no active indication | Added the current-page state to the Safari summary |
| FAQ | Disclosure icons | The plus icon stayed unchanged after expansion | Linked the symbol to the native expanded state |
| Forms | Request handling | The endpoint had no body cap or cross-origin check | Added streaming size limits, content-type checks, origin validation and retry idempotency |
| All pages | Production headers | Security headers were absent | Added nosniff, referrer, framing and feature policies |
| Homepage | Carousel arrows | Featured arrows moved focus when all cards already fitted | Disabled arrows when there is no overflow |
| Destinations | Lake Manyara | The card used an unmatched catalog filter value | Opened an inquiry for the named destination |
| All pages | Regression checks | The old accessibility test excluded contrast | Enabled all WCAG checks and added exhaustive route, control, SEO and form tests |
| Climbing / Zanzibar | Weather legends on small phones | Four columns collapsed the long legend descriptions into narrow text | Used one column at small-phone widths and two at larger-phone widths |
| Climbing | Meru inclusions and heading bounds | Source text was wider than its clipping frame | Wrapped the full inclusions label, stacked tablet options, adjusted inner padding and constrained the heading to its column |
| Homepage | Featured category empty state | A category without a supplied featured card left an unexplained blank area | Added a status message and View all safaris link |
| Home / shared CTA | Intrinsic card size | Contact option text collapsed and fixed carousel heights clipped prices; footer numbers ran together | Reflowed contact options, retained full card bodies and split phone links into the original two lines |
| Reviews / itinerary | Narrow-screen text | Fixed-height review bodies and dense fact rows clipped content | Used intrinsic card heights, two-column tablet grids, stacked phone facts and wrapping labels |
| About | Journey cards | Four fixed columns caused severe word fragmentation on tablets and phones | Two columns on tablets and one on phones; desktop preserved |
| About and shared navigation | Logo loading | The unoptimized 180 KB header logo competed with the hero | Use responsive Next image optimization and explicit hero fetch priority |
| All pages | Images | WebP only format negotiation increased mobile transfer | Offer AVIF with WebP fallback using the same source photographs |
| All pages | Headings | Decorative numbers, avatar initials and prices were headings; block lines ran together in text extraction | Retagged decorative text, corrected card levels, made Why travel a real heading and inserted whitespace between lines |

## Final desktop evidence

| Page | Figma height | Browser height | Height difference | Changed pixels | Evidence |
| --- | --- | --- | --- | --- | --- |
| home | 9237 | 9235 | -2 | 3.9% | [comparison](evidence/10-final/home-side-by-side.png) · [overlay](evidence/10-final/home-overlay.png) · [pixels](evidence/10-final/home-pixels.png) |
| safaris | 4748 | 4745 | -3 | 5.8% | [comparison](evidence/10-final/safaris-side-by-side.png) · [overlay](evidence/10-final/safaris-overlay.png) · [pixels](evidence/10-final/safaris-pixels.png) |
| itinerary | 8909 | 8910 | 1 | 7.3% | [comparison](evidence/10-final/itinerary-side-by-side.png) · [overlay](evidence/10-final/itinerary-overlay.png) · [pixels](evidence/10-final/itinerary-pixels.png) |
| reviews | 4174 | 4172 | -2 | 5.4% | [comparison](evidence/10-final/reviews-side-by-side.png) · [overlay](evidence/10-final/reviews-overlay.png) · [pixels](evidence/10-final/reviews-pixels.png) |
| about | 5957 | 5952 | -5 | 7.3% | [comparison](evidence/10-final/about-side-by-side.png) · [overlay](evidence/10-final/about-overlay.png) · [pixels](evidence/10-final/about-pixels.png) |
| climbing | 7274 | 7273 | -1 | 7.3% | [comparison](evidence/10-final/climbing-side-by-side.png) · [overlay](evidence/10-final/climbing-overlay.png) · [pixels](evidence/10-final/climbing-pixels.png) |
| zanzibar | 6861 | 6858 | -3 | 7.2% | [comparison](evidence/10-final/zanzibar-side-by-side.png) · [overlay](evidence/10-final/zanzibar-overlay.png) · [pixels](evidence/10-final/zanzibar-pixels.png) |

Desktop review covered the full page, including footer, image crops, headings and repeated cards. The residual differences are mainly intentional contrast corrections, optimized raster rendering, browser/Figma text rasterization, and small cumulative line-height rounding. They are not a claim of exact pixel equality. No meaningful content masks were applied. A text-width/height check was added after manual tablet review identified a collapsed Meru label that ordinary clipping checks missed. The diff threshold is max RGB channel delta >28; the common image extent is compared and height differences are reported separately.

Header geometry, the four actual typefaces (Poppins, Sigmar, Sigmar One, Kaushan Script), source section proportions, cards, brush edges and photographic focal points were retained. Contrast-corrected foregrounds intentionally differ from the low-contrast source. They should receive final design acceptance.

`source/asset-verification.json` records 219 distinct local asset names whose provenance hashes match fresh exports. Encoded WebP derivatives are not byte-identical originals. Repeated/shared SVG slots can be ambiguous to automated matching; placement was also inspected against the frame images. This is not a claim that a hash alone verifies an image crop or that guest-photo publication rights were established.

## Per-viewport result

| Page | Viewport | Document / viewport width | Broken / missing images | Viewport / container / collapsed text | JS / asset errors |
| --- | --- | --- | --- | --- | --- |
| about | 320x568 | 320 / 320 | 0 / 0 | 0 / 0 / 0 | 0 |
| about | 375x812 | 375 / 375 | 0 / 0 | 0 / 0 / 0 | 0 |
| about | 430x932 | 430 / 430 | 0 / 0 | 0 / 0 / 0 | 0 |
| about | 768x1024 | 768 / 768 | 0 / 0 | 0 / 0 / 0 | 0 |
| about | 1024x1366 | 1024 / 1024 | 0 / 0 | 0 / 0 / 0 | 0 |
| about | 1366x768 | 1366 / 1366 | 0 / 0 | 0 / 0 / 0 | 0 |
| about | 1440x900 | 1440 / 1440 | 0 / 0 | 0 / 0 / 0 | 0 |
| about | 1920x1080 | 1920 / 1920 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 320x568 | 320 / 320 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 375x812 | 375 / 375 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 430x932 | 430 / 430 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 768x1024 | 768 / 768 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 1024x1366 | 1024 / 1024 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 1366x768 | 1366 / 1366 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 1440x900 | 1440 / 1440 | 0 / 0 | 0 / 0 / 0 | 0 |
| climbing | 1920x1080 | 1920 / 1920 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 320x568 | 320 / 320 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 375x812 | 375 / 375 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 430x932 | 430 / 430 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 768x1024 | 768 / 768 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 1024x1366 | 1024 / 1024 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 1366x768 | 1366 / 1366 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 1440x900 | 1440 / 1440 | 0 / 0 | 0 / 0 / 0 | 0 |
| home | 1920x1080 | 1920 / 1920 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 320x568 | 320 / 320 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 375x812 | 375 / 375 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 430x932 | 430 / 430 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 768x1024 | 768 / 768 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 1024x1366 | 1024 / 1024 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 1366x768 | 1366 / 1366 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 1440x900 | 1440 / 1440 | 0 / 0 | 0 / 0 / 0 | 0 |
| itinerary | 1920x1080 | 1920 / 1920 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 320x568 | 320 / 320 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 375x812 | 375 / 375 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 430x932 | 430 / 430 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 768x1024 | 768 / 768 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 1024x1366 | 1024 / 1024 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 1366x768 | 1366 / 1366 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 1440x900 | 1440 / 1440 | 0 / 0 | 0 / 0 / 0 | 0 |
| reviews | 1920x1080 | 1920 / 1920 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 320x568 | 320 / 320 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 375x812 | 375 / 375 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 430x932 | 430 / 430 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 768x1024 | 768 / 768 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 1024x1366 | 1024 / 1024 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 1366x768 | 1366 / 1366 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 1440x900 | 1440 / 1440 | 0 / 0 | 0 / 0 / 0 | 0 |
| safaris | 1920x1080 | 1920 / 1920 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 320x568 | 320 / 320 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 375x812 | 375 / 375 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 430x932 | 430 / 430 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 768x1024 | 768 / 768 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 1024x1366 | 1024 / 1024 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 1366x768 | 1366 / 1366 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 1440x900 | 1440 / 1440 | 0 / 0 | 0 / 0 / 0 | 0 |
| zanzibar | 1920x1080 | 1920 / 1920 | 0 / 0 | 0 / 0 / 0 | 0 |

Every page was captured at all eight requested sizes. For widths other than 1440px, this assesses responsive layout quality; Figma has no matching frame. Carousels intentionally retain off-screen slides in a horizontal scroll container. Menu/dropdown and modal states are covered separately in the functional evidence.
