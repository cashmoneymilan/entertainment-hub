import * as cheerio from "cheerio";

const BASE = "https://mangapill.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36";

export async function GET() {
  try {
    const res = await fetch(BASE, { headers: { "User-Agent": UA }, next: { revalidate: 300 } });
    const html = await res.text();
    const $ = cheerio.load(html);

    const results: Array<{ id: string; title: string; image: string | null }> = [];

    $("a[href^='/manga/']").each((_, el) => {
      const href = $(el).attr("href") || "";
      const img = $(el).find("img");
      const title = img.attr("alt") || $(el).text().trim();
      const image = img.attr("data-src") || img.attr("src") || null;
      const id = href.replace("/manga/", "");

      if (id && title && !results.find((r) => r.id === id)) {
        results.push({ id, title, image });
      }
    });

    return Response.json({ results: results.slice(0, 20) });
  } catch {
    return Response.json({ results: [] });
  }
}
