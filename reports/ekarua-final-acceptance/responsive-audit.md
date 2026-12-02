# Responsive audit

The comparison index includes each section at 320 × 568, 375 × 812, 430 × 932, 768 × 1024, 1024 × 1366, 1366 × 768, 1440 × 900 and 1920 × 1080. Browser checks track missing content, offscreen text or controls, clipped text, document overflow, image loads and critical network failures. The baseline returned zero geometry flags across 56 combinations.

- **Phones** use single-column reading order where needed. The home video has a visible 44 px control. The itinerary map opens above the stops and detail card. The WhatsApp button and navigation are checked separately from screenshots of open dialogs.
- **Tablets and small laptops** use the disclosure menu when the full nav would crowd the header. Catalog, review cards, dates and CTA panels reflow without horizontal page scrolling.
- **Desktops** show the glass nav, multi-column grids and the itinerary map/sidebar layout. At 1440 × 900 the always-pinned itinerary sidebar put the WhatsApp link below the viewport for much of the timeline. The sidebar now stays pinned only when its measured height fits beneath the section navigation.

The audit uses Chromium emulation. Figma has no separate mobile or tablet layouts, and physical-device scrolling and browser chrome behavior require device testing.

[Responsive captures](evidence/10-final/index.html) · [Menu captures](evidence/focused/after/07-responsive)
