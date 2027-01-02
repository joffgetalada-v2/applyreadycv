import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Radar } from "lucide-react";
import { TrackedCheckerLink } from "@/components/analytics/tracked-checker-link";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo/schema";
import { contentPages, homepageSeo } from "@/lib/site";

const homepageFaq = [
  {
    question: "Is ApplyReadyCV free?",
    answer:
      "Yes. The checker does not require payment, an account, or email. Paid resume templates are completely optional. Pages may include clearly separated advertising to support hosting, but ads do not affect the score or recommendations.",
  },
  {
    question: "Does the checker upload my resume?",
    answer:
      "No. Resume text is analyzed locally in your browser. TXT, PDF, and DOCX files are read locally; older DOC files or Google Docs should be exported as DOCX, PDF, or TXT first.",
  },
  {
    question: "Can the score guarantee interviews or ATS approval?",
    answer:
      "No. The score is practical guidance based on common readability, keyword, completeness, and application-fit checks.",
  },
  {
    question: "Which application modes are supported?",
    answer:
      "Choose General for a broad review, or select Remote, Freelance or Local for more specific feedback.",
  },
];

const intentLinks = [
  {
    title: "Online job or ATS application",
    href: "/ats-resume-checker",
    body: "Check structure, formatting, sections, and ATS readability before applying online.",
  },
  {
    title: "Need job description keywords",
    href: "/resume-keyword-checker",
    body: "Compare your resume with a job description and review missing role keywords.",
  },
  {
    title: "Remote job",
    href: "/remote-cv-checker",
    body: "Review async communication, tools, ownership, and distributed-team signals.",
  },
  {
    title: "Freelance or gig work",
    href: "/freelance-cv-checker",
    body: "Improve service focus, portfolio proof, client outcomes, and proposal readiness.",
  },
  {
    title: "Local job in the Philippines",
    href: "/local-job-cv-checker",
    body: "Check contact details, availability, qualifications, and local role fit.",
  },
  {
    title: "General resume review",
    href: "/resume-checker",
    body: "Review ATS readability, keywords, achievements, completeness, and job fit before applying.",
  },
  {
    title: "General CV review",
    href: "/cv-checker",
    body: "Check CV structure, clarity, job-description match, and practical application readiness.",
  },
];

const popularGuides = [
  {
    title: "How to write a resume",
    href: "/guides/how-to-write-a-resume",
    body: "The full step-by-step process from a blank page to a checked, ready draft.",
  },
  {
    title: "Best resume format",
    href: "/guides/resume-format-chronological-functional-combination",
    body: "Chronological vs functional vs combination — choose the right layout for your situation.",
  },
  {
    title: "Why you're not getting interviews",
    href: "/guides/why-not-getting-interviews",
    body: "A resume diagnostic for when applications get no response, with the fixes to check first.",
  },
  {
    title: "ATS resume checker guide",
    href: "/guides/ats-resume-checker-guide",
    body: "Learn how ATS-style checks work, what scores can show, and where their limits are.",
  },
  {
    title: "Resume keywords guide",
    href: "/guides/resume-keywords-guide",
    body: "Use job-description keywords naturally without adding unsupported claims.",
  },
  {
    title: "Local job CV Philippines",
    href: "/guides/local-job-cv-philippines",
    body: "Review contact details, availability, local keywords, and fresh graduate evidence.",
  },
];

export const metadata: Metadata = createPageMetadata({
  title: homepageSeo.title,
  description: homepageSeo.description,
  path: homepageSeo.path,
  keywords: homepageSeo.keywords,
});

