import * as cheerio from "cheerio";

const BASE = "https://mangapill.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    // Convert our URL-safe ID back to MangaPill's slash format
    const realId = id.replace(/--/g, "/");
    const res = await fetch(`${BASE}/manga/${realId}`, {
      headers: { "User-Agent": UA },
      next: { revalidate: 600 },
    });
    const html = await res.text();
    const $ = cheerio.load(html);

    const title = $("h1").first().text().trim() || "Unknown";
    const image = $("img[alt]").first().attr("src") || null;
    const description = $("p.text--secondary").first().text().trim() || $("div.font-light").first().text().trim() || "";
    const status = $("div.flex span:contains('Status')").next().text().trim() || "";

    const genres: string[] = [];
    $("a[href^='/search?genre=']").each((_, el) => {
      genres.push($(el).text().trim());
    });

    const chapters: Array<{
      id: string;
      title: string;
      chapterNumber: string;
    }> = [];

    $("a[href*='/chapters/']").each((_, el) => {
      const href = $(el).attr("href") || "";
      const text = $(el).text().trim();
      const chId = href.split("/chapters/")[1] || href;

      if (chId) {
        chapters.push({
          id: chId,
          title: text || `Chapter ${chId}`,
          chapterNumber: chId,
        });
      }
    });

    return Response.json({
      id,
      title,
      image,
      description,
      status,
      genres,
      chapters,
    });
  } catch {
    return Response.json({ error: "Failed to fetch manga" }, { status: 503 });
  }
}
