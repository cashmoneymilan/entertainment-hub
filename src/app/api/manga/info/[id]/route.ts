import { CONSUMET_URL } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const res = await fetch(`${CONSUMET_URL}/manga/mangadex/info/${id}`, {
      next: { revalidate: 600 },
    });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ error: "Consumet API unavailable" }, { status: 503 });
  }
}
