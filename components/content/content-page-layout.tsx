import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  HelpCircle,
  LockKeyhole,
  ShieldAlert,
  Sparkles,
  Table2,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import { TrackedCheckerLink } from "@/components/analytics/tracked-checker-link";
import { contentPages } from "@/lib/site";
import type { ContentPage } from "@/lib/site";

type RelatedResource = {
  label: string;
  href: string;
  description: string;
};

type CheckerCta = {
  eyebrow: string;
  title: string;
  body: string;
  checklist: string[];
  button: string;
};

const relatedResourcesByPath: Record<string, RelatedResource[]> = {
  [contentPages.remote.path]: [
    {
      label: "Remote Resume Keywords",
      href: "/guides/remote-resume-keywords",
      description: "Find remote job terms and place them with real evidence.",
    },
    {
      label: "Remote CV Template and Structure",
      href: "/guides/remote-cv-template-structure",
      description: "Use a clear remote CV structure with tools and async proof.",
    },
    {
      label: "Resume Keywords Guide",
      href: "/guides/resume-keywords-guide",
      description: "Place job-description keywords naturally in your CV.",
    },
    {
      label: "Remote Job CV Guide",
      href: "/guides/remote-job-cv-guide",
      description: "Learn how to show remote readiness and distributed tools.",
    },
    {
      label: "ATS Resume Formatting Tips",
      href: "/guides/ats-resume-formatting-tips",
      description: "Keep your remote CV readable for software and recruiters.",
    },
  ],
  [contentPages.freelance.path]: [
    {
      label: "Freelance CV Examples",
      href: "/guides/freelance-cv-examples",
      description: "See client-ready examples for service positioning and projects.",
    },
    {
      label: "Freelance CV vs Traditional Resume",
      href: "/guides/freelance-cv-vs-traditional-resume",
      description: "Adapt a job resume into a client-ready freelance profile.",
    },
    {
      label: "Freelance CV Checklist",
      href: "/guides/freelance-cv-checklist",
      description: "Improve service focus, project proof, and client outcomes.",
    },
    {
      label: "Resume Keywords Guide",
      href: "/guides/resume-keywords-guide",
      description: "Match client briefs without stuffing unsupported keywords.",
    },
    {
      label: "Common CV Mistakes",
      href: "/guides/common-cv-mistakes",
      description: "Fix vague bullets, missing proof, and weak positioning.",
    },
  ],
  [contentPages.local.path]: [
    {
      label: "Fresh Graduate CV Philippines",
      href: "/guides/fresh-graduate-cv-philippines",
      description: "Show projects, internships, training, and entry-level proof for Philippine applications.",
    },
    {
      label: "No-Experience CV Guide",
      href: "/guides/no-experience-cv-guide",
      description: "Use school, projects, training, and volunteer work as proof.",
    },
    {
      label: "CV Case Study",
      href: "/guides/cv-case-study-fix-weak-resume",
      description: "See how vague CV wording becomes clearer application proof.",
    },
    {
      label: "Local Job CV Guide for Philippine Applicants",
      href: "/guides/local-job-cv-philippines",
      description: "Improve contact details, availability, keywords, and local proof.",
    },
    {
      label: "Common CV Mistakes",
      href: "/guides/common-cv-mistakes",
      description: "Avoid unclear contact details and weak work-history signals.",
    },
    {
      label: "BPO Resume Keywords Philippines",
      href: "/guides/bpo-resume-keywords-philippines",
      description: "Use BPO, support, CRM, and QA keywords with Philippine job-post examples.",
    },
    {
      label: "ATS Resume Formatting Tips",
      href: "/guides/ats-resume-formatting-tips",
      description: "Use clean sections and readable bullets for local applications.",
    },
    {
      label: "Resume Keywords Guide",
      href: "/guides/resume-keywords-guide",
      description: "Find local role keywords from job descriptions.",
    },
  ],
  [contentPages.ats.path]: [
    {
      label: "How to Check if Your Resume Is ATS Friendly",
      href: "/guides/how-to-check-if-resume-is-ats-friendly",
      description: "Check extraction, headings, formatting, and keyword alignment.",
    },
    {
      label: "Resume Skills Section Guide",
      href: "/guides/resume-skills-section-guide",
      description: "Choose skills that match the role and prove them clearly.",
    },
    {
      label: "Free Resume Score Checker Guide",
      href: "/guides/resume-score-checker-guide",
      description: "Learn what the score means and what to fix first.",
    },
    {
      label: "ATS vs Human Resume Review",
      href: "/guides/ats-vs-human-resume-review",
      description: "Understand what checkers flag and what recruiters still judge.",
    },
    {
      label: "ATS Score Checker",
      href: "/ats-score-checker",
      description: "Review score meaning without treating it as an ATS pass.",
    },
    {
      label: "ATS Resume Checker Guide",
      href: "/guides/ats-resume-checker-guide",
      description: "Understand what ATS checkers can and cannot tell you.",
    },
    {
      label: "ATS Resume Formatting Tips",
      href: "/guides/ats-resume-formatting-tips",
      description: "Reduce common parsing and layout risks before applying.",
    },
    {
      label: "Resume Keywords Guide",
      href: "/guides/resume-keywords-guide",
      description: "Use role keywords with evidence, not keyword stuffing.",
    },
  ],
  [contentPages.keywords.path]: [
    {
      label: "Customer Service Resume Keywords Philippines",
      href: "/guides/customer-service-resume-keywords-philippines",
      description: "Use service, support, CRM, and escalation terms naturally for PH roles.",
    },
    {
      label: "Resume Keywords for Virtual Assistant Jobs",
      href: "/guides/virtual-assistant-resume-keywords",
      description: "Find VA keywords for inbox, calendar, CRM, and reporting work.",
    },
    {
      label: "Resume Skills Section Guide",
      href: "/guides/resume-skills-section-guide",
      description: "Turn job description skills into a focused CV section.",
    },
    {
      label: "Resume Summary Examples",
      href: "/guides/resume-summary-examples",
      description: "Write an opening that uses role keywords naturally.",
    },
    {
      label: "Free Resume Score Checker Guide",
      href: "/guides/resume-score-checker-guide",
      description: "Use score categories to prioritize resume edits.",
    },
    {
      label: "ATS vs Human Resume Review",
      href: "/guides/ats-vs-human-resume-review",
      description: "Use keywords without weakening human readability.",
    },
    {
      label: "Resume Keywords Guide",
      href: "/guides/resume-keywords-guide",
      description: "Learn where keywords belong in summaries, skills, and bullets.",
    },
    {
      label: "ATS Resume Checker Guide",
      href: "/guides/ats-resume-checker-guide",
      description: "See how keyword matching fits into ATS readiness.",
    },
    {
      label: "Remote Job CV Guide",
      href: "/guides/remote-job-cv-guide",
      description: "Use remote-specific keywords with real examples.",
    },
  ],
};

