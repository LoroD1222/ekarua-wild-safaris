# Interaction test report

The full Playwright run and targeted retests recorded **108 passed, 0 failed, 0 skipped, 0 flaky** across unique test cases. 1,304 of 1,304 inventoried links passed their browser activation checks. An internal link passes when it opens the intended route or fragment and shows the landing heading, target or inquiry dialog. For external links, the browser records activation of the intended destination, followed by a read-only HTTP check. Email and telephone controls were checked through browser handoff to their registered URI schemes. [Link results](link-activations.tsv)

| External destination | HTTP check |
| --- | --- |
| [ekaruawildsafaris.com](https://ekaruawildsafaris.com/destination/arusha-national-park/) | 200 |
| [ekaruawildsafaris.com](https://ekaruawildsafaris.com/terms-conditions/) | 200 |
| [wa.me](https://wa.me/255741431612) | 200 |
| [facebook.com](https://www.facebook.com/profile.php?id=61567020954113) | 200 |
| [google.com](https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha) | 200 |
| [instagram.com](https://www.instagram.com/ekaruawildsafaris/) | 200 |
| [safaribookings.com](https://www.safaribookings.com/p6833) | 200 |
| [tripadvisor.co.uk](https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html) | 403 from provider to the automated request |

The inquiry tests cover empty, focused, invalid and filled mail form states, disabled submit while sending, failure feedback, retry, success feedback and context-prefilled inquiry. The local API returned its missing-configuration response with Resend disabled. The success and temporary failure responses were controlled. Live delivery requires a configured Resend sender and an authorized test. The tests stopped email, calls and WhatsApp at the browser or local service handoff. [Inquiry endpoint](../../app/api/inquiry/route.ts)

Targeted retests covered every day link after replacing animated popup repositioning with a single move. The climbing CTA reused the existing orange arrow asset after the original export clipped it. Behavioral regression coverage includes all catalog categories and pagination, filter combinations and empty results, the right day in both itinerary map views, photo navigation by keyboard and touch, all disclosures and dialogs, focus restoration, and the 43 legacy itinerary redirects. [Playwright tests](../../tests/color-interactions.spec.ts) · [Map tests](../../tests/route-map.spec.ts) · [Migration tests](../../tests/itinerary-migration.spec.ts)

The final default capture recorded zero console and failed-request entries. [Recorded browser diagnostics](audit-summary.json)
