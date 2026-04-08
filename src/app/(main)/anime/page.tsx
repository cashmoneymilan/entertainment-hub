"use client";

import { useTrendingAnime, usePopularAnime, useRecentEpisodes } from "@/hooks/use-anime";
import { MediaCard } from "@/components/ui/media-card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContentGrid } from "@/components/ui/content-grid";
import { Skeleton } from "@/components/ui/skeleton";

export default function AnimePage() {
  const { data: trending } = useTrendingAnime();
  const { data: popular } = usePopularAnime();
  const { data: recent } = useRecentEpisodes();

  const Section = ({ title, data, href }: { title: string; data: typeof trending; href?: string }) => (
    <section>
      <SectionHeader title={title} href={href} />
      {data?.results ? (
        <ContentGrid>
          {data.results.slice(0, 20).map((a) => (
            <MediaCard key={a.id} id={a.id} title={a.title} image={a.image} score={a.rating} type="anime" episodes={a.totalEpisodes} status={a.status} />
          ))}
        </ContentGrid>
      ) : (
        <ContentGrid>{Array.from({ length: 10 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4] rounded-lg" />)}</ContentGrid>
      )}
    </section>
  );

  return (
    <div className="space-y-8">
      <h1 className="text-xl font-bold tracking-tight">Anime</h1>
      <Section title="Trending" data={trending} href="/anime/search" />
      <Section title="Popular" data={popular} />
      <Section title="Recent Episodes" data={recent} />
    </div>
  );
}
