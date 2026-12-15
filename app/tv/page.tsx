import { Suspense } from "react";
import { MovieGridPageSkeleton } from "@/components/ui/Skeletons";
import {
  discoverTvShows,
  getPopularTvShows,
  getTvGenres,
} from "@/services/tmdb.service";
import { parseDiscoverFilters } from "@/lib/filter-params";
import { FloatingFilterButton } from "@/components/home/FloatingFilterButton";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { PaginationBar } from "@/components/movies/PaginationBar";

export const metadata = {
  title: "TV Shows — MovieSearch",
};

interface TvPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function TvShowsContent({ searchParams }: TvPageProps) {
  const sp = await searchParams;
  const { filters } = parseDiscoverFilters(sp);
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

  const [data, tvGenres] = await Promise.all([
    hasCustomFilter ? discoverTvShows(filters) : getPopularTvShows(page),
    getTvGenres(),
  ]);

  const activeGenreName = genre
    ? tvGenres.find((g) => String(g.id) === genre)?.name
    : undefined;

  const heading = query
    ? `TV Shows matching "${query}"`
    : activeGenreName
      ? `${activeGenreName} TV Shows`
      : hasCustomFilter
        ? "Filtered TV Shows"
        : "Popular TV Shows";

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            {heading}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Discover trending and popular television series on TMDB.
          </p>
        </div>
        <p className="text-xs text-muted">
          {data.total_results.toLocaleString()} results · Page {data.page} of{" "}
          {Math.min(data.total_pages, 500)}
        </p>
      </div>

      <MovieGrid
        movies={data.results}
        emptyMessage="No TV shows matched your search or filters."
      />

      <PaginationBar
        currentPage={data.page}
        totalPages={data.total_pages}
        basePath="/tv"
        searchParams={{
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
        genres={tvGenres}
        initialFilters={filters}
        targetPath="/tv"
      />
    </div>
  );
}

export default function TvPage({ searchParams }: TvPageProps) {
  return (
    <Suspense fallback={<MovieGridPageSkeleton />}>
      <TvShowsContent searchParams={searchParams} />
    </Suspense>
  );
}
