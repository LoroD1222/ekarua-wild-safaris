# Complete interaction inventory

962 per-page/device control checks were individually activated and recorded from the rendered DOM, including controls revealed by opening native details. Repeated shared navigation/footer occurrences are retained deliberately. These are test records rather than distinct DOM nodes; photo controls are verified in both the gallery and generic-button passes. The inventory comes from actual execution in `tests/audit.spec.ts`; raw per-page records are in `functional/`. The full closed/open DOM inventory is also in `final/audit.json`.

Anchor clicks were checked for pointer accessibility and correct emitted destinations. Default navigation was intercepted after activation to avoid sending external requests or leaving the page; all local route targets were separately requested and fragment IDs verified. End-to-end navigations are covered by the original route/menu tests. External HTTP resolution was checked separately. A passing activation does not certify the accuracy or publication approval of business content.

| Page | Viewport group | Name / visible label | Type | Expected | Actual | Result |
| --- | --- | --- | --- | --- | --- | --- |
| / | desktop | Safaris | summary | Toggle content | Content state toggled | pass |
| / | desktop | Do I need a visa? | summary | Toggle content | Content state toggled | pass |
| / | desktop | Is Tanzania safe to visit? | summary | Toggle content | Content state toggled | pass |
| / | desktop | When is the best time to go on safari? | summary | Toggle content | Content state toggled | pass |
| / | desktop | What's included in the price? | summary | Toggle content | Content state toggled | pass |
| / | desktop | What should I pack? | summary | Toggle content | Content state toggled | pass |
| / | desktop | How do I book and pay? | summary | Toggle content | Content state toggled | pass |
| / | desktop | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| / | desktop | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| / | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| / | desktop | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| / | desktop | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| / | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| / | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| / | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| / | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| / | desktop | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | desktop | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| / | desktop | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | desktop | View all experiences | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | desktop | 01 Wildlife Safaris Game drives through Tanzania's great parks. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | desktop | 02 Great Migration Millions of wildebeest on the move. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| / | desktop | 03 Kilimanjaro & Mount Meru Climb Africa's highest peaks. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | desktop | 04 Cultural Tours Time with Maasai and local communities. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| / | desktop | 05 Honeymoons Romantic safaris and beach escapes. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| / | desktop | 06 Day Trips Big experiences in a single day from Arusha. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | desktop | Explore destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | desktop | Africa's highest peak Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | desktop | Island escape Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| / | desktop | National park Tarangire | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| / | desktop | National park Serengeti | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| / | desktop | Conservation area Ngorongoro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| / | desktop | National park Lake Manyara | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| / | desktop | Cultural | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| / | desktop | 7 days Great Migration Wildebeest Migration: Mara River Crossing Arusha Serengeti Mara River From $3,800 pp | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris/wildebeest-migration-mara-river-crossing | pass |
| / | desktop | 7 days Wildlife Serengeti & Ngorongoro Crater Fly-in Arusha Serengeti Ngorongoro From $5,000 pp | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Wildlife#inquiry | pass |
| / | desktop | 7 days Honeymoon Romantic Safari and Beach Escape Safari Zanzibar From $4,800 pp | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Honeymoon#inquiry | pass |
| / | desktop | View all safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | desktop | or let us build one around you | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #inquiry | pass |
| / | desktop | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| / | desktop | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | desktop | SB 5.0 SafariBookings | link | Activate destination and resolve internal target | Activated correct destination → https://www.safaribookings.com/p6833 | pass |
| / | desktop | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | desktop | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | desktop | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | desktop | Read all reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| / | desktop | Web form Get a tailor-made plan for your dates RECOMMENDED | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| / | desktop | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| / | desktop | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| / | desktop | Ask a specialist | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| / | desktop | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| / | desktop | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| / | desktop | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| / | desktop | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| / | desktop | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| / | desktop | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| / | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| / | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| / | desktop | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| / | desktop | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| / | desktop | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| / | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| / | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| / | desktop | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | desktop | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| / | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| / | desktop | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| / | desktop | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| / | desktop | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| / | desktop | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| / | desktop | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| / | desktop | Previous slide | button | Operate its component | Component action verified | pass |
| / | desktop | Next slide | button | Operate its component | Component action verified | pass |
| / | desktop | All trips | button | Operate its component | Component action verified | pass |
| / | desktop | Great Migration | button | Operate its component | Component action verified | pass |
| / | desktop | Wildlife | button | Operate its component | Component action verified | pass |
| / | desktop | Honeymoon | button | Operate its component | Component action verified | pass |
| / | desktop | Previous slide | button | Disabled when no further slides | Disabled | pass |
| / | desktop | Next slide | button | Disabled when no further slides | Disabled | pass |
| /about | desktop | Safaris | summary | Toggle content | Content state toggled | pass |
| /about | desktop | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /about | desktop | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /about | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /about | desktop | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /about | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /about | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /about | desktop | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /about | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /about | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /about | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /about | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /about | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /about | desktop | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /about | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | desktop | 01 Wildlife safaris Game drives through the Serengeti and Ngorongoro. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /about | desktop | 02 Kilimanjaro & Meru Climbs on Tanzania's great peaks. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /about | desktop | 03 Cultural tours Time with local communities. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /about | desktop | 04 Zanzibar beach White sand to end your trip. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /about | desktop | Web form Get a tailor-made plan for your dates RECOMMENDED | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /about | desktop | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /about | desktop | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /about | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /about | desktop | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /about | desktop | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /about | desktop | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /about | desktop | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /about | desktop | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /about | desktop | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /about | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /about | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /about | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /about | desktop | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /about | desktop | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /about | desktop | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /about | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /about | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /about | desktop | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /about | desktop | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /about | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /about | desktop | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /about | desktop | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /about | desktop | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /about | desktop | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /about | desktop | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /climbing | desktop | Safaris | summary | Toggle content | Content state toggled | pass |
| /climbing | desktop | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /climbing | desktop | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /climbing | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /climbing | desktop | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /climbing | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /climbing | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /climbing | desktop | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /climbing | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /climbing | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /climbing | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /climbing | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /climbing | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /climbing | desktop | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /climbing | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /climbing | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /climbing | desktop | Plan your climb | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /climbing | desktop | SCENIC 8 Days Highest success rate Lemosho Route From $4,500 pp Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lemosho%20Route#inquiry | pass |
| /climbing | desktop | MOST POPULAR 7 Days Most popular Machame Route From $3,800 pp Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Machame%20Route#inquiry | pass |
| /climbing | desktop | BEGINNER FRIENDLY 6 Days Best for beginners Marangu Route From $3,800 pp Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Marangu%20Route#inquiry | pass |
| /climbing | desktop | NORTHERN APPROACH 7 Days Good in rainy season Rongai Route Price on request Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Rongai%20Route#inquiry | pass |
| /climbing | desktop | STEEP & DIRECT 6 Days For expert hikers Umbwe Route Price on request Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Umbwe%20Route#inquiry | pass |
| /climbing | desktop | LONGEST ROUTE 9 Days Highest success rate Northern Circuit Route Price on request Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Northern%20Circuit%20Route#inquiry | pass |
| /climbing | desktop | 3 DAYS 3 Days Mount Meru Climbing Park fees · Airport transfers | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=3-Day%20Mount%20Meru%20Climb#inquiry | pass |
| /climbing | desktop | 4 DAYS 4 Days Mount Meru Climbing Park fees · Airport transfers | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=4-Day%20Mount%20Meru%20Climb#inquiry | pass |
| /climbing | desktop | FIRST CLIMB Marangu or Machame | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #machame | pass |
| /climbing | desktop | BEST SCENERY Lemosho or Machame | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #lemosho | pass |
| /climbing | desktop | ON A BUDGET Marangu | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #marangu | pass |
| /climbing | desktop | EXPERIENCED HIKERS Umbwe | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #umbwe | pass |
| /climbing | desktop | RAINY SEASON Rongai | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #rongai | pass |
| /climbing | desktop | BEST SUMMIT CHANCES 8-day Lemosho or 9-day Northern Circuit | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #northern-circuit | pass |
| /climbing | desktop | Web form Get a tailor-made plan for your dates RECOMMENDED | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /climbing | desktop | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /climbing | desktop | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /climbing | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /climbing | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /climbing | desktop | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /climbing | desktop | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /climbing | desktop | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /climbing | desktop | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /climbing | desktop | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /climbing | desktop | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /climbing | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /climbing | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /climbing | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /climbing | desktop | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /climbing | desktop | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /climbing | desktop | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /climbing | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /climbing | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /climbing | desktop | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /climbing | desktop | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /climbing | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /climbing | desktop | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /climbing | desktop | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /climbing | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /climbing | desktop | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /climbing | desktop | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /climbing | desktop | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /reviews | desktop | Safaris | summary | Toggle content | Content state toggled | pass |
| /reviews | desktop | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /reviews | desktop | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /reviews | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /reviews | desktop | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /reviews | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /reviews | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /reviews | desktop | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /reviews | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /reviews | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /reviews | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /reviews | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /reviews | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /reviews | desktop | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /reviews | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /reviews | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /reviews | desktop | 5.0 Read on Google | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /reviews | desktop | 4.8 Read on Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /reviews | desktop | 5.0 Read on SafariBookings | link | Activate destination and resolve internal target | Activated correct destination → https://www.safaribookings.com/p6833 | pass |
| /reviews | desktop | Load more reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /reviews | desktop | Review on Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /reviews | desktop | Review on Google | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /reviews | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /reviews | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /reviews | desktop | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /reviews | desktop | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /reviews | desktop | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /reviews | desktop | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /reviews | desktop | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /reviews | desktop | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /reviews | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /reviews | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /reviews | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /reviews | desktop | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /reviews | desktop | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /reviews | desktop | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /reviews | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /reviews | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /reviews | desktop | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /reviews | desktop | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /reviews | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /reviews | desktop | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /reviews | desktop | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /reviews | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /reviews | desktop | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /reviews | desktop | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /reviews | desktop | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | desktop | All reviews | button | Operate its component | Component action verified | pass |
| /reviews | desktop | Safaris | button | Operate its component | Component action verified | pass |
| /reviews | desktop | Kilimanjaro & Meru | button | Operate its component | Component action verified | pass |
| /reviews | desktop | Honeymoon | button | Operate its component | Component action verified | pass |
| /reviews | desktop | Family | button | Operate its component | Component action verified | pass |
| /reviews | desktop | Zanzibar | button | Operate its component | Component action verified | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | button | Operate its component | Component action verified | pass |
| /reviews | desktop | View all photos, enlarge Tanzania safari photo | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Safaris | summary | Toggle content | Content state toggled | pass |
| /safaris | desktop | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /safaris | desktop | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris | desktop | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris | desktop | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris | desktop | Tracking | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /safaris | desktop | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris | desktop | Itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris | desktop | GREAT MIGRATION 7 Days Wildebeest Migration: Mara River Crossing From $3,800 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris/wildebeest-migration-mara-river-crossing | pass |
| /safaris | desktop | WILDLIFE 3 Days Serengeti & Ngorongoro Classic Safari From $2,500 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Serengeti%20%26%20Ngorongoro%20Classic%20Safari#inquiry | pass |
| /safaris | desktop | WILDLIFE 4 Days Tanzania's Iconic Safari Circuit From $3,200 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Tanzania's%20Iconic%20Safari%20Circuit#inquiry | pass |
| /safaris | desktop | WILDLIFE 7 Days Serengeti & Ngorongoro Crater Fly-in Safari From $5,000 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Serengeti%20%26%20Ngorongoro%20Crater%20Fly-in%20Safari#inquiry | pass |
| /safaris | desktop | GREAT MIGRATION 8 Days Safari Wildebeest Calving (Ndutu Area) Price on request Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Safari%20Wildebeest%20Calving%20(Ndutu%20Area)#inquiry | pass |
| /safaris | desktop | HONEYMOON 7 Days Romantic Safari and Beach Escape From $4,800 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Romantic%20Safari%20and%20Beach%20Escape#inquiry | pass |
| /safaris | desktop | KILIMANJARO 8 Days Lemosho Route From $4,500 pp Park fees · Airport transfers VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#lemosho | pass |
| /safaris | desktop | KILIMANJARO 7 Days Machame Route From $3,800 pp Park fees · Airport transfers VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#machame | pass |
| /safaris | desktop | CULTURAL 4 Days Wildlife & Bushmen Experience Price on request Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Wildlife%20%26%20Bushmen%20Experience#inquiry | pass |
| /safaris | desktop | Web form Get a tailor-made plan for your dates RECOMMENDED | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /safaris | desktop | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /safaris | desktop | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /safaris | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris | desktop | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /safaris | desktop | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /safaris | desktop | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /safaris | desktop | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /safaris | desktop | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /safaris | desktop | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /safaris | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris | desktop | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /safaris | desktop | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /safaris | desktop | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /safaris | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris | desktop | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris | desktop | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /safaris | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris | desktop | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /safaris | desktop | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris | desktop | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /safaris | desktop | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /safaris | desktop | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /safaris | desktop | Search | button | Operate its component | Component action verified | pass |
| /safaris | desktop | All | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Wildlife | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Great Migration | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Kilimanjaro | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Honeymoon | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Cultural | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Day trips | button | Operate its component | Component action verified | pass |
| /safaris | desktop | Clear filters | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Safaris | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Arrival in Arusha Arusha B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Arusha to Central Serengeti Serengeti National Park B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Central to Northern Serengeti Kogatende B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Full day at the Mara River Northern Serengeti B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Northern Serengeti exploration Northern Serengeti B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Northern Serengeti to Ngorongoro Ngorongoro Conservation Area B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ngorongoro Crater & departure Ngorongoro → Arusha B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Do I need a visa? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Is Tanzania safe to visit? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | When is the best time to go on safari? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | What's included in the price? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | What should I pack? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | How do I book and pay? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Start planning | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Wildebeest%20Migration%3A%20Mara%20River%20Crossing#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Overview | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #overview | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Itinerary | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #itinerary | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | What's included | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #included | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #guest-reviews | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | FAQ | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #faq | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Start planning | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Wildebeest%20Migration%3A%20Mara%20River%20Crossing#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Arusha 1 , day 1 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-1 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 2 Central Serengeti , day 2 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-2 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 3 Kogatende , day 4 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-4 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 4 Ngorongoro , day 7 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-7 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 1 Arusha Day 1 & 7 , day 1 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-1 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 2 Central Serengeti Day 2 , day 2 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-2 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 3 Northern Serengeti (Kogatende) Days 3–5 , day 4 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-4 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 4 Ngorongoro Crater Days 6–7 , day 7 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-7 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Request a quote | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Or chat with us on WhatsApp | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | SB 5.0 SafariBookings | link | Activate destination and resolve internal target | Activated correct destination → https://www.safaribookings.com/p6833 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Read all reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | View all itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | WILDLIFE 7 Days Serengeti & Ngorongoro Crater Fly-in Safari From $5,000 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Serengeti%20%26%20Ngorongoro%20Crater%20Fly-in%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | GREAT MIGRATION 8 Days Safari Wildebeest Calving (Ndutu Area) Price on request Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Safari%20Wildebeest%20Calving%20(Ndutu%20Area)#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | HONEYMOON 7 Days Romantic Safari and Beach Escape From $4,800 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Romantic%20Safari%20and%20Beach%20Escape#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ask a specialist | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | View all photos, enlarge Serengeti itinerary photo | photo button | Open photo | Opened and closed modal | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | View all photos, enlarge Serengeti itinerary photo | photo button | Open photo | Opened and closed modal | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | View all photos, enlarge Serengeti itinerary photo | photo button | Open photo | Opened and closed modal | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | View all photos, enlarge Serengeti itinerary photo | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | View all photos, enlarge Serengeti itinerary photo | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | View all photos | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | desktop | Expand all days | button | Operate its component | Component action verified | pass |
| /zanzibar | desktop | Safaris | summary | Toggle content | Content state toggled | pass |
| /zanzibar | desktop | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /zanzibar | desktop | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /zanzibar | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /zanzibar | desktop | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /zanzibar | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /zanzibar | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /zanzibar | desktop | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /zanzibar | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /zanzibar | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /zanzibar | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /zanzibar | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /zanzibar | desktop | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /zanzibar | desktop | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | desktop | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | desktop | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /zanzibar | desktop | Plan your beach escape | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | desktop | View all trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Zanzibar | pass |
| /zanzibar | desktop | HONEYMOON 4 Days Zanzibar Honeymoon Tour All accommodation 24/7 service Price on request | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Zanzibar%20Honeymoon%20Tour#inquiry | pass |
| /zanzibar | desktop | BEACH 5 Days Zanzibar Beach Tour All accommodation Breakfast included Price on request | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Zanzibar%20Beach%20Tour#inquiry | pass |
| /zanzibar | desktop | SHORT BREAK 3 Days Zanzibar Beach Vacation All accommodation Breakfast included Price on request | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Zanzibar%20Beach%20Vacation#inquiry | pass |
| /zanzibar | desktop | View the trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Romantic%20Safari%20and%20Beach%20Escape#inquiry | pass |
| /zanzibar | desktop | Web form Get a tailor-made plan for your dates RECOMMENDED | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /zanzibar | desktop | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /zanzibar | desktop | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /zanzibar | desktop | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /zanzibar | desktop | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /zanzibar | desktop | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /zanzibar | desktop | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /zanzibar | desktop | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /zanzibar | desktop | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /zanzibar | desktop | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /zanzibar | desktop | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /zanzibar | desktop | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /zanzibar | desktop | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /zanzibar | desktop | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /zanzibar | desktop | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /zanzibar | desktop | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /zanzibar | desktop | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /zanzibar | desktop | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /zanzibar | desktop | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /zanzibar | desktop | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /zanzibar | desktop | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /zanzibar | desktop | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /zanzibar | desktop | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | desktop | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /zanzibar | desktop | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /zanzibar | desktop | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /zanzibar | desktop | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| / | mobile | Menu | summary | Toggle content | Content state toggled | pass |
| / | mobile | Safaris | summary | Toggle content | Content state toggled | pass |
| / | mobile | Do I need a visa? | summary | Toggle content | Content state toggled | pass |
| / | mobile | Is Tanzania safe to visit? | summary | Toggle content | Content state toggled | pass |
| / | mobile | When is the best time to go on safari? | summary | Toggle content | Content state toggled | pass |
| / | mobile | What's included in the price? | summary | Toggle content | Content state toggled | pass |
| / | mobile | What should I pack? | summary | Toggle content | Content state toggled | pass |
| / | mobile | How do I book and pay? | summary | Toggle content | Content state toggled | pass |
| / | mobile | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| / | mobile | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| / | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| / | mobile | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| / | mobile | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| / | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| / | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| / | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| / | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| / | mobile | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | mobile | Plan Your Trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | mobile | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| / | mobile | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | mobile | View all experiences | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | mobile | 01 Wildlife Safaris Game drives through Tanzania's great parks. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | mobile | 02 Great Migration Millions of wildebeest on the move. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| / | mobile | 03 Kilimanjaro & Mount Meru Climb Africa's highest peaks. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | mobile | 04 Cultural Tours Time with Maasai and local communities. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| / | mobile | 05 Honeymoons Romantic safaris and beach escapes. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| / | mobile | 06 Day Trips Big experiences in a single day from Arusha. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | mobile | Explore destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | mobile | Africa's highest peak Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | mobile | Island escape Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| / | mobile | National park Tarangire | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| / | mobile | National park Serengeti | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| / | mobile | Conservation area Ngorongoro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| / | mobile | National park Lake Manyara | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| / | mobile | Cultural | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| / | mobile | 7 days Great Migration Wildebeest Migration: Mara River Crossing Arusha Serengeti Mara River From $3,800 pp | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris/wildebeest-migration-mara-river-crossing | pass |
| / | mobile | 7 days Wildlife Serengeti & Ngorongoro Crater Fly-in Arusha Serengeti Ngorongoro From $5,000 pp | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Wildlife#inquiry | pass |
| / | mobile | 7 days Honeymoon Romantic Safari and Beach Escape Safari Zanzibar From $4,800 pp | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Honeymoon#inquiry | pass |
| / | mobile | View all safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| / | mobile | or let us build one around you | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #inquiry | pass |
| / | mobile | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| / | mobile | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | mobile | SB 5.0 SafariBookings | link | Activate destination and resolve internal target | Activated correct destination → https://www.safaribookings.com/p6833 | pass |
| / | mobile | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | mobile | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | mobile | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| / | mobile | Read all reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| / | mobile | Web form Get a tailor-made plan for your dates | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| / | mobile | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| / | mobile | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| / | mobile | Ask a specialist | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| / | mobile | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| / | mobile | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| / | mobile | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| / | mobile | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| / | mobile | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| / | mobile | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| / | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| / | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| / | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| / | mobile | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| / | mobile | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| / | mobile | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| / | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| / | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| / | mobile | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| / | mobile | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| / | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| / | mobile | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| / | mobile | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| / | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| / | mobile | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| / | mobile | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| / | mobile | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| / | mobile | Previous slide | button | Operate its component | Component action verified | pass |
| / | mobile | Next slide | button | Operate its component | Component action verified | pass |
| / | mobile | All trips | button | Operate its component | Component action verified | pass |
| / | mobile | Great Migration | button | Operate its component | Component action verified | pass |
| / | mobile | Wildlife | button | Operate its component | Component action verified | pass |
| / | mobile | Honeymoon | button | Operate its component | Component action verified | pass |
| / | mobile | Previous slide | button | Disabled when no further slides | Disabled | pass |
| / | mobile | Next slide | button | Disabled when no further slides | Disabled | pass |
| /about | mobile | Menu | summary | Toggle content | Content state toggled | pass |
| /about | mobile | Safaris | summary | Toggle content | Content state toggled | pass |
| /about | mobile | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /about | mobile | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /about | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /about | mobile | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /about | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /about | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /about | mobile | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /about | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /about | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /about | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /about | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /about | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /about | mobile | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /about | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | mobile | 01 Wildlife safaris Game drives through the Serengeti and Ngorongoro. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /about | mobile | 02 Kilimanjaro & Meru Climbs on Tanzania's great peaks. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /about | mobile | 03 Cultural tours Time with local communities. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /about | mobile | 04 Zanzibar beach White sand to end your trip. | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /about | mobile | Web form Get a tailor-made plan for your dates | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /about | mobile | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /about | mobile | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /about | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /about | mobile | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /about | mobile | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /about | mobile | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /about | mobile | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /about | mobile | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /about | mobile | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /about | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /about | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /about | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /about | mobile | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /about | mobile | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /about | mobile | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /about | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /about | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /about | mobile | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /about | mobile | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /about | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /about | mobile | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /about | mobile | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /about | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /about | mobile | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /about | mobile | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /about | mobile | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /climbing | mobile | Menu | summary | Toggle content | Content state toggled | pass |
| /climbing | mobile | Safaris | summary | Toggle content | Content state toggled | pass |
| /climbing | mobile | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /climbing | mobile | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /climbing | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /climbing | mobile | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /climbing | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /climbing | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /climbing | mobile | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /climbing | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /climbing | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /climbing | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /climbing | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /climbing | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /climbing | mobile | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /climbing | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /climbing | mobile | Plan your climb | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /climbing | mobile | SCENIC 8 Days Highest success rate Lemosho Route From $4,500 pp Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lemosho%20Route#inquiry | pass |
| /climbing | mobile | MOST POPULAR 7 Days Most popular Machame Route From $3,800 pp Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Machame%20Route#inquiry | pass |
| /climbing | mobile | BEGINNER FRIENDLY 6 Days Best for beginners Marangu Route From $3,800 pp Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Marangu%20Route#inquiry | pass |
| /climbing | mobile | NORTHERN APPROACH 7 Days Good in rainy season Rongai Route Price on request Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Rongai%20Route#inquiry | pass |
| /climbing | mobile | STEEP & DIRECT 6 Days For expert hikers Umbwe Route Price on request Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Umbwe%20Route#inquiry | pass |
| /climbing | mobile | LONGEST ROUTE 9 Days Highest success rate Northern Circuit Route Price on request Park fees · Airport transfers VIEW ROUTE | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Northern%20Circuit%20Route#inquiry | pass |
| /climbing | mobile | 3 DAYS 3 Days Mount Meru Climbing Park fees · Airport transfers | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=3-Day%20Mount%20Meru%20Climb#inquiry | pass |
| /climbing | mobile | 4 DAYS 4 Days Mount Meru Climbing Park fees · Airport transfers | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=4-Day%20Mount%20Meru%20Climb#inquiry | pass |
| /climbing | mobile | FIRST CLIMB Marangu or Machame | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #machame | pass |
| /climbing | mobile | BEST SCENERY Lemosho or Machame | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #lemosho | pass |
| /climbing | mobile | ON A BUDGET Marangu | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #marangu | pass |
| /climbing | mobile | EXPERIENCED HIKERS Umbwe | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #umbwe | pass |
| /climbing | mobile | RAINY SEASON Rongai | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #rongai | pass |
| /climbing | mobile | BEST SUMMIT CHANCES 8-day Lemosho or 9-day Northern Circuit | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #northern-circuit | pass |
| /climbing | mobile | Web form Get a tailor-made plan for your dates | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /climbing | mobile | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /climbing | mobile | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /climbing | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /climbing | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /climbing | mobile | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /climbing | mobile | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /climbing | mobile | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /climbing | mobile | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /climbing | mobile | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /climbing | mobile | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /climbing | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /climbing | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /climbing | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /climbing | mobile | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /climbing | mobile | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /climbing | mobile | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /climbing | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /climbing | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /climbing | mobile | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /climbing | mobile | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /climbing | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /climbing | mobile | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /climbing | mobile | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /climbing | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /climbing | mobile | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /climbing | mobile | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /climbing | mobile | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /reviews | mobile | Menu | summary | Toggle content | Content state toggled | pass |
| /reviews | mobile | Safaris | summary | Toggle content | Content state toggled | pass |
| /reviews | mobile | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /reviews | mobile | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /reviews | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /reviews | mobile | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /reviews | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /reviews | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /reviews | mobile | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /reviews | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /reviews | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /reviews | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /reviews | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /reviews | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /reviews | mobile | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /reviews | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /reviews | mobile | 5.0 Read on Google | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /reviews | mobile | 4.8 Read on Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /reviews | mobile | 5.0 Read on SafariBookings | link | Activate destination and resolve internal target | Activated correct destination → https://www.safaribookings.com/p6833 | pass |
| /reviews | mobile | Load more reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /reviews | mobile | Review on Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /reviews | mobile | Review on Google | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /reviews | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /reviews | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /reviews | mobile | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /reviews | mobile | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /reviews | mobile | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /reviews | mobile | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /reviews | mobile | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /reviews | mobile | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /reviews | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /reviews | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /reviews | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /reviews | mobile | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /reviews | mobile | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /reviews | mobile | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /reviews | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /reviews | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /reviews | mobile | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /reviews | mobile | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /reviews | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /reviews | mobile | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /reviews | mobile | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /reviews | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /reviews | mobile | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /reviews | mobile | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /reviews | mobile | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | photo button | Open photo | Opened and closed modal | pass |
| /reviews | mobile | All reviews | button | Operate its component | Component action verified | pass |
| /reviews | mobile | Safaris | button | Operate its component | Component action verified | pass |
| /reviews | mobile | Kilimanjaro & Meru | button | Operate its component | Component action verified | pass |
| /reviews | mobile | Honeymoon | button | Operate its component | Component action verified | pass |
| /reviews | mobile | Family | button | Operate its component | Component action verified | pass |
| /reviews | mobile | Zanzibar | button | Operate its component | Component action verified | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | button | Operate its component | Component action verified | pass |
| /reviews | mobile | View all photos, enlarge Tanzania safari photo | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Menu | summary | Toggle content | Content state toggled | pass |
| /safaris | mobile | Safaris | summary | Toggle content | Content state toggled | pass |
| /safaris | mobile | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /safaris | mobile | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris | mobile | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris | mobile | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris | mobile | Tracking | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /safaris | mobile | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris | mobile | Itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris | mobile | GREAT MIGRATION 7 Days Wildebeest Migration: Mara River Crossing From $3,800 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris/wildebeest-migration-mara-river-crossing | pass |
| /safaris | mobile | WILDLIFE 3 Days Serengeti & Ngorongoro Classic Safari From $2,500 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Serengeti%20%26%20Ngorongoro%20Classic%20Safari#inquiry | pass |
| /safaris | mobile | WILDLIFE 4 Days Tanzania's Iconic Safari Circuit From $3,200 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Tanzania's%20Iconic%20Safari%20Circuit#inquiry | pass |
| /safaris | mobile | WILDLIFE 7 Days Serengeti & Ngorongoro Crater Fly-in Safari From $5,000 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Serengeti%20%26%20Ngorongoro%20Crater%20Fly-in%20Safari#inquiry | pass |
| /safaris | mobile | GREAT MIGRATION 8 Days Safari Wildebeest Calving (Ndutu Area) Price on request Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Safari%20Wildebeest%20Calving%20(Ndutu%20Area)#inquiry | pass |
| /safaris | mobile | HONEYMOON 7 Days Romantic Safari and Beach Escape From $4,800 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Romantic%20Safari%20and%20Beach%20Escape#inquiry | pass |
| /safaris | mobile | KILIMANJARO 8 Days Lemosho Route From $4,500 pp Park fees · Airport transfers VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#lemosho | pass |
| /safaris | mobile | KILIMANJARO 7 Days Machame Route From $3,800 pp Park fees · Airport transfers VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#machame | pass |
| /safaris | mobile | CULTURAL 4 Days Wildlife & Bushmen Experience Price on request Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Wildlife%20%26%20Bushmen%20Experience#inquiry | pass |
| /safaris | mobile | Web form Get a tailor-made plan for your dates | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /safaris | mobile | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /safaris | mobile | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /safaris | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris | mobile | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /safaris | mobile | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /safaris | mobile | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /safaris | mobile | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /safaris | mobile | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /safaris | mobile | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /safaris | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris | mobile | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /safaris | mobile | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /safaris | mobile | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /safaris | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris | mobile | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris | mobile | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /safaris | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris | mobile | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /safaris | mobile | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris | mobile | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /safaris | mobile | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /safaris | mobile | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /safaris | mobile | Search | button | Operate its component | Component action verified | pass |
| /safaris | mobile | All | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Wildlife | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Great Migration | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Kilimanjaro | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Honeymoon | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Cultural | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Day trips | button | Operate its component | Component action verified | pass |
| /safaris | mobile | Clear filters | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Menu | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Safaris | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Arrival in Arusha Arusha B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Arusha to Central Serengeti Serengeti National Park B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Central to Northern Serengeti Kogatende B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Full day at the Mara River Northern Serengeti B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Northern Serengeti exploration Northern Serengeti B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Northern Serengeti to Ngorongoro Ngorongoro Conservation Area B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ngorongoro Crater & departure Ngorongoro → Arusha B L D | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Do I need a visa? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Is Tanzania safe to visit? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | When is the best time to go on safari? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | What's included in the price? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | What should I pack? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | How do I book and pay? | summary | Toggle content | Content state toggled | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Start planning | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Wildebeest%20Migration%3A%20Mara%20River%20Crossing#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Overview | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #overview | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Itinerary | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #itinerary | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | What's included | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #included | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #guest-reviews | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | FAQ | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #faq | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Start planning | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Wildebeest%20Migration%3A%20Mara%20River%20Crossing#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Arusha 1 , day 1 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-1 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 2 Central Serengeti , day 2 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-2 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 3 Kogatende , day 4 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-4 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 4 Ngorongoro , day 7 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-7 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 1 Arusha Day 1 & 7 , day 1 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-1 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 2 Central Serengeti Day 2 , day 2 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-2 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 3 Northern Serengeti (Kogatende) Days 3–5 , day 4 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-4 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 4 Ngorongoro Crater Days 6–7 , day 7 | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #trip-day-7 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Request a quote | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Or chat with us on WhatsApp | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ask for the detailed plan for this day | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=7-Day%20Mara%20River%20Crossing%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 5.0 Google reviews | link | Activate destination and resolve internal target | Activated correct destination → https://www.google.com/maps/search/?api=1&query=Ekarua+Wild+Safaris+Arusha | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | 4.8 Tripadvisor | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | SB 5.0 SafariBookings | link | Activate destination and resolve internal target | Activated correct destination → https://www.safaribookings.com/p6833 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | READ REVIEW | link | Activate destination and resolve internal target | Activated correct destination → https://www.tripadvisor.co.uk/Attraction_Review-g297913-d28825894-Reviews-Ekarua_Wild_Safaris-Arusha_Arusha_Region.html | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Read all reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | View all itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | WILDLIFE 7 Days Serengeti & Ngorongoro Crater Fly-in Safari From $5,000 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Serengeti%20%26%20Ngorongoro%20Crater%20Fly-in%20Safari#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | GREAT MIGRATION 8 Days Safari Wildebeest Calving (Ndutu Area) Price on request Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Safari%20Wildebeest%20Calving%20(Ndutu%20Area)#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | HONEYMOON 7 Days Romantic Safari and Beach Escape From $4,800 pp Private guide & 4x4 · Full-board lodges VIEW ITINERARY | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Romantic%20Safari%20and%20Beach%20Escape#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ask a specialist | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | View all photos, enlarge Serengeti itinerary photo | photo button | Open photo | Opened and closed modal | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | View all photos, enlarge Serengeti itinerary photo | photo button | Open photo | Opened and closed modal | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | View all photos, enlarge Serengeti itinerary photo | photo button | Open photo | Opened and closed modal | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | View all photos, enlarge Serengeti itinerary photo | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | View all photos, enlarge Serengeti itinerary photo | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | View all photos | button | Operate its component | Component action verified | pass |
| /safaris/wildebeest-migration-mara-river-crossing | mobile | Expand all days | button | Operate its component | Component action verified | pass |
| /zanzibar | mobile | Menu | summary | Toggle content | Content state toggled | pass |
| /zanzibar | mobile | Safaris | summary | Toggle content | Content state toggled | pass |
| /zanzibar | mobile | Skip to content | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → #main | pass |
| /zanzibar | mobile | Ekarua Wild Safaris home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /zanzibar | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /zanzibar | mobile | Safari itineraries | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris | pass |
| /zanzibar | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /zanzibar | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /zanzibar | mobile | Kilimanjaro & Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /zanzibar | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /zanzibar | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /zanzibar | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /zanzibar | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /zanzibar | mobile | Reviews | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /reviews | pass |
| /zanzibar | mobile | Contact | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | mobile | Home | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → / | pass |
| /zanzibar | mobile | Plan your beach escape | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | mobile | View all trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Zanzibar | pass |
| /zanzibar | mobile | HONEYMOON 4 Days Zanzibar Honeymoon Tour All accommodation 24/7 service Price on request | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Zanzibar%20Honeymoon%20Tour#inquiry | pass |
| /zanzibar | mobile | BEACH 5 Days Zanzibar Beach Tour All accommodation Breakfast included Price on request | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Zanzibar%20Beach%20Tour#inquiry | pass |
| /zanzibar | mobile | SHORT BREAK 3 Days Zanzibar Beach Vacation All accommodation Breakfast included Price on request | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Zanzibar%20Beach%20Vacation#inquiry | pass |
| /zanzibar | mobile | View the trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Romantic%20Safari%20and%20Beach%20Escape#inquiry | pass |
| /zanzibar | mobile | Web form Get a tailor-made plan for your dates | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#inquiry | pass |
| /zanzibar | mobile | WhatsApp Prefer to message? Chat with us | link | Activate destination and resolve internal target | Activated correct destination → https://wa.me/255741431612 | pass |
| /zanzibar | mobile | Book a meeting | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Video%20meeting#inquiry | pass |
| /zanzibar | mobile | Plan your trip | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /zanzibar | mobile | Ekarua Wild Safaris on Instagram | link | Activate destination and resolve internal target | Activated correct destination → https://www.instagram.com/ekaruawildsafaris/ | pass |
| /zanzibar | mobile | Serengeti National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Serengeti | pass |
| /zanzibar | mobile | Ngorongoro Crater | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Ngorongoro | pass |
| /zanzibar | mobile | Tarangire National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?destination=Tarangire | pass |
| /zanzibar | mobile | Lake Manyara National Park | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /?trip=Lake%20Manyara%20National%20Park#inquiry | pass |
| /zanzibar | mobile | Arusha National Park | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/destination/arusha-national-park/ | pass |
| /zanzibar | mobile | Zanzibar | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /zanzibar | pass |
| /zanzibar | mobile | Wildlife safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Wildlife | pass |
| /zanzibar | mobile | Great Migration | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Great+Migration | pass |
| /zanzibar | mobile | Southern Circuit | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/contact/ | pass |
| /zanzibar | mobile | Honeymoon safaris | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Honeymoon | pass |
| /zanzibar | mobile | Culture tours | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Cultural | pass |
| /zanzibar | mobile | Day trips | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /safaris?type=Day+trips | pass |
| /zanzibar | mobile | About us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /about | pass |
| /zanzibar | mobile | Mount Kilimanjaro | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing | pass |
| /zanzibar | mobile | Mount Meru | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /climbing#mount-meru | pass |
| /zanzibar | mobile | Destinations | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#destinations | pass |
| /zanzibar | mobile | FAQ Tanzania | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#faq | pass |
| /zanzibar | mobile | Contact us | link | Activate destination and resolve internal target | Activated correct destination, internal route returned 200 → /#contact | pass |
| /zanzibar | mobile | +255 741 431 612 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255741431612 | pass |
| /zanzibar | mobile | +255 783 893 301 | link | Activate destination and resolve internal target | Activated correct destination → tel:+255783893301 | pass |
| /zanzibar | mobile | info@ekaruawildsafaris.com | link | Activate destination and resolve internal target | Activated correct destination → mailto:info@ekaruawildsafaris.com | pass |
| /zanzibar | mobile | Terms & Conditions | link | Activate destination and resolve internal target | Activated correct destination → https://ekaruawildsafaris.com/terms-conditions/ | pass |

