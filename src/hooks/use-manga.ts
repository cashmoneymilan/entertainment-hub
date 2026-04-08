import useSWR from "swr";
import type { MangaInfo, ChapterPage } from "@/types/manga";

interface PageResult<T> {
  currentPage?: number;
  hasNextPage?: boolean;
  results: T[];
}

export function useMangaSearch(query: string) {
  return useSWR<PageResult<MangaInfo>>(
    query ? `/api/manga/search?q=${encodeURIComponent(query)}` : null
  );
}

export function usePopularManga() {
  return useSWR<PageResult<MangaInfo>>("/api/manga/popular");
}

export function useMangaInfo(id: string | null) {
  return useSWR<MangaInfo>(id ? `/api/manga/info/${id}` : null);
}

export function useChapterPages(mangaId: string | null, chapterId: string | null) {
  return useSWR<ChapterPage[]>(
    mangaId && chapterId ? `/api/manga/read/${mangaId}/${chapterId}` : null
  );
}
