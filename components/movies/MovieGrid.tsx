import { Film } from "lucide-react";
import type { TmdbMovieSummary } from "@/lib/types";
import { MovieCard } from "@/components/movies/MovieCard";

interface MovieGridProps {
  movies: TmdbMovieSummary[];
  emptyMessage?: string;
}

export function MovieGrid({
  movies,
  emptyMessage = "No movies matched your search or filters.",
}: MovieGridProps) {
  if (movies.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface px-6 py-16 text-center">
        <Film className="mb-3 h-10 w-10 text-muted opacity-60" />
        <h3 className="text-lg font-semibold text-foreground">
          Nothing Found
        </h3>
        <p className="mt-1 max-w-md text-sm text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
}
