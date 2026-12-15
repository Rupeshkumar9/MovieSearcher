"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Search, X } from "lucide-react";

interface ActorSearchBarProps {
  initialQuery?: string;
}

export function ActorSearchBar({ initialQuery = "" }: ActorSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/actors?query=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/actors");
    }
  };

  const handleClear = () => {
    setQuery("");
    router.push("/actors");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex w-full max-w-xl items-center gap-2 rounded-2xl border border-border-subtle bg-surface p-1.5 shadow-sm"
    >
      <Search className="ml-2.5 h-4 w-4 shrink-0 text-muted" />
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search actors, directors, or crew..."
        aria-label="Search actors"
        className="w-full bg-transparent px-2 py-1.5 text-sm text-foreground placeholder:text-muted focus:outline-none"
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear actor search"
          className="rounded-lg p-1.5 text-muted hover:bg-surface-elevated hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
      <button
        type="submit"
        className="shrink-0 rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover sm:text-sm"
      >
        Search
      </button>
    </form>
  );
}
