import Link from "next/link";
import {
  Clapperboard,
  Compass,
  Drama,
  Flame,
  Ghost,
  Heart,
  Laugh,
  Rocket,
  Search,
  Shield,
  Skull,
  Sparkles,
  Swords,
  Video,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { TmdbGenre } from "@/lib/types";

const GENRE_ICONS: Record<string, { icon: LucideIcon; color: string }> = {
  Action: { icon: Swords, color: "text-rose-400" },
  Adventure: { icon: Compass, color: "text-emerald-400" },
  Animation: { icon: Sparkles, color: "text-violet-400" },
  Comedy: { icon: Laugh, color: "text-amber-400" },
  Crime: { icon: Shield, color: "text-sky-400" },
  Documentary: { icon: Video, color: "text-lime-400" },
  Drama: { icon: Drama, color: "text-orange-400" },
  Fantasy: { icon: Sparkles, color: "text-fuchsia-400" },
  Horror: { icon: Skull, color: "text-red-400" },
  Mystery: { icon: Search, color: "text-cyan-400" },
  Romance: { icon: Heart, color: "text-pink-400" },
  "Science Fiction": { icon: Rocket, color: "text-yellow-400" },
  Thriller: { icon: Ghost, color: "text-purple-400" },
  War: { icon: Flame, color: "text-teal-400" },
};

const PRIORITY_GENRE_NAMES = [
  "Action",
  "Comedy",
  "Drama",
  "Thriller",
  "Science Fiction",
  "Horror",
  "Romance",
  "Animation",
];

function selectPriorityGenres(genres: TmdbGenre[], limit: number): TmdbGenre[] {
  const byName = new Map(genres.map((g) => [g.name, g]));
  const selected: TmdbGenre[] = [];
  const usedIds = new Set<number>();

  for (const name of PRIORITY_GENRE_NAMES) {
    const match = byName.get(name);
    if (match && !usedIds.has(match.id)) {
      selected.push(match);
      usedIds.add(match.id);
    }
    if (selected.length >= limit) break;
  }

  for (const genre of genres) {
    if (selected.length >= limit) break;
    if (!usedIds.has(genre.id)) {
      selected.push(genre);
      usedIds.add(genre.id);
    }
  }

  return selected;
}

interface GenreGridProps {
  genres: TmdbGenre[];
  limit?: number;
}

export function GenreGrid({ genres, limit = 8 }: GenreGridProps) {
  const displayed = selectPriorityGenres(genres, limit);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight text-foreground sm:text-xl">
          Genres
        </h2>
        <Link
          href="/genres"
          className="text-xs font-semibold text-accent transition-colors hover:text-accent-hover sm:text-sm"
        >
          View All ({genres.length})
        </Link>
      </div>

      <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1 sm:grid sm:grid-cols-4 sm:overflow-visible sm:pb-0 lg:grid-cols-8">
        {displayed.map((genre) => {
          const meta = GENRE_ICONS[genre.name] ?? {
            icon: Clapperboard,
            color: "text-slate-400",
          };
          const Icon = meta.icon;
          const displayLabel =
            genre.name === "Science Fiction" ? "Sci-Fi" : genre.name;

          return (
            <Link
              key={genre.id}
              href={`/movies?genre=${genre.id}`}
              className="flex shrink-0 items-center gap-2 rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-xs font-medium text-foreground shadow-sm transition-colors hover:border-accent/60 hover:text-accent sm:shrink"
            >
              <Icon className={`h-3.5 w-3.5 shrink-0 ${meta.color}`} />
              <span className="truncate">{displayLabel}</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
