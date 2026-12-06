# AdSense Readiness Notes

The live Render web service (`priceoptimize-web`) builds the `web/` application
from `codex/aiven-mysql-test`. The Django application retained at the repository
root is not the current public web deployment.

## Current web application — 6 December 2026

- Publisher account: `ca-pub-1440594600782472`.
- `web/public/ads.txt` declares the verified publisher as a direct Google seller.
- The root metadata includes `google-adsense-account` for ownership verification.
  Verification uses the **Meta tag** option in AdSense; it does not load an ad script.
- Public product guides, about, how-to and FAQ pages are reachable from navigation.
  Detailed editorial content is available in Turkish and English; other selected
  interface languages use explicitly marked English article content.
- `/tools/price-comparison` is an account-free calculator with worked examples.
  Its input values stay in component memory and are not sent by the tool or stored.
- `/robots.txt` and `/sitemap.xml` describe the public routes and exclude account,
  API, preference-changing and capture routes from crawling.
- Public pages have their own titles, descriptions and canonical URLs. Responses
  that depend on language remain uncacheable and vary by Cookie and Accept-Language.
- Advertising scripts, ad placements and advertising-cookie collection remain
  disabled. Any future ad activation needs its own privacy and consent assessment.

From `web/`, run `pnpm test`, `pnpm test:security`,
`pnpm exec tsc --noEmit --incremental false`, and `pnpm build` before release.
Check the production build over HTTP and in a browser, including calculator
interaction, invalid inputs, Turkish and English content, and mobile layout.

Before requesting review, verify the live publisher ID, all sitemap routes,
the public calculator, metadata, crawl endpoints and Render health check.
AdSense reported **Low value content** on the existing site. Improvements and a
new review request do not guarantee approval, crawl timing or immediate account
activation. Observe and report the status actually returned by Google.

## Retained Django application

The notes and checks below apply to the older Django application only.

## What Is Implemented

- Public pages load with title, meta description, canonical URL, and structured data where relevant.
- AdSense scripts are not rendered on public pages before approval.
- `ads.txt` does not use a fake publisher fallback in production.
- `robots.txt`, `sitemap.xml`, and `llms.txt` are available for search engines and AI crawlers.
- Privacy Policy, Terms of Use, and Cookie Policy pages include substantive explanations.
- Login and assistant-style workflows are separated from public editorial pages.

## Local Checks

Run the Django test suite:

```bash
python3 manage.py test
```

Run the AdSense smoke check:

```bash
python3 scripts/validate_adsense_readiness.py
```

Both commands should pass before pushing a review-related update.

## Render Environment

Production should include one of these:

```text
ADS_TXT_LINE=google.com, pub-1440594600782472, DIRECT, f08c47fec0942fa0
```

or:

```text
ADSENSE_CLIENT_ID=ca-pub-1440594600782472
```

Do not use placeholder publisher IDs such as `pub-0000000000000000`.

## Manual Review Checklist

- Open `https://www.priceoptimize.ai/ads.txt` and confirm the real publisher ID appears.
- Confirm AdSense reports `ads.txt` as authorized.
- Confirm Search Console can read `https://www.priceoptimize.ai/sitemap.xml`.
- Confirm policy pages are reachable from the site navigation.
- Request review only after the live site has finished deploying.
