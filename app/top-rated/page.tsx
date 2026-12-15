import { Suspense } from "react";
import { MovieGridPageSkeleton } from "@/components/ui/Skeletons";
import { getTopRatedMovies } from "@/services/tmdb.service";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { PaginationBar } from "@/components/movies/PaginationBar";

export const metadata = {
  title: "Top Rated Movies — MovieSearch",
};

interface TopRatedPageProps {
  searchParams: Promise<{ page?: string }>;
}

async function TopRatedContent({ searchParams }: TopRatedPageProps) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page ?? "1") || 1);
  const data = await getTopRatedMovies(page);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
            Top Rated Movies
          </h1>
          <p className="mt-1 text-sm text-muted">
            Highest-rated feature films on TMDB of all time.
          </p>
        </div>
        <p className="text-xs text-muted">
          Page {data.page} of {Math.min(data.total_pages, 500)}
        </p>
      </div>

      <MovieGrid movies={data.results} />

      <PaginationBar
        currentPage={data.page}
        totalPages={data.total_pages}
        basePath="/top-rated"
      />
    </div>
  );
}

export default function TopRatedPage({ searchParams }: TopRatedPageProps) {
  return (
    <Suspense fallback={<MovieGridPageSkeleton />}>
      <TopRatedContent searchParams={searchParams} />
    </Suspense>
  );
}
