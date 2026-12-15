import Image from "next/image";
import Link from "next/link";
import { Layers, Star } from "lucide-react";
import { extractReleaseYear, getTmdbImageUrl } from "@/lib/tmdb-image";
import type { TmdbCollectionDetails } from "@/lib/types";
import { HorizontalScrollTrack } from "@/components/ui/HorizontalScrollTrack";

interface CollectionBannerProps {
  collection: TmdbCollectionDetails;
  currentMovieId: number;
}

export function CollectionBanner({
  collection,
  currentMovieId,
}: CollectionBannerProps) {
  if (!collection.parts || collection.parts.length <= 1) return null;

  const backdropUrl = getTmdbImageUrl(collection.backdrop_path, "w1280");

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
      {backdropUrl && (
        <Image
          src={backdropUrl}
          alt={collection.name}
          fill
          sizes="(max-width: 1280px) 100vw, 1200px"
          className="object-cover opacity-15"
        />
      )}
      <div className="relative space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-bold text-foreground">
            Part of {collection.name}
          </h2>
        </div>

        {collection.overview && (
          <p className="max-w-3xl text-sm leading-relaxed text-muted">
            {collection.overview}
          </p>
        )}

        <HorizontalScrollTrack label={collection.name} buttonTopClass="top-1/2">
          {collection.parts.map((part) => {
            const isCurrent = part.id === currentMovieId;
            const posterUrl = getTmdbImageUrl(part.poster_path, "w185");
            return (
              <Link
                key={part.id}
                href={`/movies/${part.id}`}
                className={`group flex w-56 shrink-0 items-center gap-3 rounded-xl border p-2.5 transition-all ${
                  isCurrent
                    ? "border-accent bg-accent/15"
                    : "border-border-subtle bg-surface/90 hover:border-accent/60"
                }`}
              >
                <div className="relative h-16 w-11 shrink-0 overflow-hidden rounded-lg bg-surface-elevated">
                  {posterUrl && (
                    <Image
                      src={posterUrl}
                      alt={part.title}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-bold text-foreground group-hover:text-accent">
                    {part.title}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-[11px] text-muted">
                    <span>{extractReleaseYear(part.release_date)}</span>
                    {part.vote_average > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-amber-400">
                        <Star className="h-3 w-3 fill-amber-400" />
                        {part.vote_average.toFixed(1)}
                      </span>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </HorizontalScrollTrack>
      </div>
    </section>
  );
}
