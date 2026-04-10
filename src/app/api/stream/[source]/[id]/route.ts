import { STREAMED_BASE } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ source: string; id: string }> }
) {
  try {
    const { source, id } = await params;
    const res = await fetch(`${STREAMED_BASE}/api/stream/${source}/${id}`);
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json([]);
  }
}
