# ApplyReadyCV SEO Roadmap

Last updated: 2026-07-07

## Brutal audit summary

ApplyReadyCV already had a solid technical base: App Router metadata, generated sitemap and robots, JSON-LD helpers, Vercel Analytics, a privacy page, terms, and a useful guide library. The main gaps were commercial-intent route coverage, a flat `/guides` hub, public wording that made the product sound unfinished, and missing keyword-specific content for BPO, virtual assistant, customer service, no-sign-up, and Philippines queries.

## Priority fixes shipped

| Priority | Area | Fix | Status |
|---|---|---|---|
| High | Landing pages | Added `/resume-checker`, `/cv-checker`, `/free-resume-checker`, `/free-cv-checker`, `/resume-score-checker`, `/ats-score-checker`, `/ats-resume-checker-no-sign-up`, `/cv-checker-philippines`, `/resume-checker-philippines` | Done |
| High | Trust | Removed public unfinished-product, development/testing, and hosting-plan wording from app pages | Done |
| High | Guides hub | Rebuilt `/guides` into checker links, categories, and all-guides index | Done |
| High | Guide content | Added missing narrow guides for BPO, VA, customer service, remote CV templates, freelance examples, fresh graduates, tailoring, ATS-friendly checks, and no-email/no-sign-up review | Done |
| High | Internal links | Linked homepage, guide hub, checker pages, guide CTAs, and related resources across the cluster | Done |
| Medium | CRO | Added above-the-fold CTAs, privacy trust blocks, after-analysis sections, use cases, examples, and no-guarantee language | Done |
| Medium | AI SEO | Added extractable sections, FAQ schema, article schema, sitemap coverage, `llms.txt`, and machine-readable pricing copy | Done |

## Next technical SEO actions

1. Submit `https://applyreadycv.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
2. Use URL Inspection for the eight new landing pages and nine new guides after deployment.
3. Check the rendered HTML for each page in Rich Results Test: FAQPage, Article, BreadcrumbList, CollectionPage, WebPage.
4. Monitor Search Console queries for impressions on "resume checker no sign up", "CV checker Philippines", "resume keywords for BPO jobs", and "ATS score checker".
5. Refresh page copy quarterly and update `SITE_LAST_UPDATED` only when meaningful content changes ship.

## Content expansion rules

- Improve existing guides before creating adjacent pages.
- Create a new guide only when the search intent is distinct: audience, job type, mode, or task changes.
- Every new guide must link to one checker page and at least two related guides.
- Every new landing page must have unique title, meta description, H1, FAQ, privacy text, no-guarantee disclaimer, and related links.
- Avoid fake proof: no invented testimonials, logos, review counts, rankings, or ATS pass claims.

## Remaining opportunities

| Opportunity | Why it matters | Next step |
|---|---|---|
| Screenshots for new landing pages | Improves trust and shareability | Add real screenshots from the checker report UI |
| Author/editorial page depth | Helps E-E-A-T | Expand `/about` with methodology and editorial standards |
| Search Console baseline | Needed for prioritization | Export impressions/clicks weekly after indexing |
| Original data | Helps AI citations and links | Publish anonymized aggregate insights only if privacy-safe |
