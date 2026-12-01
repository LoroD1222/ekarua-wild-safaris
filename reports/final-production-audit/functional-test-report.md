# Functional regression

Fresh baseline: all original 15 tests passed. Final suite: **42 tests passed** against the production build. Original coverage was retained; new coverage exercises the DOM inventory, all pages, form states, filters, keyboard behavior, metadata and WCAG scans. See `final-tests.log` and `functional/`.

| Area | Verification | Result |
| --- | --- | --- |
| All seven routes | HTTP 200, one H1, decoded images, no missing asset placeholders or browser errors | Pass |
| Navigation and footer | Every visible link clicked in desktop/mobile inventory; real menu-to-catalog-to-itinerary navigation; active states and fragments checked | Pass |
| Mobile menus | Open/close, submenu Enter/Space and Escape focus restoration at 320px | Pass |
| Catalog | Every select option, all category tabs, actual counts, combinations, no results, clear, all sorting modes, URL initial state | Pass |
| Reviews | All categories with expected counts and selected author; both sort modes; every photo and platform link | Pass behavior; content approval outstanding |
| Carousels | Scrolling changes position; arrows without overflow disabled; card hit targets | Pass |
| Itinerary | All seven day disclosures, Expand all/collapse all, map stop opens matching day, anchor targets | Pass controls; five full descriptions absent |
| Galleries | Every visible trigger, native dialog, three-photo previous/next and arrow navigation, close/focus | Pass |
| Inquiry | Every visible field, validation, prefill, pending, errors, mocked success, modal focus containment | Pass UI/API validation; live delivery not verified |
| Server | Origin 403, oversized body 413, invalid fields 400, honeypot 200, missing mail credentials 503 | Pass |
| Climbing / Zanzibar / About / Home | All cards, route finder anchors, inquiry CTAs, shared contact links and accordions | Pass activation and targets |

## External links

| URL | HTTP status | Redirects | Interpretation |
| --- | --- | --- | --- |
| https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | 200 | 0 | Resolves |
| https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | 403 | 0 | Automation blocked; verify manually before launch |
| https://www.safaribookings.com/p6833 | 200 | 0 | Resolves |
| https://wa.me/255741431612 | 200 | 1 | Resolves; WhatsApp app redirect expected |
| https://www.instagram.com/ekaruawildsafaris/ | 200 | 0 | Resolves |
| https://ekaruawildsafaris.com/destination/arusha-national-park/ | 200 | 0 | Resolves |
| https://ekaruawildsafaris.com/contact/ | 200 | 0 | Resolves |
| https://ekaruawildsafaris.com/terms-conditions/ | 200 | 0 | Resolves |

Tripadvisor's 403 is an automated-access restriction and is not sufficient evidence that the listing is broken. The linked listing is independently discoverable. Google/Instagram resolution is not a guarantee of external sign-in or app availability. `mailto:` and `tel:` destinations were inspected without initiating messages or calls.

## Limits

Chromium desktop/mobile emulation is the tested browser environment; Safari/Firefox and real touch hardware were not tested. Live email is unavailable without credentials and no email was sent. All external clicks were prevented from triggering outgoing messages. Existing business-domain contact, terms and Arusha URLs currently resolve but must be preserved when domain hosting changes. No deployment is claimed.

```sh
PREVIEW_URL=http://127.0.0.1:3002 npm test
```
