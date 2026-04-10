import { getTrending } from "@/lib/anilist-queries";

export async function GET() {
  try {
    const results = await getTrending();
    return Response.json({ results });
  } catch {
    return Response.json({ results: [] });
  }
}
