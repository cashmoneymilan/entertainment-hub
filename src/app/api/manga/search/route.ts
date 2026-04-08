import { NextRequest } from "next/server";
import { CONSUMET_URL } from "@/lib/constants";

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("q") || "";
    if (!q) return Response.json({ results: [] });
    const res = await fetch(`${CONSUMET_URL}/manga/mangadex/${encodeURIComponent(q)}`);
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ results: [] });
  }
}
