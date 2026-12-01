# Baseline before application changes

The repository contains a Next.js 16 App Router application with seven public pages, a Resend inquiry API, 41 exported design modules, shared client controls, local WebP/SVG assets, and Playwright automation. Git has no commits and no remote. The existing files are preserved.

Fresh checks passed TypeScript, ESLint, the production build, and all 15 existing Playwright tests. Logs are saved beside this report. Chromium captures cover all seven routes at 320×568, 375×812, 430×932, 768×1024, 1024×1366, 1366×768, 1440×900 and 1920×1080 under evidence/01-baseline.

The expanded accessibility audit found issues the old suite excludes or does not cover. Every page has contrast failures. The itinerary additionally has nine accessible-name mismatches, a link nested inside a day summary, and an undersized target. Reviews has three accessible-name mismatches. Climbing has two. Exact DOM selectors and HTML are saved in baseline/audit.json.

Code inspection found unsynchronized catalog controls, no filter reset action, incomplete mobile submenu dismissal, FAQ answers added without source copy, anonymous photo labels, an unconfigured email integration, and an About LCP previously above target. The fresh Figma source contains a mountain comparison and altitude graphic in the climbing introduction that the existing site omits. Additional findings will be recorded as the independent checks progress.

The audit has a fresh Figma session and exports for the seven page frames. The original canvas contains one design page and navigation studies. Desktop Figma frames are 1440px wide. Other viewport widths require responsive assessment.
