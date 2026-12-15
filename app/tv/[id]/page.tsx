import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Calendar, Clock, Film, Star } from "lucide-react";
import { extractReleaseYear, getTmdbImageUrl } from "@/lib/tmdb-image";
import { getTvDetails } from "@/services/tmdb.service";
import { TmdbApiError } from "@/services/tmdb-client";
import { MovieDetailsInfo } from "@/components/movies/MovieDetailsInfo";
import { CastCarousel } from "@/components/movies/CastCarousel";
import { MovieMediaSection } from "@/components/movies/MovieMediaSection";
import { ReviewsSection } from "@/components/movies/ReviewsSection";
import { MovieCarousel } from "@/components/home/MovieCarousel";
import { MovieDetailsSkeleton } from "@/components/ui/Skeletons";

interface TvDetailsPageProps {
  params: Promise<{ id: string }>;
}

async function TvDetailsContent({ params }: TvDetailsPageProps) {
  const { id } = await params;
  const tvId = Number(id);
  if (!Number.isInteger(tvId) || tvId <= 0) {
    notFound();
  }

  let show;
  try {
    show = await getTvDetails(tvId);
  } catch (err) {
    if (err instanceof TmdbApiError && err.status === 404) {
      notFound();
    }
    throw err;
  }

  const backdropUrl = getTmdbImageUrl(show.backdrop_path, "original");
  const posterUrl = getTmdbImageUrl(show.poster_path, "w500");
  const releaseYear = extractReleaseYear(show.release_date);
  const recommendations =
    show.recommendations?.results?.length
      ? show.recommendations.results
      : show.similar?.results ?? [];

  return (
    <div className="pb-12">
      <section className="relative overflow-hidden border-b border-border-subtle bg-slate-950">
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt={show.title}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080c14] via-[#080c14]/80 to-[#080c14]/45" />

        <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8">
          <div className="relative mx-auto aspect-[2/3] w-56 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-slate-900 shadow-2xl md:mx-0 md:w-68">
            {posterUrl ? (
              <Image
                src={posterUrl}
                alt={show.title}
                fill
                priority
                sizes="272px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-slate-500">
                <Film className="h-12 w-12" />
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber-400">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1">
                <Star className="h-3.5 w-3.5 fill-amber-400" />
                {show.vote_average ? show.vote_average.toFixed(1) : "NR"} / 10
              </span>
              <span className="text-slate-400">
                ({show.vote_count.toLocaleString()} votes)
              </span>
              {show.certification && (
                <span className="rounded-md border border-white/20 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                  {show.certification}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {show.title}{" "}
              <span className="font-normal text-slate-400">
                ({releaseYear})
              </span>
            </h1>

            {show.tagline && (
              <p className="mt-2 text-sm italic text-slate-300">
                &ldquo;{show.tagline}&rdquo;
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-300 sm:text-sm">
              {show.release_date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-accent" />
                  First aired {show.release_date}
                </span>
              )}
              {show.runtime && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-accent" />
                  {show.runtime}m / episode
                </span>
              )}
            </div>

            {show.genres.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {show.genres.map((g) => (
                  <span
                    key={g.id}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white"
                  >
                    {g.name}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {show.overview || "No overview available for this series."}
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <MovieDetailsInfo movie={show} />

        <CastCarousel cast={show.credits?.cast ?? []} />

        <MovieMediaSection
          title={show.title}
          videos={show.videos?.results ?? []}
          backdrops={show.images?.backdrops ?? []}
          posters={show.images?.posters ?? []}
        />

        <ReviewsSection
          tmdbMovieId={show.id}
          initialLocalReviews={[]}
          tmdbReviews={show.reviews?.results ?? []}
        />

        {recommendations.length > 0 && (
          <MovieCarousel
            title="Similar TV Shows"
            viewAllHref="/tv"
            movies={recommendations.slice(0, 12)}
          />
        )}
      </div>
    </div>
  );
}

export default function TvDetailsPage({ params }: TvDetailsPageProps) {
  return (
    <Suspense fallback={<MovieDetailsSkeleton />}>
      <TvDetailsContent params={params} />
    </Suspense>
  );
}
