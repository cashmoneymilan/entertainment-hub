"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAnimeInfo, useEpisodes } from "@/hooks/use-anime";
import { getTitle } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScoreBadge } from "@/components/ui/score-badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Download } from "lucide-react";

export default function AnimeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: info, isLoading } = useAnimeInfo(id);
  const { data: episodeData } = useEpisodes(id);

  if (isLoading) return <div className="space-y-4"><Skeleton className="w-full aspect-video rounded-lg" /><Skeleton className="h-8 w-64" /></div>;
  if (!info) return <p className="text-muted-foreground">Anime not found</p>;

  const title = getTitle(info.title);
  const episodes = episodeData?.episodes || info.episodes || [];

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Banner */}
      {info.cover && (
        <div className="relative h-48 md:h-64 rounded-lg overflow-hidden">
          <Image src={info.cover} alt={title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        </div>
      )}

      {/* Info */}
      <div className="flex gap-4">
        {info.image && (
          <div className="w-28 shrink-0 -mt-16 relative z-10">
            <Image src={info.image} alt={title} width={112} height={160} className="rounded-lg border-2 border-background" />
          </div>
        )}
        <div className="space-y-2 flex-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold">{title}</h1>
            <ScoreBadge score={info.rating} />
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {info.type && <span>{info.type}</span>}
            {info.totalEpisodes && <span>{info.totalEpisodes} episodes</span>}
            {info.status && <span>{info.status}</span>}
            {info.season && info.releaseDate && <span>{info.season} {info.releaseDate}</span>}
          </div>
          <div className="flex flex-wrap gap-1">
            {info.genres?.map((g) => <Badge key={g} variant="secondary" className="text-[10px]">{g}</Badge>)}
          </div>
          {info.description && (
            <p className="text-xs text-muted-foreground leading-relaxed" dangerouslySetInnerHTML={{ __html: info.description }} />
          )}
        </div>
      </div>

      {/* Trailer */}
      {info.trailer?.id && info.trailer.site === "youtube" && (
        <section>
          <h2 className="text-sm font-semibold mb-2">Trailer</h2>
          <div className="aspect-video max-w-2xl rounded-lg overflow-hidden">
            <iframe src={`https://www.youtube.com/embed/${info.trailer.id}`} width="100%" height="100%" allowFullScreen className="rounded-lg" />
          </div>
        </section>
      )}

      {/* Characters */}
      {info.characters && info.characters.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-2">Characters</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {info.characters.slice(0, 12).map((c, i) => (
              <div key={i} className="shrink-0 w-14 text-center">
                {c.image && <Image src={c.image} alt={c.name.full || ""} width={56} height={56} className="size-14 rounded-full object-cover" />}
                <p className="text-[10px] mt-1 truncate">{c.name.full}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Episodes */}
      {episodes.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold">Episodes ({episodes.length})</h2>
            <Button variant="outline" size="sm" className="text-xs gap-1">
              <Download className="size-3" /> Download All
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {episodes.map((ep) => (
              <Link
                key={ep.id}
                href={`/anime/watch/${id}/${ep.id}`}
                className="flex items-center gap-2 p-2 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
              >
                <div className="size-8 rounded bg-primary/10 flex items-center justify-center shrink-0">
                  <Play className="size-3 text-primary" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium truncate">Episode {ep.number}{ep.title ? ` — ${ep.title}` : ""}</p>
                  {ep.isFiller && <Badge variant="secondary" className="text-[8px]">Filler</Badge>}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
