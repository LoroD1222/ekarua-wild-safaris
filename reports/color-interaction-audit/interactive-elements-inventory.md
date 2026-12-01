# Interactive elements inventory

The browser exercised 1,304 activations across 515 inventoried link instances. Each number is an actual activation in a particular input method and layout. Duplicate header and footer links are counted at their own locations and the catalog checks pagination to include every published itinerary. Desktop mouse, mobile touch and desktop keyboard totals appear below. [Link-by-link results](link-activations.tsv)

| Page | Desktop mouse | Mobile touch | Desktop keyboard |
| --- | ---: | ---: | ---: |
| Homepage | 74 / 74 | 73 / 73 | 74 / 74 |
| Safari catalog | 89 / 89 | 88 / 88 | 89 / 89 |
| Mara River Crossing | 69 / 69 | 68 / 68 | 69 / 69 |
| Reviews | 47 / 47 | 46 / 46 | 47 / 47 |
| About | 49 / 49 | 48 / 48 | 49 / 49 |
| Climbing guide | 59 / 59 | 58 / 58 | 59 / 59 |
| Zanzibar | 50 / 50 | 49 / 49 | 50 / 50 |

The control inventory also records 85 disclosure checks, 111 button checks and 63 dedicated photo-trigger checks. A photo trigger can also appear in the button checks. The tests assert a visible modal, disclosure state, filter result, route change or equivalent response. A boundary-state button receives a disabled-state observation. [Control test cases](../../tests/audit.spec.ts) · [Control-by-control results](control-observations.tsv)

Additional state tests exercise gallery navigation, swipe, map selection, zoom, pan, modal focus, inquiry validation, submission and retry. They record 48 actual day-link activations in popup state across the inline and expanded map. [Popup link results](map-popup-activations.tsv) The two social profiles and live review links are genuine handoffs. The inactive YouTube icon was removed after the operator’s website and a channel search yielded no verified destination. [Operator contact page](https://ekaruawildsafaris.com/contact/) · [Interaction test report](interaction-test-report.md)
