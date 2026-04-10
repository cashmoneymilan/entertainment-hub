"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAnimeInfo } from "@/hooks/use-anime";
import { getTitle } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Play } from "lucide-react";

export default function AnimeDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: info, isLoading } = useAnimeInfo(id);
  const [showAllEpisodes, setShowAllEpisodes] = useState(false);

  if (isLoading) return <Skeleton className="w-full h-[60vh] rounded-xl" />;
  if (!info) return <p className="text-white/40 text-center py-20">Anime not found</p>;

  const title = getTitle(info.title);
  const totalEps = info.totalEpisodes || 0;
  const episodes = Array.from({ length: totalEps }, (_, i) => i + 1);
  const displayEpisodes = showAllEpisodes ? episodes : episodes.slice(0, 36);
  const score = info.rating;
  const backdrop = info.cover || info.image;

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Hero backdrop */}
      <div className="relative h-[50vh] md:h-[60vh] rounded-xl overflow-hidden -mx-4 md:-mx-8 lg:-mx-12">
        {backdrop && (
          <Image src={backdrop} alt={title} fill className="object-cover" priority unoptimized />
        )}
        <div className="absolute inset-0 gradient-b" />
        <div className="absolute inset-0 gradient-l" />

        {/* Content at bottom */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 pb-8 md:pb-12">
          <div className="flex items-end gap-5 max-w-4xl">
            {/* Poster */}
            {info.image && (
              <div className="hidden sm:block w-32 md:w-36 shrink-0">
                <Image
                  src={info.image}
                  alt={title}
                  width={144}
                  height={204}
                  className="rounded-lg shadow-2xl"
                  unoptimized
                />
              </div>
            )}

            <div className="space-y-3 flex-1">
              {/* Metadata row */}
              <div className="flex items-center gap-2 flex-wrap">
                {score && score > 0 && (
                  <Badge variant="secondary" className="text-xs bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                    ★ {score}
                  </Badge>
                )}
                {info.format && <Badge variant="outline" className="text-[10px]">{info.format}</Badge>}
                {totalEps > 0 && <span className="text-xs text-white/50">{totalEps} episodes</span>}
                {info.status && (
                  <Badge variant={info.status === "Ongoing" ? "default" : "secondary"} className="text-[10px]">
                    {info.status}
                  </Badge>
                )}
              </div>

              {/* Title */}
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight">{title}</h1>

              {/* Genres */}
              <div className="flex flex-wrap gap-1.5">
                {info.genres?.slice(0, 5).map((g) => (
                  <Badge key={g} variant="outline" className="text-[10px] border-white/20">{g}</Badge>
                ))}
              </div>

              {/* Description */}
              {info.description && (
                <p className="text-sm text-white/60 leading-relaxed line-clamp-2 max-w-2xl">
                  {info.description.replace(/<[^>]*>/g, "")}
                </p>
              )}

              {/* Actions */}
              {totalEps > 0 && (
                <div className="flex items-center gap-3 pt-1">
                  <Button size="lg" className="gap-2 font-semibold" render={<Link href={`/anime/watch/${id}/1`} />}>
                    <Play className="size-4 fill-current" /> Watch Now
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Characters */}
      {info.characters && info.characters.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-4">Characters</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {info.characters.slice(0, 12).map((c, i) => (
              <div key={i} className="shrink-0 w-16 text-center">
                {c.image && (
                  <Image src={c.image} alt={c.name.full || ""} width={64} height={64} className="size-16 rounded-full object-cover" unoptimized />
                )}
                <p className="text-[11px] mt-1.5 truncate text-white/80">{c.name.full}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trailer */}
      {info.trailer?.id && info.trailer.site === "youtube" && (
        <section>
          <h2 className="text-lg font-semibold mb-4">Trailer</h2>
          <div className="aspect-video max-w-3xl rounded-xl overflow-hidden">
            <iframe
              src={`https://www.youtube.com/embed/${info.trailer.id.replace(/[^a-zA-Z0-9_-]/g, "")}`}
              width="100%"
              height="100%"
              allowFullScreen
              title="Trailer"
              sandbox="allow-scripts allow-same-origin allow-presentation"
            />
          </div>
        </section>
      )}

      {/* Episodes */}
      {totalEps > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-4">Episodes ({totalEps})</h2>
          <div className="grid grid-cols-6 sm:grid-cols-8 md:grid-cols-10 lg:grid-cols-12 gap-2">
            {displayEpisodes.map((epNum) => (
              <Link
                key={epNum}
                href={`/anime/watch/${id}/${epNum}`}
                className="flex items-center justify-center py-2.5 rounded-lg border border-white/10 hover:border-indigo-500 hover:bg-indigo-500/10 transition-all text-sm font-medium"
              >
                {epNum}
              </Link>
            ))}
          </div>
          {episodes.length > 36 && !showAllEpisodes && (
            <Button variant="ghost" size="sm" className="mt-3 text-xs text-white/50" onClick={() => setShowAllEpisodes(true)}>
              Show all {totalEps} episodes
            </Button>
          )}
        </section>
      )}
    </div>
  );
}
