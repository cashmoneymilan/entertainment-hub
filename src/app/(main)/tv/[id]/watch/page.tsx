"use client";

import { use, useState, useEffect, useCallback } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useTVShow, useTVSeason } from "@/hooks/use-movies";
import { StreamPlayer } from "@/components/ui/stream-player";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { CINESRC_BASE } from "@/lib/constants";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TVWatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const searchParams = useSearchParams();
  const season = Number(searchParams.get("s") || 1);
  const episode = Number(searchParams.get("e") || 1);

  const { data: show } = useTVShow(Number(id));
  const { data: seasonData } = useTVSeason(Number(id), season);

  const embedUrl = `${CINESRC_BASE}/embed/tv/${id}?s=${season}&e=${episode}&color=%23a855f7&autoplay=true&autonext=true`;

  const goToEpisode = useCallback(
    (s: number, e: number) => {
      router.push(`/tv/${id}/watch?s=${s}&e=${e}`);
    },
    [router, id]
  );

  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.origin !== CINESRC_BASE) return;
      if (event.data?.type === "cinesrc:nextepisode") {
        const nextEp = episode + 1;
        const maxEp = seasonData?.episodes?.length || 999;
        if (nextEp <= maxEp) goToEpisode(season, nextEp);
      }
    };
    window.addEventListener("message", handler);
    return () => window.removeEventListener("message", handler);
  }, [episode, season, seasonData, goToEpisode]);

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      <StreamPlayer embedUrl={embedUrl} />

      <div className="flex items-center gap-3 flex-wrap">
        <h2 className="text-sm font-semibold">
          {show?.name} — S{season}E{episode}
        </h2>

        <Select value={String(season)} onValueChange={(v) => goToEpisode(Number(v), 1)}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            {show?.seasons?.filter((s) => s.season_number > 0).map((s) => (
              <SelectItem key={s.id} value={String(s.season_number)}>Season {s.season_number}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={String(episode)} onValueChange={(v) => goToEpisode(season, Number(v))}>
          <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
          <SelectContent>
            {seasonData?.episodes?.map((ep) => (
              <SelectItem key={ep.id} value={String(ep.episode_number)}>Ep {ep.episode_number}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <div className="flex gap-1 ml-auto">
          <Button variant="outline" size="icon" className="size-8" disabled={episode <= 1} onClick={() => goToEpisode(season, episode - 1)}>
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="outline" size="icon" className="size-8" onClick={() => goToEpisode(season, episode + 1)}>
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </div>

      {/* Episode list */}
      {seasonData?.episodes && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {seasonData.episodes.map((ep) => (
            <button
              key={ep.id}
              onClick={() => goToEpisode(season, ep.episode_number)}
              className={`text-left p-2 rounded-lg border text-xs transition-colors ${
                ep.episode_number === episode
                  ? "border-primary bg-primary/10"
                  : "border-border/50 hover:border-primary/30"
              }`}
            >
              <span className="font-medium">E{ep.episode_number}</span>
              <span className="text-muted-foreground ml-2">{ep.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
