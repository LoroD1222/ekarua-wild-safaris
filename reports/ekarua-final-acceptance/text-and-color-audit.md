# Text and color audit

Headings, CTA labels, trip and destination names, review cards, FAQs, form labels and footer text were reviewed against the selected Figma sections and existing site content. Editorial additions such as the broader homepage lead, later itinerary day copy, the trip planner and the updated footer retain their current wording. Dynamic prices and tour content come from the configured catalog.

The desktop scan compared 653 rendered text elements carrying IDs found in the fresh Figma metadata. It found 641 exact matches after whitespace normalization. Four differences are the corrected SafariBookings value, four are implementation text under generic Figma layer names such as “H1”, and four are existing editorial or functional differences in the Home intro, About call label and experience range, and Zanzibar intro. Dynamic text and elements without a matching Figma ID were inspected separately.

- White labels on bright orange measured **2.31:1**. The 60 baseline axe findings across 14 page/device scans all involved that combination. Default orange CTAs now use Ekarua’s dark ink at **7.08:1** and **6.02:1** against the hover fill. The increased-contrast preference uses the existing white label on dark orange, at **5.29:1**.
- Four SafariBookings presentations used the Figma value of 5.0. The provider’s listing shows **4.8/5**, which now supplies a single displayed value for Home, Reviews, About and the Mara itinerary. Individual review ratings were preserved. [SafariBookings listing](https://www.safaribookings.com/p6833)
- The Reviews metadata repeated the brand in the search result and Open Graph title. The title now uses the shared brand template once.

The audit does not establish current Google or Tripadvisor aggregates. Tripadvisor did not allow automated page retrieval. Guest-photo consent, license numbers and other business claims require the owner’s records.

[Baseline axe and metadata results](evidence/baseline-inspection/audit.json) · [Final results](evidence/final-inspection/audit.json)
