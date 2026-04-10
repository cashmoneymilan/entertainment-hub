import { getAnimeById } from "@/lib/anilist-queries";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await getAnimeById(Number(id));
    if (!data) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json(data);
  } catch {
    return Response.json({ error: "Failed to fetch" }, { status: 503 });
  }
}
