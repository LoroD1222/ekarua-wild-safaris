# Page-by-page SEO audit

| Route | Main topic | Canonical path | Social image |
| --- | --- | --- | --- |
| `/` | Private Tanzania safari tours | `/` | Desktop zebra hero |
| `/safaris` | Tanzania safari itineraries | `/safaris` | Elephant hero |
| `/safaris/wildebeest-migration-mara-river-crossing` | 7-day Mara River migration itinerary | Same as route | Mara River herd |
| `/reviews` | Ekarua guest reviews | `/reviews` | Guest photo |
| `/about` | Arusha safari company | `/about` | Team and safari vehicle |
| `/climbing` | Kilimanjaro and Mount Meru | `/climbing` | Kilimanjaro landscape |
| `/zanzibar` | Zanzibar beach holidays | `/zanzibar` | Zanzibar coast |

Each measured route has a unique title and description, one H1, canonical URL, Open Graph metadata, Twitter card and indexable robots settings. The Reviews title now applies the brand template once. The shared layout emits TravelAgency JSON-LD based on project contact settings. The Mara page also emits TouristTrip and BreadcrumbList with its published route. No new aggregate review schema was added.

The sitemap contains the core pages and the published itinerary catalog. Regression tests check legacy itinerary redirects and verify that redirected pages resolve. The findings cover the production build served locally. Live search indexing, redirects on the hosted domain and Search Console status were outside the available evidence.

[Per-page metadata and headings](evidence/final-inspection/audit.json) · [SEO and redirect tests](evidence/final-tests.log)
