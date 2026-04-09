import { CONSUMET_URL } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Use /data/ endpoint which returns metadata reliably
    // The /info/ endpoint tries to scrape episodes and often fails
    const res = await fetch(`${CONSUMET_URL}/meta/anilist/data/${id}`, {
      next: { revalidate: 600 },
    });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ error: "Consumet API unavailable" }, { status: 503 });
  }
}
