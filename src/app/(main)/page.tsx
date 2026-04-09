"use client";

import { useMemo } from "react";
import { useLiveMatches, useTodayMatches } from "@/hooks/use-sports";
import { useTrendingAnime } from "@/hooks/use-anime";
import { useTrendingMovies, useTrendingTV } from "@/hooks/use-movies";
import { usePopularManga } from "@/hooks/use-manga";
import { MatchCard } from "@/components/ui/match-card";
import { MediaCard } from "@/components/ui/media-card";
import { MovieCard } from "@/components/ui/movie-card";
import { HeroSection } from "@/components/ui/hero-section";
import { ContentCarousel } from "@/components/ui/content-carousel";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { tmdbImage, getTitle } from "@/lib/constants";

export default function HomePage() {
  const { data: liveMatches } = useLiveMatches();
  const { data: todayMatches } = useTodayMatches();
  const { data: trendingAnime } = useTrendingAnime();
  const { data: trendingMovies } = useTrendingMovies();
  const { data: trendingTV } = useTrendingTV();
  const { data: popularManga } = usePopularManga();

  const heroItems = useMemo(() => {
    const items: Array<{
      id: string | number;
      title: string;
      description?: string;
      backdropUrl: string;
      href: string;
      playHref?: string;
      badges?: string[];
      rating?: number;
      type: "movie" | "tv" | "anime";
    }> = [];

    if (trendingMovies?.results) {
      for (const m of trendingMovies.results.slice(0, 3)) {
        if (m.backdrop_path) {
          items.push({
            id: m.id,
            title: m.title,
            description: m.overview,
            backdropUrl: tmdbImage(m.backdrop_path, "w1280"),
            href: `/movies/${m.id}`,
            playHref: `/movies/${m.id}`,
            rating: m.vote_average,
            type: "movie",
          });
        }
      }
    }

    if (trendingAnime?.results) {
      for (const a of trendingAnime.results.slice(0, 2)) {
        if (a.image) {
          const cover = (a as unknown as Record<string, unknown>).cover as string | undefined;
          items.push({
            id: a.id,
            title: getTitle(a.title),
            description: a.description?.replace(/<[^>]*>/g, "").slice(0, 200),
            backdropUrl: cover || a.image,
            href: `/anime/${a.id}`,
            playHref: `/anime/watch/${a.id}/1`,
            rating: a.rating,
            type: "anime",
          });
        }
      }
    }

    return items;
  }, [trendingMovies, trendingAnime]);

  return (
    <div className="space-y-8 -mt-2">
      {/* Hero */}
      {heroItems.length > 0 ? (
        <HeroSection items={heroItems} />
      ) : (
        <Skeleton className="w-full h-[50vh] rounded-xl" />
      )}

      {/* Live Now */}
      {liveMatches && liveMatches.length > 0 && (
        <ContentCarousel title={`Live Now (${liveMatches.length})`} href="/sports">
          {liveMatches.slice(0, 10).map((m) => (
            <div key={m.id} className="shrink-0 w-[300px] md:w-[340px]">
              <MatchCard match={m} />
            </div>
          ))}
        </ContentCarousel>
      )}

      {/* Trending Anime */}
      {trendingAnime?.results && trendingAnime.results.length > 0 && (
        <ContentCarousel title="Trending Anime" href="/anime">
          {trendingAnime.results.map((a) => (
            <MediaCard
              key={a.id}
              id={a.id}
              title={a.title}
              image={a.image}
              score={a.rating}
              type="anime"
              episodes={a.totalEpisodes}
              status={a.status}
              genres={a.genres}
            />
          ))}
        </ContentCarousel>
      )}

      {/* Trending Movies */}
      {trendingMovies?.results && trendingMovies.results.length > 0 && (
        <ContentCarousel title="Trending Movies" href="/movies">
          {trendingMovies.results.map((m) => (
            <MovieCard
              key={m.id}
              id={m.id}
              title={m.title}
              posterPath={m.poster_path}
              year={m.release_date}
              rating={m.vote_average}
              type="movie"
              overview={m.overview}
            />
          ))}
        </ContentCarousel>
      )}

      {/* Trending TV */}
      {trendingTV?.results && trendingTV.results.length > 0 && (
        <ContentCarousel title="Trending TV Shows" href="/tv">
          {trendingTV.results.map((s) => (
            <MovieCard
              key={s.id}
              id={s.id}
              title={s.name}
              posterPath={s.poster_path}
              year={s.first_air_date}
              rating={s.vote_average}
              type="tv"
              overview={s.overview}
            />
          ))}
        </ContentCarousel>
      )}

      {/* Popular Manga */}
      {popularManga?.results && popularManga.results.length > 0 && (
        <ContentCarousel title="Popular Manga" href="/manga">
          {popularManga.results.map((m) => (
            <MediaCard
              key={m.id}
              id={m.id}
              title={m.title}
              image={m.image}
              type="manga"
            />
          ))}
        </ContentCarousel>
      )}

      {/* Today's Matches */}
      {todayMatches && todayMatches.length > 0 && (
        <ContentCarousel title="Today's Matches" href="/sports">
          {todayMatches.slice(0, 10).map((m) => (
            <div key={m.id} className="shrink-0 w-[300px] md:w-[340px]">
              <MatchCard match={m} />
            </div>
          ))}
        </ContentCarousel>
      )}
    </div>
  );
}
