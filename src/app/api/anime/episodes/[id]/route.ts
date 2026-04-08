import { NextRequest } from "next/server";
import { CONSUMET_URL } from "@/lib/constants";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const provider = request.nextUrl.searchParams.get("provider") || "zoro";
    const dub = request.nextUrl.searchParams.get("dub") || "false";

    const res = await fetch(
      `${CONSUMET_URL}/meta/anilist/episodes/${id}?provider=${provider}&dub=${dub}`,
      { next: { revalidate: 300 } }
    );
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ episodes: [] });
  }
}
