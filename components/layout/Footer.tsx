"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Clapperboard, Send } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="mt-16 border-t border-border-subtle bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
              <Clapperboard className="h-4 w-4" />
            </span>
            <span className="text-base font-bold text-foreground">
              Movie<span className="text-accent">Search</span>
            </span>
          </Link>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Discover trending films, explore cast and reviews, and organize your
            personal favorites and watchlist powered by TMDB.
          </p>
          <p className="mt-4 text-xs text-muted">
            © 2026 MovieSearch. All rights reserved.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Explore</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link href="/movies" className="hover:text-foreground">
                Movies
              </Link>
            </li>
            <li>
              <Link href="/tv" className="hover:text-foreground">
                TV Shows
              </Link>
            </li>
            <li>
              <Link href="/top-rated" className="hover:text-foreground">
                Top Rated
              </Link>
            </li>
            <li>
              <Link href="/genres" className="hover:text-foreground">
                Genres
              </Link>
            </li>
            <li>
              <Link href="/actors" className="hover:text-foreground">
                Actors
              </Link>
            </li>
            <li>
              <Link href="/movies?feed=now_playing" className="hover:text-foreground">
                Now Playing
              </Link>
            </li>
            <li>
              <Link href="/movies?feed=upcoming" className="hover:text-foreground">
                Upcoming
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">Account</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link href="/favorites" className="hover:text-foreground">
                Favorites
              </Link>
            </li>
            <li>
              <Link href="/watchlist" className="hover:text-foreground">
                Watchlist
              </Link>
            </li>
            <li>
              <Link href="/login" className="hover:text-foreground">
                Log In
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-foreground">
                Create Account
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Stay Connected
          </h3>
          <p className="mt-2 text-xs text-muted">
            Get the latest movie updates and recommendations.
          </p>
          <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-xs text-foreground placeholder:text-muted focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex shrink-0 items-center justify-center rounded-xl bg-accent px-3 py-2 text-white transition-colors hover:bg-accent-hover"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          {subscribed && (
            <p className="mt-2 text-xs text-emerald-400">
              Thanks for subscribing!
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
