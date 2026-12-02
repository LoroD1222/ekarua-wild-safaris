# Production readiness

## Local build and integrations

- Production QA used a local Next.js server. It did not change the public hosting configuration.
- The quick form and trip planner share the inquiry endpoint. Local configuration has no Resend API key or verified sender identity. A configured `RESEND_API_KEY` and `INQUIRY_FROM` on a verified domain, plus the intended `INQUIRY_TO` if it differs from the site inbox, are needed for a live delivery test. No credentials are stored in the report.
- The endpoint validates content type, payload size, origin, email, message and idempotency key. It formats plain-text email, uses a honeypot and timeouts, and keeps the Resend API key server-side. The Vercel limiter is per instance. This source review does not verify a distributed production abuse limit.
- Security headers, production dependencies and the form handlers are covered by the saved check results. The audit did not perform exploit development or active testing against an external target.

## Release conditions

Confirm the verified sender and demonstrate delivery to an authorized test inbox. Verify the actual deployment and measure field interaction responsiveness when traffic permits. Resolve business approval for guest photos, remaining Figma content differences and unverified third-party claims before signing off on strict parity. The local Privacy page currently provides only a contact address. Both legacy paths returned HTTP 404, so an approved notice is still needed for the information collected by the forms. [Legacy privacy-policy URL](https://ekaruawildsafaris.com/privacy-policy/) · [Legacy privacy URL](https://ekaruawildsafaris.com/privacy/)

[Build and tests](functional-testing.md) · [Dependency advisory result](evidence/npm-audit.json) · [Final acceptance](final-acceptance-report.md)
