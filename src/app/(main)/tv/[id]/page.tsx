"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTVShow } from "@/hooks/use-movies";
import { tmdbImage } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Star } from "lucide-react";

export default function TVDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: show, isLoading } = useTVShow(Number(id));

  if (isLoading) return <Skeleton className="w-full aspect-video rounded-lg" />;
  if (!show) return <p className="text-muted-foreground">Show not found</p>;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
        <Image src={tmdbImage(show.backdrop_path, "w1280")} alt={show.name} fill className="object-cover" />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
          <Button size="lg" className="gap-2" render={<Link href={`/tv/${id}/watch?s=1&e=1`} />}>
            <Play className="size-5" /> Watch S1E1
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-xl font-bold">{show.name}</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          {show.first_air_date && <span>{show.first_air_date.slice(0, 4)}</span>}
          {show.number_of_seasons && <span>{show.number_of_seasons} seasons</span>}
          {show.vote_average > 0 && (
            <span className="flex items-center gap-1"><Star className="size-3 text-yellow-400" />{show.vote_average.toFixed(1)}</span>
          )}
        </div>
        <div className="flex flex-wrap gap-1">
          {show.genres?.map((g) => <Badge key={g.id} variant="secondary" className="text-[10px]">{g.name}</Badge>)}
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{show.overview}</p>
      </div>

      {/* Seasons */}
      {show.seasons && show.seasons.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-3">Seasons</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {show.seasons.filter((s) => s.season_number > 0).map((season) => (
              <Link key={season.id} href={`/tv/${id}/watch?s=${season.season_number}&e=1`} className="group">
                <div className="aspect-[2/3] rounded-lg overflow-hidden bg-muted">
                  {season.poster_path && (
                    <Image src={tmdbImage(season.poster_path, "w185")} alt={season.name} width={120} height={180} className="object-cover w-full h-full group-hover:scale-105 transition-transform" />
                  )}
                </div>
                <p className="text-xs mt-1 font-medium">{season.name}</p>
                <p className="text-[10px] text-muted-foreground">{season.episode_count} episodes</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
