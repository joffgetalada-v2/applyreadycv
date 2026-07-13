# ApplyReadyCV AdSense Readiness Audit

Last updated: 2026-07-13

## Readiness decision

Do not request the final AdSense site review until the current repository version is deployed to the production domain and the account-specific setup below is complete. The production domain was still serving the July 5 deployment during this audit, while the newer `main` deployments were only previews.

The site has a working original browser-based checker, clear navigation, substantial career guidance, HTTPS, canonical URLs, a sitemap, contact information, and core policy pages. The main approval risks were stale production content, overlapping keyword articles, short guides, and a privacy policy that explicitly described an ad-free site. The repository now addresses those content and policy gaps and adds four more practical guide pages for accomplishment bullets, career changes, employment gaps, and resume length decisions.

Google does not publish a minimum traffic or article count for AdSense. Its published review criteria emphasize original useful content, enough text for a meaningful user experience, clear navigation, crawlability, and compliance.

## Account-specific launch gates

1. Create or finish the AdSense account using the real payee country and identity.
2. Copy the verified client ID in `ca-pub-1234567890123456` format.
3. Add `NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT` to the Vercel Production environment and redeploy.
4. Confirm `/ads.txt` returns HTTP 200 and exactly matches the publisher ID shown in AdSense.
5. In AdSense, configure a Google-certified CMP under Privacy & messaging for the EEA, UK, and Switzerland.
6. Configure applicable US-state privacy messages and make sure consent can be revoked.
7. Confirm the AdSense script is present on the production homepage and content pages, then request review.
8. Keep ad code disabled on preview deployments and never commit a placeholder publisher ID.

## Safe placement plan after approval

- Start with one responsive placement after the guide summary and one after the main article content.
- Keep ads outside the checker workspace, upload control, text areas, Analyze button, report controls, navigation, and download-like actions.
- Do not place ads on privacy, cookie, terms, contact, editorial policy, support, `ads.txt`, or machine-readable routes.
- Avoid language that asks visitors to click ads or implies that ad clicks support the site.
- Keep more original content than advertising on every monetized page.
- Review mobile layout and Core Web Vitals after each placement change.
- If using Auto ads, configure page exclusions and preview placements before publishing them.

## Traffic and content plan

- Consolidate overlapping pages instead of creating more near-duplicate keyword variants.
- Refresh priority guides and add page-specific sources where factual system claims are made.
- Publish one high-quality update per week: original before-and-after examples, role-specific checklists, and transparent checker methodology are stronger than generic list posts.
- Submit the canonical sitemap in Search Console and request indexing for newly deployed or materially updated URLs.
- Track query impressions, organic clicks, checker completions, guide-to-checker clicks, returning visitors, page RPM, ad viewability, and Core Web Vitals.
- Promote useful excerpts in relevant communities without raw link drops or incentivized traffic.

## Verification evidence

- Current local guide inventory: 29 canonical guide articles, 16,146 substantive guide words, 557 average words per guide, and 421 words on the shortest indexable guide.
- Four new AdSense-support guides were added on July 13, 2026: resume accomplishment examples, career change resume guide, employment gap on resume, and one-page vs two-page resume.
- Each new guide includes a 1200 x 630 WebP hero image, at least one practical table, FAQ content, sources, and links back to checker workflows.
- Next.js production build: 65 generated static pages, including 29 canonical guide articles.
- Rendered sitemap crawl: 53 canonical URLs, all HTTP 200.
- No broken internal links, duplicate titles, duplicate meta descriptions, missing HTML-page descriptions, or incorrect canonicals.
- JSON-LD parsed successfully on every sitemap HTML page.
- Three overlapping guide URLs return permanent redirects and are excluded from the sitemap.
- Every indexable guide contains at least 421 substantive words; the shortest priority guides were expanded with original examples and decision tables.
- Mobile document width matched the 390-pixel viewport on the tested policy and table-based guide pages.
- Local mobile Lighthouse: Performance 96, Accessibility 100, Best Practices 100, SEO 100, CLS 0, TBT 30 ms, LCP 2.8 s.
- The configured integration test returned a valid Google seller record at `/ads.txt` and loaded the AdSense script; the final default build was rebuilt without the test publisher ID.

The local LCP result is close to, but above, Google's 2.5-second good threshold. Recheck production field data and rerun Lighthouse after enabling ads because ad scripts and placements can increase LCP and interaction delay.

## Validation URLs

- AdSense site readiness: https://support.google.com/adsense/answer/7299563
- Site not ready guidance: https://support.google.com/adsense/answer/12176698
- Publisher policies: https://support.google.com/publisherpolicies/answer/10502938
- AdSense program policies: https://support.google.com/adsense/answer/48182
- Consent requirements: https://support.google.com/adsense/answer/13554020
- Ads.txt guide: https://support.google.com/adsense/answer/12171612
- Google people-first content guidance: https://developers.google.com/search/docs/fundamentals/creating-helpful-content
