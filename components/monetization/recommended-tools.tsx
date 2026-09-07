import { ArrowUpRight, Sparkles } from "lucide-react";
import { toolsForContext, type ToolContext } from "@/lib/monetization";

/**
 * A clearly-labeled, FTC-compliant block of recommended (affiliate) tools.
 * Renders nothing unless the given context has tools configured in
 * lib/monetization.ts, so it is safe to place before any programs are joined.
 * Links use rel="sponsored" per Google/FTC guidance.
 */
export function RecommendedTools({
  context,
  className = "",
}: {
  context: ToolContext;
  className?: string;
}) {
  const tools = toolsForContext(context);

  if (tools.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Recommended tools (affiliate)"
      className={`rounded-lg border border-slate-200 bg-slate-50 p-5 ${className}`}
    >
      <div className="flex items-center gap-2">
        <Sparkles className="h-4 w-4 text-indigo-700" aria-hidden="true" />
        <h2 className="text-lg font-semibold text-slate-950">Recommended tools</h2>
        <span className="rounded-md border border-slate-300 bg-white px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
          Affiliate
        </span>
      </div>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Optional tools we think are genuinely useful. Some links are affiliate
        links — if you buy through them we may earn a commission at no extra cost
        to you. It never changes the checker&apos;s score or our guidance.
      </p>
      <div className="mt-4 grid gap-3">
        {tools.map((tool) => (
          <a
            key={tool.href}
            href={tool.href}
            target="_blank"
            rel="sponsored noopener noreferrer"
            className="flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4 transition hover:border-indigo-200 hover:bg-indigo-50/30"
          >
            <span>
              <span className="block font-semibold text-slate-950">
                {tool.name}
              </span>
              <span className="mt-1 block text-sm leading-6 text-slate-600">
                {tool.description}
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-indigo-700">
              {tool.cta ?? "Visit"}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
