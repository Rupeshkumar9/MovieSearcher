export type MediaKind = "movie" | "tv";

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbMovieSummary {
  id: number;
  title: string;
  original_title?: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  genre_ids?: number[];
  original_language: string;
  adult?: boolean;
  media_type?: "movie" | "tv";
  character?: string;
  job?: string;
}

export interface TmdbPaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface TmdbCastMember {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
  order: number;
}

export interface TmdbCrewMember {
  id: number;
  name: string;
  job: string;
  department: string;
  profile_path: string | null;
}

export interface TmdbVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

export interface TmdbReview {
  id: string;
  author: string;
  author_details: {
    name: string;
    username: string;
    avatar_path: string | null;
    rating: number | null;
  };
  content: string;
  created_at: string;
  url: string;
}

export interface TmdbProductionCompany {
  id: number;
  name: string;
  logo_path: string | null;
  origin_country: string;
}

export interface TmdbProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface TmdbSpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface TmdbImageItem {
  aspect_ratio: number;
  height: number;
  width: number;
  file_path: string;
  vote_average: number;
}

export interface TmdbKeyword {
  id: number;
  name: string;
}

export interface TmdbReleaseDateEntry {
  certification: string;
  iso_639_1: string;
  release_date: string;
  type: number;
}

export interface TmdbReleaseDatesCountry {
  iso_3166_1: string;
  release_dates: TmdbReleaseDateEntry[];
}

export interface TmdbWatchProvider {
  provider_id: number;
  provider_name: string;
  logo_path: string | null;
  display_priority: number;
}

export interface TmdbWatchProvidersRegion {
  link?: string;
  flatrate?: TmdbWatchProvider[];
  rent?: TmdbWatchProvider[];
  buy?: TmdbWatchProvider[];
  ads?: TmdbWatchProvider[];
}

export interface TmdbExternalIds {
  imdb_id?: string | null;
  facebook_id?: string | null;
  instagram_id?: string | null;
  twitter_id?: string | null;
  tiktok_id?: string | null;
}

export interface TmdbCollectionSummary {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
}

export interface TmdbCollectionDetails extends TmdbCollectionSummary {
  overview: string;
  parts: TmdbMovieSummary[];
}

export interface TmdbMovieDetails extends TmdbMovieSummary {
  genres: TmdbGenre[];
  runtime: number | null;
  tagline: string | null;
  status: string;
  budget: number;
  revenue: number;
  homepage: string | null;
  imdb_id: string | null;
  belongs_to_collection?: TmdbCollectionSummary | null;
  production_companies: TmdbProductionCompany[];
  production_countries?: TmdbProductionCountry[];
  spoken_languages: TmdbSpokenLanguage[];
  credits?: {
    cast: TmdbCastMember[];
    crew: TmdbCrewMember[];
  };
  videos?: {
    results: TmdbVideo[];
  };
  images?: {
    backdrops: TmdbImageItem[];
    posters: TmdbImageItem[];
    logos?: TmdbImageItem[];
  };
  keywords?: {
    keywords?: TmdbKeyword[];
    results?: TmdbKeyword[];
  };
  release_dates?: {
    results: TmdbReleaseDatesCountry[];
  };
  "watch/providers"?: {
    results: Record<string, TmdbWatchProvidersRegion>;
  };
  external_ids?: TmdbExternalIds;
  certification?: string | null;
  reviews?: TmdbPaginatedResponse<TmdbReview>;
  recommendations?: TmdbPaginatedResponse<TmdbMovieSummary>;
  similar?: TmdbPaginatedResponse<TmdbMovieSummary>;
}

export interface TmdbPersonSummary {
  id: number;
  name: string;
  original_name?: string;
  known_for_department: string;
  profile_path: string | null;
  popularity: number;
  known_for?: Array<
    Partial<TmdbMovieSummary> & {
      id: number;
      name?: string;
      title?: string;
      media_type?: "movie" | "tv";
    }
  >;
}

export interface TmdbPersonDetails {
  id: number;
  name: string;
  biography: string;
  birthday: string | null;
  deathday: string | null;
  place_of_birth: string | null;
  known_for_department: string;
  also_known_as: string[];
  popularity: number;
  profile_path: string | null;
  homepage: string | null;
  imdb_id: string | null;
  movie_credits?: {
    cast: TmdbMovieSummary[];
    crew: TmdbMovieSummary[];
  };
  tv_credits?: {
    cast: TmdbMovieSummary[];
    crew: TmdbMovieSummary[];
  };
  images?: {
    profiles: TmdbImageItem[];
  };
  external_ids?: TmdbExternalIds;
}

export interface DiscoverMoviesFilters {
  query?: string;
  genre?: string;
  yearMin?: number;
  yearMax?: number;
  ratingMin?: number;
  language?: string;
  sortBy?: string;
  page?: number;
}
