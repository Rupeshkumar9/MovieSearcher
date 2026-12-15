"use client";

import { useState } from "react";
import { Bookmark, Check, Heart, Play, X } from "lucide-react";
import {
  useUser,
  type MovieActionPayload,
  type WatchlistStatus,
} from "@/components/providers/UserProvider";

interface MovieDetailActionsProps {
  movie: MovieActionPayload;
  trailerKey?: string | null;
  trailerName?: string | null;
}

const WATCHLIST_LABELS: Record<WatchlistStatus, string> = {
  plan_to_watch: "Plan to Watch",
  watching: "Watching",
  completed: "Completed",
};

export function MovieDetailActions({
  movie,
  trailerKey,
  trailerName,
}: MovieDetailActionsProps) {
  const { favoriteIds, watchlistMap, toggleFavorite, setWatchlistStatus } =
    useUser();
  const [trailerOpen, setTrailerOpen] = useState(false);

  const isFavorite = favoriteIds.has(movie.tmdbMovieId);
  const watchlistStatus = watchlistMap[movie.tmdbMovieId];

  const handleToggleWatchlist = async () => {
    if (watchlistStatus) {
      await setWatchlistStatus(movie, null);
    } else {
      await setWatchlistStatus(movie, "plan_to_watch");
    }
  };

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        {trailerKey && (
          <button
            type="button"
            onClick={() => setTrailerOpen(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-accent-hover"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch Trailer
          </button>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(movie)}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
            isFavorite
              ? "border-accent bg-accent/15 text-accent"
              : "border-white/20 bg-white/10 text-white hover:border-accent/60 hover:bg-white/15"
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? "fill-current" : ""}`} />
          {isFavorite ? "Favorited" : "Add to Favorites"}
        </button>

        <button
          type="button"
          onClick={handleToggleWatchlist}
          className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors ${
            watchlistStatus
              ? "border-amber-400/70 bg-amber-400/15 text-amber-300"
              : "border-white/20 bg-white/10 text-white hover:border-amber-400/60 hover:bg-white/15"
          }`}
        >
          {watchlistStatus ? (
            <Check className="h-4 w-4" />
          ) : (
            <Bookmark className="h-4 w-4" />
          )}
          {watchlistStatus
            ? `In Watchlist (${WATCHLIST_LABELS[watchlistStatus]})`
            : "Add to Watchlist"}
        </button>

        {watchlistStatus && (
          <select
            aria-label="Update watchlist status"
            value={watchlistStatus}
            onChange={(e) =>
              setWatchlistStatus(movie, e.target.value as WatchlistStatus)
            }
            className="rounded-xl border border-white/20 bg-slate-900/90 px-3 py-2.5 text-xs font-medium text-white focus:border-accent focus:outline-none"
          >
            <option value="plan_to_watch">Plan to Watch</option>
            <option value="watching">Watching</option>
            <option value="completed">Completed</option>
          </select>
        )}
      </div>

      {trailerOpen && trailerKey && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={trailerName || "Movie trailer"}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-border-subtle bg-black shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <h3 className="truncate text-sm font-semibold text-white">
                {trailerName || "Official Trailer"}
              </h3>
              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                aria-label="Close trailer"
                className="rounded-lg p-1 text-slate-300 hover:bg-white/10 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="aspect-video w-full">
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                title={trailerName || "Movie trailer"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
