# Full text and content audit

The audit used fresh Figma text layers and source design context, the full rendered DOM at all eight widths, and expanded component states. `source/text-layers.json` is the source text manifest; `10-final-text.json` records correlated final text. Whitespace is normalized for literal comparison, while line wrapping was reviewed separately in the 1440px screenshots. Mobile-only labels, added controls and validation strings were manually reviewed and exercised.

| Page | Compared source layers | Literal discrepancies |
| --- | --- | --- |
| home | 161 | 0 |
| safaris | 99 | 0 |
| itinerary | 195 | 0 |
| reviews | 101 | 0 |
| about | 93 | 0 |
| climbing | 168 | 0 |
| zanzibar | 110 | 0 |

The correlated source-layer comparison has no remaining literal wording discrepancies. This covers 927 matching text occurrences in the final desktop correlation; component headings without source IDs and functional state copy are additionally reviewed below. A node correlation is not evidence that every possible business claim is correct. Exact text, source IDs and unmatched nodes remain available for inspection.

## Exact corrections and exceptions

| Location | Before / finding | Final treatment | Approval status |
| --- | --- | --- | --- |
| Itinerary days 2, 3, 5, 6, 7 | Among these expanded panels, one was empty, another rendered literal undefined, and generic descriptions had no approved Figma source | All five now offer Ask for the detailed plan for this day | Five full approved descriptions required |
| Itinerary days 1, 4 | Full details supplied by the source | Preserved original wording, meals and accommodation text | Source retained |
| FAQ answers 2–6 | No expanded answer copy supplied | Provisional contact guidance; shared Ask a specialist CTA opens contact options | Owner must approve or supply final answers |
| FAQ answer 1 | Visa answer supplied in Figma | Original wording preserved | Travel-entry advice should be confirmed by owner before launch |
| Headings | Block lines extracted as greatest showon earth / When to visitZanzibar | Whitespace inserted between block lines without altering visible wrapping | Semantic correction |
| Catalog | Controls could disagree with selected category | Clear filters / Showing N itineraries / empty-state message | Functional copy added |
| Gallery | View all photos opened a single image | Previous photo / Next photo / Photo X of Y / Close photo | Functional labels added |
| Navigation and modal | Incomplete keyboard/focus labels | Menu, Close inquiry, meaningful photo accessible names | Functional labels added |
| Inquiry | Required and error state copy | Name, Email, trip textarea, Sending…, truthful availability and error messages | Functional copy reviewed; success is mocked in tests |
| Reviews and trust badges | Figma SafariBookings aggregate 5.0 differs from public listing 4.8 / 22 at audit time | Preserved Figma wording pending reconciliation | Owner confirmation required |
| Climbing intro / routes | Text says seven routes; source supplies six cards | Preserved source wording and six existing cards | Seventh route or copy change required |
| Guest photos | Several design photo slots marked TEMP | Current Figma imagery retained | Usage rights and review approval unverified |
| Navigation wording | Some source headers label the climbing link Tracking | Preserved Figma label and correct /climbing destination | Confirm whether Trekking or Climbing is intended |
| Zanzibar heading | Source says Your island accomodation (one m) | Preserved source wording | Editorial approval needed to correct accommodation spelling |
| Footer | Privacy text and social icons lack approved destinations | No invented URLs; unavailable social icons labeled as informational | Policy and URLs required |

The [SafariBookings operator listing](https://www.safaribookings.com/p6833) displayed 4.8 across 22 reviews at verification time; it needs reconciliation with the source 5.0 aggregate. The existing [business contact page](https://ekaruawildsafaris.com/contact/) was also checked for contact/social destinations.

The source review quotes, prices, dates, ratings, business details and capitalization were preserved rather than rewritten. No new testimonials, address, prices, safety guarantees or trip descriptions were invented. The itinerary placeholders are explicit inquiry actions, not completed editorial content. Punctuation/capitalization oddities belonging to the source should only be changed with editorial approval.

Social icons do not imply that the corresponding external accounts were verified. Payment/Pesapal and licensing claims are source content, not independent certifications by this audit. The content gaps prevent unconditional launch acceptance.
