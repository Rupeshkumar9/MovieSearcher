import "server-only";
import { cacheLife } from "next/cache";
import { tmdbClient } from "./tmdb-client";
import type {
  DiscoverMoviesFilters,
  TmdbCollectionDetails,
  TmdbGenre,
  TmdbMovieDetails,
  TmdbMovieSummary,
  TmdbPaginatedResponse,
  TmdbPersonDetails,
  TmdbPersonSummary,
} from "@/lib/types";

interface TvShowRaw {
  id: number;
  name?: string;
  title?: string;
  original_name?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  first_air_date?: string;
  release_date?: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids?: number[];
  original_language: string;
  character?: string;
  job?: string;
}

function mapTvShowToSummary(show: TvShowRaw): TmdbMovieSummary {
  return {
    id: show.id,
    title: show.name ?? show.title ?? "Untitled",
    original_title: show.original_name,
    overview: show.overview ?? "",
    poster_path: show.poster_path,
    backdrop_path: show.backdrop_path,
    release_date: show.first_air_date ?? show.release_date ?? "",
    vote_average: show.vote_average ?? 0,
    vote_count: show.vote_count ?? 0,
    popularity: show.popularity ?? 0,
    genre_ids: show.genre_ids,
    original_language: show.original_language ?? "en",
    media_type: "tv",
    character: show.character,
    job: show.job,
  };
}

export async function getTrendingMovies(
  timeWindow: "day" | "week" = "day",
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovieSummary>>(
    `/trending/movie/${timeWindow}`,
    { params: { page, language: "en-US" } }
  );
  return data;
}

export async function getPopularMovies(
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovieSummary>>(
    "/movie/popular",
    { params: { page, language: "en-US" } }
  );
  return data;
}

export async function getTopRatedMovies(
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovieSummary>>(
    "/movie/top_rated",
    { params: { page, language: "en-US" } }
  );
  return data;
}

export async function getNowPlayingMovies(
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovieSummary>>(
    "/movie/now_playing",
    { params: { page, language: "en-US" } }
  );
  return data;
}

export async function getUpcomingMovies(
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovieSummary>>(
    "/movie/upcoming",
    { params: { page, language: "en-US" } }
  );
  return data;
}

export async function getPopularTvShows(
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TvShowRaw>>(
    "/tv/popular",
    { params: { page, language: "en-US" } }
  );

  return {
    ...data,
    results: data.results.map(mapTvShowToSummary),
  };
}

export async function getMovieGenres(): Promise<TmdbGenre[]> {
  "use cache";
  cacheLife("days");

  const { data } = await tmdbClient.get<{ genres: TmdbGenre[] }>(
    "/genre/movie/list",
    { params: { language: "en-US" } }
  );
  return data.genres;
}

export async function getTvGenres(): Promise<TmdbGenre[]> {
  "use cache";
  cacheLife("days");

  const { data } = await tmdbClient.get<{ genres: TmdbGenre[] }>(
    "/genre/tv/list",
    { params: { language: "en-US" } }
  );
  return data.genres;
}

export async function searchMovies(
  query: string,
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("minutes");

  const trimmed = query.trim();
  if (!trimmed) {
    return getPopularMovies(page);
  }

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovieSummary>>(
    "/search/movie",
    {
      params: {
        query: trimmed,
        page,
        include_adult: false,
        language: "en-US",
      },
    }
  );
  return data;
}

export async function searchTvShows(
  query: string,
  page = 1
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("minutes");

  const trimmed = query.trim();
  if (!trimmed) {
    return getPopularTvShows(page);
  }

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TvShowRaw>>(
    "/search/tv",
    {
      params: {
        query: trimmed,
        page,
        include_adult: false,
        language: "en-US",
      },
    }
  );
  return {
    ...data,
    results: data.results.map(mapTvShowToSummary),
  };
}

