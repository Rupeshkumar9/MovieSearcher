"use client";

import Image from "next/image";
import Link from "next/link";
import { User } from "lucide-react";
import { getTmdbImageUrl } from "@/lib/tmdb-image";
import type { TmdbCastMember } from "@/lib/types";
import { HorizontalScrollTrack } from "@/components/ui/HorizontalScrollTrack";

interface CastCarouselProps {
  cast: TmdbCastMember[];
}

export function CastCarousel({ cast }: CastCarouselProps) {
  if (cast.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-foreground">Top Cast</h2>
        <Link
          href="/actors"
          className="text-xs font-semibold text-accent transition-colors hover:text-accent-hover sm:text-sm"
        >
          Browse Actors
        </Link>
      </div>
      <HorizontalScrollTrack label="Top Cast" buttonTopClass="top-[40%]">
        {cast.slice(0, 20).map((person) => {
          const avatarUrl = getTmdbImageUrl(person.profile_path, "w185");
          return (
            <Link
              key={`${person.id}-${person.character}`}
              href={`/person/${person.id}`}
              className="group w-36 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-surface shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent/60"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-elevated">
                {avatarUrl ? (
                  <Image
                    src={avatarUrl}
                    alt={person.name}
                    fill
                    sizes="144px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted">
                    <User className="h-8 w-8 opacity-50" />
                  </div>
                )}
              </div>
              <div className="p-2.5">
                <p className="truncate text-xs font-bold text-foreground transition-colors group-hover:text-accent">
                  {person.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-muted">
                  {person.character || "Cast"}
                </p>
              </div>
            </Link>
          );
        })}
      </HorizontalScrollTrack>
    </section>
  );
}
