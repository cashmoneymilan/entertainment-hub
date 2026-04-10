const MANGADEX = "https://api.mangadex.org";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Get manga info
    const mangaRes = await fetch(`${MANGADEX}/manga/${id}?includes[]=cover_art&includes[]=author`, {
      next: { revalidate: 600 },
    });
    const manga = await mangaRes.json();
    const attrs = manga.data?.attributes || {};
    const titles = attrs.title || {};
    const title = titles.en || Object.values(titles)[0] || "Unknown";
    const desc = attrs.description?.en || "";

    const cover = (manga.data?.relationships || []).find(
      (r: Record<string, unknown>) => r.type === "cover_art"
    );
    const coverFile = cover?.attributes?.fileName;
    const image = coverFile
      ? `https://uploads.mangadex.org/covers/${id}/${coverFile}.512.jpg`
      : null;

    // Get chapters
    const chapRes = await fetch(
      `${MANGADEX}/manga/${id}/feed?limit=100&order[chapter]=asc&translatedLanguage[]=en&includes[]=scanlation_group`,
      { next: { revalidate: 300 } }
    );
    const chapData = await chapRes.json();

    const chapters = (chapData.data || []).map((c: Record<string, unknown>) => {
      const ca = c.attributes as Record<string, unknown>;
      return {
        id: c.id,
        title: ca.title || `Chapter ${ca.chapter || "?"}`,
        chapterNumber: ca.chapter,
        volumeNumber: ca.volume,
        pages: ca.pages,
        releaseDate: ca.publishAt,
      };
    });

    return Response.json({
      id,
      title,
      image,
      description: desc,
      status: attrs.status,
      genres: (attrs.tags || [])
        .filter((t: Record<string, unknown>) => (t.attributes as Record<string, unknown>)?.group === "genre")
        .map((t: Record<string, unknown>) => (t.attributes as Record<string, unknown>)?.name as Record<string, string>)
        .map((n: Record<string, string>) => n?.en || "")
        .filter(Boolean),
      chapters,
    });
  } catch {
    return Response.json({ error: "Failed to fetch manga" }, { status: 503 });
  }
}
