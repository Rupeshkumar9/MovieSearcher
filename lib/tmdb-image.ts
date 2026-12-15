export type TmdbPosterSize =
  | "w92"
  | "w154"
  | "w185"
  | "w342"
  | "w500"
  | "w780"
  | "original";
export type TmdbBackdropSize = "w780" | "w1280" | "original";
export type TmdbProfileSize = "w185" | "h632" | "original";

export function getTmdbImageUrl(
  path: string | null | undefined,
  size: TmdbPosterSize | TmdbBackdropSize | TmdbProfileSize = "w500"
): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `https://image.tmdb.org/t/p/${size}${normalizedPath}`;
}

export function extractReleaseYear(releaseDate?: string | null): string {
  if (!releaseDate) return "TBA";
  const year = releaseDate.slice(0, 4);
  return /^\d{4}$/.test(year) ? year : "TBA";
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatCurrencyUsd(amount: number | null | undefined): string {
  if (!amount || amount <= 0) return "N/A";
  return currencyFormatter.format(amount);
}

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function formatDisplayDate(dateString?: string | null): string {
  if (!dateString) return "TBA";
  const parsed = new Date(dateString);
  if (Number.isNaN(parsed.getTime())) return dateString;
  return longDateFormatter.format(parsed);
}
