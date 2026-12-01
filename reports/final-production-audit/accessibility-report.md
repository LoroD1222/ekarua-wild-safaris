# Accessibility review

Fresh baseline found 180 desktop contrast instances across all seven routes, plus itinerary/review/climbing name mismatches, a nested interactive summary and an undersized target. No accessibility rule was disabled to obtain the final result. The old contrast exclusion was removed.

## Automated results

| Page | Desktop baseline rule findings | Mobile baseline rule findings | Final desktop violations | Final mobile violations |
| --- | --- | --- | --- | --- |
| home | color-contrast (26) | color-contrast (27) | 0 | 0 |
| safaris | color-contrast (13) | color-contrast (13) | 0 | 0 |
| itinerary | color-contrast (56), label-content-name-mismatch (9), nested-interactive (1), target-size (1) | color-contrast (50), label-content-name-mismatch (9), nested-interactive (1), target-size (1) | 0 | 0 |
| reviews | color-contrast (26), label-content-name-mismatch (3) | color-contrast (16), label-content-name-mismatch (3) | 0 | 0 |
| about | color-contrast (15) | color-contrast (15) | 0 | 0 |
| climbing | color-contrast (30), label-content-name-mismatch (2) | color-contrast (30), label-content-name-mismatch (2) | 0 | 0 |
| zanzibar | color-contrast (14) | color-contrast (12) | 0 | 0 |

Scans use axe WCAG 2 A/AA, 2.1 A/AA and 2.2 AA tags in Chromium at 1440×900 and 375×812. This is zero detected automated violations, not a WCAG certification or proof of every criterion. Raw selectors, HTML and baseline findings are in `baseline/audit.json`; the final scans are in `final/audit.json`.

## Corrections and manual interaction evidence

- Foreground colors changed on existing surfaces to meet contrast: muted dark text is darker, light text on dark panels is cream, and orange badges/buttons use dark ink where white failed. Orange backgrounds and section geometry remain. `app/contrast.css` lists per-source-node corrections; none hide text or disable contrast checks.
- Visible labels now agree with accessible names on filter selects, photo buttons and map stops. The nested link was removed from an itinerary summary.
- Native details/summary controls support Enter and Space. Escape dismisses the mobile submenu before the outer menu and restores focus. Active Safari navigation is announced.
- Native dialogs use an explicit Tab/Shift+Tab boundary loop, close with Escape or a named button and restore focus to their opener. The three-photo gallery also supports arrow keys.
- Skip link is first in the keyboard sequence; focus outlines remain visible; main/navigation landmarks and heading structure were inspected. Decorative numbers and avatar initials are not headings.
- Name, email and trip-message fields have real labels and native required/length/email checks. Status messages use role=status; submitting disables the button and sets aria-busy. The honeypot is hidden and removed from keyboard order.
- Carousel arrows are disabled when no scroll is possible and labeled by direction. Off-screen slides remain intentionally scrollable, not visually masked for QA.
- Reduced motion stops smooth scrolling/animation. Responsive controls and text were inspected at 320, 375, 430, 768 and 1024 widths. Native modal controls are at least 44px; target-size scan findings were corrected.

No real screen-reader, magnification software or physical touch-device session was performed. Figma supplies only desktop frames. Manual publication approval is required for the contrast deviations from Figma; reverting to the baseline colors would reintroduce known failures. See [visual evidence](figma-comparison-report.md) and [functional tests](functional-test-report.md).
