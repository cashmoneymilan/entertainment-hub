import { NextRequest } from "next/server";

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { animeId, episodes, title } = body;

  if (!animeId || !episodes?.length) {
    return Response.json({ error: "Missing animeId or episodes" }, { status: 400 });
  }

  // In production, this would queue download jobs
  // For now, return the job info
  const jobId = `anime-${Date.now()}`;

  return Response.json({
    id: jobId,
    type: "anime",
    title: title || animeId,
    format: "mp4",
    status: "queued",
    itemCount: episodes.length,
    message: "Download queued. Episodes will be saved to ~/Downloads/entertainment-hub/anime/",
  });
}
