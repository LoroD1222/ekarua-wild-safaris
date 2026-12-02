# Ekarua design QA and Sanity field map

December 2, 2026

## Section-by-section design QA

The Chromium review used 375 × 812, 768 × 1024 and 1440 × 900 for the primary pages. The Safari catalog, individual itinerary pages and sitemap read from Ekarua’s configured Sanity dataset in the local site. The planner and inquiry tests used simulated delivery.

The audit covered **52 routes**, with **237 section captures** and **64 interaction captures** across the seven main designs, plus all eight planner steps and confirmation at three widths. The 42 standard itinerary pages returned HTTP 200 at both widths, with no visible broken photos, page overflow or repeated cover and day-photo URLs on the same itinerary. **54 functional and responsive checks passed**, along with the production build, lint, type checking and Sanity schema validation.

| Page | Sections and interactions reviewed |
|---|---|
| Home | Hero and ratings, Safari experiences, Why travel with us, destinations, Popular safaris, guest stories, contact options, FAQs, landscape and footer. Checked mobile navigation, both dropdowns, carousel controls and inquiry states. |
| Safaris | Hero, search fields, category filters, sorting, results grid, pagination, empty results, contact and footer. The catalog test reached all 43 itineraries. |
| Mara River itinerary | Hero, section navigation, overview, gallery, highlights, route map, quote card, all seven day panels, inclusions, guest stories, related safaris, FAQs and footer. |
| Other itinerary pages | Checked all 42 routes at 375 px and 1440 px for layout, visible images, and cover and day-photo reuse on the same page. |
| Reviews | Hero, platform ratings, category and sorting controls, review cards, guest-photo lightbox, write-a-review links and footer. |
| About | Hero, company story, guide facts, journey types, Why travel with us, licensing badges, contact and footer. |
| Climbing | Hero, mountain overview, route cards, Mount Meru, preparation, route finder, seasons, the connected three-step booking section, contact and footer. |
| Zanzibar | Hero, the three island stories, packages, Safari + Zanzibar offer, seasons, stay types, contact and footer. |
| Plan Your Trip | Header, progress, experience and group cards, dates, duration, accommodation icons, budget, notes, international contact, validation and confirmation. |
| Terms & Conditions and Privacy | Header, headings, body, email link and shared footer. Reviewed the layout and link behavior. |

- **Mara River reviews.** The fixed-height dark artwork covered part of the following heading at desktop widths. It now follows the size of the reviews section and clears the heading.
- **Mobile trip planner.** The floating WhatsApp shortcut could cover the Next or Send button when it crossed the same part of the viewport. The form actions now leave room for it on phone and tablet layouts.
- **Capture coverage.** The screenshot audit now includes the climbing booking section and targets both navigation disclosures, including desktop and mobile open states.
- **Remaining contrast.** All ten production pages passed the metadata checks. The sole automated accessibility rule flagged was color contrast, for 38 white labels on the requested bright orange at 2.31:1. The existing higher-contrast mode uses a darker orange for the shared CTAs. [WCAG contrast requirements](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

## Golden Dream’s Sanity fields and the Ekarua connection

Golden Dream’s Studio separates trips, accommodations, reviews, review categories and a single settings document. It keeps image descriptions with the images and uses references for related trips, guest reviews and reusable accommodations. Its itinerary fields separate marketing copy, day plans, pricing, practical information and publishing. The source is the local Golden Dream project under `studio/schemaTypes` and `src/sanity/content.ts`.

### Keep the itinerary fields Ekarua already reads

| Golden Dream | Ekarua field and type | Ekarua use |
|---|---|---|
| `title`, `slug`, `tripType`, `destinations` | `title` string, `slug` slug, `category` select, `alsoListedUnder` select list, `destination` string array | Heading, catalog categories and filters, canonical URL. Preserve existing slugs and legacy redirects. |
| `durationDays`, `startingPrice`, `currency` | `days` positive integer, `price` optional USD number | Duration and starting price. An empty price shows “Price on request.” |
| `summary`, `overviewParagraphs` | `summary` text, `overview` ordered text array | Hero summary or SEO description and trip overview. |
| `heroImage` and shared image object | `cover` image with required alt text | Catalog and itinerary images. Existing artwork provides the fallback for imported entries. |
| `days[]` | `stages[]` with label, heading, place, paragraphs, photo, meals, note and optional stay details | Ordered itinerary panels, including day trips whose stages can be morning or afternoon. |
| `routeStops[]` and `dayNumber` | `routeStops[]` with name, `point` geopoint, `dayLabel`, `days[]` and optional `targetDay` | Route map and links to itinerary panels. Ekarua supports multiple days at one stop. |
| `inclusions`, `exclusions` | `included[]`, `excluded[]` | Clear list of what the operator includes in the price. |

### Add these when the remaining sections are connected

| Editor feature | Fields to add for Ekarua | Where they render |
|---|---|---|
| Itinerary presentation | `gallery[]` with image, alt text and optional caption, `highlights[]` with label and optional approved icon, `faqs[]` with question and answer, and ordered `relatedTrips[]` references | The existing Mara gallery, Highlights, FAQ and Related cards first. Other trip routes can use the same fields when their sections are added. Existing trip content supplies the fallback until editors publish replacements. |
| Guest reviews and categories | Review title, quote, guest display name, rating 1–5, visit date, source name and URL, photos and alt text, category and trip references, homepage and trip placement, order. Category name and slug. | Homepage guest stories, Reviews filters and itinerary guest stories. Store a month-only display value when the exact visit date is unavailable. |
| Site settings | A single document with business name, description, logo and alt text, public location, phone numbers, WhatsApp number and greeting, public email and social links. Store platform names, URLs and aggregate ratings together. | Navigation, footer, contact cards, chat button and review badges. |
| Reusable accommodations | Name, slug, type, area, description, gallery, website and order. Reference them from itinerary stages and keep the current inline stay fields for imported records. | Day panels. Keep Zanzibar’s stay-type cards as editable marketing categories if individual lodges aren’t being presented there. |
| Featured and destination cards | Ordered itinerary references for Popular safaris, plus destination name, slug, short description, image and alt text when the destination grid needs editorial control. Reference itineraries for Zanzibar packages and climb routes. | Homepage carousels, destinations, Zanzibar and Climbing. Links, prices and trip titles can then come from the same itinerary records as the catalog. |
| Additional trip details | Optional experiences, tiered prices, packing and booking notes when Ekarua supplies the content. | Add only to itineraries that can display these details. Keep currency as USD until the booking flow supports other currencies. |

The itinerary read path and seed data already exist. The next connection is for the additional content groups above. Keep the two companies’ datasets separate. Confirm the Ekarua Studio owner can publish, then test one sample of each new document type in a preview before switching public sections to it. Keep Resend credentials and private form submissions outside the public Sanity dataset. No CMS records or credentials were changed during this audit.

[Ekarua Studio itinerary schema](../studio/schema/itinerary.ts) · [Published itinerary queries](../sanity/itineraries.ts) · [Sanity setup](../README.md#edit-itineraries-in-sanity)
