import { getPopular } from "@/lib/anilist-queries";

export async function GET() {
  try {
    const results = await getPopular();
    return Response.json({ results });
  } catch {
    return Response.json({ results: [] });
  }
}
