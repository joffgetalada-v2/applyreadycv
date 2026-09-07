# ApplyReadyCV — Growth & Monetization Plan

Last updated: 2026-09-07

Based on a full traffic + monetization audit. The binding constraint is **traffic**, not on-page quality (the on-page infrastructure is already strong). Below: what's done, what's next, and how to monetize before AdSense.

---

## ⚠️ Blocker first: production isn't deploying `main`

Pushing to `main` is not auto-deploying to production — the live site is frozen at an older commit, so nothing shipped in the last two sessions is live yet. Fix in **Vercel → applyreadycv → Settings → Git**: set **Production Branch = `main`** and enable automatic deployments (or **Deployments → Redeploy → Promote to Production** on the latest `main` build). Verify: `https://applyreadycv.com/guides/how-to-write-a-resume` should return 200. Everything below assumes this is fixed.

---

## PART A — MORE VISITORS

### Shipped this session (code, on `main`, pending the deploy fix)
- **Reciprocal internal links** — established guides now link to the 8 new cluster guides (topic clusters Google can follow).
- **"Fix this first" card** — after a check, the report routes the user to the exact guide for their weakest score (read → improve → re-check loop). Shows on all ~15 embedded checkers.
- **Word-of-mouth loop** — the copied report now includes the site URL.
- **Sitemap** — added the homepage `/`; `lastmod` now advances every deploy.
- **Homepage** — features the two new pillars + the "not getting interviews" guide.
- **Branded 404** — recirculates lost visitors to key pages.

### High-impact next (2–4 weeks, I can build on request)
1. **Clickable in-body guide links** — the article renderer prints prose as plain text, so ~33 "our guide on X" mentions in the new guides are dead text. Make body links clickable to unlock all of them at once.
2. **Programmatic `/resume-keywords/[role]` pages** — 10–15 pages from the existing 17-role taxonomy (BPO, VA, customer service, etc.), each with unique copy + embedded checker. Ship one batch, index, expand only if they rank (avoid the doorway mistake).
3. **Featured-snippet answer blocks** — a 40–55 word direct answer at the top of question-style guides (cv-vs-resume, one-vs-two-page, expected-salary, why-not-getting-interviews).
4. **Report share card + fix checklist** — a compact "I scored 82/100" card + tick-off checklist (dwell time + social shares), all privacy-safe.
5. **RSS feed** for the guide library; **optional email list** (footer/end-of-guide only, never in the checker, so "no signup" stays true).
6. **Named author** for E-E-A-T — only if you'll stand behind the content as a real named person (otherwise strengthen the editorial policy instead).

### Ongoing — the real lever (off-page; you execute, I draft assets)
You already have 16 marketing plans in `marketing/` with **empty trackers** — they were never run, which is why traffic is still low. The single highest-leverage action is to **install a ~3 hrs/week cadence and actually run them**, starting with a soft launch of the free, no-signup checker (Product Hunt / Show HN / AlternativeTo) and help-first participation in PH/job-search communities. Distribution gaps to add: HARO/digital-PR, short-form video (huge for the PH audience), Pinterest (from the 26 hero infographics), and PH partnerships (VA agencies, bootcamps, `.edu.ph` career offices).

### Confirmed good — do NOT "fix" these
No hreflang (single English URL set), no WebSite SearchAction (no search endpoint), no HowTo schema (deprecated), no second ad network, no `/resume-tools` hub.

---

## PART B — MONETIZE BEFORE ADSENSE

**Honest reality:** display ads are the wrong lever now. Every reputable network is gated by approval and/or traffic (Mediavine 50k sessions/mo, Raptive 100k pageviews/mo, Ezoic weak RPM at low/PH traffic, Media.net wants US/UK/CA). The only networks that accept you instantly are pop-under/push types — **skip them**, they'd wreck the brand and poison future AdSense. Money at low traffic comes from **per-visitor value**, not impressions.

### Do now
1. **Ko-fi / Buy Me a Coffee (fiat donations).** Your current Support page is crypto-only (MetaMask), which converts ~zero for a job-seeker/PH audience. Ko-fi takes 0%, is GCash/PayPal-friendly. *I build: lead the Support page with a Ko-fi button, demote the wallet. You: create the Ko-fi account.*
2. **Your own digital products** — highest per-visitor ROI, no approval, works from visitor #1. A $5–15 template-pack sale ≈ thousands of ad impressions. Ideas: ATS resume template pack; cover-letter pack (pairs with the new cover-letter guides); a **BPO/VA/customer-service PH bundle** nobody sells well; a Google Sheets/Notion job tracker; an ebook repackaging the 42 guides. *I build: a `/templates` page + entry points in relevant guides/sidebars, linking to your hosted checkout. You: create a Lemon Squeezy (handles global VAT) or Gumroad account, upload files, set prices.* Keep the checker free — products are an add-on, never a paywall.

### Do soon
3. **FTC-disclosed affiliates, matched to page intent** — Hostinger/Namecheap on freelance/portfolio pages; Grammarly/Canva on writing guides; Coursera/Udemy on upskilling + why-not-getting-interviews; FlexJobs on the remote page. Prefer routing to your own template pack first. *I build: a labeled "Recommended tools" block with `rel="sponsored"`, a `/disclosure` page, and an affiliate line in the cookie policy. You: join the programs, paste tracking links.*
4. **Optional email list** (see Part A) — the asset that later unlocks a sponsored PH job-seeker newsletter.

### Later
Sponsorships (need an audience first), reputable ad networks (once traffic qualifies — the AdSlot/ads.txt plumbing is ready), and — only if demanded — a one-time paid "deep report" PDF (never a subscription, which would break "no signup").

**Honest expectation:** the first few months realistically total roughly **$0–50/month** across all of these. The value now is standing up the plumbing (all payment stays external — no PCI/privacy exposure) so revenue scales the moment the distribution work moves traffic.

---

## Single highest-leverage next step
Fix the deploy, then **start the weekly off-page cadence with a soft launch of the free checker.** Traffic is the constraint; the on-page work only compounds once visitors arrive.