const checkerCtaByPath: Record<string, CheckerCta> = {
  [contentPages.remote.path]: {
    eyebrow: "Remote CV check",
    title: "Check remote readiness privately",
    body: "Paste your CV and a remote job post to review async communication, tools, ownership, keyword match, and role-fit gaps.",
    checklist: [
      "Remote signals",
      "Matched and missing keywords",
      "Top edits before applying",
    ],
    button: "Check remote CV",
  },
  [contentPages.freelance.path]: {
    eyebrow: "Freelance CV check",
    title: "Review your client-ready proof",
    body: "Paste your CV, profile copy, or project summary to check service focus, portfolio proof, client outcomes, and brief-specific keywords.",
    checklist: [
      "Service focus",
      "Project and portfolio signals",
      "Client outcome clarity",
    ],
    button: "Check freelance CV",
  },
  [contentPages.local.path]: {
    eyebrow: "Local CV check",
    title: "Run a practical local CV audit",
    body: "Paste your CV to review contact details, availability, qualifications, local role keywords, and work-history clarity.",
    checklist: [
      "Contact and availability",
      "Role-specific local keywords",
      "Education and work history gaps",
    ],
    button: "Check local CV",
  },
  [contentPages.ats.path]: {
    eyebrow: "ATS readability check",
    title: "Check readable structure before applying",
    body: "Paste your resume to review sections, formatting risks, extractable text, achievements, and keyword alignment without ATS pass guarantees.",
    checklist: [
      "Readable sections",
      "Formatting and extraction warnings",
      "Keyword and achievement gaps",
    ],
    button: "Check ATS readiness",
  },
  [contentPages.keywords.path]: {
    eyebrow: "Keyword match check",
    title: "Compare your resume to a job post",
    body: "Paste your resume and the job description to find matched and missing terms, then add only keywords you can honestly support.",
    checklist: [
      "Matched role terms",
      "Missing keywords to review",
      "Anti-stuffing guidance",
    ],
    button: "Check resume keywords",
  },
};

