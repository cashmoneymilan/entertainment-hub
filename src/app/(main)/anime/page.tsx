"use client";

import { useTrendingAnime, usePopularAnime, useRecentEpisodes } from "@/hooks/use-anime";
import { MediaCard } from "@/components/ui/media-card";
import { ContentCarousel } from "@/components/ui/content-carousel";
import { Skeleton } from "@/components/ui/skeleton";

export default function AnimePage() {
  const { data: trending } = useTrendingAnime();
  const { data: popular } = usePopularAnime();
  const { data: recent } = useRecentEpisodes();

  const CarouselOrSkeleton = ({ title, data, href }: { title: string; data: typeof trending; href?: string }) =>
    data?.results && data.results.length > 0 ? (
      <ContentCarousel title={title} href={href}>
        {data.results.map((a) => (
          <MediaCard key={a.id} id={a.id} title={a.title} image={a.image} score={a.rating} type="anime" episodes={a.totalEpisodes} status={a.status} genres={a.genres} />
        ))}
      </ContentCarousel>
    ) : (
      <div>
        <h2 className="text-lg font-semibold mb-3">{title}</h2>
        <div className="flex gap-3">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="w-[180px] aspect-[3/4] rounded-lg shrink-0" />)}</div>
      </div>
    );

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold tracking-tight">Anime</h1>
      <CarouselOrSkeleton title="Trending" data={trending} href="/anime/search" />
      <CarouselOrSkeleton title="Popular" data={popular} />
      <CarouselOrSkeleton title="Recent Episodes" data={recent} />
    </div>
  );
}
