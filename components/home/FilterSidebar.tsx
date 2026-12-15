"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { RotateCcw } from "lucide-react";
import type { DiscoverMoviesFilters, TmdbGenre } from "@/lib/types";
import { MAX_FILTER_YEAR } from "@/lib/filter-params";

interface FilterSidebarProps {
  genres: TmdbGenre[];
  initialFilters?: DiscoverMoviesFilters;
  targetPath?: "/movies" | "/tv";
  onApplied?: () => void;
}

const RATING_OPTIONS = [
  { label: "All", value: 0 },
  { label: "9+", value: 9 },
  { label: "8+", value: 8 },
  { label: "7+", value: 7 },
  { label: "6+", value: 6 },
];

const LANGUAGE_OPTIONS = [
  { label: "All Languages", value: "" },
  { label: "English", value: "en" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Hindi", value: "hi" },
  { label: "German", value: "de" },
  { label: "Italian", value: "it" },
];

const SORT_OPTIONS = [
  { label: "Popularity Descending", value: "popularity.desc" },
  { label: "Rating Descending", value: "vote_average.desc" },
  { label: "Release Date Descending", value: "primary_release_date.desc" },
  { label: "Title A–Z", value: "original_title.asc" },
];

export function FilterSidebar({
  genres,
  initialFilters = {},
  targetPath = "/movies",
  onApplied,
}: FilterSidebarProps) {
  const router = useRouter();
  const isTv = targetPath === "/tv";

  const [query, setQuery] = useState(initialFilters.query ?? "");
  const [genre, setGenre] = useState(initialFilters.genre ?? "");
  const [yearMin, setYearMin] = useState(initialFilters.yearMin ?? 1900);
  const [yearMax, setYearMax] = useState(
    initialFilters.yearMax ?? MAX_FILTER_YEAR
  );
  const [ratingMin, setRatingMin] = useState(initialFilters.ratingMin ?? 0);
  const [language, setLanguage] = useState(initialFilters.language ?? "");
  const [sortBy, setSortBy] = useState(
    initialFilters.sortBy ?? "popularity.desc"
  );

  const handleReset = () => {
    setQuery("");
    setGenre("");
    setYearMin(1900);
    setYearMax(MAX_FILTER_YEAR);
    setRatingMin(0);
    setLanguage("");
    setSortBy("popularity.desc");
    onApplied?.();
    router.push(targetPath);
  };

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("query", query.trim());
    if (genre) params.set("genre", genre);
    if (yearMin > 1900) params.set("yearMin", String(yearMin));
    if (yearMax < MAX_FILTER_YEAR) params.set("yearMax", String(yearMax));
    if (ratingMin > 0) params.set("ratingMin", String(ratingMin));
    if (language) params.set("language", language);
    if (sortBy && sortBy !== "popularity.desc") params.set("sortBy", sortBy);

    const qs = params.toString();
    onApplied?.();
    router.push(qs ? `${targetPath}?${qs}` : targetPath);
  };

  return (
    <aside className="rounded-2xl border border-border-subtle bg-surface p-5 shadow-md">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-bold text-foreground">
          {isTv ? "TV Filters" : "Filters"}
        </h2>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:text-accent-hover"
        >
          Reset
          <RotateCcw className="h-3.5 w-3.5" />
        </button>
      </div>

      <form onSubmit={handleApply} className="space-y-5">
        {/* Search Query */}
        <div>
          <label
            htmlFor="filter-query"
            className="mb-1.5 block text-xs font-medium text-muted"
          >
            Search Query
          </label>
          <input
            id="filter-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={isTv ? "Enter TV show name..." : "Enter movie name..."}
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />
        </div>

        {/* Genres */}
        <div>
          <label
            htmlFor="filter-genre"
            className="mb-1.5 block text-xs font-medium text-muted"
          >
            Genres
          </label>
          <select
            id="filter-genre"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            <option value="">All Genres</option>
            {genres.map((g) => (
              <option key={g.id} value={String(g.id)}>
                {g.name}
              </option>
            ))}
          </select>
        </div>

        {/* Year Range */}
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-muted">Year</span>
            <span className="text-xs font-semibold text-foreground">
              {yearMin} – {yearMax}
            </span>
          </div>
          <div className="space-y-2">
            <input
              type="range"
              min={1900}
              max={yearMax}
              value={yearMin}
              aria-label="Minimum release year"
              onChange={(e) => setYearMin(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
            <input
              type="range"
              min={yearMin}
              max={MAX_FILTER_YEAR}
              value={yearMax}
              aria-label="Maximum release year"
              onChange={(e) => setYearMax(Number(e.target.value))}
              className="w-full accent-rose-500"
            />
          </div>
          <div className="mt-1 flex justify-between text-[11px] text-muted">
            <span>{yearMin}</span>
            <span>{yearMax}</span>
          </div>
        </div>

        {/* Rating */}
        <div>
          <span className="mb-2 block text-xs font-medium text-muted">
            Rating
          </span>
          <div className="grid grid-cols-5 gap-1.5">
            {RATING_OPTIONS.map((opt) => {
              const active = ratingMin === opt.value;
              return (
                <button
                  key={opt.label}
                  type="button"
                  onClick={() => setRatingMin(opt.value)}
                  className={`rounded-lg py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? "bg-accent text-white shadow-sm"
                      : "border border-border-subtle bg-surface-elevated text-muted hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Language */}
        <div>
          <label
            htmlFor="filter-language"
            className="mb-1.5 block text-xs font-medium text-muted"
          >
            Language
          </label>
          <select
            id="filter-language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {LANGUAGE_OPTIONS.map((lang) => (
              <option key={lang.value || "all"} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label
            htmlFor="filter-sort"
            className="mb-1.5 block text-xs font-medium text-muted"
          >
            Sort By
          </label>
          <select
            id="filter-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-sm text-foreground focus:border-accent focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-accent py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover"
        >
          Apply Filters
        </button>
      </form>
    </aside>
  );
}
