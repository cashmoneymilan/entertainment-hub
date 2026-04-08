import { FOOTBALLIA_BASE } from "@/lib/constants";
import * as cheerio from "cheerio";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;

  try {
    const res = await fetch(`${FOOTBALLIA_BASE}/matches/${slug}`, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
      },
      next: { revalidate: 86400 },
    });
    const html = await res.text();
    const $ = cheerio.load(html);

    const title = $("h1").first().text().trim();
    const competition = $(".competition a").text().trim();
    const season = $(".competition").text().replace(competition, "").trim();
    const stage = $(".stage").text().trim();
    const venue = $(".venue span[itemprop='name']").text().trim();
    const date = $(".playing_date").attr("content") || "";

    const homeTeam = $(".team:first-child span[itemprop='name']").text().trim();
    const awayTeam = $(".team:last-child span[itemprop='name']").text().trim();
    const homeTeamLogo = $(".team:first-child img").attr("src") || "";
    const awayTeamLogo = $(".team:last-child img").attr("src") || "";

    return Response.json({
      slug,
      homeTeam: homeTeam || title.split(" vs ")[0] || title,
      awayTeam: awayTeam || title.split(" vs ")[1] || "",
      competition,
      season,
      stage,
      venue,
      date,
      homeTeamLogo: homeTeamLogo ? `${FOOTBALLIA_BASE}${homeTeamLogo}` : undefined,
      awayTeamLogo: awayTeamLogo ? `${FOOTBALLIA_BASE}${awayTeamLogo}` : undefined,
      // Video requires auth — would need Puppeteer with session cookies
      videoUrl: null,
    });
  } catch {
    return Response.json({ error: "Failed to fetch match" }, { status: 500 });
  }
}
