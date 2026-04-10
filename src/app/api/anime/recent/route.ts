import { getTrending } from "@/lib/anilist-queries";

export async function GET() {
  try {
    // AniList doesn't have a "recent episodes" endpoint,
    // so we use trending as a proxy (most active = recently aired)
    const results = await getTrending();
    return Response.json({ results });
  } catch {
    return Response.json({ results: [] });
  }
}
