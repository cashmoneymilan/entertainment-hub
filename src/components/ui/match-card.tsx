"use client";

import { memo } from "react";
import Link from "next/link";
import type { Match } from "@/types/sports";
import { LiveBadge } from "@/components/ui/live-badge";
import { formatDate } from "@/lib/constants";
import { Play } from "lucide-react";

export const MatchCard = memo(function MatchCard({ match }: { match: Match }) {
  const source = match.sources[0];
  const href = source
    ? `/sports/match/${match.id}?source=${source.source}&sourceId=${source.id}`
    : "#";

  const isLive = Date.now() - match.date < 3 * 60 * 60 * 1000 && Date.now() > match.date;

  return (
    <Link href={href} className="group block">
      <div className="rounded-xl border border-border/40 bg-card p-4 hover:border-primary/40 hover:bg-card/80 transition-all duration-200 hover:shadow-lg hover:shadow-primary/5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] text-muted-foreground uppercase tracking-wider font-medium">
            {match.category}
          </span>
          {isLive && <LiveBadge />}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-3 min-w-0">
            {match.teams?.home?.badge && (
              <img
                src={`https://streamed.pk/api/images/proxy/${match.teams.home.badge}.webp`}
                alt=""
                width={36}
                height={36}
                className="size-9 object-contain"
              />
            )}
            <span className="text-sm font-semibold truncate">
              {match.teams?.home?.name || "TBD"}
            </span>
          </div>

          <span className="text-xs text-muted-foreground font-bold px-2 py-1 rounded bg-muted/50">VS</span>

          <div className="flex-1 flex items-center gap-3 min-w-0 justify-end">
            <span className="text-sm font-semibold truncate text-right">
              {match.teams?.away?.name || "TBD"}
            </span>
            {match.teams?.away?.badge && (
              <img
                src={`https://streamed.pk/api/images/proxy/${match.teams.away.badge}.webp`}
                alt=""
                width={36}
                height={36}
                className="size-9 object-contain"
              />
            )}
          </div>
        </div>

        <div className="flex items-center justify-between mt-3">
          <p className="text-[11px] text-muted-foreground">
            {formatDate(match.date)}
          </p>
          <div className="size-7 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Play className="size-3 text-primary fill-current" />
          </div>
        </div>
      </div>
    </Link>
  );
});
