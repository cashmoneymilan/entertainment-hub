"use client";

import { useLiveMatches, useTodayMatches } from "@/hooks/use-sports";
import { useTrendingAnime } from "@/hooks/use-anime";
import { useTrendingMovies } from "@/hooks/use-movies";
import { usePopularManga } from "@/hooks/use-manga";
import { MatchCard } from "@/components/ui/match-card";
import { MediaCard } from "@/components/ui/media-card";
import { MovieCard } from "@/components/ui/movie-card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContentGrid } from "@/components/ui/content-grid";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { getTitle } from "@/lib/constants";

export default function HomePage() {
  const { data: liveMatches } = useLiveMatches();
  const { data: todayMatches } = useTodayMatches();
  const { data: trendingAnime } = useTrendingAnime();
  const { data: trendingMovies } = useTrendingMovies();
  const { data: popularManga } = usePopularManga();

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="rounded-xl bg-gradient-to-br from-primary/20 via-background to-background border border-border/50 p-6 md:p-8">
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">
          Entertainment Hub
        </h1>
        <p className="text-sm text-muted-foreground max-w-lg">
          Stream live sports, watch anime, read manga, discover movies & TV shows — all in one place.
        </p>
      </div>

      {/* Live Now */}
      {liveMatches && liveMatches.length > 0 && (
        <section>
          <SectionHeader title="Live Now" href="/sports" />
          <ScrollArea className="w-full">
            <div className="flex gap-3 pb-2">
              {liveMatches.slice(0, 8).map((m) => (
                <div key={m.id} className="w-72 shrink-0">
                  <MatchCard match={m} />
                </div>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </section>
      )}

      {/* Trending Anime */}
      <section>
        <SectionHeader title="Trending Anime" href="/anime" />
        {trendingAnime?.results ? (
          <ContentGrid>
            {trendingAnime.results.slice(0, 10).map((a) => (
              <MediaCard
                key={a.id}
                id={a.id}
                title={a.title}
                image={a.image}
                score={a.rating}
                type="anime"
                episodes={a.totalEpisodes}
                status={a.status}
              />
            ))}
          </ContentGrid>
        ) : (
          <ContentGrid>
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[3/4] rounded-lg" />
            ))}
          </ContentGrid>
        )}
      </section>

      {/* Trending Movies */}
      <section>
        <SectionHeader title="Trending Movies" href="/movies" />
        {trendingMovies?.results ? (
          <ContentGrid>
            {trendingMovies.results.slice(0, 10).map((m) => (
              <MovieCard
                key={m.id}
                id={m.id}
                title={m.title}
                posterPath={m.poster_path}
                year={m.release_date}
                rating={m.vote_average}
                type="movie"
              />
            ))}
          </ContentGrid>
        ) : (
          <ContentGrid>
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="aspect-[2/3] rounded-lg" />
            ))}
          </ContentGrid>
        )}
      </section>

      {/* Popular Manga */}
      {popularManga?.results && popularManga.results.length > 0 && (
        <section>
          <SectionHeader title="Popular Manga" href="/manga" />
          <ContentGrid>
            {popularManga.results.slice(0, 10).map((m) => (
              <MediaCard
                key={m.id}
                id={m.id}
                title={m.title}
                image={m.image}
                type="manga"
              />
            ))}
          </ContentGrid>
        </section>
      )}

      {/* Today's Matches */}
      {todayMatches && todayMatches.length > 0 && (
        <section>
          <SectionHeader title="Today's Matches" href="/sports" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {todayMatches.slice(0, 6).map((m) => (
              <MatchCard key={m.id} match={m} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
