import { TMDB_BASE, TMDB_HEADERS } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await fetch(`${TMDB_BASE}/movie/${id}?append_to_response=credits,videos,similar`, { headers: TMDB_HEADERS, next: { revalidate: 3600 } });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ error: "Failed to fetch movie" }, { status: 503 });
  }
}
