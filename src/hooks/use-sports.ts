import useSWR from "swr";
import type { Match, SportCategory, Stream } from "@/types/sports";

export function useSports() {
  return useSWR<SportCategory[]>("/api/sports");
}

export function useLiveMatches() {
  return useSWR<Match[]>("/api/matches/live", {
    refreshInterval: 30000,
  });
}

export function useTodayMatches() {
  return useSWR<Match[]>("/api/matches/today");
}

export function useMatchesBySport(sport: string | null) {
  return useSWR<Match[]>(sport ? `/api/matches/${sport}` : null);
}

export function useStreams(source: string | null, id: string | null) {
  return useSWR<Stream[]>(
    source && id ? `/api/stream/${source}/${id}` : null
  );
}
