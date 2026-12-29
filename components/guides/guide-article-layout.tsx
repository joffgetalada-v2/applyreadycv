import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ListChecks } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { RecommendedTools } from "@/components/monetization/recommended-tools";
import { ResumeTemplateCallout } from "@/components/monetization/resume-template-callout";
import { TrackedCheckerLink } from "@/components/analytics/tracked-checker-link";
import {
  getGuideAnswer,
  getGuideHeroImage,
  getGuideRelatedLinks,
  type GuidePage,
} from "@/lib/guides";
import { affiliateContextForGuide } from "@/lib/monetization";
import { EDITORIAL_AUTHOR } from "@/lib/editorial";

const resumeTemplateGuideSlugs = new Set([
  "ats-resume-checker-guide",
  "ats-resume-formatting-tips",
  "how-to-check-if-resume-is-ats-friendly",
  "how-to-write-a-resume",
  "resume-format-chronological-functional-combination",
  "no-experience-cv-guide",
  "fresh-graduate-cv-philippines",
  "career-change-resume-guide",
  "how-to-write-a-cover-letter",
  "cover-letter-examples",
  "resume-cover-letter-match",
]);

function formatGuideDate(value?: string) {
  if (!value) {
    return null;
  }

  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

function sectionId(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const INLINE_LINK = /\[([^\]]+)\]\((\/[^)\s]+)\)/g;

