# Contrast audit

**171 of 171 distinct low-contrast default-state entries from the baseline met the threshold in the final samples.** The final scanner recorded 0 readings below threshold in the default views, 0 in expanded disclosures and 0 in captured interaction states. The 107 individual readings without an eligible glyph pixel are recorded separately. Repositioning carousel cards produced additional readings for text clipped at the default scroll position. [Text color observations](text-color-observations.tsv)

| Scenario | Before or source | Applied result |
| --- | --- | --- |
| Orange accents on cream | Figma orange on cream is about 2.09:1 | Burnt orange gives about 3.35:1 on cream for large text. Small accent text uses the existing dark orange at about 5.74:1. |
| Orange primary buttons | Figma white on orange is about 2.31:1 | Ink on orange is about 7.08:1. The button fill and icon treatment stay in the existing palette. |
| Mara River Crossing map popup | Leaflet link color on the orange day pill was 2.14:1 in both map views | A scoped rule gives the orange pill the shared ink foreground. The test asserts the actual foreground and minimum ratio. |
| Climbing route prices | A dark text override rendered on shaded photography | Restored the Figma white paint on the two affected route prices. |
| Migration experience photo | At 1440 px its subtitle reached 2.84:1 | Restored its missing shade treatment beneath the copy. |
| Zanzibar Safari + Beach at tablet widths | The photo badge overlapped the orange script, with 1.48:1 in that area | Space for badges above the headline keeps their backdrop outside the text. |

The browser samples pixels at two-pixel intervals under glyphs from two screenshots at the same scroll position. It composites the true foreground and inherited opacity over the background and records the lowest eligible sample. WCAG 2.2 AA thresholds are 4.5:1 for normal text and 3:1 for large text. Form boundaries use the Figma muted tone on white at greater than 3:1. A two-tone keyboard focus ring provides an outline across light and dark surfaces. Axe and the interaction tests supplement measurements of focus and controls. Icons, logo lettering inside images, browser-native validation bubbles and map imagery receive visual review rather than glyph-level measurements. [WCAG text contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [WCAG non-text contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)

All sampled glyph readings in the completed default, expanded and captured interactive views met their thresholds.
