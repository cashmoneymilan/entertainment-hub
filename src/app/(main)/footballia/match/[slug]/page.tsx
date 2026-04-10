"use client";

import { use } from "react";
import useSWR from "swr";
import type { FootballiaMatch } from "@/types/footballia";
import { Skeleton } from "@/components/ui/skeleton";

export default function FootballiaMatchPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: match, isLoading } = useSWR<FootballiaMatch & { videoUrl?: string }>(
    `/api/footballia/match/${slug}`
  );

  if (isLoading) return <Skeleton className="w-full aspect-video rounded-lg" />;

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      {match ? (
        <>
          <h1 className="text-xl font-bold">
            {match.homeTeam} vs {match.awayTeam}
          </h1>
          <p className="text-sm text-muted-foreground">
            {match.competition} {match.season}
            {match.stage && ` — ${match.stage}`}
          </p>

          {match.videoUrl ? (
            <div className="aspect-video rounded-lg overflow-hidden bg-black">
              <iframe
                src={match.videoUrl}
                width="100%"
                height="100%"
                frameBorder="0"
                allowFullScreen
                className="rounded-lg"
              />
            </div>
          ) : (
            <div className="aspect-video rounded-lg bg-muted flex items-center justify-center">
              <p className="text-sm text-muted-foreground">
                Video requires Footballia credentials in .env.local
              </p>
            </div>
          )}

          {match.venue && (
            <p className="text-xs text-muted-foreground">Venue: {match.venue}</p>
          )}
        </>
      ) : (
        <p className="text-muted-foreground">Match not found</p>
      )}
    </div>
  );
}
