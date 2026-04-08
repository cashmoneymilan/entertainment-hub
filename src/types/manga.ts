export interface MangaInfo {
  id: string;
  title: string | { romaji?: string; english?: string };
  altTitles?: string[];
  image?: string;
  headerForImage?: Record<string, string>;
  description?: string;
  status?: string;
  genres?: string[];
  chapters?: MangaChapter[];
  releaseDate?: string;
}

export interface MangaChapter {
  id: string;
  title?: string;
  chapterNumber?: string;
  volumeNumber?: string;
  releaseDate?: string;
  pages?: number;
}

export interface ChapterPage {
  page: number;
  img: string;
  headerForImage?: string;
}
