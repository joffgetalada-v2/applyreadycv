# AdSense Approval + Growth — Next Steps

Last updated: 2026-09-06

This is the action plan that pairs with the code changes shipped on 2026-09-06. The site work is done; the items marked **[You]** need your Google/Vercel accounts and cannot be done from the codebase.

---

## Why AdSense said "not enough content" (root cause)

The site already has strong content (now 42 in-depth guides). The rejection was almost certainly about **thin, near-duplicate "doorway" pages**, not raw volume. The ~10 checker landing pages (`/resume-checker`, `/cv-checker`, `/free-resume-checker`, `/free-cv-checker`, `/resume-score-checker`, `/ats-score-checker`, `/resume-checker-no-sign-up`, `/ats-resume-checker-no-sign-up`, `/cv-checker-philippines`, `/resume-checker-philippines`) were all rendered from one template, differed only by keyword, and **none actually hosted the checker** — every button sent visitors to the homepage. To a reviewer, that reads as scaled/low-value content.

## What was fixed in code (already done)

1. **The checker is now embedded directly on every landing and checker page.** They are real tools now, not "text + a button to another page." This is the single biggest fix for the doorway problem.
2. **+8 new in-depth guides** (how to write a resume, resume formats, how to write a cover letter, cover letter examples, action verbs, LinkedIn headlines, expected salary, "why am I not getting interviews"). These raise the ratio of unique content and open new keyword clusters.
3. **+26 hero images** added across previously image-less guides (branded SVG infographics with descriptive alt text).
4. **Homepage** now has a substantial original "How it works" section instead of only link cards.
5. **Breadcrumbs** (visible + already in schema) on every guide, landing, and content page — helps crawlers and reviewers understand structure.
6. **Skip link + accessibility** improvements.
7. **Privacy & cookie policies** now switch to accurate present-tense AdSense/cookie disclosures automatically the moment the publisher ID is set (see below).
8. A reusable **`<AdSlot>`** component was added (`components/adsense/ad-slot.tsx`) — it renders nothing until the publisher ID is set, so it is safe to place before approval.

## [You] Enable AdSense for the review (required — do this to get approved)

1. In **Vercel → Project → Settings → Environment Variables**, add for **Production**:
   ```
   NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT = ca-pub-XXXXXXXXXXXXXXXX
   ```
   (Your 16-digit publisher ID from the AdSense dashboard. Format must be `ca-pub-` + 16 digits.)
2. **Redeploy** so the loader script renders site-wide. Setting the ID also automatically:
   - Makes `https://applyreadycv.com/ads.txt` return **200** with `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0`.
   - Flips the privacy/cookie policy wording to present tense.
3. Verify:
   - `https://applyreadycv.com/ads.txt` returns 200 (not 404).
   - View-source of any page shows `pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-...`.
4. In AdSense, click **Request review**.

> Do **not** add `<AdSlot>` units or turn on Auto Ads until you are approved. During the review, the loader alone is what's needed; empty ad boxes can hurt. After approval, add `<AdSlot slot="..." />` where you want ads (keep them clearly separate from the checker's controls).

## [You] Consent management (needed to serve ads in the EEA/UK/Switzerland)

Not required to pass the content review, but required before serving personalized ads to EU/UK/CH visitors. Easiest path: enable **AdSense → Privacy & messaging → GDPR message** (a Google-certified CMP served by the same loader — no code needed). The privacy/cookie pages already promise this.

## Optional but recommended: consolidate the duplicate landing pages

Embedding the checker fixed the biggest problem, but the landing cluster still overlaps in topic. If you want the strongest possible signal (and are OK removing some URLs), consolidate the pure keyword-duplicates with permanent redirects and keep ~4 differentiated pages. **This removes URLs, so it's your call — tell me and I'll implement it.** Suggested mapping:

| Keep & differentiate | Redirect (308) → target |
|---|---|
| `/resume-checker` (flagship) | `/free-resume-checker` → `/resume-checker` |
| `/cv-checker` | `/free-cv-checker` → `/cv-checker` |
| `/resume-checker-philippines` | `/cv-checker-philippines` → `/resume-checker-philippines` |
| `/ats-resume-checker` (already rich) | `/ats-resume-checker-no-sign-up` → `/ats-resume-checker` |
| | `/resume-checker-no-sign-up` → `/resume-checker` |
| | `/resume-score-checker` + `/ats-score-checker` → a single score page |

Redirects go in `next.config.ts` (check `node_modules/next/dist/docs` first — this is Next 16). Trade-off: consolidating is cleaner for AdSense/SEO but drops a few keyword-targeted URLs. Since the checker is now embedded on all of them, keeping them is also defensible.

## [You] Traffic / indexing

- In **Google Search Console**: resubmit `sitemap.xml` and use **URL Inspection → Request indexing** for the homepage, `/guides`, and the 8 new guides.
- In **Bing Webmaster Tools**: resubmit the sitemap.
- The 8 new guides target high-intent evergreen queries ("how to write a resume", "how to write a cover letter", "best resume format", "resume action verbs", "why am I not getting interviews", "expected salary", "linkedin headline examples"). Give them 4–8 weeks to be indexed and start ranking.
- Optional: harden the **Contact** page by adding the operating entity/owner name alongside the email (a plain mailto is accepted, but named ownership strengthens the AdSense trust signal).

## Next content (after this batch is indexed)

The content audit surfaced 10 more high-value topics not yet written: `job-application-email`, `resume-objective-examples`, `how-to-list-education-on-resume`, `resume-references`, `optimize-linkedin-profile-job-search`, `tell-me-about-yourself`, `star-method-interview`, `how-to-follow-up-job-application`, `ojt-internship-resume-philippines`, `nursing-resume-philippines`. Say the word and I'll draft them the same way.
