import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ListChecks, Sparkles, Tags } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { CheckerWorkspace } from "@/components/checker/checker-workspace";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbSchema,
  faqSchema,
  webPageSchema,
} from "@/lib/seo/schema";
import {
  getRoleKeywordPage,
  roleKeywordPages,
  roleKeywordsIndex,
} from "@/lib/role-keyword-pages";

type RolePageProps = {
  params: Promise<{ role: string }>;
};

export function generateStaticParams() {
  return roleKeywordPages.map((page) => ({ role: page.slug }));
}

export async function generateMetadata({
  params,
}: RolePageProps): Promise<Metadata> {
  const { role } = await params;
  const page = getRoleKeywordPage(role);
  if (!page) {
    return {};
  }
  return createPageMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: page.path,
    keywords: [
      `resume keywords for ${page.name.toLowerCase()}`,
      `${page.name.toLowerCase()} resume keywords`,
      `${page.name.toLowerCase()} resume`,
      "ATS keywords",
      "resume keyword checker",
    ],
  });
}

const relatedGuides = [
  {
    label: "Resume Keywords Guide",
    href: "/guides/resume-keywords-guide",
    description: "How to find and place keywords without stuffing.",
  },
  {
    label: "How to Tailor a Resume to a Job Description",
    href: "/guides/how-to-tailor-resume-to-job-description",
    description: "Match a specific posting truthfully, line by line.",
  },
  {
    label: "ATS Resume Formatting Tips",
    href: "/guides/ats-resume-formatting-tips",
    description: "Keep keywords readable for software and recruiters.",
  },
];

function Chips({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item}
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-sm font-medium text-slate-700"
        >
          {item}
        </span>
      ))}
    </div>
  );
}

export default async function RoleKeywordPage({ params }: RolePageProps) {
  const { role } = await params;
  const page = getRoleKeywordPage(role);

  if (!page) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: page.metaTitle,
            description: page.metaDescription,
            path: page.path,
          }),
          faqSchema(page.faq, page.path),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resume Keywords", path: roleKeywordsIndex.path },
            { name: page.name, path: page.path },
          ]),
        ]}
      />
      <main>
        <section className="border-b border-slate-200 bg-white/70">
          <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
            <Breadcrumbs
              className="mb-4"
              items={[
                { name: "Home", href: "/" },
                { name: "Resume Keywords", href: roleKeywordsIndex.path },
                { name: page.name, href: page.path },
              ]}
            />
            <p className="text-sm font-semibold uppercase text-indigo-700">
              Resume keywords by role
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              Resume Keywords for {page.name} Jobs
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              {page.intro}
            </p>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px] lg:px-8">
          <article className="min-w-0 space-y-10">
            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                  <Tags className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950">
                  Keywords that matter for {page.name} roles
                </h2>
              </div>
              <div className="space-y-5 rounded-lg border border-slate-200 bg-slate-50 p-5">
                <div>
                  <h3 className="text-sm font-semibold uppercase text-slate-500">
                    Core keywords
                  </h3>
                  <div className="mt-3">
                    <Chips items={page.keywords} />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase text-slate-500">
                    Proof signals to show
                  </h3>
                  <div className="mt-3">
                    <Chips items={page.proofSignals} />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold uppercase text-slate-500">
                    Seniority signals
                  </h3>
                  <div className="mt-3">
                    <Chips items={page.senioritySignals} />
                  </div>
                </div>
                <p className="text-sm leading-6 text-slate-500">
                  Common titles: {page.titles.join(", ")}.
                </p>
              </div>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950">
                  Why these keywords matter
                </h2>
              </div>
              <p className="text-base leading-7 text-slate-600">{page.why}</p>
            </section>

            <section>
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                  <ListChecks className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-2xl font-semibold text-slate-950">
                  Where to place them
                </h2>
              </div>
              <ul className="grid gap-3 text-sm leading-6 text-slate-700 sm:grid-cols-2">
                {page.placementTips.map((tip) => (
                  <li
                    key={tip}
                    className="rounded-lg border border-slate-200 bg-white p-3"
                  >
                    {tip}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-slate-950">
                Before and after examples
              </h2>
              <div className="mt-4 grid gap-4">
                {page.examples.map((example) => (
                  <div
                    key={example.improved}
                    className="grid gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:grid-cols-2"
                  >
                    <div className="rounded-lg bg-rose-50 p-3">
                      <p className="text-xs font-semibold uppercase text-rose-700">
                        Weak
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        {example.weak}
                      </p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 p-3">
                      <p className="text-xs font-semibold uppercase text-emerald-700">
                        Stronger
                      </p>
                      <p className="mt-2 text-sm leading-6 text-slate-700">
                        {example.improved}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section
              id="checker"
              className="scroll-mt-4 rounded-lg border border-indigo-100 bg-indigo-50/40 p-5"
            >
              <h2 className="text-2xl font-semibold text-slate-950">
                Check your {page.name} resume free
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Paste your resume and a target job description to see which of
                these keywords you already match and which are missing — analyzed
                privately in your browser, no signup.
              </p>
              <div className="mt-5">
                <CheckerWorkspace initialMode={page.primaryMode} />
              </div>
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
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-5">
              <h2 className="text-lg font-semibold text-slate-950">
                Related guides
              </h2>
              <div className="mt-4 grid gap-4">
                {relatedGuides.map((link) => (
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
            <Link
              href={roleKeywordsIndex.path}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              All resume keywords by role
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="rounded-lg border border-slate-200 bg-white p-5">
              <p className="text-sm font-semibold text-slate-950">
                Important limitation
              </p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Keywords help software and recruiters find relevant experience.
                Add them only where they are truthful — no checker or keyword
                list can guarantee interviews or ATS approval.
              </p>
            </div>
          </aside>
        </section>
      </main>
    </>
  );
}
