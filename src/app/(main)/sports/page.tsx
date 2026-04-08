"use client";

import { useState } from "react";
import { useLiveMatches, useTodayMatches, useSports, useMatchesBySport } from "@/hooks/use-sports";
import { MatchCard } from "@/components/ui/match-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function SportsPage() {
  const [sport, setSport] = useState<string | null>(null);
  const { data: sports } = useSports();
  const { data: liveMatches, isLoading: loadingLive } = useLiveMatches();
  const { data: todayMatches, isLoading: loadingToday } = useTodayMatches();
  const { data: sportMatches } = useMatchesBySport(sport);

  const filterMatches = (matches: typeof liveMatches) => {
    if (!matches) return [];
    if (!sport) return matches;
    return matches.filter((m) => m.category === sport);
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight">Sports</h1>

      {/* Sport filter */}
      {sports && Array.isArray(sports) && (
        <div className="flex flex-wrap gap-1.5">
          <Badge
            variant={!sport ? "default" : "secondary"}
            className="cursor-pointer text-xs"
            onClick={() => setSport(null)}
          >
            All
          </Badge>
          {sports.map((s) => (
            <Badge
              key={typeof s === "string" ? s : s.id || s.name}
              variant={sport === (typeof s === "string" ? s : s.id || s.name) ? "default" : "secondary"}
              className="cursor-pointer text-xs"
              onClick={() => setSport(typeof s === "string" ? s : s.id || s.name)}
            >
              {typeof s === "string" ? s : s.name}
            </Badge>
          ))}
        </div>
      )}

      <Tabs defaultValue="live">
        <TabsList>
          <TabsTrigger value="live">
            Live {liveMatches?.length ? `(${liveMatches.length})` : ""}
          </TabsTrigger>
          <TabsTrigger value="today">Today</TabsTrigger>
        </TabsList>

        <TabsContent value="live" className="mt-4">
          {loadingLive ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-28 rounded-lg" />
              ))}
            </div>
          ) : filterMatches(liveMatches).length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filterMatches(liveMatches).map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground py-8 text-center">
              No live matches right now
            </p>
          )}
        </TabsContent>

        <TabsContent value="today" className="mt-4">
          {loadingToday ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-28 rounded-lg" />
              ))}
            </div>
          ) : filterMatches(todayMatches).length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {filterMatches(todayMatches).map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground py-8 text-center">
              No matches today
            </p>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