function filterSearchResults(
  items: TmdbMovieSummary[],
  filters: DiscoverMoviesFilters
): TmdbMovieSummary[] {
  return items.filter((item) => {
    if (filters.genre && !item.genre_ids?.includes(Number(filters.genre))) {
      return false;
    }
    const year = item.release_date ? Number(item.release_date.slice(0, 4)) : 0;
    if (filters.yearMin && year && year < filters.yearMin) return false;
    if (filters.yearMax && year && year > filters.yearMax) return false;
    if (filters.ratingMin && item.vote_average < filters.ratingMin) return false;
    if (filters.language && item.original_language !== filters.language) {
      return false;
    }
    return true;
  });
}

function buildDiscoverParams(
  filters: DiscoverMoviesFilters,
  media: "movie" | "tv"
): Record<string, string | number | boolean> {
  const page = Math.max(1, Math.min(filters.page ?? 1, 500));
  let sortBy = filters.sortBy || "popularity.desc";
  if (media === "tv") {
    if (sortBy === "primary_release_date.desc") sortBy = "first_air_date.desc";
    if (sortBy === "original_title.asc") sortBy = "name.asc";
  }

  const params: Record<string, string | number | boolean> = {
    page,
    include_adult: false,
    language: "en-US",
    sort_by: sortBy,
  };

  if (filters.genre) {
    params.with_genres = filters.genre;
  }
  const dateField =
    media === "tv" ? "first_air_date" : "primary_release_date";
  if (filters.yearMin) {
    params[`${dateField}.gte`] = `${filters.yearMin}-01-01`;
  }
  if (filters.yearMax) {
    params[`${dateField}.lte`] = `${filters.yearMax}-12-31`;
  }
  if (filters.ratingMin && filters.ratingMin > 0) {
    params["vote_average.gte"] = filters.ratingMin;
    params["vote_count.gte"] = 50;
  } else if (sortBy === "vote_average.desc") {
    params["vote_count.gte"] = 200;
  }
  if (filters.language) {
    params.with_original_language = filters.language;
  }

  return params;
}

export async function discoverMovies(
  filters: DiscoverMoviesFilters
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("minutes");

  const page = Math.max(1, Math.min(filters.page ?? 1, 500));

  if (filters.query && filters.query.trim().length > 0) {
    const searchRes = await searchMovies(filters.query, page);
    return {
      ...searchRes,
      results: filterSearchResults(searchRes.results, filters),
    };
  }

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TmdbMovieSummary>>(
    "/discover/movie",
    { params: buildDiscoverParams(filters, "movie") }
  );
  return data;
}

export async function discoverTvShows(
  filters: DiscoverMoviesFilters
): Promise<TmdbPaginatedResponse<TmdbMovieSummary>> {
  "use cache";
  cacheLife("minutes");

  const page = Math.max(1, Math.min(filters.page ?? 1, 500));

  if (filters.query && filters.query.trim().length > 0) {
    const searchRes = await searchTvShows(filters.query, page);
    return {
      ...searchRes,
      results: filterSearchResults(searchRes.results, filters),
    };
  }

  const { data } = await tmdbClient.get<TmdbPaginatedResponse<TvShowRaw>>(
    "/discover/tv",
    { params: buildDiscoverParams(filters, "tv") }
  );
  return {
    ...data,
    results: data.results.map(mapTvShowToSummary),
  };
}

export async function getMovieDetails(id: number): Promise<TmdbMovieDetails> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<TmdbMovieDetails>(`/movie/${id}`, {
    params: {
      language: "en-US",
      include_image_language: "en,null",
      append_to_response:
        "credits,videos,reviews,recommendations,similar,images,watch/providers,keywords,release_dates,external_ids",
    },
  });

  const usRelease = data.release_dates?.results.find(
    (entry) => entry.iso_3166_1 === "US"
  );
  const fallbackRelease = data.release_dates?.results.find((entry) =>
    entry.release_dates.some((r) => Boolean(r.certification))
  );
  const certEntry = (usRelease ?? fallbackRelease)?.release_dates.find((r) =>
    Boolean(r.certification)
  );

  return {
    ...data,
    certification: certEntry?.certification ?? null,
  };
}

