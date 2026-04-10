import { STREAMED_BASE } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ sport: string }> }
) {
  try {
    const { sport } = await params;
    const res = await fetch(`${STREAMED_BASE}/api/matches/${sport}`, { next: { revalidate: 60 } });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json([]);
  }
}
