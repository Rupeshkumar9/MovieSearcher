"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search } from "lucide-react";

interface HeroSearchProps {
  backdropUrl: string | null;
  featuredTitle?: string;
}

export function HeroSearch({ backdropUrl, featuredTitle }: HeroSearchProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/movies?query=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/movies");
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-border-subtle bg-slate-950">
      {backdropUrl && (
        <Image
          src={backdropUrl}
          alt={featuredTitle || "Featured movie backdrop"}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-45"
        />
      )}

      {/* Cinematic Scrim */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#080c14] via-[#080c14]/85 to-[#080c14]/35" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-transparent to-[#080c14]/50" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Find Your
            <br />
            Next Favorite Movie
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base">
            Search millions of movies, explore trailers, ratings, cast and much
            more.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-8 flex items-center gap-2 rounded-2xl border border-white/15 bg-slate-900/85 p-2 shadow-2xl backdrop-blur-md"
          >
            <Search className="ml-2.5 h-5 w-5 shrink-0 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for movies, titles, keywords..."
              aria-label="Search movies"
              className="w-full bg-transparent px-2 py-2 text-sm text-white placeholder:text-slate-400 focus:outline-none sm:text-base"
            />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover cursor-pointer"
            >
              Search
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
