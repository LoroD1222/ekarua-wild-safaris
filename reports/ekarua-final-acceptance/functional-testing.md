# Functional testing

Production-mode checks cover routing, footer anchors, responsive structure, keyboard and touch activation, empty results and sort state, galleries, Leaflet controls, repeated visits, itinerary day links, map tile failure, quote prefill, trip-planner options and API validation.

All **145 cases** passed on the final build across the main run and single-worker rechecks. The six-worker run recorded 136 passes and nine action or navigation timeouts while visual captures were running. The same code passed the three itinerary control cases, four mouse link inventories and two keyboard link inventories in the subsequent single-worker runs.

The planner follow-up added icons to Group climb, Private climb and Not sure yet. Both planner regression tests passed on the rebuilt production preview. All three options remained selectable by keyboard and fit at 320 × 568 and 1440 × 900. [Desktop screenshot](evidence/planner-climb-icons-1440.png) · [Mobile screenshot](evidence/planner-climb-icons-320.png) · [Planner test run](evidence/planner-icons-tests.log)

Both the quick inquiry form and the planner send to the same server-side inquiry route. Browser tests cover required fields, validation, loading, server failure, retry and mocked success. Server-path tests cover forwarding to a mocked Resend API, recipient selection from server configuration, structured message formatting, idempotency, origin/body checks and the honeypot. Requests against the local unconfigured service exercise the real unavailable response. No live inquiry was sent.

Run the suite against a Next.js production server with `PREVIEW_URL` and `FUNCTIONAL_OUTPUT` set. The build, lint and full Playwright results are stored with the report.

[Production browser run](evidence/final-tests.log) · [Itinerary recheck](evidence/final-timeout-recheck.log) · [Mouse link recheck](evidence/final-link-recheck.log) · [Keyboard link recheck](evidence/final-keyboard-recheck.log) · [Production build](evidence/final-build.log) · [Functional control logs](evidence/functional)
