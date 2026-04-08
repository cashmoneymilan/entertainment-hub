"use client";

import { useTrendingMovies, usePopularMovies } from "@/hooks/use-movies";
import { MovieCard } from "@/components/ui/movie-card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContentGrid } from "@/components/ui/content-grid";
import { Skeleton } from "@/components/ui/skeleton";

export default function MoviesPage() {
  const { data: trending } = useTrendingMovies();
  const { data: popular } = usePopularMovies();

  return (
    <div className="space-y-8">
      <h1 className="text-xl font-bold tracking-tight">Movies</h1>

      <section>
        <SectionHeader title="Trending This Week" href="/movies/search" />
        {trending?.results ? (
          <ContentGrid>
            {trending.results.slice(0, 20).map((m) => (
              <MovieCard key={m.id} id={m.id} title={m.title} posterPath={m.poster_path} year={m.release_date} rating={m.vote_average} type="movie" />
            ))}
          </ContentGrid>
        ) : (
          <ContentGrid>{Array.from({ length: 10 }).map((_, i) => <Skeleton key={i} className="aspect-[2/3] rounded-lg" />)}</ContentGrid>
        )}
      </section>

      <section>
        <SectionHeader title="Popular" />
        {popular?.results ? (
          <ContentGrid>
            {popular.results.slice(0, 20).map((m) => (
              <MovieCard key={m.id} id={m.id} title={m.title} posterPath={m.poster_path} year={m.release_date} rating={m.vote_average} type="movie" />
            ))}
          </ContentGrid>
        ) : (
          <ContentGrid>{Array.from({ length: 10 }).map((_, i) => <Skeleton key={i} className="aspect-[2/3] rounded-lg" />)}</ContentGrid>
        )}
      </section>
    </div>
  );
}
