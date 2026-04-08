import { NextRequest } from "next/server";
import { CONSUMET_URL } from "@/lib/constants";

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const query = sp.get("query") || "";
    const genres = sp.get("genres") || "";
    const sort = sp.get("sort") || "";
    const format = sp.get("format") || "";
    const status = sp.get("status") || "";
    const page = sp.get("page") || "1";

    const params = new URLSearchParams();
    if (query) params.set("query", query);
    if (genres) params.set("genres", `["${genres.split(",").join('","')}"]`);
    if (sort) params.set("sort", `["${sort}"]`);
    if (format) params.set("format", format);
    if (status) params.set("status", status);
    params.set("page", page);
    params.set("perPage", "20");

    const res = await fetch(`${CONSUMET_URL}/meta/anilist/advanced-search?${params}`);
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ results: [] });
  }
}
