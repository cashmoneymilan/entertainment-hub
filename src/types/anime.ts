export interface AnimeInfo {
  id: string;
  title: string | { romaji?: string; english?: string; native?: string };
  malId?: number;
  image?: string;
  cover?: string;
  description?: string;
  status?: string;
  releaseDate?: string | number;
  rating?: number;
  type?: string;
  format?: string;
  totalEpisodes?: number;
  genres?: string[];
  season?: string;
  studios?: string[];
  trailer?: { id: string; site: string; thumbnail?: string };
  characters?: AnimeCharacter[];
  episodes?: Episode[];
  recommendations?: AnimeInfo[];
}

export interface AnimeCharacter {
  id?: number;
  role?: string;
  name: { full?: string; first?: string; last?: string };
  image?: string;
}

export interface Episode {
  id: string;
  number: number;
  title?: string;
  description?: string;
  url?: string;
  image?: string;
  airDate?: string;
  isFiller?: boolean;
}

export interface StreamingSource {
  url: string;
  quality?: string;
  isM3U8?: boolean;
}

export interface StreamingResult {
  headers?: Record<string, string>;
  sources: StreamingSource[];
  subtitles?: { url: string; lang: string }[];
}