export function ContentPageLayout({ page }: { page: ContentPage }) {
  // The checker is embedded on this page (id="checker"); CTAs scroll to it.
  const checkerHref = "#checker";
  const relatedResources = relatedResourcesByPath[page.path] ?? [
    {
      label: "Resume & CV Guides",
      href: "/guides",
      description: "Browse practical guides for ATS, keywords, and CV readiness.",
    },
  ];
  const checkerCta = checkerCtaByPath[page.path] ?? {
    eyebrow: "Use the checker",
    title: "Run a private CV audit",
    body: "Paste your CV and an optional job description to get practical feedback. The score is guidance, not a hiring promise.",
    checklist: [
      "Practical score",
      "Top fixes",
      "Privacy-first local analysis",
    ],
    button: "Open free checker",
  };

  return (
    <main>
      <section className="border-b border-slate-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Breadcrumbs
              className="mb-4"
              items={[
                { name: "Home", href: "/" },
                { name: page.title, href: page.path },
              ]}
            />
            <p className="text-sm font-semibold uppercase text-indigo-700">
              {page.eyebrow}
            </p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              {page.title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">{page.intro}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <TrackedCheckerLink
                href={checkerHref}
                sourceType="landing_page"
                sourcePath={page.path}
                ctaLocation="hero"
                targetMode={page.analysisMode ?? "general"}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
              >
                {checkerCta.button}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedCheckerLink>
              <Link
                href="/guides"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
              >
                Browse related guides
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {page.summary.map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <CheckCircle2
                  className="h-5 w-5 text-emerald-700"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="checker" className="scroll-mt-4 border-b border-slate-200 bg-white/60">
        <div className="mx-auto max-w-[1500px] px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-5 max-w-3xl">
            <p className="text-sm font-semibold uppercase text-indigo-700">
              Run the free check
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-950 sm:text-3xl">
              Check your resume or CV on this page
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Paste your resume text or upload a TXT, PDF, or DOCX file, then add
              a job description for keyword matching. Everything is analyzed
              privately in your browser — no account, upload, or stored resume
              data.
            </p>
          </div>
          <CheckerWorkspace initialMode={page.analysisMode} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_0.65fr]">
          <div className="space-y-10">
            {page.screenshot && (
              <figure className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                <Image
                  src={page.screenshot.src}
                  alt={page.screenshot.alt}
                  width={page.screenshot.width}
                  height={page.screenshot.height}
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="h-auto w-full"
                />
                <figcaption className="border-t border-slate-200 px-5 py-4 text-sm leading-6 text-slate-600">
                  {page.screenshot.caption}
                </figcaption>
              </figure>
            )}
            <ContentSection
              icon={ClipboardCheck}
              title={page.checklistTitle}
              cards={page.checklist}
            />
            <ContentSection
              icon={ShieldAlert}
              title={page.mistakesTitle}
              cards={page.mistakes}
            />
            <ContentSection
              icon={FileText}
              title={page.evaluationTitle}
              cards={page.evaluation}
            />
            {page.useCases && (
              <ContentSection
                icon={CheckCircle2}
                title={page.useCasesTitle ?? "Supported use cases"}
                cards={page.useCases}
              />
            )}
            {page.examples && (
              <ContentSection
                icon={Sparkles}
                title={page.examplesTitle ?? "Examples"}
                cards={page.examples}
              />
            )}
            {page.tables && (
              <ContentTableSection
                icon={Table2}
                tables={page.tables}
              />
            )}
            {page.afterAnalysis && (
              <section className="rounded-lg border border-indigo-100 bg-indigo-50/50 p-6">
                <h2 className="text-2xl font-semibold text-slate-950">
                  What happens after analysis
                </h2>
                <div className="mt-4 grid gap-3 text-sm leading-6 text-slate-700">
                  {page.afterAnalysis.map((item) => (
                    <p key={item}>{item}</p>
                  ))}
                </div>
                <TrackedCheckerLink
                  href={checkerHref}
                  sourceType="landing_page"
                  sourcePath={page.path}
                  ctaLocation="article"
                  targetMode={page.analysisMode ?? "general"}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
                >
                  {checkerCta.button}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedCheckerLink>
              </section>
            )}
            {page.privacyNote && (
              <section className="rounded-lg border border-slate-200 bg-white p-6">
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                    <LockKeyhole className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-2xl font-semibold text-slate-950">
                    Privacy-first review
                  </h2>
                </div>
                <p className="text-sm leading-6 text-slate-600">
                  {page.privacyNote}
                </p>
              </section>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-lg border border-indigo-100 bg-white p-5">
              <p className="text-sm font-semibold uppercase text-indigo-700">
                {checkerCta.eyebrow}
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                {checkerCta.title}
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {checkerCta.body}
              </p>
              <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
                {checkerCta.checklist.map((item) => (
                  <li key={item} className="flex gap-2">
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <TrackedCheckerLink
                href={checkerHref}
                sourceType="landing_page"
                sourcePath={page.path}
                ctaLocation="sidebar"
                targetMode={page.analysisMode ?? "general"}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
              >
                {checkerCta.button}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedCheckerLink>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-lg font-semibold text-slate-950">
                Related resources
              </h2>
              <div className="mt-4 grid gap-4">
                {relatedResources.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
                  >
                    <span className="font-semibold text-slate-950">
                      {link.label}
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-slate-600">
                      {link.description}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-950">
                Important disclaimer
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                ApplyReadyCV does not guarantee interviews, employment, ATS
                approval, or recruiter decisions. Use the report as an editing
                guide before making your final application choices.
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-12 rounded-lg border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-5 w-5 text-indigo-700" aria-hidden="true" />
            <h2 className="text-2xl font-semibold text-slate-950">FAQ</h2>
          </div>
          <div className="mt-5 divide-y divide-slate-200">
            {page.faq.map((item) => (
              <details key={item.question} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-950">
                  {item.question}
                  <span className="text-indigo-700 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

function ContentTableSection({
  icon: Icon,
  tables,
}: {
  icon: LucideIcon;
  tables: NonNullable<ContentPage["tables"]>;
}) {
  return (
    <section className="space-y-6">
      {tables.map((table) => (
        <div key={table.title}>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-slate-950">
                {table.title}
              </h2>
              {table.description && (
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {table.description}
                </p>
              )}
            </div>
          </div>
          <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
              <thead className="bg-slate-50 text-slate-950">
                <tr>
                  {table.columns.map((column) => (
                    <th key={column} scope="col" className="px-4 py-3 font-semibold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-600">
                {table.rows.map((row, rowIndex) => (
                  <tr key={`${table.title}-${rowIndex}`}>
                    {row.map((cell, cellIndex) => (
                      <td key={`${cell}-${cellIndex}`} className="px-4 py-3 align-top leading-6">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </section>
  );
}

function ContentSection({
  icon: Icon,
  title,
  cards,
}: {
  icon: LucideIcon;
  title: string;
  cards: ContentPage["checklist"];
}) {
  return (
    <section>
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-semibold text-slate-950">{title}</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {cards.map((card) => (
          <article
            key={card.title}
            className="rounded-lg border border-slate-200 bg-white p-5"
          >
            <h3 className="text-lg font-semibold text-slate-950">{card.title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{card.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
