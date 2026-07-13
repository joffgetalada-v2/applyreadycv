# Analytics and Measurement Plan

Last updated: 2026-07-13

## Current state

- Vercel Analytics is installed.
- Checker CTA click tracking exists for homepage, landing pages, and guides.
- No invasive tracking should be added without a clear privacy decision.
- Resume text, job descriptions, file names, raw extracted text, names, emails, phone numbers, or employer names must not be sent as analytics properties.

## Google Search Console setup

1. Verify `https://applyreadycv.com`.
2. Submit `https://applyreadycv.com/sitemap.xml`.
3. Inspect and request indexing for:
   - `/resume-checker`
   - `/cv-checker`
   - `/resume-score-checker`
   - `/ats-score-checker`
   - `/free-resume-checker`
   - `/ats-resume-checker-no-sign-up`
   - `/cv-checker-philippines`
   - `/resume-checker-philippines`
   - the nine new guide URLs
4. Check Page indexing weekly for Crawled - currently not indexed, Discovered - currently not indexed, Duplicate, and Soft 404 issues.

## Main conversions

| Conversion | Event or proxy | Notes |
|---|---|---|
| Click "Analyze my CV" | Existing product event if present | Do not send resume text |
| Upload resume file | Boolean event only | No file name or file contents |
| Paste job description | Boolean event only | No job text or employer names |
| Complete analysis | Boolean + mode + score bucket only | Score bucket, not raw text |
| Click ATS checker | `checker_cta_clicked` with target mode/path | Already privacy-safe |
| Click resume keyword checker | `checker_cta_clicked` | Existing CTA tracking |
| Click remote/freelance/local mode | Mode selection event if added later | Mode only |
| Guide-to-checker CTA click | `checker_cta_clicked` with guide slug | Existing CTA tracking |

## AdSense metrics after approval

| Metric | Decision it supports |
|---|---|
| Page RPM by route group | Which guide clusters earn without overloading the checker |
| Viewable impressions | Whether placements are seen in content-rich areas |
| Ad CTR | Monitor unusual activity; never optimize with click prompts |
| Checker completion rate | Detect whether ads interfere with the core tool |
| Guide-to-checker CTA rate | Protect the site's main user-value path |
| Core Web Vitals | Catch performance regressions from ad loading |
| Returning visitors | Measure whether the content earns repeat use |

Never send resume text, job-description text, file names, contact details, or employer names to AdSense or analytics events. Investigate invalid traffic before restoring ads on an affected page.

## Privacy-friendly event properties

Allowed:
- `source_type`
- `source_path`
- `cta_location`
- `target_mode`
- `guide_slug`
- `file_type_bucket` such as `pdf`, `docx`, `txt`, `pasted`
- `has_job_description` as true/false
- `score_bucket` such as `0-49`, `50-69`, `70-84`, `85-100`

Not allowed:
- resume text
- job description text
- file names
- applicant names
- emails
- phone numbers
- addresses
- employer names from pasted job posts

## Weekly reporting template

| Metric | This week | Previous week | Change | Notes |
|---|---:|---:|---:|---|
| Organic clicks | | | | |
| Organic impressions | | | | |
| CTR | | | | |
| Average position | | | | |
| Indexed pages | | | | |
| Checker CTA clicks | | | | |
| Top guide by clicks | | | | |
| Top landing page by conversions | | | | |
| Top query gaining impressions | | | | |
| Top query losing clicks | | | | |

## Pages to monitor

- `/resume-checker`
- `/cv-checker`
- `/resume-score-checker`
- `/ats-score-checker`
- `/free-resume-checker`
- `/ats-resume-checker-no-sign-up`
- `/cv-checker-philippines`
- `/resume-checker-philippines`
- `/ats-resume-checker`
- `/resume-keyword-checker`
- `/remote-cv-checker`
- `/freelance-cv-checker`
- `/local-job-cv-checker`
- `/guides`

## Keywords to monitor

- free resume checker
- free CV checker
- resume score checker
- ATS score checker
- resume checker no sign up
- ATS resume checker no sign up
- CV checker Philippines
- resume checker Philippines
- resume keywords for BPO jobs
- virtual assistant resume keywords
- customer service resume keywords
- remote CV template
- freelance CV examples
- fresh graduate CV checker
- how to check if resume is ATS friendly

## Content performance KPIs

- Indexed within 14 days
- Impressions within 30 days
- CTR above site median once impressions are meaningful
- Checker CTA click rate from guides
- Internal links clicked from `/guides`
- Community referral sessions from allowed posts
