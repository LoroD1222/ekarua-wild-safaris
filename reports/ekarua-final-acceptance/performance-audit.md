# Performance audit

The repeatable test uses the local production build, Chromium Event Timing, Largest Contentful Paint and layout-shift observers. It warms Next’s image optimizer, creates a cold browser context for each route, and uses 4× CPU throttling and about 1.6 Mbps downstream for mobile. It opens and closes the navigation on each route for a sampled interaction. That sample does not measure field INP.

The historical About mobile LCP was 4.08 s. The fresh baseline measured 2.536 s, with the hero image as the largest element. The audit lowered the delivery quality for that hero only and kept the approved image and crop. The after-run uses the same browser harness and viewport dimensions.

The first corrected Home build recorded 4.080 s when the video frame became the largest element. Adding the portrait video poster and shortening the existing entrance sequence brought the measured LCP to 2.420 s. The final candidate uses the same video, poster photo, and growth and fade effects.

| Route | Desktop LCP (s) | Desktop menu (ms) | Desktop CLS | Mobile LCP (s) | Mobile menu (ms) | Mobile CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 0.308 | 184 | 0 | 2.420 | 920 | 0.0009 |
| Safaris | 0.488 | 160 | 0 | 2.036 | 272 | 0.0021 |
| Mara itinerary | 0.400 | 184 | 0 | 2.336 | 312 | 0 |
| Reviews | 0.332 | 192 | 0 | 1.716 | 608 | 0.0508 |
| About | 0.232 | 200 | 0 | 2.036 | 256 | 0.0023 |
| Climbing | 0.288 | 176 | 0 | 2.120 | 280 | 0 |
| Zanzibar | 0.196 | 136 | 0 | 1.780 | 336 | 0.003 |

All seven routes met the 2.5 s LCP and 0.1 CLS targets in that run. The throttled mobile menu samples were above 200 ms. A separate repeat after the browser suite also met the CLS target, but mobile LCP exceeded 2.5 s on Home (7.648 s), Mara (2.800 s), About (2.572 s) and Climbing (3.296 s). Home's largest element in the repeat was the video poster. The menu event breakdown shows presentation delay dominating several slow samples, while Reviews and Climbing also showed long processing in the repeat. These results establish variation in the lab and leave both consistent mobile performance and field INP open.

[Baseline results](evidence/baseline-performance/performance.json) · [Pre-poster results](evidence/pre-video-poster-performance.json) · [Poster-only results](evidence/poster-only-performance.json) · [Final results](evidence/final-performance/performance.json) · [Isolated repeat with event timing breakdown](evidence/final-performance-repeat/performance.json)
