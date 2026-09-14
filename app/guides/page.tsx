import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, CheckCircle2, FileSearch } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { guidePages, guidesIndex } from "@/lib/guides";
import {
  hasRoleKeywordPages,
  roleKeywordPages,
  roleKeywordsIndex,
} from "@/lib/role-keyword-pages";
import { canonicalSeoLandingPageList } from "@/lib/seo-landing-pages";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbSchema,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo/schema";
import { contentPages } from "@/lib/site";

const guideCategories = [
  {
    title: "Resume writing basics",
    description:
      "Start here to write a resume from scratch, then improve scoring, summaries, skills, contact details, accomplishments, action verbs, tailoring, and common mistakes.",
    slugs: [
      "how-to-write-a-resume",
      "resume-score-checker-guide",
      "how-to-tailor-resume-to-job-description",
      "resume-action-verbs-power-words",
      "resume-contact-information",
      "resume-accomplishment-examples",
      "resume-summary-examples",
      "resume-skills-section-guide",
      "no-experience-cv-guide",
      "why-not-getting-interviews",
      "common-cv-mistakes",
    ],
  },
  {
    title: "Cover letters, LinkedIn & interviews",
    description:
      "Go beyond the resume: write a cover letter, adapt situation-based examples, sharpen your LinkedIn headline, and handle the expected-salary question.",
    slugs: [
      "how-to-write-a-cover-letter",
      "cover-letter-examples",
      "resume-cover-letter-match",
      "linkedin-headline-examples",
      "linkedin-url-on-resume",
      "how-to-answer-expected-salary",
    ],
  },
  {
    title: "Application documents and profiles",
    description:
      "Choose the right document, format the file safely, clean up contact details, add LinkedIn carefully, and align the resume with the cover letter.",
    slugs: [
      "cv-vs-resume-difference",
      "resume-format-chronological-functional-combination",
      "best-resume-file-format-for-ats",
      "resume-contact-information",
      "linkedin-url-on-resume",
      "resume-cover-letter-match",
    ],
  },
  {
    title: "ATS and formatting",
    description:
      "Understand ATS-style checks, formatting risks, score limits, and how software review differs from human review.",
    slugs: [
      "ats-resume-checker-guide",
      "best-resume-file-format-for-ats",
      "ats-resume-formatting-tips",
      "how-to-check-if-resume-is-ats-friendly",
      "ats-vs-human-resume-review",
    ],
  },
  {
    title: "Career decisions and proof",
    description:
      "Handle career changes, employment gaps, resume length, and accomplishment evidence with clear, truthful examples.",
    slugs: [
      "career-change-resume-guide",
      "resume-format-chronological-functional-combination",
      "employment-gap-on-resume",
      "one-page-vs-two-page-resume",
      "resume-accomplishment-examples",
    ],
  },
  {
    title: "Resume keywords",
    description:
      "Use role keywords from job descriptions without stuffing or adding unsupported claims.",
    slugs: [
      "resume-keywords-guide",
      "bpo-resume-keywords-philippines",
      "virtual-assistant-resume-keywords",
      "resume-keywords-for-customer-service-jobs",
      "customer-service-resume-keywords-philippines",
    ],
  },
  {
    title: "Remote job CVs",
    description:
      "Show async communication, distributed tools, ownership, documentation, and remote-ready structure.",
    slugs: [
      "remote-job-cv-guide",
      "remote-resume-keywords",
      "remote-cv-template-structure",
    ],
  },
  {
    title: "Freelance CVs",
    description:
      "Build a client-ready profile with service focus, portfolio proof, selected projects, and outcomes.",
    slugs: [
      "freelance-cv-checklist",
      "freelance-cv-vs-traditional-resume",
      "freelance-cv-examples",
    ],
  },
  {
    title: "Philippines and local applications",
    description:
      "Improve local job, BPO, support, admin, fresh graduate, and Philippine application signals.",
    slugs: [
      "local-job-cv-philippines",
      "bpo-resume-keywords-philippines",
      "customer-service-resume-keywords-philippines",
      "call-center-resume-sample-philippines",
      "fresh-graduate-cv-philippines",
      "no-experience-cv-guide",
    ],
  },
  {
    title: "Examples and case studies",
    description:
      "Learn from before-and-after examples and concrete editing decisions.",
    slugs: [
      "cv-case-study-fix-weak-resume",
      "freelance-cv-examples",
      "resume-summary-examples",
      "resume-skills-section-guide",
    ],
  },
];

const checkerLinks = [
  ...canonicalSeoLandingPageList.map((page) => ({
    label: page.title,
    href: page.path,
    description: page.metaDescription,
  })),
  {
    label: contentPages.ats.title,
    href: contentPages.ats.path,
    description: contentPages.ats.metaDescription,
  },
  {
    label: contentPages.keywords.title,
    href: contentPages.keywords.path,
    description: contentPages.keywords.metaDescription,
  },
  {
    label: contentPages.remote.title,
    href: contentPages.remote.path,
    description: contentPages.remote.metaDescription,
  },
  {
    label: contentPages.freelance.title,
    href: contentPages.freelance.path,
    description: contentPages.freelance.metaDescription,
  },
  {
    label: contentPages.local.title,
    href: contentPages.local.path,
    description: contentPages.local.metaDescription,
  },
];

