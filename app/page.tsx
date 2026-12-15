import { Suspense } from "react";
import { HeroSearch } from "@/components/home/HeroSearch";
import { MovieCarousel } from "@/components/home/MovieCarousel";
import { GenreGrid } from "@/components/home/GenreGrid";
import { FloatingFilterButton } from "@/components/home/FloatingFilterButton";
import { HomePageSkeleton } from "@/components/ui/Skeletons";
import { getTmdbImageUrl } from "@/lib/tmdb-image";
import {
  getMovieGenres,
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMovies,
  getUpcomingMovies,
} from "@/services/tmdb.service";

async function HomeContent() {
  const [trending, nowPlaying, popular, upcoming, topRated, genres] =
    await Promise.all([
      getTrendingMovies("day", 1),
      getNowPlayingMovies(1),
      getPopularMovies(1),
      getUpcomingMovies(1),
      getTopRatedMovies(1),
      getMovieGenres(),
    ]);

  const heroMovie = trending.results[0];
  const heroBackdrop = getTmdbImageUrl(heroMovie?.backdrop_path, "original");

  return (
    <div className="pb-6">
      <HeroSearch
        backdropUrl={heroBackdrop}
        featuredTitle={heroMovie?.title}
      />

      <div className="mx-auto mt-8 max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        {/* Single row of 8 curated genres above Trending Now */}
        <GenreGrid genres={genres} limit={8} />

        {/* Full-width Movie Carousels */}
        <MovieCarousel
          title="Trending Now"
          viewAllHref="/movies?sortBy=popularity.desc"
          movies={trending.results.slice(0, 14)}
        />
        <MovieCarousel
          title="Now Playing in Theaters"
          viewAllHref="/movies?feed=now_playing"
          movies={nowPlaying.results.slice(0, 14)}
        />
        <MovieCarousel
          title="Popular This Week"
          viewAllHref="/movies"
          movies={popular.results.slice(0, 14)}
        />
        <MovieCarousel
          title="Upcoming Releases"
          viewAllHref="/movies?feed=upcoming"
          movies={upcoming.results.slice(0, 14)}
        />
        <MovieCarousel
          title="Top Rated"
          viewAllHref="/top-rated"
          movies={topRated.results.slice(0, 14)}
        />
      </div>

      <FloatingFilterButton genres={genres} />
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<HomePageSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}
