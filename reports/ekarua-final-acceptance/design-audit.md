# Design audit

## Reference

The audit used fresh exports of the seven 1,440 px page frames on Page 1 and the sidebar navigation study. Page 1 has no separate mobile or tablet page frames. Responsive review uses the browser screenshots, the desktop component hierarchy, and the existing breakpoint behavior. [Original Figma](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=0-1)

| Route | Figma frame | Reviewed design elements |
| --- | --- | --- |
| `/` | `78:332` | Zebra desktop hero, glass navigation, trust badges, experience slider, cards, testimonials, planning panel, FAQ and footer |
| `/safaris` | `140:134` | Elephant hero, search and filters, trip cards and contact panel |
| `/safaris/wildebeest-migration-mara-river-crossing` | `143:141` | Hero, section navigation, gallery, highlights, timeline, map and quote card, inclusions, related trips and FAQ |
| `/reviews` | `149:156` | Review hero, platform badges, filters, gallery cards and review CTA |
| `/about` | `151:159` | Safari hero, operator introduction, facts, photo collage, journeys, credentials and contact |
| `/climbing` | `154:214` | Kilimanjaro hero, route cards, Meru panel, preparation, seasons and contact |
| `/zanzibar` | `156:231` | Beach hero, highlights, package cards, combined safari panel, seasons, stays and contact |

## Design decisions

- Preserved the bright orange CTA fills, typography, pill shapes and arrow treatments. Dark labels improve contrast. The high-contrast preference uses the existing dark-orange fill with white labels.
- Preserved the later mobile video, expanded Leaflet route map, added navigation entries, climb booking steps, WhatsApp button and separate trip planner. Those features do not have corresponding full-page desktop or mobile frames in this Figma file.
- The desktop testimonial design shows temporary guest photos. The homepage and itinerary keep the existing text-first testimonial cards. Publishing guest images requires the correct images and permission.
- Some live inventory and editorial images differ from the design. Examples are the refreshed safari cards, Zanzibar Beach Tour and the Safari + Zanzibar panel. The table and overlays register these differences for approval without replacing recently selected site assets.

[Fresh Figma exports](evidence/figma) · [Baseline section comparisons](evidence/01-baseline/index.html) · [Final section comparisons](evidence/10-final/index.html)
