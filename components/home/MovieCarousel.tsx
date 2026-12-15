"use client";

import Link from "next/link";
import type { TmdbMovieSummary } from "@/lib/types";
import { MovieCard } from "@/components/movies/MovieCard";
import { HorizontalScrollTrack } from "@/components/ui/HorizontalScrollTrack";

interface MovieCarouselProps {
  title: string;
  viewAllHref: string;
  movies: TmdbMovieSummary[];
}

export function MovieCarousel({
  title,
  viewAllHref,
  movies,
}: MovieCarouselProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {title}
        </h2>
        <Link
          href={viewAllHref}
          className="text-xs font-semibold text-accent transition-colors hover:text-accent-hover sm:text-sm"
        >
          View All
        </Link>
      </div>

      <HorizontalScrollTrack label={title}>
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            className="w-[152px] shrink-0 sm:w-[168px]"
          />
        ))}
      </HorizontalScrollTrack>
    </section>
  );
}
