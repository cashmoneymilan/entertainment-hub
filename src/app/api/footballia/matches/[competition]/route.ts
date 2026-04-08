import { FOOTBALLIA_BASE } from "@/lib/constants";
import * as cheerio from "cheerio";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ competition: string }> }
) {
  const { competition } = await params;

  try {
    const res = await fetch(`${FOOTBALLIA_BASE}/competitions/${competition}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      },
      next: { revalidate: 3600 },
    });
    const html = await res.text();
    const $ = cheerio.load(html);

    const matches: Array<{
      slug: string;
      homeTeam: string;
      awayTeam: string;
      season: string;
      date?: string;
    }> = [];

    $('a[href^="/matches/"]').each((_, el) => {
      const href = $(el).attr("href") || "";
      const slug = href.replace("/matches/", "");
      const text = $(el).text().trim();

      if (slug && text && !matches.find((m) => m.slug === slug)) {
        const parts = text.split(" vs ");
        matches.push({
          slug,
          homeTeam: parts[0]?.trim() || text,
          awayTeam: parts[1]?.trim() || "",
          season: competition,
        });
      }
    });

    return Response.json(matches.slice(0, 50));
  } catch (error) {
    return Response.json([], { status: 200 });
  }
}
