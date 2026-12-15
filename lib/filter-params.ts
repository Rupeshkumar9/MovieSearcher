import type { DiscoverMoviesFilters } from "@/lib/types";

export const MAX_FILTER_YEAR = 2026;

function getString(
  value: string | string[] | undefined
): string | undefined {
  return typeof value === "string" ? value : value?.[0];
}

export function parseDiscoverFilters(
  sp: Record<string, string | string[] | undefined>
): { feed: string; filters: DiscoverMoviesFilters } {
  const feed = getString(sp.feed) ?? "";
  const query = getString(sp.query);
  const genre = getString(sp.genre);
  const yearMinRaw = getString(sp.yearMin);
  const yearMaxRaw = getString(sp.yearMax);
  const ratingMinRaw = getString(sp.ratingMin);
  const language = getString(sp.language);
  const sortBy = getString(sp.sortBy);
  const page = Math.max(1, Number(getString(sp.page) ?? "1") || 1);

  return {
    feed,
    filters: {
      query,
      genre,
      yearMin: yearMinRaw ? Number(yearMinRaw) : undefined,
      yearMax: yearMaxRaw ? Number(yearMaxRaw) : undefined,
      ratingMin: ratingMinRaw ? Number(ratingMinRaw) : undefined,
      language,
      sortBy,
      page,
    },
  };
}

export function countActiveFilters(filters?: DiscoverMoviesFilters): number {
  if (!filters) return 0;
  let count = 0;
  if (filters.query?.trim()) count++;
  if (filters.genre) count++;
  if (filters.yearMin && filters.yearMin > 1900) count++;
  if (filters.yearMax && filters.yearMax < MAX_FILTER_YEAR) count++;
  if (filters.ratingMin && filters.ratingMin > 0) count++;
  if (filters.language) count++;
  if (filters.sortBy && filters.sortBy !== "popularity.desc") count++;
  return count;
}
