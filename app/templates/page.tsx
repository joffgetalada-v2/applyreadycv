import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { createPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, itemListSchema, webPageSchema } from "@/lib/seo/schema";
import { digitalProducts, hasDigitalProducts } from "@/lib/monetization";

const PATH = "/templates";
const TITLE = "Resume & Cover Letter Templates";
const DESCRIPTION =
  "Optional, ready-to-edit resume and cover letter templates and toolkits. The ApplyReadyCV checker stays free — these are an add-on if you'd prefer a structured starting point.";

export const metadata: Metadata = createPageMetadata({
  title: `${TITLE} | ApplyReadyCV`,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    "resume templates",
    "ATS resume template",
    "cover letter templates",
    "resume template pack",
  ],
});

export default function TemplatesPage() {
  // Inert until products are configured in lib/monetization.ts.
  if (!hasDigitalProducts) {
    notFound();
  }

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            title: TITLE,
            description: DESCRIPTION,
            path: PATH,
          }),
          itemListSchema({
            name: TITLE,
            description: DESCRIPTION,
            path: PATH,
            items: digitalProducts.map((product) => ({
              name: product.title,
              path: PATH,
              description: product.description,
            })),
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Templates", path: PATH },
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
                { name: "Templates", href: PATH },
              ]}
            />
            <p className="text-sm font-semibold uppercase text-indigo-700">
              Optional toolkits
            </p>
            <h1 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
              {TITLE}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              {DESCRIPTION}
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
          <div
            className={
              digitalProducts.length === 1
                ? "grid max-w-2xl gap-5"
                : "grid gap-5 md:grid-cols-2"
            }
          >
            {digitalProducts.map((product) => (
              <article
                key={product.href}
                className="flex flex-col rounded-lg border border-slate-200 bg-white p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-xl font-semibold text-slate-950">
                    {product.title}
                  </h2>
                  {product.badge && (
                    <span className="shrink-0 rounded-md border border-indigo-200 bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                      {product.badge}
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {product.description}
                </p>
                {product.includes && product.includes.length > 0 && (
                  <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-700">
                    {product.includes.map((item) => (
                      <li key={item} className="flex gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-5">
                  {product.price && (
                    <span className="text-lg font-semibold text-slate-950">
                      {product.price}
                    </span>
                  )}
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-indigo-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
                  >
                    View product
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-8 max-w-3xl text-sm leading-6 text-slate-500">
            Checkout and downloads are handled externally by Payhip. Resume and
            job-description text are not passed to Payhip by ApplyReadyCV.
            The free ApplyReadyCV checker does not require any purchase, and
            templates cannot guarantee interviews or ATS approval.
          </p>
        </section>
      </main>
    </>
  );
}
