"use client";

import { memo } from "react";
import Link from "next/link";
import type { Match } from "@/types/sports";
import { LiveBadge } from "@/components/ui/live-badge";
import { formatDate } from "@/lib/constants";

export const MatchCard = memo(function MatchCard({ match }: { match: Match }) {
  const source = match.sources[0];
  const href = source
    ? `/sports/match/${match.id}?source=${source.source}&sourceId=${source.id}`
    : "#";

  const isLive = Date.now() - match.date < 3 * 60 * 60 * 1000 && Date.now() > match.date;

  return (
    <Link href={href} className="group block">
      <div className="rounded-xl border border-white/5 bg-[#111114] p-5 hover:border-indigo-500/30 hover:bg-[#151518] transition-all duration-200">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[11px] text-white/40 uppercase tracking-wider font-medium">
            {match.category}
          </span>
          {isLive && <LiveBadge />}
        </div>

        {/* Home team */}
        <div className="flex items-center gap-3 mb-3">
          {match.teams?.home?.badge ? (
            <img
              src={`https://streamed.pk/api/images/proxy/${match.teams.home.badge}.webp`}
              alt={match.teams.home.name || ""}
              className="size-10 object-contain shrink-0"
            />
          ) : (
            <div className="size-10 rounded bg-white/5 shrink-0" />
          )}
          <span className="text-[15px] font-semibold">
            {match.teams?.home?.name || "TBD"}
          </span>
        </div>

        {/* Away team */}
        <div className="flex items-center gap-3 mb-4">
          {match.teams?.away?.badge ? (
            <img
              src={`https://streamed.pk/api/images/proxy/${match.teams.away.badge}.webp`}
              alt={match.teams.away.name || ""}
              className="size-10 object-contain shrink-0"
            />
          ) : (
            <div className="size-10 rounded bg-white/5 shrink-0" />
          )}
          <span className="text-[15px] font-semibold">
            {match.teams?.away?.name || "TBD"}
          </span>
        </div>

        <p className="text-[12px] text-white/30">
          {formatDate(match.date)}
        </p>
      </div>
    </Link>
  );
});
