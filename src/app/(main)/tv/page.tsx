"use client";

import { useTrendingTV, usePopularTV } from "@/hooks/use-movies";
import { MovieCard } from "@/components/ui/movie-card";
import { ContentCarousel } from "@/components/ui/content-carousel";
import { Skeleton } from "@/components/ui/skeleton";

export default function TVPage() {
  const { data: trending } = useTrendingTV();
  const { data: popular } = usePopularTV();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold tracking-tight">TV Shows</h1>

      {trending?.results ? (
        <ContentCarousel title="Trending This Week" href="/tv/search">
          {trending.results.map((s) => (
            <MovieCard key={s.id} id={s.id} title={s.name} posterPath={s.poster_path} year={s.first_air_date} rating={s.vote_average} type="tv" overview={s.overview} />
          ))}
        </ContentCarousel>
      ) : (
        <div className="flex gap-3">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="w-[180px] aspect-[2/3] rounded-lg shrink-0" />)}</div>
      )}

      {popular?.results ? (
        <ContentCarousel title="Popular">
          {popular.results.map((s) => (
            <MovieCard key={s.id} id={s.id} title={s.name} posterPath={s.poster_path} year={s.first_air_date} rating={s.vote_average} type="tv" overview={s.overview} />
          ))}
        </ContentCarousel>
      ) : (
        <div className="flex gap-3">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="w-[180px] aspect-[2/3] rounded-lg shrink-0" />)}</div>
      )}
    </div>
  );
}
