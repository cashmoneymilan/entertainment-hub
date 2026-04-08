"use client";

import { usePopularManga } from "@/hooks/use-manga";
import { MediaCard } from "@/components/ui/media-card";
import { SectionHeader } from "@/components/ui/section-header";
import { ContentGrid } from "@/components/ui/content-grid";
import { Skeleton } from "@/components/ui/skeleton";

export default function MangaPage() {
  const { data: popular } = usePopularManga();

  return (
    <div className="space-y-8">
      <h1 className="text-xl font-bold tracking-tight">Manga</h1>
      <section>
        <SectionHeader title="Popular Manga" href="/manga/search" />
        {popular?.results ? (
          <ContentGrid>
            {popular.results.slice(0, 20).map((m) => (
              <MediaCard key={m.id} id={m.id} title={m.title} image={m.image} type="manga" />
            ))}
          </ContentGrid>
        ) : (
          <ContentGrid>{Array.from({ length: 10 }).map((_, i) => <Skeleton key={i} className="aspect-[3/4] rounded-lg" />)}</ContentGrid>
        )}
      </section>
    </div>
  );
}
