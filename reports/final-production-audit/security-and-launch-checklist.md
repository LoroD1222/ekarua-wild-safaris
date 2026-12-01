# Security and launch readiness

## Verified implementation

| Area | Result / practical limit |
| --- | --- |
| Secrets | Only safe .env.example exists; no configured mail secrets or NEXT_PUBLIC mail key. RESEND_API_KEY is read only in the server route. No secrets were committed. |
| Input handling | Name/email/message types and lengths validated server-side; multipart/urlencoded only; 16 KB streaming body cap; invalid body returns safe errors. |
| Origin and spam | Origin checked when supplied; hidden honeypot absorbs bot submissions without sending mail; no durable per-IP rate limit or CAPTCHA configured. Origin is not authentication and scripts can omit/spoof it. |
| Delivery retries | Client disables repeated pending submission; UUID idempotency key sent to Resend and retained across retry; 8 second upstream timeout. |
| Email content | Plain-text body with JSON encoding, fixed subject, validated reply_to; user data is not injected into HTML email. |
| Errors | No raw upstream error or API key returned. Missing config 503, invalid fields 400, origin 403, oversized payload 413, upstream error 502. |
| Headers | nosniff, DENY framing, strict-origin-when-cross-origin referrer, restricted camera/microphone/geolocation, CSP frame-ancestors/base-uri/form-action. |
| CSP limit | Policy covers framing/base/form targets. It is not a full nonce-based script-src policy. No third-party analytics/payment scripts are installed. |
| Dependencies | Fresh npm audit reports 0 vulnerabilities in the lockfile dependency tree; point-in-time result in dependency-audit.json. |
| Unsafe HTML | Only static JSON-LD uses dangerouslySetInnerHTML; no submitted content reaches that path. Less-than characters are escaped. |
| Deployment | Production build verified locally; no Git remote, Vercel project or verified live deployment supplied. |

## Inquiry production configuration

`.env.example` contains SITE_URL, RESEND_API_KEY, INQUIRY_FROM and INQUIRY_TO placeholders. Configure a server-side Resend API key, a sender on a verified domain and the intended recipient inbox. The endpoint uses the documented [Resend send-email API](https://resend.com/docs/api-reference/emails/send-email), including reply_to and an Idempotency-Key header.

No authorized credentials were available, so **no real email was sent and delivery is not verified**. UI success is a mocked test. The real unconfigured endpoint returns a truthful 503 and the page offers email/WhatsApp contact. After configuration, send one authorized test inquiry, verify inbox receipt and Reply-To behavior, and verify retry/error handling in the actual deployment. Resend API acceptance alone is not inbox delivery proof.

Before opening the public endpoint, configure host/edge request-rate controls appropriate to expected traffic and monitor rejection/delivery errors. The existing honeypot, size cap and origin check reduce abuse but are not a durable rate limiter.

## Required owner / deployment actions

- [ ] Live email requires RESEND_API_KEY and INQUIRY_FROM on a verified sender domain, followed by an authorized delivery test.
- [ ] Approved full descriptions for itinerary days 2, 3, 5, 6 and 7 are absent from Figma.
- [ ] Five expanded FAQ answers are absent from Figma. The functional contact prompts require business approval.
- [ ] Review photo permission and business approval of the supplied reviews remain unverified. Several Figma photo slots are still labeled TEMP.
- [ ] The Figma SafariBookings aggregate is 5.0, while the public listing displayed 4.8 across 22 reviews during verification.
- [ ] The design says there are seven Kilimanjaro routes and supplies six route cards. The seventh product needs confirmation.
- [ ] The privacy policy and confirmed Facebook and YouTube destinations are unavailable.
- [ ] Legacy contact, terms and Arusha destination URLs must be preserved when deploying the seven new routes on the current domain.
- [ ] The current workspace has no Git remote or connected Vercel deployment. No live deployment was performed.

Also confirm current licensing/payment claims and source prices. Verify production HTTPS, SITE_URL, robots/sitemap/canonicals, AVIF/WebP responses, social image URLs, error logs and actual mail delivery on the deployed origin. Preserve existing inbound links and business-domain routes when migrating hosting. Do not publish source TEMP guest imagery or conflicting aggregate ratings without business confirmation.
