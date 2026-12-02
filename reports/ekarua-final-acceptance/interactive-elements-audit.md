# Interactive elements audit

Playwright activates controls with mouse, touch and keyboard. Route inventories record control name, destination, expected behavior, observed behavior and result. Separate coverage exercises internal navigation and fragment destinations, URL-bound filters, catalog reset and empty results, review categories, photo galleries, itinerary accordions, marker and sidebar selection, and form submit states. Dialog controls are checked while their dialogs are open.

The mobile homepage had a transparent full-hero video hit area with no visible control until keyboard focus. It now has a 44 px play/pause button with an accessible name and focus indicator. Tests activate the button itself and check the underlying video state. The control is hidden beneath the open navigation menu. The About introduction uses a telephone link for its call action.

Seven of the eight distinct HTTP destinations responded with 200, including the WhatsApp links after redirect and the legacy Arusha destination. Tripadvisor returned 403 to automated retrieval. Telephone and email links were checked for their rendered destinations. Tests did not place calls, publish reviews or send messages.

[Per-route control logs](evidence/functional) · [Link activations](evidence/link-activations) · [Map popup links](evidence/map-actions) · [External URL status](evidence/external-links.json) · [Interactive state screenshots](evidence/10-final/index.html) · [Video and map controls](evidence/focused/after/08-interactions)
