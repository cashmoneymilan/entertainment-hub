"use client";

import { usePopularManga } from "@/hooks/use-manga";
import { MediaCard } from "@/components/ui/media-card";
import { ContentCarousel } from "@/components/ui/content-carousel";
import { Skeleton } from "@/components/ui/skeleton";

export default function MangaPage() {
  const { data: popular } = usePopularManga();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold tracking-tight">Manga</h1>

      {popular?.results && popular.results.length > 0 ? (
        <ContentCarousel title="Popular Manga" href="/manga/search">
          {popular.results.map((m) => (
            <MediaCard key={m.id} id={m.id} title={m.title} image={m.image} type="manga" />
          ))}
        </ContentCarousel>
      ) : (
        <div>
          <h2 className="text-lg font-semibold mb-3">Popular Manga</h2>
          <div className="flex gap-3">{Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} className="w-[180px] aspect-[3/4] rounded-lg shrink-0" />)}</div>
        </div>
      )}
    </div>
  );
}
