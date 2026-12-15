"use client";

import axios from "axios";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Loader2, Lock, MessageSquare, Star } from "lucide-react";
import { useUser } from "@/components/providers/UserProvider";
import type { TmdbReview } from "@/lib/types";

export interface LocalReviewItem {
  id: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  user: {
    id: string;
    name: string;
  };
}

interface ReviewsSectionProps {
  tmdbMovieId: number;
  initialLocalReviews: LocalReviewItem[];
  tmdbReviews: TmdbReview[];
}

const reviewDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

function formatReviewDate(dateString: string): string {
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) {
    return "";
  }
  return reviewDateFormatter.format(parsed);
}

export function ReviewsSection({
  tmdbMovieId,
  initialLocalReviews,
  tmdbReviews,
}: ReviewsSectionProps) {
  const { user } = useUser();
  const [localReviews, setLocalReviews] =
    useState<LocalReviewItem[]>(initialLocalReviews);
  const [rating, setRating] = useState(8);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const { data } = await axios.post<{ review: LocalReviewItem }>(
        "/api/reviews",
        {
          tmdbMovieId,
          rating,
          title,
          body,
        }
      );
      setLocalReviews((prev) => [data.review, ...prev]);
      setTitle("");
      setBody("");
      setRating(8);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(
          (err.response?.data as { error?: string } | undefined)?.error ??
            "Could not post your review."
        );
      } else {
        setError("Could not post your review.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageSquare className="h-5 w-5 text-accent" />
        <h2 className="text-xl font-bold text-foreground">
          Reviews ({localReviews.length + tmdbReviews.length})
        </h2>
      </div>

      {/* Review Form or Login Gate */}
      {user ? (
        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-5 shadow-sm"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-bold text-foreground">
              Write a Review as {user.name}
            </h3>
            <div className="flex items-center gap-2">
              <label
                htmlFor="review-rating"
                className="text-xs font-medium text-muted"
              >
                Your Rating:
              </label>
              <select
                id="review-rating"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs font-semibold text-foreground focus:border-accent focus:outline-none"
              >
                {[10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>
                    {n} / 10
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error && (
            <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs text-red-400">
              {error}
            </p>
          )}

          <input
            type="text"
            required
            minLength={2}
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Headline for your review..."
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />

          <textarea
            required
            minLength={10}
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Share your thoughts about the film..."
            className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3.5 py-2 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
          />

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Submit Review
          </button>
        </form>
      ) : (
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border-subtle bg-surface p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">
                Please log in to write a review
              </p>
              <p className="text-xs text-muted">
                Sign in with your account to share ratings and reviews.
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              href={`/login?next=/movies/${tmdbMovieId}`}
              className="rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Log In
            </Link>
            <Link
              href={`/register?next=/movies/${tmdbMovieId}`}
              className="rounded-xl border border-border-subtle bg-surface-elevated px-4 py-2 text-xs font-semibold text-foreground hover:border-accent/50"
            >
              Create Account
            </Link>
          </div>
        </div>
      )}

      {/* Review List */}
      <div className="space-y-4">
        {localReviews.map((rev) => (
          <article
            key={rev.id}
            className="rounded-2xl border border-accent/25 bg-surface p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  {rev.title}
                </h4>
                <p className="text-xs text-muted">
                  By {rev.user.name} ·{" "}
                  {formatReviewDate(rev.createdAt)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-400">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                {rev.rating}/10
              </span>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-foreground/90">
              {rev.body}
            </p>
          </article>
        ))}

        {tmdbReviews.slice(0, 6).map((rev) => (
          <article
            key={rev.id}
            className="rounded-2xl border border-border-subtle bg-surface p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-foreground">
                  {rev.author_details.name || rev.author}
                </h4>
                <p className="text-xs text-muted">
                  TMDB Community ·{" "}
                  {formatReviewDate(rev.created_at)}
                </p>
              </div>
              {rev.author_details.rating !== null && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-400">
                  <Star className="h-3.5 w-3.5 fill-amber-400" />
                  {rev.author_details.rating}/10
                </span>
              )}
            </div>
            <p className="mt-3 line-clamp-5 whitespace-pre-line text-sm leading-relaxed text-muted">
              {rev.content}
            </p>
          </article>
        ))}

        {localReviews.length === 0 && tmdbReviews.length === 0 && (
          <p className="rounded-2xl border border-border-subtle bg-surface p-6 text-center text-sm text-muted">
            No reviews yet. Be the first to share your thoughts!
          </p>
        )}
      </div>
    </section>
  );
}
