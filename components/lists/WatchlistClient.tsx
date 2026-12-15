"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bookmark, Film, Star, Trash2 } from "lucide-react";
import { getTmdbImageUrl } from "@/lib/tmdb-image";
import {
  useUser,
  type WatchlistStatus,
} from "@/components/providers/UserProvider";

export interface WatchlistRecord {
  id: string;
  tmdbMovieId: number;
  title: string;
  posterPath: string | null;
  releaseYear: string | null;
  voteAverage: number | null;
  status: WatchlistStatus;
}

const FILTER_TABS: Array<{ label: string; value: "all" | WatchlistStatus }> = [
  { label: "All", value: "all" },
  { label: "Plan to Watch", value: "plan_to_watch" },
  { label: "Watching", value: "watching" },
  { label: "Completed", value: "completed" },
];

export function WatchlistClient({
  initialItems,
}: {
  initialItems: WatchlistRecord[];
}) {
  const [items, setItems] = useState(initialItems);
  const [filter, setFilter] = useState<"all" | WatchlistStatus>("all");
  const { setWatchlistStatus } = useUser();

  const handleStatusChange = async (
    item: WatchlistRecord,
    nextStatus: WatchlistStatus
  ) => {
    setItems((prev) =>
      prev.map((x) =>
        x.tmdbMovieId === item.tmdbMovieId ? { ...x, status: nextStatus } : x
      )
    );
    await setWatchlistStatus(
      {
        tmdbMovieId: item.tmdbMovieId,
        title: item.title,
        posterPath: item.posterPath,
        releaseYear: item.releaseYear,
        voteAverage: item.voteAverage,
      },
      nextStatus
    );
  };

  const handleRemove = async (item: WatchlistRecord) => {
    setItems((prev) => prev.filter((x) => x.tmdbMovieId !== item.tmdbMovieId));
    await setWatchlistStatus(
      {
        tmdbMovieId: item.tmdbMovieId,
        title: item.title,
        posterPath: item.posterPath,
        releaseYear: item.releaseYear,
        voteAverage: item.voteAverage,
      },
      null
    );
  };

  const visibleItems =
    filter === "all" ? items : items.filter((item) => item.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.value}
            type="button"
            onClick={() => setFilter(tab.value)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
              filter === tab.value
                ? "bg-accent text-white"
                : "border border-border-subtle bg-surface text-muted hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-surface px-6 py-16 text-center">
          <Bookmark className="mx-auto mb-3 h-10 w-10 text-amber-400 opacity-75" />
          <h2 className="text-lg font-bold text-foreground">
            Your Watchlist is Empty
          </h2>
          <p className="mt-1 text-sm text-muted">
            Add movies from any details page to track what you plan to watch.
          </p>
          <Link
            href="/movies"
            className="mt-5 inline-flex rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
          >
            Discover Movies
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item) => {
            const posterUrl = getTmdbImageUrl(item.posterPath, "w342");
            return (
              <div
                key={item.id}
                className="flex gap-4 rounded-2xl border border-border-subtle bg-surface p-3 shadow-sm"
              >
                <Link
                  href={`/movies/${item.tmdbMovieId}`}
                  className="relative h-32 w-22 shrink-0 overflow-hidden rounded-xl bg-surface-elevated"
                >
                  {posterUrl ? (
                    <Image
                      src={posterUrl}
                      alt={item.title}
                      fill
                      sizes="88px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-muted">
                      <Film className="h-6 w-6 opacity-50" />
                    </div>
                  )}
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
                  <div>
                    <Link
                      href={`/movies/${item.tmdbMovieId}`}
                      className="line-clamp-2 text-sm font-bold text-foreground hover:text-accent"
                    >
                      {item.title}
                    </Link>
                    <div className="mt-1 flex items-center gap-3 text-xs text-muted">
                      <span>{item.releaseYear || "—"}</span>
                      {item.voteAverage !== null && (
                        <span className="inline-flex items-center gap-1 text-amber-400">
                          <Star className="h-3 w-3 fill-amber-400" />
                          {item.voteAverage.toFixed(1)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <select
                      aria-label={`Watchlist status for ${item.title}`}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(
                          item,
                          e.target.value as WatchlistStatus
                        )
                      }
                      className="flex-1 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1.5 text-xs font-medium text-foreground focus:border-accent focus:outline-none"
                    >
                      <option value="plan_to_watch">Plan to Watch</option>
                      <option value="watching">Watching</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item.title} from watchlist`}
                      className="rounded-lg p-1.5 text-muted transition-colors hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
