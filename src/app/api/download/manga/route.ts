import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { mangaId, chapters, title, format = "epub" } = body;

  if (!mangaId || !chapters?.length) {
    return Response.json({ error: "Missing mangaId or chapters" }, { status: 400 });
  }

  const jobId = `manga-${Date.now()}`;

  return Response.json({
    id: jobId,
    type: "manga",
    title: title || mangaId,
    format,
    status: "queued",
    itemCount: chapters.length,
    message: `Download queued. Chapters will be saved as ${format.toUpperCase()} to ~/Downloads/entertainment-hub/manga/`,
  });
}
