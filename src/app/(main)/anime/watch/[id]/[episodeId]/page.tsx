"use client";

import { use, useState } from "react";
import Link from "next/link";
import { useAnimeInfo } from "@/hooks/use-anime";
import { StreamPlayer } from "@/components/ui/stream-player";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getTitle } from "@/lib/constants";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

const CINETARO_BASE = "https://api.cinetaro.buzz/anime/anilist";

export default function AnimeWatchPage({
  params,
}: {
  params: Promise<{ id: string; episodeId: string }>;
}) {
  const { id, episodeId } = use(params);
  const epNum = Number(episodeId);
  const { data: info } = useAnimeInfo(id);
  const [isDub, setIsDub] = useState(false);

  const title = info ? getTitle(info.title) : "Loading...";
  const totalEps = info?.totalEpisodes || 0;
  const lang = isDub ? "dub" : "sub";

  const embedUrl = `${CINETARO_BASE}/${lang}/${id}/1/${epNum}`;

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm">
        <Button variant="ghost" size="icon" className="size-8" render={<Link href={`/anime/${id}`} />}>
          <ArrowLeft className="size-4" />
        </Button>
        <Link href={`/anime/${id}`} className="text-muted-foreground hover:text-foreground transition-colors">
          {title}
        </Link>
        <span className="text-muted-foreground">/</span>
        <span className="font-medium">Episode {epNum}</span>
      </div>

      {/* Player */}
      <StreamPlayer embedUrl={embedUrl} />

      {/* Controls */}
      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-sm font-semibold flex-1">
          {title} — Episode {epNum}
        </h2>

        {/* Sub/Dub toggle */}
        <div className="flex gap-1">
          <Badge
            variant={!isDub ? "default" : "secondary"}
            className="cursor-pointer text-xs"
            onClick={() => setIsDub(false)}
          >
            SUB
          </Badge>
          <Badge
            variant={isDub ? "default" : "secondary"}
            className="cursor-pointer text-xs"
            onClick={() => setIsDub(true)}
          >
            DUB
          </Badge>
        </div>

        {/* Prev / Next */}
        <div className="flex gap-1">
          {epNum > 1 && (
            <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/anime/watch/${id}/${epNum - 1}`} />}>
              <ChevronLeft className="size-3" /> Prev
            </Button>
          )}
          {epNum < totalEps && (
            <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/anime/watch/${id}/${epNum + 1}`} />}>
              Next <ChevronRight className="size-3" />
            </Button>
          )}
        </div>
      </div>

      {/* Episode grid */}
      {totalEps > 0 && (
        <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-1.5 max-h-64 overflow-y-auto">
          {Array.from({ length: totalEps }, (_, i) => i + 1).map((ep) => (
            <Link
              key={ep}
              href={`/anime/watch/${id}/${ep}`}
              className={`flex items-center justify-center p-2 rounded text-xs font-medium transition-all ${
                ep === epNum
                  ? "bg-primary text-primary-foreground"
                  : "border border-border/50 hover:border-primary/50 hover:bg-primary/10"
              }`}
            >
              {ep}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