export default function Home() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: homepageSeo.title,
            description: homepageSeo.description,
            path: homepageSeo.path,
            keywords: homepageSeo.keywords,
          }),
          itemListSchema({
            name: "ApplyReadyCV resume checker tools",
            description:
              "Free resume and CV checker pages for ATS, keywords, remote jobs, freelance work, and local applications.",
            path: homepageSeo.path,
            items: [...intentLinks, ...popularGuides].map((item) => ({
              name: item.title,
              path: item.href,
              description: item.body,
            })),
          }),
          faqSchema(homepageFaq, homepageSeo.path),
          breadcrumbSchema([{ name: "Home", path: "/" }]),
        ]}
      />
      <main>
        <section className="border-b border-slate-200 bg-white/70">
          <div className="mx-auto max-w-[1500px] px-4 py-4 sm:px-6 sm:py-8 lg:px-8">
            <div className="mb-4 sm:mb-6 sm:rounded-lg sm:border sm:border-slate-200 sm:bg-white sm:p-5">
              <p className="hidden items-center gap-2 rounded-md border border-indigo-100 bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-800 sm:inline-flex">
                <Radar className="h-4 w-4" aria-hidden="true" />
                Privacy-first CV readiness dashboard
              </p>
              <h1 className="max-w-4xl text-2xl font-semibold leading-tight text-slate-950 sm:mt-4 sm:text-5xl">
                Free resume and CV feedback before you apply.
              </h1>
              <p className="mt-2 text-sm leading-5 text-slate-600 sm:hidden">
                Check your resume privately in your browser. No account required.
              </p>
              <p className="mt-5 hidden max-w-3xl text-lg leading-8 text-slate-600 sm:block">
                Check ATS readability, job-description keywords, achievements,
                completeness, and job fit in your browser. No account and no
                stored resume content.
              </p>
              <div className="mt-6 hidden gap-3 sm:flex">
                <TrackedCheckerLink
                  href="#checker"
                  sourceType="homepage"
                  sourcePath="/"
                  ctaLocation="hero"
                  targetMode="general"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
                >
                  Check my resume free
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedCheckerLink>
                <Link
                  href="/guides"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
                >
                  Read resume guides
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="mb-6">
              <CheckerWorkspace compactMobile />
            </div>

            <div className="mb-6">
              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase text-indigo-700">
                    What are you applying for?
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                    Match the checker to the application you are sending.
                  </h2>
                </div>
                <Link
                  href="/guides"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700"
                >
                  Browse all guides
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {intentLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
                  >
                    <h3 className="font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.body}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
                      Open page
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <div className="mb-3 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase text-indigo-700">
                    Popular guides
                  </p>
                  <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                    Quick reading before you edit.
                  </h2>
                </div>
                <Link
                  href="/guides"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700"
                >
                  View guide hub
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {popularGuides.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
                  >
                    <h3 className="font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.body}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
                      Read guide
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1500px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              {
                title: "Remote Job",
                href: contentPages.remote.path,
                body: "Review async communication, distributed tools, documentation, ownership, and remote role keywords.",
              },
              {
                title: "Freelance / Gig",
                href: contentPages.freelance.path,
                body: "Check portfolio signals, selected projects, client outcomes, deliverables, and service clarity.",
              },
              {
                title: "Local Job",
                href: contentPages.local.path,
                body: "Surface contact details, location, availability, education, certifications, and work history gaps.",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-indigo-200 hover:bg-indigo-50/30"
              >
                <h2 className="text-xl font-semibold text-slate-950">{card.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">{card.body}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
                  Read mode guide
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white/70">
          <div className="mx-auto grid max-w-[1500px] gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.75fr_1.25fr] lg:px-8">
            <div>
              <p className="text-sm font-semibold uppercase text-indigo-700">
                Practical resume library
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-slate-950">
                Helpful pages around the free tool.
              </h2>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                The site has useful, original guidance pages for free resume
                checking, CV checking, ATS readability, resume keywords, remote
                CVs, freelance profiles, local applications, no-sign-up review,
                Philippines job searches, resume summaries, skills sections,
                and no-experience examples.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                [
                  "Resume score guide",
                  "Learn what a free resume score checker reviews and what to fix before applying.",
                  "/guides/resume-score-checker-guide",
                ],
                [
                  "Resume & CV guides",
                  "Read practical articles on resume summaries, skills sections, ATS readiness, keywords, remote CVs, and entry-level examples.",
                  "/guides",
                ],
                [
                  "ATS readability",
                  "Learn formatting basics, extraction limits, and why scores are only guidance.",
                  "/ats-resume-checker",
                ],
                [
                  "Keyword matching",
                  "Compare resume text to a job description without stuffing or misleading wording.",
                  "/resume-keyword-checker",
                ],
                [
                  "Privacy-first approach",
                  "Understand what is processed locally and what is not stored.",
                  "/privacy",
                ],
                [
                  "Honest limitations",
                  "Read the informational-use terms and no-guarantee disclaimer.",
                  "/terms",
                ],
              ].map(([title, body, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-indigo-200"
                >
                  <h3 className="font-semibold text-slate-950">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-200 bg-white/70">
          <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
            <p className="text-sm font-semibold uppercase text-indigo-700">
              How it works
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-950">
              How ApplyReadyCV reviews your resume
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-slate-600">
              <p>
                Most resumes are rejected for boring, fixable reasons: a key
                section is missing, the wording is vague, or the language does
                not match the job posting. ApplyReadyCV was built to catch those
                problems before you apply, using a transparent, browser-based
                check instead of a black-box score. Your resume text is analyzed
                locally in your browser and is never uploaded to a server or
                saved to a resume database, so you can review an early draft
                without giving up your privacy.
              </p>
              <p>
                The checker looks at five practical areas. First,{" "}
                <Link
                  href="/guides/ats-resume-checker-guide"
                  className="font-semibold text-indigo-700 hover:text-indigo-900"
                >
                  ATS readability
                </Link>{" "}
                — whether your contact details, section headings, and text can be
                read cleanly by both software and a recruiter. Second,{" "}
                <Link
                  href="/guides/resume-keywords-guide"
                  className="font-semibold text-indigo-700 hover:text-indigo-900"
                >
                  keyword match
                </Link>{" "}
                against a job description you paste, so you can see which
                important role terms are present and which are missing. Third,
                clarity and{" "}
                <Link
                  href="/guides/resume-accomplishment-examples"
                  className="font-semibold text-indigo-700 hover:text-indigo-900"
                >
                  achievements
                </Link>{" "}
                — whether your bullets show measurable results instead of a list
                of duties. Fourth, application fit for the kind of role you are
                targeting. Fifth, completeness: the core sections a reviewer
                expects to find.
              </p>
              <p>
                The result is a score out of 100 with a short list of prioritized
                fixes. Treat it as an editing guide, not a verdict. A missing
                keyword is a prompt to review, not a command — only add terms
                that honestly describe your experience. No checker, including this
                one, can guarantee interviews, recruiter decisions, or that a
                specific applicant tracking system will approve your file. What it
                can do is turn a vague feeling that your resume is &ldquo;not
                working&rdquo; into a concrete checklist you can act on in a few
                minutes.
              </p>
              <p>
                If you are starting from a blank page, read the{" "}
                <Link
                  href="/guides/how-to-write-a-resume"
                  className="font-semibold text-indigo-700 hover:text-indigo-900"
                >
                  step-by-step guide to writing a resume
                </Link>
                , then run your draft through the checker and use the{" "}
                <Link
                  href="/guides/resume-score-checker-guide"
                  className="font-semibold text-indigo-700 hover:text-indigo-900"
                >
                  score guide
                </Link>{" "}
                to decide what to fix first.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase text-indigo-700">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950">
            Common questions
          </h2>
          <div className="mt-6 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
            {homepageFaq.map((item) => (
              <details key={item.question} className="group p-5">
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
      </main>
    </>
  );
}
