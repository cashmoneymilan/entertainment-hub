"use client";

import { use } from "react";
import Link from "next/link";
import useSWR from "swr";
import type { FootballiaMatch } from "@/types/footballia";
import { Skeleton } from "@/components/ui/skeleton";
import { Play } from "lucide-react";

export default function FootballiaCompetitionPage({
  params,
}: {
  params: Promise<{ competition: string }>;
}) {
  const { competition } = use(params);
  const { data: matches, isLoading } = useSWR<FootballiaMatch[]>(
    `/api/footballia/matches/${competition}`
  );

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight capitalize">
        {competition.replace(/-/g, " ")}
      </h1>

      {isLoading ? (
        <div className="space-y-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-16 rounded-lg" />
          ))}
        </div>
      ) : matches && matches.length > 0 ? (
        <div className="space-y-2">
          {matches.map((m) => (
            <Link
              key={m.slug}
              href={`/footballia/match/${m.slug}`}
              className="flex items-center gap-3 p-3 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
            >
              <Play className="size-4 text-muted-foreground shrink-0" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium">{m.homeTeam} vs {m.awayTeam}</p>
                <p className="text-[10px] text-muted-foreground">{m.season} {m.date && `— ${m.date}`}</p>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-sm text-muted-foreground py-8 text-center">
          No matches found. Make sure Footballia credentials are configured.
        </p>
      )}
    </div>
  );
}
