import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Tags } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbSchema,
  itemListSchema,
  webPageSchema,
} from "@/lib/seo/schema";
import {
  hasRoleKeywordPages,
  roleKeywordPages,
  roleKeywordsIndex,
} from "@/lib/role-keyword-pages";

export const metadata: Metadata = createPageMetadata({
  title: roleKeywordsIndex.metadataTitle,
  description: roleKeywordsIndex.metaDescription,
  path: roleKeywordsIndex.path,
  keywords: [
    "resume keywords by role",
    "resume keywords by job",
    "job-specific resume keywords",
    "ATS keywords by role",
  ],
});

export default function ResumeKeywordsHubPage() {
  if (!hasRoleKeywordPages) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: roleKeywordsIndex.title,
            description: roleKeywordsIndex.metaDescription,
            path: roleKeywordsIndex.path,
            schemaType: "CollectionPage",
          }),
          itemListSchema({
            name: roleKeywordsIndex.title,
            description: roleKeywordsIndex.metaDescription,
            path: roleKeywordsIndex.path,
            items: roleKeywordPages.map((page) => ({
              name: `Resume Keywords for ${page.name} Jobs`,
              path: page.path,
              description: page.metaDescription,
            })),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Resume Keywords", path: roleKeywordsIndex.path },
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
                { name: "Resume Keywords", href: roleKeywordsIndex.path },
              ]}
            />
            <p className="text-sm font-semibold uppercase text-indigo-700">
              Resume keywords by role
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              {roleKeywordsIndex.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Pick your target role to see the keywords, tools, and proof signals
              recruiters and applicant tracking systems look for — then check your
              own resume against them with the free, private checker. Add only the
              terms your real experience supports.
            </p>
            <div className="mt-6">
              <Link
                href="/guides/resume-keywords-guide"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700"
              >
                Read the general resume keywords guide
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {roleKeywordPages.map((page) => (
              <Link
                key={page.slug}
                href={page.path}
                className="rounded-lg border border-slate-200 bg-white p-6 transition hover:border-indigo-200 hover:bg-indigo-50/30"
              >
                <Tags className="h-5 w-5 text-indigo-700" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-semibold leading-7 text-slate-950">
                  {page.name}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {page.keywords.slice(0, 5).join(", ")}, and more.
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
                  View keywords
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
