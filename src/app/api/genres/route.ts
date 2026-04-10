import { TMDB_BASE, TMDB_HEADERS } from "@/lib/constants";

export async function GET() {
  try {
    const [movieRes, tvRes] = await Promise.all([
      fetch(`${TMDB_BASE}/genre/movie/list`, { headers: TMDB_HEADERS, next: { revalidate: 86400 } }),
      fetch(`${TMDB_BASE}/genre/tv/list`, { headers: TMDB_HEADERS, next: { revalidate: 86400 } }),
    ]);
    const movie = await movieRes.json();
    const tv = await tvRes.json();
    return Response.json({ movie: movie.genres || [], tv: tv.genres || [] });
  } catch {
    return Response.json({ movie: [], tv: [] });
  }
}
