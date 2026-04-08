import { CONSUMET_URL } from "@/lib/constants";

export async function GET() {
  try {
    const res = await fetch(`${CONSUMET_URL}/meta/anilist/trending?perPage=20`, {
      next: { revalidate: 300 },
    });
    const data = await res.json();
    return Response.json(data);
  } catch {
    return Response.json({ results: [] });
  }
}
