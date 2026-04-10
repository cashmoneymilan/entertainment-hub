import { NextRequest } from "next/server";
import { searchAnime } from "@/lib/anilist-queries";

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("query") || "";
    if (!q) return Response.json({ results: [] });
    const results = await searchAnime(q);
    return Response.json({ results });
  } catch {
    return Response.json({ results: [] });
  }
}
