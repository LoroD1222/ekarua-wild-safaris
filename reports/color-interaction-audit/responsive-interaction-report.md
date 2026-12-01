# Responsive interaction report

| Viewport | Pages captured | Horizontal document overflow | Browser regression scope |
| --- | ---: | ---: | --- |
| 320 × 568 | 7 | 0 | Touch menu, filters, disclosure and form |
| 375 × 812 | 7 | 0 | Touch menu, filters, disclosure and form |
| 430 × 932 | 7 | 0 | Touch menu, filters, disclosure and form |
| 768 × 1024 | 7 | 0 | Touch menu, filters, disclosure and form |
| 1024 × 1366 | 7 | 0 | Touch menu, filters, disclosure and form |
| 1366 × 768 | 7 | 0 | Keyboard menu, filters, disclosure and form |
| 1440 × 900 | 7 | 0 | Keyboard menu, filters, disclosure and form |
| 1920 × 1080 | 7 | 0 | Keyboard menu, filters, disclosure and form |

The matrix verifies the presence and focus styling of the menu on all seven pages. It opens the Safari submenu, checks the link target size and Escape closure, activates a catalog filter, opens and closes an itinerary day, and submits the empty inquiry form. The fuller link and control journeys run at 375 and 1440 px. The Chromium touch tests use touch events, including a physical-style swipe gesture in the gallery. Device coverage is browser emulation at the requested dimensions. [Breakpoint regression tests](../../tests/color-interactions.spec.ts) · [Measured viewport diagnostics](audit-summary.json)

The itinerary’s compact sticky bar, expandable days, map toolbar, image captions and modal are covered by the dedicated responsive and map tests. Carousel and gallery controls keep reachable positions at the measured widths. [Itinerary responsive tests](../../tests/itinerary-responsive.spec.ts) · [Route-map tests](../../tests/route-map.spec.ts)