// Render paragraph text, turning inline [label](/internal-path) markers into
// real internal links so guide cross-references are clickable.
function renderInlineLinks(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let key = 0;
  for (const match of text.matchAll(INLINE_LINK)) {
    const index = match.index ?? 0;
    if (index > lastIndex) {
      parts.push(text.slice(lastIndex, index));
    }
    parts.push(
      <Link
        key={`lnk-${key++}`}
        href={match[2]}
        className="font-medium text-indigo-700 underline decoration-indigo-300 underline-offset-2 transition hover:text-indigo-900"
      >
        {match[1]}
      </Link>,
    );
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length > 0 ? parts : [text];
}

export function GuideArticleLayout({ guide }: { guide: GuidePage }) {
  const updatedAt = formatGuideDate(guide.updatedAt);
  const heroImage = getGuideHeroImage(guide);
  const relatedLinks = getGuideRelatedLinks(guide);
  const quickAnswer = getGuideAnswer(guide);
  const sectionLinks = guide.sections.map((section) => ({
    title: section.title,
    id: sectionId(section.title),
  }));

  return (
    <main>
      <section className="border-b border-slate-200 bg-white/70">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: "Home", href: "/" },
              { name: "Guides", href: "/guides" },
              { name: guide.title, href: guide.path },
            ]}
          />
          <p className="mt-4 text-sm font-semibold uppercase text-indigo-700">
            {guide.eyebrow}
          </p>
          <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
            {guide.title}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
            {guide.intro}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
            <span>By</span>
            <Link
              href={EDITORIAL_AUTHOR.path}
              className="font-semibold text-indigo-700 transition hover:text-indigo-900"
            >
              {EDITORIAL_AUTHOR.name}
            </Link>
            <span aria-hidden="true">|</span>
            <span>{EDITORIAL_AUTHOR.role}</span>
          </div>
          <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
            {EDITORIAL_AUTHOR.reviewStandard}
          </p>
          {updatedAt && (
            <p className="mt-4 text-sm font-semibold text-slate-500">
              Last updated {updatedAt}
            </p>
          )}
          {heroImage && (
            <figure className="mt-8 overflow-hidden rounded-lg border border-slate-200 bg-white">
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="h-auto w-full"
                unoptimized={heroImage.src.endsWith(".svg")}
              />
              <figcaption className="border-t border-slate-200 px-4 py-3 text-sm leading-6 text-slate-600">
                {heroImage.caption}
              </figcaption>
            </figure>
          )}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
        <article className="min-w-0 space-y-10">
          {quickAnswer && (
            <div className="rounded-lg border border-slate-200 border-l-4 border-l-indigo-500 bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700">
                Quick answer
              </p>
              <p className="mt-2 text-base leading-7 text-slate-700">
                {quickAnswer}
              </p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-3">
            {guide.summary.map((item) => (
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

          <nav
            aria-label="Guide table of contents"
            className="rounded-lg border border-slate-200 bg-white p-6"
          >
            <h2 className="text-2xl font-semibold text-slate-950">
              Table of contents
            </h2>
            <ol className="mt-4 grid gap-2 text-sm leading-6 text-slate-700 sm:grid-cols-2">
              {sectionLinks.map((section, index) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="inline-flex gap-2 font-medium text-indigo-700 transition hover:text-indigo-900"
                  >
                    <span>{index + 1}.</span>
                    <span>{section.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {guide.sections.map((section) => (
            <section key={section.title} id={sectionId(section.title)}>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                  <ListChecks className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950">
                  {section.title}
                </h2>
              </div>
              <div className="space-y-4 text-base leading-7 text-slate-600">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{renderInlineLinks(paragraph)}</p>
                ))}
              </div>
              {section.image && (
                <figure className="mt-6 overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <Image
                    src={section.image.src}
                    alt={section.image.alt}
                    width={section.image.width}
                    height={section.image.height}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    className="h-auto w-full"
                  />
                  <figcaption className="border-t border-slate-200 px-4 py-3 text-sm leading-6 text-slate-600">
                    {section.image.caption}
                  </figcaption>
                </figure>
              )}
              {section.bullets && (
                <ul className="mt-5 grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-2">
                  {section.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-2 rounded-lg border border-slate-200 bg-white p-3"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.tables && (
                <div className="mt-6 space-y-6">
                  {section.tables.map((table) => (
                    <GuideTable key={table.title} table={table} />
                  ))}
                </div>
              )}
            </section>
          ))}

          <section className="rounded-lg border border-slate-200 bg-white p-6">
            <h2 className="text-2xl font-semibold text-slate-950">FAQ</h2>
            <div className="mt-5 divide-y divide-slate-200">
              {guide.faq.map((item) => (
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

          {guide.sources && guide.sources.length > 0 && (
            <section className="rounded-lg border border-slate-200 bg-slate-50 p-6">
              <h2 className="text-2xl font-semibold text-slate-950">
                Sources and further reading
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                These references support the research and practical guidance
                used in this article.
              </p>
              <ul className="mt-5 grid gap-3">
                {guide.sources.map((source) => (
                  <li key={source.href}>
                    <a
                      href={source.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
                    >
                      <span className="font-semibold text-indigo-800">
                        {source.label}
                      </span>
                      <span className="mt-1 block text-sm text-slate-600">
                        {source.publisher}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </article>

        <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
          <div className="rounded-lg border border-indigo-100 bg-white p-5">
            <p className="text-sm font-semibold uppercase text-indigo-700">
              Try the checker
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-950">
              Turn this guide into action
            </h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Paste your resume or CV, add a job description if you have one,
              and review private, browser-based feedback before applying.
            </p>
            <TrackedCheckerLink
              href={guide.cta.href}
              sourceType="guide"
              sourcePath={guide.path}
              ctaLocation="sidebar"
              targetMode={guide.cta.mode ?? "general"}
              guideSlug={guide.slug}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
            >
              {guide.cta.label}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </TrackedCheckerLink>
          </div>

          {resumeTemplateGuideSlugs.has(guide.slug) && <ResumeTemplateCallout />}

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-lg font-semibold text-slate-950">
              Related resources
            </h2>
            <div className="mt-4 grid gap-4">
              {relatedLinks.map((link) => (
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

          <RecommendedTools context={affiliateContextForGuide(guide.slug)} />

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-slate-950">
              Important limitation
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              ApplyReadyCV gives practical editing guidance. It cannot
              guarantee interviews, job offers, recruiter decisions, or ATS
              approval.
            </p>
          </div>
        </aside>
      </section>
    </main>
  );
}

function GuideTable({
  table,
}: {
  table: NonNullable<GuidePage["sections"][number]["tables"]>[number];
}) {
  return (
    <div>
      <h3 className="text-xl font-semibold text-slate-950">{table.title}</h3>
      {table.description && (
        <p className="mt-2 text-sm leading-6 text-slate-600">
          {table.description}
        </p>
      )}
      <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200 bg-white">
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
                  <td
                    key={`${cell}-${cellIndex}`}
                    className="px-4 py-3 align-top leading-6"
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
