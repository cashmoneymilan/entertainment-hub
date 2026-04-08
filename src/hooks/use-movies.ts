import useSWR from "swr";
import type { Movie, TVShow, TVSeason, Genre } from "@/types/movies";

interface PageResult<T> {
  page: number;
  total_pages: number;
  total_results: number;
  results: T[];
}

export function useTrendingMovies() {
  return useSWR<PageResult<Movie>>("/api/movies/trending");
}

export function usePopularMovies() {
  return useSWR<PageResult<Movie>>("/api/movies/popular");
}

export function useMovieSearch(query: string) {
  return useSWR<PageResult<Movie>>(
    query ? `/api/movies/search?q=${encodeURIComponent(query)}` : null
  );
}

export function useMovie(id: number | null) {
  return useSWR<Movie>(id ? `/api/movies/${id}` : null);
}

export function useTrendingTV() {
  return useSWR<PageResult<TVShow>>("/api/tv/trending");
}

export function usePopularTV() {
  return useSWR<PageResult<TVShow>>("/api/tv/popular");
}

export function useTVSearch(query: string) {
  return useSWR<PageResult<TVShow>>(
    query ? `/api/tv/search?q=${encodeURIComponent(query)}` : null
  );
}

export function useTVShow(id: number | null) {
  return useSWR<TVShow>(id ? `/api/tv/${id}` : null);
}

export function useTVSeason(showId: number | null, season: number | null) {
  return useSWR<TVSeason>(
    showId && season != null ? `/api/tv/${showId}/season/${season}` : null
  );
}

export function useGenres() {
  return useSWR<{ movie: Genre[]; tv: Genre[] }>("/api/genres");
}
