import Link from "next/link";
import { Suspense } from "react";
import { Clapperboard } from "lucide-react";
import { getMovieGenres } from "@/services/tmdb.service";
import { GenresPageSkeleton } from "@/components/ui/Skeletons";

export const metadata = {
  title: "Movie Genres — MovieSearch",
};

async function GenresContent() {
  const genres = await getMovieGenres();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          Browse by Genre
        </h1>
        <p className="mt-1 text-sm text-muted">
          Choose any genre to filter top and trending films.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {genres.map((genre) => (
          <Link
            key={genre.id}
            href={`/movies?genre=${genre.id}`}
            className="group flex items-center gap-3 rounded-2xl border border-border-subtle bg-surface p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-accent/60"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
              <Clapperboard className="h-5 w-5" />
            </span>
            <span className="text-sm font-semibold text-foreground group-hover:text-accent">
              {genre.name}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default function GenresPage() {
  return (
    <Suspense fallback={<GenresPageSkeleton />}>
      <GenresContent />
    </Suspense>
  );
}
