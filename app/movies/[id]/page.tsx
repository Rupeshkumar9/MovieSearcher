import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Calendar, Clock, Film, Star } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { extractReleaseYear, getTmdbImageUrl } from "@/lib/tmdb-image";
import {
  getCollectionDetails,
  getMovieDetails,
} from "@/services/tmdb.service";
import { TmdbApiError } from "@/services/tmdb-client";
import { MovieDetailActions } from "@/components/movies/MovieDetailActions";
import { MovieDetailsInfo } from "@/components/movies/MovieDetailsInfo";
import { CastCarousel } from "@/components/movies/CastCarousel";
import { MovieMediaSection } from "@/components/movies/MovieMediaSection";
import { CollectionBanner } from "@/components/movies/CollectionBanner";
import { ReviewsSection } from "@/components/movies/ReviewsSection";
import { MovieCarousel } from "@/components/home/MovieCarousel";
import { MovieDetailsSkeleton } from "@/components/ui/Skeletons";

interface MovieDetailsPageProps {
  params: Promise<{ id: string }>;
}

function formatRuntime(minutes: number | null) {
  if (!minutes || minutes <= 0) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

async function MovieDetailsContent({ params }: MovieDetailsPageProps) {
  const { id } = await params;
  const movieId = Number(id);
  if (!Number.isInteger(movieId) || movieId <= 0) {
    notFound();
  }

  let movie;
  try {
    movie = await getMovieDetails(movieId);
  } catch (err) {
    if (err instanceof TmdbApiError && err.status === 404) {
      notFound();
    }
    throw err;
  }

  const [localReviewsRaw, collection] = await Promise.all([
    prisma.review.findMany({
      where: { tmdbMovieId: movieId },
      include: { user: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    }),
    movie.belongs_to_collection?.id
      ? getCollectionDetails(movie.belongs_to_collection.id).catch(() => null)
      : Promise.resolve(null),
  ]);

  const localReviews = localReviewsRaw.map((r) => ({
    id: r.id,
    rating: r.rating,
    title: r.title,
    body: r.body,
    createdAt: r.createdAt.toISOString(),
    user: r.user,
  }));

  const backdropUrl = getTmdbImageUrl(movie.backdrop_path, "original");
  const posterUrl = getTmdbImageUrl(movie.poster_path, "w500");
  const releaseYear = extractReleaseYear(movie.release_date);
  const runtimeLabel = formatRuntime(movie.runtime);
  const director = movie.credits?.crew.find((c) => c.job === "Director");
  const trailer =
    movie.videos?.results.find(
      (v) => v.site === "YouTube" && v.type === "Trailer" && v.official
    ) ??
    movie.videos?.results.find(
      (v) => v.site === "YouTube" && v.type === "Trailer"
    ) ??
    movie.videos?.results.find((v) => v.site === "YouTube");

  const recommendations =
    movie.recommendations?.results?.length
      ? movie.recommendations.results
      : movie.similar?.results ?? [];

  return (
    <div className="pb-12">
      {/* Backdrop Hero */}
      <section className="relative overflow-hidden border-b border-border-subtle bg-slate-950">
        {backdropUrl && (
          <Image
            src={backdropUrl}
            alt={movie.title}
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
                alt={movie.title}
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
                {movie.vote_average ? movie.vote_average.toFixed(1) : "NR"} / 10
              </span>
              <span className="text-slate-400">
                ({movie.vote_count.toLocaleString()} votes)
              </span>
              {movie.certification && (
                <span className="rounded-md border border-white/20 px-2 py-0.5 text-[11px] font-bold text-slate-200">
                  {movie.certification}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {movie.title}{" "}
              <span className="font-normal text-slate-400">
                ({releaseYear})
              </span>
            </h1>

            {movie.tagline && (
              <p className="mt-2 text-sm italic text-slate-300">
                &ldquo;{movie.tagline}&rdquo;
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-300 sm:text-sm">
              {movie.release_date && (
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4 text-accent" />
                  {movie.release_date}
                </span>
              )}
              {runtimeLabel && (
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-accent" />
                  {runtimeLabel}
                </span>
              )}
              {director && (
                <span>
                  Directed by{" "}
                  <Link
                    href={`/person/${director.id}`}
                    className="font-bold text-white underline-offset-4 hover:text-accent hover:underline"
                  >
                    {director.name}
                  </Link>
                </span>
              )}
            </div>

            {movie.genres.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {movie.genres.map((g) => (
                  <Link
                    key={g.id}
                    href={`/movies?genre=${g.id}`}
                    className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-white transition-colors hover:border-accent hover:bg-accent/20"
                  >
                    {g.name}
                  </Link>
                ))}
              </div>
            )}

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-slate-200 sm:text-base">
              {movie.overview || "No overview available for this movie."}
            </p>

            <MovieDetailActions
              movie={{
                tmdbMovieId: movie.id,
                title: movie.title,
                posterPath: movie.poster_path,
                releaseYear,
                voteAverage: movie.vote_average,
              }}
              trailerKey={trailer?.key}
              trailerName={trailer?.name}
            />
          </div>
        </div>
      </section>

      {/* Main Details Sections */}
      <div className="mx-auto mt-10 max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <MovieDetailsInfo movie={movie} />

        <CastCarousel cast={movie.credits?.cast ?? []} />

        <MovieMediaSection
          title={movie.title}
          videos={movie.videos?.results ?? []}
          backdrops={movie.images?.backdrops ?? []}
          posters={movie.images?.posters ?? []}
        />

        {collection && (
          <CollectionBanner collection={collection} currentMovieId={movie.id} />
        )}

        <ReviewsSection
          tmdbMovieId={movie.id}
          initialLocalReviews={localReviews}
          tmdbReviews={movie.reviews?.results ?? []}
        />

        {recommendations.length > 0 && (
          <MovieCarousel
            title="Recommended Movies"
            viewAllHref="/movies"
            movies={recommendations.slice(0, 12)}
          />
        )}
      </div>
    </div>
  );
}

export default function MovieDetailsPage({ params }: MovieDetailsPageProps) {
  return (
    <Suspense fallback={<MovieDetailsSkeleton />}>
      <MovieDetailsContent params={params} />
    </Suspense>
  );
}
