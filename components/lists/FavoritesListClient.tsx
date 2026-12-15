"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Film, Heart, Star, Trash2 } from "lucide-react";
import { getTmdbImageUrl } from "@/lib/tmdb-image";
import { useUser } from "@/components/providers/UserProvider";

export interface SavedMovieRecord {
  id: string;
  tmdbMovieId: number;
  title: string;
  posterPath: string | null;
  releaseYear: string | null;
  voteAverage: number | null;
}

export function FavoritesListClient({
  initialItems,
}: {
  initialItems: SavedMovieRecord[];
}) {
  const [items, setItems] = useState(initialItems);
  const { toggleFavorite } = useUser();

  const handleRemove = async (item: SavedMovieRecord) => {
    setItems((prev) => prev.filter((x) => x.tmdbMovieId !== item.tmdbMovieId));
    await toggleFavorite({
      tmdbMovieId: item.tmdbMovieId,
      title: item.title,
      posterPath: item.posterPath,
      releaseYear: item.releaseYear,
      voteAverage: item.voteAverage,
    });
  };

  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-border-subtle bg-surface px-6 py-16 text-center">
        <Heart className="mx-auto mb-3 h-10 w-10 text-accent opacity-70" />
        <h2 className="text-lg font-bold text-foreground">
          No Favorite Movies Yet
        </h2>
        <p className="mt-1 text-sm text-muted">
          Explore trending and popular movies and tap the heart icon to save
          them here.
        </p>
        <Link
          href="/movies"
          className="mt-5 inline-flex rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
        >
          Browse Movies
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {items.map((item) => {
        const posterUrl = getTmdbImageUrl(item.posterPath, "w500");
        return (
          <div
            key={item.id}
            className="group flex flex-col gap-2 rounded-xl border border-border-subtle bg-surface p-2 shadow-sm"
          >
            <Link
              href={`/movies/${item.tmdbMovieId}`}
              className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-surface-elevated"
            >
              {posterUrl ? (
                <Image
                  src={posterUrl}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 45vw, 200px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-muted">
                  <Film className="h-8 w-8 opacity-50" />
                </div>
              )}

              {item.voteAverage !== null && (
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-md bg-black/75 px-1.5 py-0.5 text-[11px] font-bold text-white">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  {item.voteAverage.toFixed(1)}
                </span>
              )}
            </Link>

            <div className="flex items-start justify-between gap-2 px-1">
              <div className="min-w-0">
                <Link
                  href={`/movies/${item.tmdbMovieId}`}
                  className="block truncate text-sm font-semibold text-foreground hover:text-accent"
                >
                  {item.title}
                </Link>
                <p className="text-xs text-muted">{item.releaseYear || "—"}</p>
              </div>
              <button
                type="button"
                onClick={() => handleRemove(item)}
                aria-label={`Remove ${item.title} from favorites`}
                className="rounded-lg p-1.5 text-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
