import Image from "next/image";
import Link from "next/link";
import { User } from "lucide-react";
import { getTmdbImageUrl } from "@/lib/tmdb-image";
import type { TmdbPersonSummary } from "@/lib/types";

interface ActorCardProps {
  person: TmdbPersonSummary;
}

export function ActorCard({ person }: ActorCardProps) {
  const portraitUrl = getTmdbImageUrl(person.profile_path, "w500");
  const knownForTitles = (person.known_for ?? [])
    .map((k) => k.title || k.name)
    .filter(Boolean)
    .slice(0, 2);

  return (
    <Link
      href={`/person/${person.id}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-accent/60"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-surface-elevated">
        {portraitUrl ? (
          <Image
            src={portraitUrl}
            alt={person.name}
            fill
            sizes="(max-width: 640px) 45vw, (max-width: 1024px) 25vw, 220px"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-muted">
            <User className="h-12 w-12 opacity-40" />
          </div>
        )}

        <span className="absolute top-2 right-2 rounded-md bg-black/75 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
          {person.known_for_department || "Acting"}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-3.5">
        <h3 className="truncate text-sm font-bold text-foreground transition-colors group-hover:text-accent">
          {person.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs text-muted">
          {knownForTitles.length > 0
            ? `Known for: ${knownForTitles.join(", ")}`
            : person.known_for_department}
        </p>
      </div>
    </Link>
  );
}