export async function getTvDetails(id: number): Promise<TmdbMovieDetails> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<
    Omit<TmdbMovieDetails, "title" | "release_date" | "runtime"> & {
      name: string;
      original_name?: string;
      first_air_date: string;
      episode_run_time?: number[];
      content_ratings?: {
        results: Array<{ iso_3166_1: string; rating: string }>;
      };
      recommendations?: TmdbPaginatedResponse<TvShowRaw>;
      similar?: TmdbPaginatedResponse<TvShowRaw>;
    }
  >(`/tv/${id}`, {
    params: {
      language: "en-US",
      include_image_language: "en,null",
      append_to_response:
        "credits,videos,reviews,recommendations,similar,images,watch/providers,keywords,content_ratings,external_ids",
    },
  });

  const usRating = data.content_ratings?.results.find(
    (r) => r.iso_3166_1 === "US"
  );
  const cert =
    usRating?.rating ??
    data.content_ratings?.results.find((r) => Boolean(r.rating))?.rating ??
    null;

  return {
    ...data,
    title: data.name,
    original_title: data.original_name,
    release_date: data.first_air_date ?? "",
    runtime: data.episode_run_time?.[0] ?? null,
    budget: 0,
    revenue: 0,
    imdb_id: data.external_ids?.imdb_id ?? null,
    certification: cert,
    media_type: "tv",
    recommendations: data.recommendations
      ? {
          ...data.recommendations,
          results: data.recommendations.results.map(mapTvShowToSummary),
        }
      : undefined,
    similar: data.similar
      ? {
          ...data.similar,
          results: data.similar.results.map(mapTvShowToSummary),
        }
      : undefined,
  };
}

export async function getCollectionDetails(
  collectionId: number
): Promise<TmdbCollectionDetails> {
  "use cache";
  cacheLife("days");

  const { data } = await tmdbClient.get<TmdbCollectionDetails>(
    `/collection/${collectionId}`,
    { params: { language: "en-US" } }
  );

  return {
    ...data,
    parts: [...data.parts].sort((a, b) =>
      (a.release_date || "9999").localeCompare(b.release_date || "9999")
    ),
  };
}

export async function getPopularPeople(
  page = 1
): Promise<TmdbPaginatedResponse<TmdbPersonSummary>> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<
    TmdbPaginatedResponse<TmdbPersonSummary>
  >("/person/popular", {
    params: { page, language: "en-US" },
  });
  return data;
}

export async function searchPeople(
  query: string,
  page = 1
): Promise<TmdbPaginatedResponse<TmdbPersonSummary>> {
  "use cache";
  cacheLife("minutes");

  const trimmed = query.trim();
  if (!trimmed) {
    return getPopularPeople(page);
  }

  const { data } = await tmdbClient.get<
    TmdbPaginatedResponse<TmdbPersonSummary>
  >("/search/person", {
    params: {
      query: trimmed,
      page,
      include_adult: false,
      language: "en-US",
    },
  });
  return data;
}

export async function getPersonDetails(id: number): Promise<TmdbPersonDetails> {
  "use cache";
  cacheLife("hours");

  const { data } = await tmdbClient.get<
    Omit<TmdbPersonDetails, "tv_credits"> & {
      tv_credits?: {
        cast: TvShowRaw[];
        crew: TvShowRaw[];
      };
    }
  >(`/person/${id}`, {
    params: {
      language: "en-US",
      append_to_response: "movie_credits,tv_credits,images,external_ids",
    },
  });

  const deduplicateById = (items: TmdbMovieSummary[]) => {
    const seen = new Set<number>();
    return items.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });
  };

  return {
    ...data,
    movie_credits: data.movie_credits
      ? {
          cast: deduplicateById(
            [...data.movie_credits.cast].sort(
              (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0)
            )
          ),
          crew: deduplicateById(
            [...data.movie_credits.crew].sort(
              (a, b) => (b.popularity ?? 0) - (a.popularity ?? 0)
            )
          ),
        }
      : undefined,
    tv_credits: data.tv_credits
      ? {
          cast: deduplicateById(
            data.tv_credits.cast
              .map(mapTvShowToSummary)
              .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
          ),
          crew: deduplicateById(
            data.tv_credits.crew
              .map(mapTvShowToSummary)
              .sort((a, b) => (b.popularity ?? 0) - (a.popularity ?? 0))
          ),
        }
      : undefined,
  };
}
