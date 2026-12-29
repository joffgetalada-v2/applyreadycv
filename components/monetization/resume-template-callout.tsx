import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hasDigitalProducts } from "@/lib/monetization";

export function ResumeTemplateCallout({
  className = "",
}: {
  className?: string;
}) {
  if (!hasDigitalProducts) {
    return null;
  }

  return (
    <section
      aria-label="Optional paid resume templates"
      className={`rounded-lg border border-slate-200 bg-white p-5 ${className}`}
    >
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        Optional paid toolkit
      </p>
      <h2 className="mt-2 text-lg font-semibold text-slate-950">
        Prefer to start with a template?
      </h2>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
        Browse editable, single-column resume and cover letter templates with
        a practical ATS checklist. The free checker and guides remain available
        without purchase.
      </p>
      <Link
        href="/templates"
        className="mt-4 inline-flex items-center gap-2 rounded-md text-sm font-semibold text-indigo-700 transition hover:text-indigo-900 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
      >
        Browse resume templates
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </section>
  );
}
