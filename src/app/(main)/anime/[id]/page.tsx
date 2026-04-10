"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAnimeInfo } from "@/hooks/use-anime";
import { getTitle } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Download } from "lucide-react";

export default function AnimeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: info, isLoading } = useAnimeInfo(id);
  const [showAllEpisodes, setShowAllEpisodes] = useState(false);

  if (isLoading) return <div className="space-y-4"><Skeleton className="w-full aspect-video rounded-lg" /><Skeleton className="h-8 w-64" /></div>;
  if (!info) return <p className="text-muted-foreground">Anime not found</p>;

  const title = getTitle(info.title);
  const totalEps = info.totalEpisodes || 0;
  const episodes = Array.from({ length: totalEps }, (_, i) => i + 1);
  const displayEpisodes = showAllEpisodes ? episodes : episodes.slice(0, 24);
  const score = info.rating ? (typeof info.rating === "number" && info.rating > 10 ? info.rating : info.rating) : null;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Banner */}
      {info.cover && (
        <div className="relative h-48 md:h-64 rounded-lg overflow-hidden">
          <Image src={info.cover} alt={title} fill className="object-cover" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 flex items-end gap-4">
            {episodes.length > 0 && (
              <Button size="lg" className="gap-2" render={<Link href={`/anime/watch/${id}/1`} />}>
                <Play className="size-5 fill-current" /> Watch Episode 1
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Info */}
      <div className="flex gap-4">
        {info.image && (
          <div className="w-28 shrink-0 -mt-16 relative z-10">
            <Image src={info.image} alt={title} width={112} height={160} className="rounded-lg border-2 border-background shadow-lg" unoptimized />
          </div>
        )}
        <div className="space-y-2 flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            {info.type && <span>{info.type}</span>}
            {totalEps > 0 && <span>{totalEps} episodes</span>}
            {info.status && <Badge variant={info.status === "Ongoing" ? "default" : "secondary"} className="text-[10px]">{info.status}</Badge>}
            {score && (
              <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                ★ {score}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {info.genres?.map((g) => <Badge key={g} variant="outline" className="text-[10px]">{g}</Badge>)}
          </div>
          {info.description && (
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">
              {info.description.replace(/<[^>]*>/g, "")}
            </p>
          )}
        </div>
      </div>

      {/* Trailer */}
      {info.trailer?.id && info.trailer.site === "youtube" && (
        <section>
          <h2 className="text-lg font-semibold mb-3">Trailer</h2>
          <div className="aspect-video max-w-2xl rounded-lg overflow-hidden">
            <iframe src={`https://www.youtube.com/embed/${info.trailer.id.replace(/[^a-zA-Z0-9_-]/g, "")}`} width="100%" height="100%" allowFullScreen title="Anime trailer" sandbox="allow-scripts allow-same-origin allow-presentation" className="rounded-lg" />
          </div>
        </section>
      )}

      {/* Characters */}
      {info.characters && info.characters.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-3">Characters</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {info.characters.slice(0, 12).map((c, i) => (
              <div key={i} className="shrink-0 w-16 text-center">
                {c.image && <Image src={c.image} alt={c.name.full || ""} width={64} height={64} className="size-16 rounded-full object-cover" unoptimized />}
                <p className="text-[11px] mt-1.5 truncate">{c.name.full}</p>
                <p className="text-[9px] text-muted-foreground">{c.role}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Episodes */}
      {totalEps > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold">Episodes ({totalEps})</h2>
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-2">
            {displayEpisodes.map((epNum) => (
              <Link
                key={epNum}
                href={`/anime/watch/${id}/${epNum}`}
                className="flex items-center justify-center p-3 rounded-lg border border-border/50 hover:border-primary hover:bg-primary/10 transition-all text-sm font-medium"
              >
                {epNum}
              </Link>
            ))}
          </div>
          {episodes.length > 24 && !showAllEpisodes && (
            <Button variant="ghost" size="sm" className="mt-2 text-xs" onClick={() => setShowAllEpisodes(true)}>
              Show all {totalEps} episodes
            </Button>
          )}
        </section>
      )}
    </div>
  );
}
