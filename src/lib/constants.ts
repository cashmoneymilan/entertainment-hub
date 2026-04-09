export const STREAMED_BASE = "https://streamed.pk";
export const CONSUMET_URL = process.env.CONSUMET_URL || "http://localhost:3001";
export const TMDB_BASE = "https://api.themoviedb.org/3";
export const TMDB_IMAGE_BASE = "https://image.tmdb.org/t/p";
export const TMDB_API_KEY = process.env.TMDB_API_KEY || "";
export const ANILIST_GRAPHQL = "https://graphql.anilist.co";
export const CINESRC_BASE = "https://cinesrc.st";
export const FOOTBALLIA_BASE = "https://footballia.eu";

export const TMDB_HEADERS = {
  Authorization: `Bearer ${TMDB_API_KEY}`,
  "Content-Type": "application/json",
};

export function getCurrentSeason(): { season: string; year: number } {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();
  if (month <= 3) return { season: "WINTER", year };
  if (month <= 6) return { season: "SPRING", year };
  if (month <= 9) return { season: "SUMMER", year };
  return { season: "FALL", year };
}

export function formatDate(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function getTitle(
  title: string | Record<string, string> | undefined | null
): string {
  if (!title) return "Unknown";
  if (typeof title === "string") return title;
  if (typeof title === "object") {
    return (
      title.english ||
      title.romaji ||
      title.native ||
      title.en ||
      title.userPreferred ||
      Object.values(title).find((v) => typeof v === "string" && v.length > 0) ||
      "Unknown"
    );
  }
  return "Unknown";
}

export function tmdbImage(path: string | null, size = "w500"): string {
  if (!path) return "/placeholder.svg";
  return `${TMDB_IMAGE_BASE}/${size}${path}`;
}
