# Ekarua security and form audit

December 2, 2026

## Security

- The npm audit covered the website and Sanity Studio. It reported 19 affected dependency entries before the changes and zero afterward. The changes pin patched releases of `tar`, `ws` and `minimatch` in the affected dependency tree. The Studio schema check completed with no errors or warnings, and Studio built successfully.
- The inquiry endpoint rejects cross-origin browser submissions, invalid content types, overlong bodies and malformed fields. It returns uncached responses, excludes provider error details from client messages and limits sending attempts per Vercel client IP and function instance. A production browser test caught a same-origin rejection when Next.js used its internal server address. The endpoint now checks the browser-facing request host as well. [Vercel request headers](https://vercel.com/docs/headers/request-headers)
- The local production build restricts script and network sources and blocks plugins and frames. It allows the inline bootstrap scripts required by the site's static Next.js rendering. The current public Vercel deployment returned HSTS, clickjacking protection and MIME-sniffing protection during a read-only check. The expanded policy is in the local code. [Next.js content security policy](https://nextjs.org/docs/app/guides/content-security-policy)
- Local environment files are ignored by Git, and the Resend key is read only in the server route. The scan of tracked files found no matches for common Resend, GitHub or private-key formats. This was a source, dependency and application behavior review.
- The Vercel rate limit in code is per instance. A project Firewall rule is still needed for a shared limit across instances. [Vercel Firewall documentation](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting)

## Testing

- The production website and Sanity Studio built successfully. Lint and type checking passed.
- The initial production Playwright run passed 122 of 142 cases. Eleven automated WCAG checks flagged color contrast. White labels on the site's bright orange `#fe8e01` measure 2.31:1, below the WCAG AA thresholds for standard and large text. The default colors follow the site's requested design. The site already uses a darker orange for these controls when visitors request higher contrast. [WCAG contrast requirements](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- The initial run also exposed stale button color assertions and two desktop itinerary checks where the neighboring section covered review links. Both desktop itinerary inventories passed after the cards were fixed. All 11 final checks passed for default and higher-contrast styles, touch and keyboard controls, the responsive itinerary, and the Home and Reviews keyboard link inventories that initially timed out.

## Resend

The trip planner and shared inquiry dialog use `/api/inquiry`. Each sends its own subject and tag, uses the same configured inbox and preserves the visitor's reply address. Both forms reached confirmation in Chromium through the production route and a simulated Resend service. Six targeted tests also verified payloads, stable retry keys, validation, provider failures, missing settings and rate limiting. [Resend send API](https://resend.com/docs/api-reference/emails/send-email)

The Ekarua Vercel project has no Resend variables configured, and the browser reached the Resend login page. Live delivery is pending access to the Resend account and a verified sender. The deployment needs `RESEND_API_KEY`, `INQUIRY_FROM` and `INQUIRY_TO` in the intended Vercel environment. Resend supplies a test recipient for preview smoke tests without sending to the business inbox. [Vercel project settings](https://vercel.com/lorod1222s-projects/ekarua-wild-safaris/settings/environment-variables) · [Resend verified domains](https://resend.com/docs/dashboard/domains/introduction) · [Resend test addresses](https://resend.com/docs/dashboard/emails/send-test-emails)
