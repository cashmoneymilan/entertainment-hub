import { NextRequest } from "next/server";

const MANGADEX = "https://api.mangadex.org";

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("q") || "";
    if (!q) return Response.json({ results: [] });

    const res = await fetch(
      `${MANGADEX}/manga?title=${encodeURIComponent(q)}&limit=20&includes[]=cover_art&contentRating[]=safe&contentRating[]=suggestive`
    );
    const data = await res.json();

    const results = (data.data || []).map((m: Record<string, unknown>) => {
      const attrs = m.attributes as Record<string, unknown>;
      const titles = attrs.title as Record<string, string>;
      const title = titles?.en || Object.values(titles || {})[0] || "Unknown";
      const cover = ((m.relationships as Array<Record<string, unknown>>) || []).find(
        (r) => r.type === "cover_art"
      );
      const coverFile = cover
        ? (cover.attributes as Record<string, unknown>)?.fileName
        : null;
      const image = coverFile
        ? `https://uploads.mangadex.org/covers/${m.id}/${coverFile}.256.jpg`
        : null;

      return { id: m.id, title, image, status: attrs.status };
    });

    return Response.json({ results });
  } catch {
    return Response.json({ results: [] });
  }
}
