# Text color audit

The browser inspected **9,618 default-state text observations** across 56 page and viewport combinations. The default and interactive captures offered a measurable pixel sample for 1,308 distinct page, section, source node and copy combinations. Expanded disclosures contributed 1,276 observations and menu, dialog and carousel states contributed 2,413. These counts include the same text at multiple widths and the same section in multiple states.

The pre-change site had **206 distinct mapped text entries** whose foreground or opacity differed from Figma at least once. Distinct entries use the page, section, source node and rendered text. Across the final observations, 8,896 of 11,423 mapped readings match the source paint and opacity. Remaining differences include the ink labels on orange CTA buttons, accessible accent shades, stronger review metadata and differences in generated content.

| Page | Default text observations | Measured contrast | Below AA | No pixel sample |
| --- | ---: | ---: | ---: | ---: |
| Homepage | 1,486 | 1,473 | 0 | 13 |
| Safari catalog | 1,241 | 1,241 | 0 | 0 |
| Mara River Crossing | 1,924 | 1,924 | 0 | 0 |
| Reviews | 1,044 | 1,044 | 0 | 0 |
| About | 985 | 985 | 0 | 0 |
| Climbing guide | 1,681 | 1,681 | 0 | 0 |
| Zanzibar | 1,257 | 1,257 | 0 | 0 |

The detailed table records every collected observation, including computed foreground, opacity, the sampled background, contrast, source mapping and change where a matching baseline reading exists. A layer ID and matching word run take precedence over unambiguous copy matches. Runtime labels and ambiguous copies have an empty Figma paint field. [Text color observations](text-color-observations.tsv) · [Audit summary](audit-summary.json)

The browser uses the existing cream, ink, white, burnt orange and espresso palette. Large light-surface accents use burnt orange. Small light-surface accents keep the previous accessible dark orange. Secondary copy uses translucent ink and the original 80% ink where the Figma body copy specifies it. White prices and captions keep their light foreground over shaded photos. The mobile nav uses the same light panel and ink as the submenu, with light-on-dark navigation over the hero at desktop sizes. [Shared colors and states](../../app/globals.css) · [Scoped color corrections](../../app/contrast.css)
