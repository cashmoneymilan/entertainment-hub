import { TMDB_BASE, TMDB_HEADERS } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string; season: string }> }
) {
  try {
    const { id, season } = await params;
    const res = await fetch(`${TMDB_BASE}/tv/${id}/season/${season}`, { headers: TMDB_HEADERS, next: { revalidate: 3600 } });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ episodes: [] });
  }
}
