import { NextRequest } from "next/server";
import { TMDB_BASE, TMDB_HEADERS } from "@/lib/constants";

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("q") || "";
    if (!q) return Response.json({ results: [] });
    const res = await fetch(`${TMDB_BASE}/search/movie?query=${encodeURIComponent(q)}`, { headers: TMDB_HEADERS });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ results: [] });
  }
}
