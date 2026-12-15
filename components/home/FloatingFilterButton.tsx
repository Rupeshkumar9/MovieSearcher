"use client";

import { useEffect, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import type { DiscoverMoviesFilters, TmdbGenre } from "@/lib/types";
import { countActiveFilters } from "@/lib/filter-params";
import { FilterSidebar } from "@/components/home/FilterSidebar";

interface FloatingFilterButtonProps {
  genres: TmdbGenre[];
  initialFilters?: DiscoverMoviesFilters;
  targetPath?: "/movies" | "/tv";
}

export function FloatingFilterButton({
  genres,
  initialFilters,
  targetPath = "/movies",
}: FloatingFilterButtonProps) {
  const [open, setOpen] = useState(false);
  const activeCount = countActiveFilters(initialFilters);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      {open && (
        <div
          role="dialog"
          aria-label={targetPath === "/tv" ? "TV Show Filters" : "Movie Filters"}
          className="fixed right-4 bottom-20 z-40 max-h-[calc(100vh-6.5rem)] w-[calc(100vw-2rem)] max-w-sm overflow-y-auto rounded-2xl shadow-2xl sm:right-8 sm:bottom-24"
        >
          <FilterSidebar
            key={JSON.stringify(initialFilters ?? {})}
            genres={genres}
            initialFilters={initialFilters}
            targetPath={targetPath}
            onApplied={() => setOpen(false)}
          />
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={
          open
            ? "Close filters"
            : activeCount > 0
              ? `Open filters (${activeCount} active)`
              : "Open filters"
        }
        className="fixed right-4 bottom-5 z-40 flex h-13 w-13 items-center justify-center rounded-full bg-accent text-white shadow-xl shadow-accent/35 transition-transform duration-200 hover:scale-105 hover:bg-accent-hover focus:outline-none sm:right-8 sm:bottom-8"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <SlidersHorizontal className="h-5 w-5" />
        )}

        {!open && activeCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-background bg-amber-400 px-1 text-[10px] font-extrabold text-slate-950">
            {activeCount}
          </span>
        )}
      </button>
    </>
  );
}
