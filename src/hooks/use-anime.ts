import useSWR from "swr";
import type { AnimeInfo, Episode, StreamingResult } from "@/types/anime";

interface PageResult<T> {
  currentPage?: number;
  hasNextPage?: boolean;
  results: T[];
}

export function useTrendingAnime() {
  return useSWR<PageResult<AnimeInfo>>("/api/anime/trending");
}

export function usePopularAnime() {
  return useSWR<PageResult<AnimeInfo>>("/api/anime/popular");
}

export function useRecentEpisodes() {
  return useSWR<PageResult<AnimeInfo>>("/api/anime/recent");
}

export function useAnimeSearch(query: string, genres?: string, sort?: string) {
  const params = new URLSearchParams();
  if (query) params.set("query", query);
  if (genres) params.set("genres", genres);
  if (sort) params.set("sort", sort);
  const key = params.toString() ? `/api/anime/search?${params}` : null;
  return useSWR<PageResult<AnimeInfo>>(key);
}

export function useAnimeInfo(id: string | null) {
  return useSWR<AnimeInfo>(id ? `/api/anime/info/${id}` : null);
}

export function useEpisodes(id: string | null) {
  return useSWR<{ id: string; totalEpisodes: number; episodes: Episode[] }>(
    id ? `/api/anime/episodes/${id}` : null
  );
}

export function useStreamingSources(episodeId: string | null) {
  return useSWR<StreamingResult>(
    episodeId ? `/api/anime/watch/${episodeId}` : null
  );
}
