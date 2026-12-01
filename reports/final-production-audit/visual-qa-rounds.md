# Ten visual QA rounds

| Round | Focus | Evidence directory | Capture scope | Review, correction and retest |
| --- | --- | --- | --- | --- |
| 1 | Baseline | 01-baseline | All 7 pages × 8 sizes | Fresh source comparison identified omitted mountain details, stale photographs, clipped responsive rows and contrast defects. Baseline preserved before edits. |
| 2 | Global layout | 02-layout | All 7 pages at 1440 | Restored climbing introduction geometry from metadata and screenshot, including 588px text column and 580×560 graphic. Recaptured with original section heights. |
| 3 | Text and typography | 03-type | All 7 pages at 1440 | Correlated source text layers and used the actual font families; introduced font preloading. Confirmed original copy instead of stylistic rewriting. Contrast foreground changes applied and reviewed. |
| 4 | Images and assets | 04-assets | All 7 pages at 1440 | Fetched current Figma assets. Replaced six Zanzibar photographs and restored the climbing image/peak labels; corrected its CTA icon. Reviewed crops and resolution. |
| 5 | Components | 05-components | Home, itinerary, Zanzibar, climbing at 1440 | Enabled full gallery navigation, synchronized filters, disabled arrows without overflow, made FAQ symbols follow state and aligned accessible names. Component scans retested. |
| 6 | Phone and tablet | 06-responsive | All 7 pages × 8 sizes; corrected 375 and 1024 follow-up | Changed fixed columns to wrapping/stacked layouts, fixed footer CTAs, tabs, badges, facts, collage and day accommodation panels. Checked inner-container clipping as well as document overflow. |
| 7 | Interactive states | 07-states | Home, itinerary, Zanzibar at 375 plus functional state captures | Real activations found an overlapped review link and a covered Zanzibar CTA/blank spacer. Fixed card sizing and decorative overlay hit testing; expanded controls, modal, errors/success were captured. |
| 8 | Shared consistency | 08-shared | All 7 pages at 1440 | Compared navigation, footer, inquiry actions, FAQ, review badges and shared typography across pages. Aligned Escape behavior and Safari active state; recaptured. |
| 9 | Regression | 09-regression | All 7 full pages at 1440, production | Fresh overlays and pixel images reviewed across full page sections, including side-by-side montages. Confirmed source photographs, section geometry and intentional contrast differences; no additional desktop redesign justified. |
| 10 | Final verification | 10-final | All 7 pages × 8 sizes, production | Initial pass exposed additional 320px attribution/price clipping, narrow About journey cards and 768px labels. Corrected these and recaptured affected sizes in 10-corrections, 10-container-verified, 10-last-check, 10-tablet-labels and 10-weather-labels; semantic retagging regressions and the modal focus boundary were corrected and retested; final 56-capture run replaces the initial final evidence. Font/image performance and semantic refinements were also verified. |

Evidence is under `evidence/<directory>/`. Each desktop set includes full browser PNGs, fresh-Figma side-by-sides, overlays, pixel differences and `report.json`. Round 6 has `06-responsive-corrected`; Round 10 has `10-corrections` for the additional small-width fixes. State evidence is also saved under `functional/` and Playwright attachments. A final check that finds no new discrepancy is recorded as such, rather than adding an unnecessary code change. Preflight failures remain in preflight-tests.log and preflight-2-tests.log; they led to actual fixes and full reruns, not removed tests.

## Consistent capture settings

Chromium, device scale factor 1, reduced motion, top scroll position, fixed page data, successful font readiness, hydration readiness, and decoded images. Browser version is pinned through the lockfile's Playwright package. Viewports: 320×568, 375×812, 430×932, 768×1024, 1024×1366, 1366×768, 1440×900, 1920×1080. Reference frames are exactly 1440px wide and full page height. At 1920px the existing centered 1440px design stage is preserved.

No matching mobile designs exist. Phone/tablet layouts were inspected for reading order, word wrapping, image composition, touch controls, hidden content, overlapping controls and container clipping, not scored against an invented mobile reference. Full-page montages aid cross-page review; local crops were inspected for the climbing intro, mobile guest names, About journey cards, map labels and Zanzibar amount/action.

See [Figma comparison and per-viewport matrix](figma-comparison-report.md) for all final results. Visual evidence is not an accessibility waiver and pixel percentages are not acceptance thresholds.

## Reproduce

```sh
PREVIEW_URL=http://127.0.0.1:3002 QA_OUTPUT=reports/final-production-audit/evidence FIGMA_REFERENCES=reports/final-production-audit/references npm run visual -- 10-final all all
node qa/scripts/text-audit.mjs 10-final
```

The references were fetched in this audit and are saved locally, not generated by the browser implementation. Raw screenshots and downloaded design context are ignored by Git to keep the repository compact; retain or archive this local audit directory when handing off evidence.
