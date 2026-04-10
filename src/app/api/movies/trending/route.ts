import { TMDB_BASE, TMDB_HEADERS } from "@/lib/constants";

export async function GET() {
  try {
    const res = await fetch(`${TMDB_BASE}/trending/movie/week`, { headers: TMDB_HEADERS, next: { revalidate: 3600 } });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ results: [] });
  }
}
