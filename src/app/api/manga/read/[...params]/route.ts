import { CONSUMET_URL } from "@/lib/constants";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ params: string[] }> }
) {
  try {
    const { params: segments } = await params;
    const path = segments.join("/");
    const res = await fetch(`${CONSUMET_URL}/manga/mangadex/read/${path}`, {
      next: { revalidate: 600 },
    });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json([]);
  }
}
