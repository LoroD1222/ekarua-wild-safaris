# Ekarua Wild Safaris · Sanity and image SEO audit

Audited on 12 December 2026, Tanzania time. Production uses Sanity project `hi6h17j9` and dataset `production`. The website fixes shipped on GitHub `main`. [Release commit](https://github.com/LoroD1222/ekarua-wild-safaris/commit/80af0f5e9b83912a7dd4f5ebf29f7fc88d500c87)

## What was wrong

The production website had no Sanity project configured in Vercel. The catalog still showed 36 trips because it could read a bundled copy. Comparing published covers exposed the mismatch. All 22 itineraries with an uploaded Sanity cover used a different image in their live share previews. The remaining 14 itineraries use existing imported covers.

The 10 general pages lacked image descriptions in their social metadata. The sitemap listed 46 pages without any image entries. Some itinerary cards and galleries also discarded the description available for a photo.

## What changed

Production now reads published itineraries from Sanity. A production build fails if the project ID is missing. The catalog checks whether an uploaded asset resolves before choosing it, and a failed itinerary request gives the visitor a retry button and a way to reach the trip planner.

The website uses the published cover and description on itinerary pages, cards and social previews. Each itinerary’s structured data identifies the cover. The sitemap names a primary image for each page. Descriptive text was added to informative gallery photos. Decorative graphics can have empty alternative text. [Google image SEO guidance](https://developers.google.com/search/docs/appearance/google-images)

## Verification

| Check | Result |
| --- | --- |
| Studio and dataset | The hosted editor reached the sign-in screen. The Studio schema and build passed. Sanity validated 65 production documents with zero errors and zero warnings. |
| Published content | The production dataset contained 36 published itineraries. Each had a unique site route. All 22 uploaded covers had a description. |
| Full production crawl | All 46 sitemap pages returned HTTP 200 and had one primary heading, a self-referencing canonical URL, and unique titles and descriptions. The crawl found zero pages marked noindex. The robots file allows crawling and points to the live sitemap. |
| Image search and sharing | The live sitemap contained 46 image entries. All 36 itinerary pages included the cover in their trip structured data. All 46 pages included Open Graph and Twitter image descriptions. For all 22 uploaded covers, the live share image and both descriptions matched the published Sanity record. |
| Image sources | All 250 distinct source URLs found in page images and social previews responded with an image content type. This includes local artwork, itinerary photography and assets hosted on Sanity’s image CDN. |
| Live image delivery | A browser decoded a published itinerary hero and a catalog card. The production image optimizer returned image data for all 22 uploaded covers. |
| Gallery and captions | The 18 review thumbnails now reuse their photo descriptions when opened. The review filter, keyboard dismissal, enlarged image label and small-text contrast passed the browser test. |
| Local release tests | Lint and the website build passed. Automated SEO and accessibility checks passed on 11 routes. The sitemap and itinerary migration checks passed. |
| Publishing and recovery simulation | An isolated server picked up a simulated published title change after 70 seconds without rebuilding. During a simulated Sanity outage, the retry screen appeared and recovered the itinerary after service resumed. |

## What editors can change

In the hosted Studio, open **Itineraries**, select a trip, make the edit and choose **Publish**. The Studio requires an image description when an editor uploads a trip photo. The website reads the published version, and its cache refreshes on requests after roughly a minute. The catalog, itinerary pages, and itinerary selections on Home and Zanzibar use Sanity. General page copy, the community gallery and review content are maintained in the website code. [Open Studio](https://ekarua-wild-safaris.sanity.studio/) · [Live catalog](https://www.ekaruawildsafaris.com/safaris) · [Sanity published content](https://www.sanity.io/docs/content-lake/perspectives)

## Scope limits

Production content was read only. The audit verified delivery of existing published edits on the live domain and used an isolated simulation for a new publish and an outage. An individual editor’s ability to complete sign-in and press **Publish** remains unverified. Search Console indexing, rankings and image-search traffic require separate evidence from the site's Search Console property.

## Field-by-field verification on 12 December 2026

The public Studio manifest identifies the Ekarua production workspace. Its complete schema matches the schema generated from the updated repository. The hosted editor exposes **Itineraries** and **Accommodations**. Validation of 65 production documents reported zero errors and warnings. [Hosted Studio manifest](https://ekarua-wild-safaris.sanity.studio/static/create-manifest.json)

| Studio fields | Verified website behavior |
| --- | --- |
| Title, slug, category, secondary categories, destinations, duration and starting price | The live catalog contained all 36 itineraries in the expected order. All eight populated category filters and all 19 destination filters returned the expected trips. Detail pages showed the published title, duration and price or “On request”. Imported URLs retain their existing redirects. |
| Summary, overview, cover, cover description and imported cover alt text | All 36 overviews and 22 uploaded covers matched production. An isolated itinerary demonstrated a custom summary in the hero and search metadata, and an imported cover description in the hero and social metadata. |
| Highlight labels and icons, inclusions and exclusions | The live pages contained all 107 published highlight labels, 259 inclusions and 180 exclusions. The preview showed the selected highlight icon and updated list text. |
| Day label, heading, place, paragraphs, meals, visitor note and accommodation note | The comparison covered 183 published day entries. A custom day label appeared visibly in the preview. Meal badges and both kinds of notes followed their edited values. |
| Day image, overnight image, imported image descriptions and positions | The preview displayed the selected image even when an editor reused the same asset for the cover, day and lodge. Each use retained its own description. Imported day and lodge photos retained their alt text and positioning. |
| Saved accommodation reference and inline overnight stay | The preview followed the reference to the saved lodge name, area, description, image and caption. It used the inline stay when a saved reference was unavailable. A photo caption appears with its photo. Production had no published saved lodges at the time of this check. |
| Stop name, coordinates, display label, day numbers and target day | All 121 published stop names and display labels matched their live itineraries. An isolated single-stop route displayed its marker at the supplied coordinates and opened the selected itinerary day. |
| Source URL, catalog order and imported image sources | These are import-managed values. The catalog order and legacy redirects were checked separately from editor inputs. |

The field audit found that the website had omitted saved accommodation references and imported cover alt text that were already present in the hosted editor. It also found that a single map stop or a deliberately reused uploaded photo could disappear. The website now respects those selections. Editable categories also carry through to the featured homepage cards.

The live comparison was read-only. Unused fields were exercised through the website's actual query and rendering code with isolated records. A separate authenticated production API dry run accepted draft creation, editing and publishing without saving a document. A real publish under an individual editor's account remains untested.