export const metadata: Metadata = createPageMetadata({
  title: guidesIndex.metadataTitle,
  description: guidesIndex.metaDescription,
  path: guidesIndex.path,
  keywords: guidesIndex.seoKeywords,
});

export default function GuidesIndexPage() {
  const guideBySlug = new Map(guidePages.map((guide) => [guide.slug, guide]));

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: guidesIndex.title,
            description: guidesIndex.metaDescription,
            path: guidesIndex.path,
            keywords: guidesIndex.seoKeywords,
            schemaType: "CollectionPage",
          }),
          itemListSchema({
            name: guidesIndex.title,
            description: guidesIndex.metaDescription,
            path: guidesIndex.path,
            items: guidePages.map((guide) => ({
              name: guide.title,
              path: guide.path,
              description: guide.metaDescription,
            })),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Guides", path: guidesIndex.path },
          ]),
        ]}
      />
      <main>
        <section className="border-b border-slate-200 bg-white/70">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
            <Breadcrumbs
              className="mb-4"
              items={[
                { name: "Home", href: "/" },
                { name: "Guides", href: guidesIndex.path },
              ]}
            />
            <p className="text-sm font-semibold uppercase text-indigo-700">
              Resume & CV Guides
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              Practical guides for better job applications.
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Start with ATS readiness, resume summaries, skills sections,
              accomplishment bullets, contact details, LinkedIn profile links,
              file formats, cover letter alignment, career changes, employment
              gaps, no-experience CVs, formatting, resume keywords, freelance
              applications, remote job CV preparation, and before-and-after CV
              examples. Each guide is written to help you improve a real
              application and then check it with ApplyReadyCV.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {[
              "Use clear formatting that works for people and software.",
              "Match job description keywords without stuffing.",
              "Improve summaries, skills, contact details, and entry-level proof.",
              "Handle career changes, employment gaps, and resume length.",
              "Align resume, LinkedIn, file format, and cover letter decisions.",
              "Learn from concrete before-and-after CV examples.",
              "Turn each guide into action with the free checker.",
            ].map((item) => (
              <div
                key={item}
                className="rounded-lg border border-slate-200 bg-white p-5"
              >
                <CheckCircle2
                  className="h-5 w-5 text-emerald-700"
                  aria-hidden="true"
                />
                <p className="mt-3 text-sm leading-6 text-slate-700">{item}</p>
              </div>
            ))}
          </div>

          <section className="mt-10">
            <div className="mb-5 flex items-center gap-3">
              <FileSearch className="h-5 w-5 text-indigo-700" aria-hidden="true" />
              <h2 className="text-2xl font-semibold text-slate-950">
                Start with the right checker page
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {checkerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-indigo-200 hover:bg-indigo-50/30"
                >
                  <span className="font-semibold text-slate-950">
                    {link.label}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-slate-600">
                    {link.description}
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {hasRoleKeywordPages && (
            <section className="mt-10 rounded-lg border border-indigo-100 bg-indigo-50/40 p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-semibold text-slate-950">
                    Resume keywords by job role
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    See the exact keywords, tools, and proof signals that matter
                    for specific roles like{" "}
                    {roleKeywordPages
                      .slice(0, 4)
                      .map((page) => page.name)
                      .join(", ")}
                    , then check your resume against them.
                  </p>
                </div>
                <Link
                  href={roleKeywordsIndex.path}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800"
                >
                  Browse role keywords
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </section>
          )}

          <section className="mt-12 space-y-8">
            {guideCategories.map((category) => (
              <div key={category.title}>
                <div className="mb-4 max-w-3xl">
                  <h2 className="text-2xl font-semibold text-slate-950">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {category.description}
                  </p>
                </div>
                <div className="grid gap-5 lg:grid-cols-3">
                  {category.slugs
                    .map((slug) => guideBySlug.get(slug))
                    .filter((guide): guide is (typeof guidePages)[number] =>
                      Boolean(guide),
                    )
                    .map((guide) => (
                      <GuideCard key={`${category.title}-${guide.slug}`} guide={guide} />
                    ))}
                </div>
              </div>
            ))}
          </section>

          <section className="mt-12">
            <div className="mb-5 max-w-3xl">
              <h2 className="text-2xl font-semibold text-slate-950">
                All resume and CV guides
              </h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Every published guide is listed here so no article is orphaned
                from the hub.
              </p>
            </div>
            <div className="grid gap-5 lg:grid-cols-3">
              {guidePages.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </section>
        </section>
      </main>
    </>
  );
}

function GuideCard({ guide }: { guide: (typeof guidePages)[number] }) {
  return (
    <Link
      href={guide.path}
      className="rounded-lg border border-slate-200 bg-white p-6 transition hover:border-indigo-200 hover:bg-indigo-50/30"
    >
      <BookOpen className="h-5 w-5 text-indigo-700" aria-hidden="true" />
      <p className="mt-4 text-sm font-semibold uppercase text-indigo-700">
        {guide.eyebrow}
      </p>
      <h3 className="mt-2 text-xl font-semibold leading-7 text-slate-950">
        {guide.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">
        {guide.metaDescription}
      </p>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
        Read guide
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </span>
    </Link>
  );
}
