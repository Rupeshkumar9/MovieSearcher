import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationBarProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string | undefined>;
}

function buildHref(
  basePath: string,
  page: number,
  searchParams?: Record<string, string | undefined>
) {
  const params = new URLSearchParams();
  if (searchParams) {
    for (const [key, value] of Object.entries(searchParams)) {
      if (value && key !== "page") {
        params.set(key, value);
      }
    }
  }
  if (page > 1) {
    params.set("page", String(page));
  }
  const qs = params.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

export function PaginationBar({
  currentPage,
  totalPages,
  basePath,
  searchParams,
}: PaginationBarProps) {
  const clampedTotal = Math.min(Math.max(totalPages, 1), 500);
  if (clampedTotal <= 1) return null;

  const start = Math.max(1, currentPage - 2);
  const end = Math.min(clampedTotal, start + 4);
  const pages: number[] = [];
  for (let p = Math.max(1, end - 4); p <= end; p++) {
    pages.push(p);
  }

  return (
    <nav
      aria-label="Pagination"
      className="mt-8 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 ? (
        <Link
          href={buildHref(basePath, currentPage - 1, searchParams)}
          className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-surface/50 px-3 py-2 text-xs font-semibold text-muted opacity-50">
          <ChevronLeft className="h-4 w-4" />
          Prev
        </span>
      )}

      {pages[0] > 1 && (
        <>
          <Link
            href={buildHref(basePath, 1, searchParams)}
            className="rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-foreground hover:border-accent/50"
          >
            1
          </Link>
          {pages[0] > 2 && <span className="px-1 text-xs text-muted">…</span>}
        </>
      )}

      {pages.map((p) => (
        <Link
          key={p}
          href={buildHref(basePath, p, searchParams)}
          aria-current={p === currentPage ? "page" : undefined}
          className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
            p === currentPage
              ? "bg-accent text-white shadow-sm"
              : "border border-border-subtle bg-surface text-foreground hover:border-accent/50"
          }`}
        >
          {p}
        </Link>
      ))}

      {pages[pages.length - 1] < clampedTotal && (
        <>
          {pages[pages.length - 1] < clampedTotal - 1 && (
            <span className="px-1 text-xs text-muted">…</span>
          )}
          <Link
            href={buildHref(basePath, clampedTotal, searchParams)}
            className="rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-foreground hover:border-accent/50"
          >
            {clampedTotal}
          </Link>
        </>
      )}

      {currentPage < clampedTotal ? (
        <Link
          href={buildHref(basePath, currentPage + 1, searchParams)}
          className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-surface px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent/50"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Link>
      ) : (
        <span className="inline-flex items-center gap-1 rounded-xl border border-border-subtle bg-surface/50 px-3 py-2 text-xs font-semibold text-muted opacity-50">
          Next
          <ChevronRight className="h-4 w-4" />
        </span>
      )}
    </nav>
  );
}
