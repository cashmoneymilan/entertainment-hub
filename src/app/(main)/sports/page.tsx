"use client";

import { useState } from "react";
import { useLiveMatches, useTodayMatches, useSports } from "@/hooks/use-sports";
import { MatchCard } from "@/components/ui/match-card";
import { ContentCarousel } from "@/components/ui/content-carousel";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { LiveBadge } from "@/components/ui/live-badge";

export default function SportsPage() {
  const [sport, setSport] = useState<string | null>(null);
  const [tab, setTab] = useState<"live" | "today">("live");
  const { data: sports } = useSports();
  const { data: liveMatches, isLoading: loadingLive } = useLiveMatches();
  const { data: todayMatches, isLoading: loadingToday } = useTodayMatches();

  const matches = tab === "live" ? liveMatches : todayMatches;
  const loading = tab === "live" ? loadingLive : loadingToday;

  const filtered = matches
    ? sport
      ? matches.filter((m) => m.category === sport)
      : matches
    : [];

  // Featured live match for hero
  const featured = liveMatches?.[0];

  return (
    <div className="space-y-6">
      {/* Hero - Featured live match */}
      {featured && (
        <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-red-950/40 via-background to-background border border-red-500/20 p-6 md:p-8">
          <div className="flex items-center gap-2 mb-4">
            <LiveBadge />
            <span className="text-xs text-muted-foreground uppercase tracking-wider">{featured.category}</span>
          </div>
          <div className="flex items-center justify-center gap-8 md:gap-16">
            <div className="text-center">
              {featured.teams?.home?.badge && (
                <img
                  src={`https://streamed.pk/api/images/proxy/${featured.teams.home.badge}.webp`}
                  alt=""
                  className="size-16 md:size-24 object-contain mx-auto mb-2"
                />
              )}
              <p className="text-lg md:text-xl font-bold">{featured.teams?.home?.name || "TBD"}</p>
            </div>
            <span className="text-2xl md:text-3xl font-bold text-muted-foreground">VS</span>
            <div className="text-center">
              {featured.teams?.away?.badge && (
                <img
                  src={`https://streamed.pk/api/images/proxy/${featured.teams.away.badge}.webp`}
                  alt=""
                  className="size-16 md:size-24 object-contain mx-auto mb-2"
                />
              )}
              <p className="text-lg md:text-xl font-bold">{featured.teams?.away?.name || "TBD"}</p>
            </div>
          </div>
        </div>
      )}

      <h1 className="text-2xl font-bold tracking-tight">Sports</h1>

      {/* Sport filter pills */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        <Badge
          variant={!sport ? "default" : "secondary"}
          className="cursor-pointer text-xs shrink-0 px-3 py-1"
          onClick={() => setSport(null)}
        >
          All
        </Badge>
        {sports && Array.isArray(sports) && sports.map((s) => {
          const name = typeof s === "string" ? s : s.name;
          const id = typeof s === "string" ? s : s.id || s.name;
          return (
            <Badge
              key={id}
              variant={sport === id ? "default" : "secondary"}
              className="cursor-pointer text-xs shrink-0 px-3 py-1"
              onClick={() => setSport(id)}
            >
              {name}
            </Badge>
          );
        })}
      </div>

      {/* Tab toggle */}
      <div className="flex gap-1 bg-muted/50 rounded-lg p-1 w-fit">
        <button
          onClick={() => setTab("live")}
          className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${
            tab === "live" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          }`}
        >
          Live {liveMatches?.length ? `(${liveMatches.length})` : ""}
        </button>
        <button
          onClick={() => setTab("today")}
          className={`px-4 py-1.5 rounded-md text-xs font-medium transition-colors ${
            tab === "today" ? "bg-primary text-primary-foreground" : "hover:bg-muted"
          }`}
        >
          Today
        </button>
      </div>

      {/* Matches grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-32 rounded-xl" />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((m) => (
            <MatchCard key={m.id} match={m} />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <p className="text-muted-foreground">No {tab} matches{sport ? ` for ${sport}` : ""}</p>
        </div>
      )}
    </div>
  );
}
