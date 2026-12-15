import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  DollarSign,
  ExternalLink,
  Globe,
  Info,
  Languages,
  Tag,
  Tv,
  Users,
} from "lucide-react";
import {
  formatCurrencyUsd,
  formatDisplayDate,
  getTmdbImageUrl,
} from "@/lib/tmdb-image";
import type { TmdbMovieDetails, TmdbWatchProvider } from "@/lib/types";

interface MovieDetailsInfoProps {
  movie: TmdbMovieDetails;
}

function ProviderRow({
  label,
  providers,
}: {
  label: string;
  providers?: TmdbWatchProvider[];
}) {
  if (!providers || providers.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold text-muted">{label}</p>
      <div className="flex flex-wrap gap-2">
        {providers.slice(0, 8).map((provider) => {
          const logoUrl = getTmdbImageUrl(provider.logo_path, "w92");
          return (
            <div
              key={provider.provider_id}
              title={provider.provider_name}
              className="flex items-center gap-2 rounded-xl border border-border-subtle bg-surface-elevated px-2.5 py-1.5"
            >
              {logoUrl && (
                <Image
                  src={logoUrl}
                  alt={provider.provider_name}
                  width={22}
                  height={22}
                  className="rounded-md"
                />
              )}
              <span className="text-xs font-medium text-foreground">
                {provider.provider_name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function MovieDetailsInfo({ movie }: MovieDetailsInfoProps) {
  const isMovie = movie.media_type !== "tv";
  const keywords = movie.keywords?.keywords ?? movie.keywords?.results ?? [];

  const writers =
    movie.credits?.crew
      .filter((c) =>
        ["Screenplay", "Writer", "Story"].includes(c.job)
      )
      .slice(0, 3) ?? [];
  const composer = movie.credits?.crew.find(
    (c) => c.job === "Original Music Composer"
  );
  const cinematographer = movie.credits?.crew.find(
    (c) => c.job === "Director of Photography"
  );

  const watchRegions = movie["watch/providers"]?.results ?? {};
  const regionCode = watchRegions.US
    ? "US"
    : Object.keys(watchRegions)[0] ?? null;
  const providers = regionCode ? watchRegions[regionCode] : null;
  const hasProviders = Boolean(
    providers &&
      ((providers.flatrate?.length ?? 0) > 0 ||
        (providers.rent?.length ?? 0) > 0 ||
        (providers.buy?.length ?? 0) > 0 ||
        (providers.ads?.length ?? 0) > 0)
  );

  const hasFinancials = isMovie && (movie.budget > 0 || movie.revenue > 0);
  const netProfit =
    movie.budget > 0 && movie.revenue > 0 ? movie.revenue - movie.budget : null;

  return (
    <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
      {/* Financials & Release Info */}
      <div className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Info className="h-5 w-5 text-accent" />
            <h2 className="text-lg font-bold text-foreground">
              {isMovie ? "Financials & Release Info" : "Release & Production Info"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {movie.certification && (
              <span className="rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs font-bold text-foreground">
                Rated {movie.certification}
              </span>
            )}
            {movie.homepage && (
              <a
                href={movie.homepage}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                <Globe className="h-3.5 w-3.5" />
                Website
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {movie.imdb_id && (
              <a
                href={`https://www.imdb.com/title/${movie.imdb_id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2.5 py-1 text-xs font-bold text-amber-400 transition-colors hover:bg-amber-500/25"
              >
                IMDb
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              Status
            </p>
            <p className="mt-1 text-sm font-bold text-foreground">
              {movie.status || "Unknown"}
            </p>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3.5">
            <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
              {isMovie ? "Release Date" : "First Air Date"}
            </p>
            <p className="mt-1 text-sm font-bold text-foreground">
              {formatDisplayDate(movie.release_date)}
            </p>
          </div>

          <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3.5">
            <p className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-muted">
              <Languages className="h-3 w-3" />
              Language
            </p>
            <p className="mt-1 text-sm font-bold uppercase text-foreground">
              {movie.spoken_languages?.[0]?.english_name ||
                movie.original_language ||
                "N/A"}
            </p>
          </div>

          {isMovie && (
            <>
              <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3.5">
                <p className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                  <DollarSign className="h-3 w-3 text-sky-400" />
                  Budget
                </p>
                <p className="mt-1 text-sm font-bold text-foreground">
                  {formatCurrencyUsd(movie.budget)}
                </p>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3.5">
                <p className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-muted">
                  <DollarSign className="h-3 w-3 text-emerald-400" />
                  Box Office Revenue
                </p>
                <p className="mt-1 text-sm font-bold text-foreground">
                  {formatCurrencyUsd(movie.revenue)}
                </p>
              </div>

              {hasFinancials && netProfit !== null && (
                <div className="rounded-xl border border-border-subtle bg-surface-elevated p-3.5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                    Net Balance
                  </p>
                  <p
                    className={`mt-1 text-sm font-bold ${
                      netProfit >= 0 ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {netProfit >= 0 ? "+" : "-"}
                    {formatCurrencyUsd(Math.abs(netProfit))}
                  </p>
                </div>
              )}
            </>
          )}
        </div>

        {/* Key Crew */}
        {(writers.length > 0 || composer || cinematographer) && (
          <div className="border-t border-border-subtle pt-4">
            <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
              <Users className="h-3.5 w-3.5 text-accent" />
              Key Crew
            </p>
            <div className="flex flex-wrap gap-3">
              {writers.map((w) => (
                <Link
                  key={`${w.id}-${w.job}`}
                  href={`/person/${w.id}`}
                  className="rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-xs transition-colors hover:border-accent/60"
                >
                  <span className="font-semibold text-foreground">{w.name}</span>
                  <span className="block text-[11px] text-muted">{w.job}</span>
                </Link>
              ))}
              {cinematographer && (
                <Link
                  href={`/person/${cinematographer.id}`}
                  className="rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-xs transition-colors hover:border-accent/60"
                >
                  <span className="font-semibold text-foreground">
                    {cinematographer.name}
                  </span>
                  <span className="block text-[11px] text-muted">
                    Cinematography
                  </span>
                </Link>
              )}
              {composer && (
                <Link
                  href={`/person/${composer.id}`}
                  className="rounded-xl border border-border-subtle bg-surface-elevated px-3 py-2 text-xs transition-colors hover:border-accent/60"
                >
                  <span className="font-semibold text-foreground">
                    {composer.name}
                  </span>
                  <span className="block text-[11px] text-muted">Music</span>
                </Link>
              )}
            </div>
          </div>
        )}

        {/* Production Companies & Countries */}
        {(movie.production_companies.length > 0 ||
          (movie.production_countries?.length ?? 0) > 0) && (
          <div className="border-t border-border-subtle pt-4">
            <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted">
              <Building2 className="h-3.5 w-3.5 text-accent" />
              Production
            </p>
            <div className="flex flex-wrap gap-2">
              {movie.production_companies.slice(0, 6).map((company) => (
                <span
                  key={company.id}
                  className="rounded-xl border border-border-subtle bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground"
                >
                  {company.name}
                </span>
              ))}
              {movie.production_countries?.map((country) => (
                <span
                  key={country.iso_3166_1}
                  className="rounded-xl border border-border-subtle px-3 py-1.5 text-xs text-muted"
                >
                  {country.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Where to Watch + Keywords */}
      <div className="space-y-6">
        <div className="space-y-4 rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Tv className="h-5 w-5 text-accent" />
              <h2 className="text-lg font-bold text-foreground">
                Where to Watch
              </h2>
            </div>
            {regionCode && (
              <span className="rounded-md bg-surface-elevated px-2 py-0.5 text-[11px] font-semibold text-muted">
                {regionCode}
              </span>
            )}
          </div>

          {hasProviders && providers ? (
            <div className="space-y-4">
              <ProviderRow label="Stream" providers={providers.flatrate} />
              <ProviderRow label="Free with Ads" providers={providers.ads} />
              <ProviderRow label="Rent" providers={providers.rent} />
              <ProviderRow label="Buy" providers={providers.buy} />
              {providers.link && (
                <a
                  href={providers.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                >
                  View all options on TMDB / JustWatch
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          ) : (
            <p className="text-sm text-muted">
              Streaming and rental provider info is not currently available for
              this title.
            </p>
          )}
        </div>

        {keywords.length > 0 && (
          <div className="space-y-3 rounded-2xl border border-border-subtle bg-surface p-6 shadow-sm">
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-accent" />
              <h3 className="text-sm font-bold text-foreground">Keywords</h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {keywords.slice(0, 16).map((kw) => (
                <span
                  key={kw.id}
                  className="rounded-lg border border-border-subtle bg-surface-elevated px-2.5 py-1 text-xs text-muted"
                >
                  {kw.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
