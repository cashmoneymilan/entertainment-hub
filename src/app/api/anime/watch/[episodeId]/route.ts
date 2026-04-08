import { CONSUMET_URL } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ episodeId: string }> }
) {
  try {
    const { episodeId } = await params;
    const res = await fetch(`${CONSUMET_URL}/meta/anilist/watch/${episodeId}`);
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ sources: [] });
  }
}
