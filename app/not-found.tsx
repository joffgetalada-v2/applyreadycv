import Link from "next/link";
import { ArrowRight, Home, Search } from "lucide-react";

const helpfulLinks = [
  {
    title: "Free resume & CV checker",
    href: "/#checker",
    body: "Run a private, no-signup check of your resume in your browser.",
  },
  {
    title: "Resume & CV guides",
    href: "/guides",
    body: "Practical guides on writing resumes, cover letters, keywords, and ATS.",
  },
  {
    title: "How to write a resume",
    href: "/guides/how-to-write-a-resume",
    body: "A step-by-step walkthrough from a blank page to a finished draft.",
  },
  {
    title: "ATS resume checker",
    href: "/ats-resume-checker",
    body: "Check readable structure, formatting, and job-description keywords.",
  },
];

export default function NotFound() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase text-indigo-700">Error 404</p>
      <h1 className="mt-3 text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">
        We couldn&apos;t find that page.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
        The page may have moved or never existed. Here are the most useful places
        to pick up where you left off.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-800 focus:outline-none focus:ring-2 focus:ring-indigo-700 focus:ring-offset-2"
        >
          <Home className="h-4 w-4" aria-hidden="true" />
          Go to homepage
        </Link>
        <Link
          href="/guides"
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
        >
          <Search className="h-4 w-4" aria-hidden="true" />
          Browse all guides
        </Link>
      </div>

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {helpfulLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="rounded-lg border border-slate-200 bg-white p-5 transition hover:border-indigo-200 hover:bg-indigo-50/30"
          >
            <h2 className="font-semibold text-slate-950">{link.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{link.body}</p>
            <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-indigo-700">
              Open
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}
