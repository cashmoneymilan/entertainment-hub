"use client";

import Link from "next/link";
import type { Match } from "@/types/sports";
import { LiveBadge } from "@/components/ui/live-badge";
import { formatDate } from "@/lib/constants";

export function MatchCard({ match }: { match: Match }) {
  const source = match.sources[0];
  const href = source
    ? `/sports/match/${match.id}?source=${source.source}&sourceId=${source.id}`
    : "#";

  const isLive = Date.now() - match.date < 3 * 60 * 60 * 1000 && Date.now() > match.date;

  return (
    <Link href={href} className="group block">
      <div className="rounded-lg border border-border/50 bg-card p-3 hover:border-primary/30 transition-colors">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
            {match.category}
          </span>
          {isLive && <LiveBadge />}
        </div>

        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 min-w-0">
            {match.teams?.home?.badge && (
              <img
                src={`https://streamed.pk/api/images/proxy/${match.teams.home.badge}.webp`}
                alt=""
                width={24}
                height={24}
                className="size-6 object-contain"
              />
            )}
            <span className="text-xs font-medium truncate">
              {match.teams?.home?.name || "TBD"}
            </span>
          </div>

          <span className="text-[10px] text-muted-foreground font-semibold px-2">vs</span>

          <div className="flex-1 flex items-center gap-2 min-w-0 justify-end">
            <span className="text-xs font-medium truncate text-right">
              {match.teams?.away?.name || "TBD"}
            </span>
            {match.teams?.away?.badge && (
              <img
                src={`https://streamed.pk/api/images/proxy/${match.teams.away.badge}.webp`}
                alt=""
                width={24}
                height={24}
                className="size-6 object-contain"
              />
            )}
          </div>
        </div>

        <p className="text-[10px] text-muted-foreground mt-2">
          {formatDate(match.date)}
        </p>
      </div>
    </Link>
  );
}
