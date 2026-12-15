import { Suspense } from "react";
import Link from "next/link";
import {
  discoverMovies,
  getMovieGenres,
  getNowPlayingMovies,
  getUpcomingMovies,
} from "@/services/tmdb.service";
import { parseDiscoverFilters } from "@/lib/filter-params";
import { FloatingFilterButton } from "@/components/home/FloatingFilterButton";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { PaginationBar } from "@/components/movies/PaginationBar";
import { MovieGridPageSkeleton } from "@/components/ui/Skeletons";

export const metadata = {
  title: "Browse Movies — MovieSearch",
};

interface MoviesPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

const FEED_TABS = [
  { label: "Discover", value: "" },
  { label: "Now Playing", value: "now_playing" },
  { label: "Upcoming", value: "upcoming" },
];

async function MoviesBrowseContent({ searchParams }: MoviesPageProps) {
  const sp = await searchParams;
  const { feed, filters } = parseDiscoverFilters(sp);
  const { query, genre, yearMin, yearMax, ratingMin, language, sortBy, page } =
    filters;

  const hasCustomFilter = Boolean(
    query ||
      genre ||
      yearMin ||
      yearMax ||
      ratingMin ||
      language ||
      (sortBy && sortBy !== "popularity.desc")
  );

  const [moviesData, genres] = await Promise.all([
    !hasCustomFilter && feed === "now_playing"
      ? getNowPlayingMovies(page)
      : !hasCustomFilter && feed === "upcoming"
        ? getUpcomingMovies(page)
        : discoverMovies(filters),
    getMovieGenres(),
  ]);

  const activeGenreName = genre
    ? genres.find((g) => String(g.id) === genre)?.name
    : undefined;

  const heading = query
    ? `Search Results for "${query}"`
    : activeGenreName
      ? `${activeGenreName} Movies`
      : !hasCustomFilter && feed === "now_playing"
        ? "Now Playing in Theaters"
        : !hasCustomFilter && feed === "upcoming"
          ? "Upcoming Movies"
          : "Discover Movies";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          {heading}
        </h1>
        <p className="text-xs text-muted">
          {moviesData.total_results.toLocaleString()} results · Page{" "}
          {moviesData.page} of {Math.min(moviesData.total_pages, 500)}
        </p>
      </div>

      {/* Feed Switcher */}
      <div className="mb-6 flex flex-wrap gap-2">
        {FEED_TABS.map((tab) => {
          const active = !hasCustomFilter && feed === tab.value;
          const href = tab.value ? `/movies?feed=${tab.value}` : "/movies";
          return (
            <Link
              key={tab.label}
              href={href}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                active
                  ? "bg-accent text-white shadow-sm"
                  : "border border-border-subtle bg-surface text-muted hover:text-foreground"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      <MovieGrid movies={moviesData.results} />

      <PaginationBar
        currentPage={moviesData.page}
        totalPages={moviesData.total_pages}
        basePath="/movies"
        searchParams={{
          feed: !hasCustomFilter && feed ? feed : undefined,
          query,
          genre,
          yearMin: yearMin ? String(yearMin) : undefined,
          yearMax: yearMax ? String(yearMax) : undefined,
          ratingMin: ratingMin ? String(ratingMin) : undefined,
          language,
          sortBy,
        }}
      />

      <FloatingFilterButton
        genres={genres}
        initialFilters={filters}
        targetPath="/movies"
      />
    </div>
  );
}

export default function MoviesPage({ searchParams }: MoviesPageProps) {
  return (
    <Suspense fallback={<MovieGridPageSkeleton />}>
      <MoviesBrowseContent searchParams={searchParams} />
    </Suspense>
  );
}
