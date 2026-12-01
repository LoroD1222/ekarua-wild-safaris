# Seven-route SEO audit

Rendered metadata and initial server HTML were checked independently for every route. Seven unique titles and descriptions, absolute canonical destinations, explicit index/follow, Open Graph title/description/image and Twitter large-image cards are present. A production HTML request exposes each route's main heading and content; client controls enhance server-rendered cards rather than hiding all content until JavaScript loads.

## Route matrix

| Route | Title | Description | H1 count | Canonical | Robots | OG / Twitter | Schema |
| --- | --- | --- | --- | --- | --- | --- | --- |
| / | Private Tanzania Safari Tours | Explore Tanzania wildlife safaris, the Serengeti Great Migration, mountain climbs and Zanzibar beach escapes with Ekarua Wild Safaris. | 1 | https://ekaruawildsafaris.com | index, follow | Present | TravelAgency |
| /safaris | Tanzania Safari Itineraries \| Ekarua Wild Safaris | Browse private Tanzania itineraries for wildlife safaris, Great Migration trips, Kilimanjaro climbs and beach escapes. | 1 | https://ekaruawildsafaris.com/safaris | index, follow | Present | TravelAgency |
| /safaris/wildebeest-migration-mara-river-crossing | 7-Day Wildebeest Migration Safari at the Mara River \| Ekarua Wild Safaris | Follow the Great Migration through the northern Serengeti on a seven-day private itinerary centered on the Mara River crossing. | 1 | https://ekaruawildsafaris.com/safaris/wildebeest-migration-mara-river-crossing | index, follow | Present | TouristTrip, BreadcrumbList, TravelAgency |
| /reviews | Ekarua Wild Safaris Guest Reviews \| Ekarua Wild Safaris | Read guest stories about Tanzania wildlife safaris, mountain climbs, honeymoons and Zanzibar trips. | 1 | https://ekaruawildsafaris.com/reviews | index, follow | Present | TravelAgency |
| /about | About Our Tanzania Safari Company \| Ekarua Wild Safaris | Meet the Arusha-based team behind private Tanzania safaris, Kilimanjaro and Mount Meru climbs, and Zanzibar escapes. | 1 | https://ekaruawildsafaris.com/about | index, follow | Present | TravelAgency |
| /climbing | Climb Kilimanjaro and Mount Meru \| Ekarua Wild Safaris | Compare Kilimanjaro trekking routes and explore Mount Meru climbs, preparation and the best times to go. | 1 | https://ekaruawildsafaris.com/climbing | index, follow | Present | TravelAgency |
| /zanzibar | Zanzibar Beach Holidays \| Ekarua Wild Safaris | Explore Zanzibar beach holidays, Stone Town, island experiences and ways to combine a beach stay with a Tanzania safari. | 1 | https://ekaruawildsafaris.com/zanzibar | index, follow | Present | TravelAgency |

Page headings were corrected without restyling: card headings now sit under their section headings; decorative step numbers, prices, avatar initials and numeric rating aggregates are ordinary text. Decorative numerals also retain readable foregrounds after retagging; their semantics were not used to bypass contrast corrections. The shared Why travel text is a true H2. All pages retain one primary H1. See `final/audit.json` for the complete heading outline.

## Search intent and keyword map

| Route | Primary phrase | Secondary phrases | Intent | Supported topics | Internal linking |
| --- | --- | --- | --- | --- | --- |
| / | private Tanzania safaris | Tanzania safari company; wildlife safaris | Commercial discovery | Safari experiences, destinations, guide expertise | Catalog, About, reviews, climbing, Zanzibar |
| /safaris | Tanzania safari itineraries | Serengeti safari tours; Great Migration itineraries | Browse / compare trips | Duration, destinations, budget, categories | Mara crossing itinerary, climbing route anchors, trip inquiries |
| /safaris/wildebeest-migration-mara-river-crossing | Mara River Crossing safari | 7 day wildebeest migration safari; northern Serengeti | Product investigation / inquiry | Day plan, Kogatende, inclusions, accommodation | Catalog, related trips, reviews, inquiry |
| /reviews | Ekarua Wild Safaris reviews | Tanzania safari guest reviews | Brand reputation | Guest accounts, platform sources, trip categories | About, catalog, external review platforms |
| /about | Tanzania safari company in Arusha | Ekarua Wild Safaris; local safari guides | Brand / operator investigation | Arusha team, guide experience, services | Reviews, catalog, climbing, Zanzibar |
| /climbing | Kilimanjaro and Mount Meru climbing | Kilimanjaro routes; Lemosho; Machame; Meru trek | Compare / plan a climb | Route duration, preparation, seasons, route finder | Named route anchors, catalog Kilimanjaro filter, inquiry |
| /zanzibar | Zanzibar beach holidays | Zanzibar honeymoon; safari and beach holiday | Plan / inquire about beach stay | Island experiences, packages, seasons, accommodation | Safari catalog, blend trip inquiry, About |

This map is based on the supplied content and the business's current public pages, not paid keyword-volume research. It does not assert traffic estimates or offer unverified services. The homepage targets broad operator discovery; the catalog targets comparisons; the itinerary targets the specific crossing experience; reviews and About serve branded trust queries; climbing and Zanzibar retain separate intents. No keyword stuffing was introduced.

## Technical checks

- Sitemap returns the seven intended public routes exactly once; API, query-filter combinations and assets are excluded.
- robots.txt permits crawling and points to the public sitemap. There is no accidental noindex or localhost canonical.
- Query variants canonicalize to the unfiltered catalog. Root canonical serialization without a trailing slash is URL-equivalent to the root URL.
- Internal routes return 200 and fragment targets exist. Breadcrumb links and route finder anchors were activated. No empty href or bare # placeholder remains among rendered links.
- Every page is reachable through navigation, content links or the footer. Source-domain contact, terms and Arusha URLs are existing public routes outside these seven local pages and need a migration plan.
- Local image URLs resolve, dimensions are declared and lower content uses lazy loading. Hero images are prioritized; AVIF/WebP negotiation retains the original photography. Link-card background photos use empty alt where the visible card text supplies the same destination; decorative brush edges/icons are empty alt. Informative guide photos have descriptions. Photo buttons have accessible names.
- Long exported filenames include provenance hashes; renaming every asset would add churn without search value. Social images are absolute URLs to actual local assets. Their final public delivery must be checked after deployment.
- The static TravelAgency JSON-LD uses supplied name, email, phone and Arusha/Tanzania locality. The itinerary additionally has TouristTrip and BreadcrumbList. JSON parses and matches the visible route. No fabricated aggregate rating, Review, FAQPage, offers/prices or detailed postal address was added.

Structured data was checked for JSON syntax and content consistency, not submitted to a live Google Rich Results validation service. No rich-result eligibility is promised. Search indexing, CrUX and Search Console coverage require a verified live deployment.

## Remaining content and launch dependencies

The missing itinerary detail paragraphs, FAQ answers, rating discrepancy, review/photo publication rights, policy and seventh climbing route are recorded in [text content audit](text-content-audit.md). Accurate editorial content matters more than adding schema. Set SITE_URL to the final HTTPS origin and recheck sitemap/canonicals/social images after domain migration.