## Form fields and state-only controls

| Page / state | Element | Type | Expected and verified behavior | Result |
| --- | --- | --- | --- | --- |
| Catalog | Trip type, Destination, Duration, Budget | 4 native selects | Each option selected and submitted; intersection, clear and empty state checked | Pass |
| Catalog | Sort by | select | Most popular, Shortest first and Price low to high update ordering | Pass |
| Reviews | Sort by | select | Most recent and Highest rated selectable; all supplied ratings are 5, so equal-rating order is stable | Pass |
| Inquiry dialog | Your name | text input | Required, min 2/max 100; invalid missing field and valid value tested | Pass |
| Inquiry dialog | Email | email input | Required, max 254; malformed input rejected client/server | Pass |
| Inquiry dialog | Tell us about your trip | textarea | Required, min 10/max 3000; trip prefill and valid message tested | Pass |
| Inquiry dialog | Company | hidden honeypot | Not in keyboard order; server silently accepts bot submission without mail | Pass |
| Inquiry dialog | Send inquiry | submit button | Invalid form blocked; pending disabled; mocked success/error announced; unconfigured real endpoint 503 | Pass — live mail blocked |
| Inquiry dialog | Close inquiry | button | Closes native modal; Escape and keyboard containment tested | Pass |
| Inquiry dialog | Business email | mailto link | Correct scheme and address; mail client delivery outside browser test | Pass destination |
| Gallery | Previous photo / Next photo | buttons | Changes the displayed source among the supplied 3 overview photos | Pass |
| Gallery | Close photo | button | Closes modal and restores opener focus | Pass |
| Gallery | ArrowLeft / ArrowRight / Escape | keyboard | Navigates and closes dialog | Pass |
| Mobile navigation | Menu and Safaris submenu | summary | Enter/Space opens; Escape closes inner first, then outer, restoring focus | Pass |

The supplied catalog contains no Day trips entries, and the homepage has only three featured cards. Their empty states are explicit and provide a path back to the catalog. No trip product was invented to populate an unsupported category.

No phone field or free-text catalog search exists in the design. Search applies the four filters. No on-site checkout, payment submission, account login or appointment scheduler exists; contact/meeting actions open supported contact destinations.

Facebook/YouTube destinations and a privacy policy were not supplied. The icons are labeled informational/unavailable, and Privacy is text, not an empty or fake link. These remain launch content gaps, listed in the final checklist.
