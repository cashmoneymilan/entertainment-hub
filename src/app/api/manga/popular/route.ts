const MANGADEX = "https://api.mangadex.org";

export async function GET() {
  try {
    const res = await fetch(
      `${MANGADEX}/manga?limit=20&order[followedCount]=desc&includes[]=cover_art&contentRating[]=safe&contentRating[]=suggestive`,
      { next: { revalidate: 300 } }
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

      return {
        id: m.id,
        title,
        image,
        status: attrs.status,
        description: ((attrs.description as Record<string, string>)?.en || "").slice(0, 200),
      };
    });

    return Response.json({ results });
  } catch {
    return Response.json({ results: [] });
  }
}
