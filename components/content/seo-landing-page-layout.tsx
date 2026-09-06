import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  FileSearch,
  Lightbulb,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import { TrackedCheckerLink } from "@/components/analytics/tracked-checker-link";
import type { SeoLandingPage } from "@/lib/seo-landing-pages";
import type { ContentCard } from "@/lib/site";

export function SeoLandingPageLayout({ page }: { page: SeoLandingPage }) {
  const targetMode = page.analysisMode ?? "general";
  // The checker is embedded on this page (id="checker"); CTAs scroll to it
  // instead of sending visitors to the homepage, so the page is a real tool.
  const checkerHref = "#checker";

  return (
    <main>
      <section className="border-b border-slate-200 bg-white/70">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <Breadcrumbs
            className="mb-6"
            items={[
              { name: "Home", href: "/" },
              { name: page.title, href: page.path },
            ]}
          />
          <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase text-indigo-700">
                {page.eyebrow}
              </p>
              <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
                {page.title}
              </h1>
              <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
                {page.intro}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <TrackedCheckerLink
                  href={checkerHref}
                  sourceType="landing_page"
                  sourcePath={page.path}
                  ctaLocation="hero"
                  targetMode={targetMode}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
                >
                  {page.primaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </TrackedCheckerLink>
                <Link
                  href={page.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
                >
                  {page.secondaryCta.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside className="rounded-lg border border-indigo-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-2 text-sm font-semibold uppercase text-indigo-700">
                <LockKeyhole className="h-4 w-4" aria-hidden="true" />
                Privacy-first check
              </div>
              <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-700">
                {page.trustBullets.map((item) => (
                  <li key={item} className="flex gap-2">
                    <ShieldCheck
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 border-t border-slate-200 pt-4 text-sm leading-6 text-slate-600">
                {page.disclaimer}
              </p>
            </aside>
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
          <CheckerWorkspace initialMode={targetMode} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_330px]">
          <article className="min-w-0 space-y-12">
            <LandingCardSection
              icon={FileSearch}
              title={page.reviewTitle}
              cards={page.reviewItems}
            />
            <LandingCardSection
              icon={Lightbulb}
              title={page.whyTitle}
              cards={page.whyItems}
            />

            <section className="rounded-lg border border-slate-200 bg-white p-6">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950">
                  How to use ApplyReadyCV
                </h2>
              </div>
              <ol className="grid gap-4 md:grid-cols-3">
                {page.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                  >
                    <span className="text-sm font-semibold text-indigo-700">
                      Step {index + 1}
                    </span>
                    <h3 className="mt-2 text-lg font-semibold text-slate-950">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            </section>

            <LandingCardSection
              icon={CheckCircle2}
              title={page.useCasesTitle}
              cards={page.useCases}
            />
            <LandingCardSection
              icon={FileSearch}
              title={page.examplesTitle}
              cards={page.examples}
            />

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
                targetMode={targetMode}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
              >
                {page.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedCheckerLink>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-6">
              <h2 className="text-2xl font-semibold text-slate-950">FAQ</h2>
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
          </article>

          <aside className="space-y-5 lg:sticky lg:top-8 lg:self-start">
            <div className="rounded-lg border border-indigo-100 bg-white p-5">
              <p className="text-sm font-semibold uppercase text-indigo-700">
                Start here
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-slate-950">
                Run the private check
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Paste your resume or CV, add a job description if you have one,
                and review practical feedback before applying.
              </p>
              <TrackedCheckerLink
                href={checkerHref}
                sourceType="landing_page"
                sourcePath={page.path}
                ctaLocation="sidebar"
                targetMode={targetMode}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
              >
                {page.primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedCheckerLink>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-lg font-semibold text-slate-950">
                Related pages and guides
              </h2>
              <div className="mt-4 grid gap-4">
                {page.relatedLinks.map((link) => (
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
          </aside>
        </div>
      </section>
    </main>
  );
}

function LandingCardSection({
  icon: Icon,
  title,
  cards,
}: {
  icon: LucideIcon;
  title: string;
  cards: ContentCard[];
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
