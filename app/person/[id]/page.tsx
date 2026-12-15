import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Calendar, ExternalLink, MapPin, Sparkles, User } from "lucide-react";
import { formatDisplayDate, getTmdbImageUrl } from "@/lib/tmdb-image";
import { getPersonDetails } from "@/services/tmdb.service";
import { TmdbApiError } from "@/services/tmdb-client";
import { MovieGrid } from "@/components/movies/MovieGrid";
import { MovieCarousel } from "@/components/home/MovieCarousel";
import { HorizontalScrollTrack } from "@/components/ui/HorizontalScrollTrack";
import { PersonDetailsSkeleton } from "@/components/ui/Skeletons";

interface PersonPageProps {
  params: Promise<{ id: string }>;
}

function calculateAge(birthday?: string | null, deathday?: string | null) {
  if (!birthday) return null;
  const birth = new Date(birthday);
  if (Number.isNaN(birth.getTime())) return null;
  const end = deathday ? new Date(deathday) : new Date("2026-12-15");
  let age = end.getUTCFullYear() - birth.getUTCFullYear();
  const monthDiff = end.getUTCMonth() - birth.getUTCMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && end.getUTCDate() < birth.getUTCDate())
  ) {
    age--;
  }
  return age > 0 ? age : null;
}

async function PersonContent({ params }: PersonPageProps) {
  const { id } = await params;
  const personId = Number(id);
  if (!Number.isInteger(personId) || personId <= 0) {
    notFound();
  }

  let person;
  try {
    person = await getPersonDetails(personId);
  } catch (err) {
    if (err instanceof TmdbApiError && err.status === 404) {
      notFound();
    }
    throw err;
  }

  const portraitUrl = getTmdbImageUrl(person.profile_path, "h632");
  const age = calculateAge(person.birthday, person.deathday);
  const movieCast = person.movie_credits?.cast ?? [];
  const movieCrew = person.movie_credits?.crew ?? [];
  const tvCast = person.tv_credits?.cast ?? [];
  const profiles = person.images?.profiles?.slice(0, 10) ?? [];

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      {/* Actor Profile Header */}
      <section className="flex flex-col gap-8 rounded-2xl border border-border-subtle bg-surface p-6 shadow-md md:flex-row sm:p-8">
        <div className="relative mx-auto aspect-[3/4] w-56 shrink-0 overflow-hidden rounded-2xl border border-border-subtle bg-surface-elevated shadow-lg md:mx-0 md:w-68">
          {portraitUrl ? (
            <Image
              src={portraitUrl}
              alt={person.name}
              fill
              priority
              sizes="272px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted">
              <User className="h-14 w-14 opacity-40" />
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col justify-center">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-accent">
              <Sparkles className="h-3.5 w-3.5" />
              {person.known_for_department || "Acting"}
            </span>
            {person.imdb_id && (
              <a
                href={`https://www.imdb.com/name/${person.imdb_id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-400 transition-colors hover:bg-amber-500/25"
              >
                IMDb
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {person.external_ids?.instagram_id && (
              <a
                href={`https://instagram.com/${person.external_ids.instagram_id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-border-subtle bg-surface-elevated px-3 py-1 text-xs font-medium text-foreground hover:border-accent hover:text-accent"
              >
                Instagram
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>

          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {person.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted sm:text-sm">
            {person.birthday && (
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-accent" />
                Born {formatDisplayDate(person.birthday)}
                {!person.deathday && age ? ` (${age} yrs)` : ""}
              </span>
            )}
            {person.deathday && (
              <span>
                Died {formatDisplayDate(person.deathday)}
                {age ? ` (aged ${age})` : ""}
              </span>
            )}
            {person.place_of_birth && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-accent" />
                {person.place_of_birth}
              </span>
            )}
          </div>

          <div className="mt-5 space-y-2">
            <h2 className="text-sm font-bold uppercase tracking-wider text-muted">
              Biography
            </h2>
            <p className="max-w-4xl whitespace-pre-line text-sm leading-relaxed text-foreground/90">
              {person.biography || "No biography available."}
            </p>
          </div>
        </div>
      </section>

      {/* Profile Gallery */}
      {profiles.length > 1 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground">Photos</h2>
          <HorizontalScrollTrack label="Photos" buttonTopClass="top-1/2">
            {profiles.map((img, idx) => {
              const url = getTmdbImageUrl(img.file_path, "w185");
              if (!url) return null;
              return (
                <div
                  key={`${img.file_path}-${idx}`}
                  className="relative aspect-[3/4] w-32 shrink-0 overflow-hidden rounded-xl border border-border-subtle bg-surface-elevated"
                >
                  <Image
                    src={url}
                    alt={`${person.name} photo ${idx + 1}`}
                    fill
                    sizes="128px"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </HorizontalScrollTrack>
        </section>
      )}

      {/* Movies Acted In */}
      {movieCast.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-xl font-bold text-foreground">
              Movies ({movieCast.length})
            </h2>
          </div>
          <MovieGrid movies={movieCast.slice(0, 25)} />
        </section>
      )}

      {/* Directed / Crew Credits */}
      {movieCrew.length > 0 && (
        <MovieCarousel
          title={`Crew & Directing Credits (${movieCrew.length})`}
          viewAllHref="/movies"
          movies={movieCrew.slice(0, 15)}
        />
      )}

      {/* TV Credits */}
      {tvCast.length > 0 && (
        <MovieCarousel
          title={`TV Appearances (${tvCast.length})`}
          viewAllHref="/tv"
          movies={tvCast.slice(0, 15)}
        />
      )}
    </div>
  );
}

export default function PersonPage({ params }: PersonPageProps) {
  return (
    <Suspense fallback={<PersonDetailsSkeleton />}>
      <PersonContent params={params} />
    </Suspense>
  );
}
