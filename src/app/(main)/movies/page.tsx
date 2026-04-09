"use client";

import { useTrendingMovies, usePopularMovies } from "@/hooks/use-movies";
import { MovieCard } from "@/components/ui/movie-card";
import { ContentCarousel } from "@/components/ui/content-carousel";
import { Skeleton } from "@/components/ui/skeleton";

export default function MoviesPage() {
  const { data: trending } = useTrendingMovies();
  const { data: popular } = usePopularMovies();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold tracking-tight">Movies</h1>

      {trending?.results ? (
        <ContentCarousel title="Trending This Week" href="/movies/search">
          {trending.results.map((m) => (
            <MovieCard key={m.id} id={m.id} title={m.title} posterPath={m.poster_path} year={m.release_date} rating={m.vote_average} type="movie" overview={m.overview} />
          ))}
        </ContentCarousel>
      ) : (
        <div className="flex gap-3">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="w-[180px] aspect-[2/3] rounded-lg shrink-0" />)}</div>
      )}

      {popular?.results ? (
        <ContentCarousel title="Popular">
          {popular.results.map((m) => (
            <MovieCard key={m.id} id={m.id} title={m.title} posterPath={m.poster_path} year={m.release_date} rating={m.vote_average} type="movie" overview={m.overview} />
          ))}
        </ContentCarousel>
      ) : (
        <div className="flex gap-3">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="w-[180px] aspect-[2/3] rounded-lg shrink-0" />)}</div>
      )}
    </div>
  );
}
