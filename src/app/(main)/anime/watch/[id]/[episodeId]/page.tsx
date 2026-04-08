"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useAnimeInfo, useEpisodes, useStreamingSources } from "@/hooks/use-anime";
import { VideoPlayer } from "@/components/ui/video-player";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { getTitle } from "@/lib/constants";
import { Play, Download, ChevronLeft, ChevronRight } from "lucide-react";

export default function AnimeWatchPage({
  params,
}: {
  params: Promise<{ id: string; episodeId: string }>;
}) {
  const { id, episodeId } = use(params);
  const { data: info } = useAnimeInfo(id);
  const { data: episodeData } = useEpisodes(id);
  const { data: streaming, isLoading } = useStreamingSources(episodeId);
  const [qualityIdx, setQualityIdx] = useState(0);

  const episodes = episodeData?.episodes || info?.episodes || [];
  const currentIdx = episodes.findIndex((e) => e.id === episodeId);
  const prevEp = currentIdx > 0 ? episodes[currentIdx - 1] : null;
  const nextEp = currentIdx < episodes.length - 1 ? episodes[currentIdx + 1] : null;

  const source = streaming?.sources?.[qualityIdx] || streaming?.sources?.[0];

  return (
    <div className="space-y-4 max-w-5xl">
      <div className="flex items-center gap-2 text-sm">
        <Link href={`/anime/${id}`} className="text-muted-foreground hover:text-foreground">
          {info ? getTitle(info.title) : "Anime"}
        </Link>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium">Episode {episodes[currentIdx]?.number || "?"}</span>
      </div>

      {/* Player */}
      {isLoading ? (
        <Skeleton className="w-full aspect-video rounded-lg" />
      ) : source ? (
        <VideoPlayer src={source.url} isM3U8={source.isM3U8} className="rounded-lg" />
      ) : (
        <div className="w-full aspect-video rounded-lg bg-muted flex items-center justify-center text-sm text-muted-foreground">
          No streaming source available
        </div>
      )}

      {/* Controls */}
      <div className="flex items-center gap-2 flex-wrap">
        {streaming?.sources && streaming.sources.length > 1 && (
          <Select value={String(qualityIdx)} onValueChange={(v) => setQualityIdx(Number(v))}>
            <SelectTrigger className="w-36"><SelectValue placeholder="Quality" /></SelectTrigger>
            <SelectContent>
              {streaming.sources.map((s, i) => (
                <SelectItem key={i} value={String(i)}>{s.quality || `Source ${i + 1}`}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Button variant="outline" size="sm" className="text-xs gap-1">
          <Download className="size-3" /> Download
        </Button>

        <div className="flex gap-1 ml-auto">
          {prevEp && (
            <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/anime/watch/${id}/${prevEp.id}`} />}>
              <ChevronLeft className="size-3" /> Prev
            </Button>
          )}
          {nextEp && (
            <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/anime/watch/${id}/${nextEp.id}`} />}>
              Next <ChevronRight className="size-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Episode list sidebar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 max-h-96 overflow-y-auto">
        {episodes.map((ep) => (
          <Link
            key={ep.id}
            href={`/anime/watch/${id}/${ep.id}`}
            className={`flex items-center gap-2 p-1.5 rounded text-xs transition-colors ${
              ep.id === episodeId ? "bg-primary/10 border border-primary/30" : "hover:bg-muted"
            }`}
          >
            <Play className="size-3 shrink-0" />
            <span className="truncate">Ep {ep.number}{ep.title ? `: ${ep.title}` : ""}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
