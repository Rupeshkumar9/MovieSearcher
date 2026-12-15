"use client";

import Image from "next/image";
import Link from "next/link";
import { Film, Heart, Star } from "lucide-react";
import { extractReleaseYear, getTmdbImageUrl } from "@/lib/tmdb-image";
import type { TmdbMovieSummary } from "@/lib/types";
import { useUser } from "@/components/providers/UserProvider";

interface MovieCardProps {
  movie: TmdbMovieSummary;
  className?: string;
}

export function MovieCard({ movie, className = "" }: MovieCardProps) {
  const { favoriteIds, toggleFavorite } = useUser();
  const isFavorite = favoriteIds.has(movie.id);
  const posterUrl = getTmdbImageUrl(movie.poster_path, "w500");
  const releaseYear = extractReleaseYear(movie.release_date);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "NR";
  const detailHref =
    movie.media_type === "tv" ? `/tv/${movie.id}` : `/movies/${movie.id}`;

  const handleFavoriteClick = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    await toggleFavorite({
      tmdbMovieId: movie.id,
      title: movie.title,
      posterPath: movie.poster_path,
      releaseYear,
      voteAverage: movie.vote_average,
    });
  };

  return (
    <Link
      href={detailHref}
      className={`group flex flex-col gap-2 focus:outline-none ${className}`}
    >
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated shadow-md transition-transform duration-200 group-hover:-translate-y-1 group-hover:border-accent/50">
        {posterUrl ? (
          <Image
            src={posterUrl}
            alt={movie.title}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 190px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center text-muted">
            <Film className="h-8 w-8 opacity-50" />
            <span className="text-xs font-medium line-clamp-2">
              {movie.title}
            </span>
          </div>
        )}

        {/* Rating Badge */}
        <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {rating}
        </span>

        {/* Favorite Button */}
        {movie.media_type !== "tv" && (
          <button
            type="button"
            onClick={handleFavoriteClick}
            aria-label={
              isFavorite
                ? `Remove ${movie.title} from favorites`
                : `Add ${movie.title} to favorites`
            }
            className={`absolute top-2 left-2 flex h-7 w-7 items-center justify-center rounded-full backdrop-blur-sm transition-all ${
              isFavorite
                ? "bg-accent text-white shadow-md"
                : "bg-black/60 text-white/80 opacity-0 group-hover:opacity-100 hover:bg-accent hover:text-white focus:opacity-100"
            }`}
          >
            <Heart
              className={`h-3.5 w-3.5 ${isFavorite ? "fill-current" : ""}`}
            />
          </button>
        )}
      </div>

      <div className="px-0.5">
        <h3 className="truncate text-sm font-semibold text-foreground transition-colors group-hover:text-accent">
          {movie.title}
        </h3>
        <p className="truncate text-xs text-muted">
          {releaseYear}
          {movie.character ? ` · ${movie.character}` : movie.job ? ` · ${movie.job}` : ""}
        </p>
      </div>
    </Link>
  );
}
