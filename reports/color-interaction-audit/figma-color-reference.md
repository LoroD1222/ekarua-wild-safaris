# Figma color reference

The original Figma canvas contains 1,220 text layers across the seven page frames and 33 in the navigation frame. The export records the page, layer ID, copy, paint per text run, layer opacity and nearest background fills. The gradient export preserves color, alpha and position from the Figma Plugin API. [Live Figma](https://www.figma.com/design/67iMJWvPw5QXHjZuaXIU1p/ekarua-wild-safaris?node-id=0-1) · [Text layer export](../../qa/color-interaction/figma-layers.ndjson) · [Gradient and state export](../../qa/color-interaction/figma-states.json)

| Surface or role | Figma paint | RGB or opacity |
| --- | --- | --- |
| Main headings and copy on a light surface | `#2a1d13` | 42, 29, 19 at 100% and variants including 45%, 50%, 55%, 60% and 80% |
| Cream headings on a dark surface | `#f9f3e8` | 249, 243, 232 |
| White copy and prices over photos | `#ffffff` | 255, 255, 255, with examples at 75%, 85%, 88% and 100% |
| Brand accent in headings, labels and CTA backgrounds | `#fe8e01` | 254, 142, 1 |
| Burnt orange labels | `#c96d00` | 201, 109, 0 |
| Muted labels | `#7a6d5c` | 122, 109, 92 |
| Dark navigation and footer | `#1a120b` | 26, 18, 11 |
| Sand chips and panels | `#efe3cf` | 239, 227, 207 |
| Green status text | `#1e7b3e` | 30, 123, 62 |
| Secondary orange accents | `#e2782f` | 226, 120, 47 |

The extracted navigation includes dark text on a white active pill and light text over the hero. The sampled frames contain 15 gradient-bearing layers, zero component sets and zero prototype reactions. The live brand logo renders as artwork. Compare it visually in the header and footer, since its lettering is outside the browser text measurement.

The inquiry dialog, expanded map, pagination and form feedback are browser features added to the original page layouts. Their styles follow the extracted surfaces and accents. Runtime states without Figma layers are identified in the observation table.
