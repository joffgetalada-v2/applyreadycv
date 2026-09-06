import Link from "next/link";
import { ChevronRight } from "lucide-react";

export type BreadcrumbTrailItem = {
  name: string;
  href: string;
};

/**
 * Visible breadcrumb trail. Pair with breadcrumbSchema() JSON-LD on the same
 * page. The final item is rendered as the current page (not a link).
 */
export function Breadcrumbs({
  items,
  className = "",
}: {
  items: BreadcrumbTrailItem[];
  className?: string;
}) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm text-slate-500">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-x-1.5">
              {index > 0 && (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 text-slate-400"
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span className="font-medium text-slate-700" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="font-medium text-indigo-700 transition hover:text-indigo-900"
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
