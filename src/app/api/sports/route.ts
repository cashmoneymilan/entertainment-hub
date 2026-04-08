import { STREAMED_BASE } from "@/lib/constants";

export async function GET() {
  const res = await fetch(`${STREAMED_BASE}/api/sports`, {
    next: { revalidate: 3600 },
  });
  const data = await res.json();
  return Response.json(data);
}
