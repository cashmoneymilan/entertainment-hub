import { NextRequest } from "next/server";
import * as cheerio from "cheerio";

const BASE = "https://mangapill.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36";

export async function GET(request: NextRequest) {
  try {
    const q = request.nextUrl.searchParams.get("q") || "";
    if (!q) return Response.json({ results: [] });

    const res = await fetch(`${BASE}/search?q=${encodeURIComponent(q)}`, {
      headers: { "User-Agent": UA },
    });
    const html = await res.text();
    const $ = cheerio.load(html);

    const results: Array<{ id: string; title: string; image: string | null }> = [];

    $("a[href^='/manga/']").each((_, el) => {
      const href = $(el).attr("href") || "";
      // Replace slash with double-dash so it works as a single URL segment
      const id = href.replace("/manga/", "").replace(/\//g, "--");
      if (!id || results.find((r) => r.id === id)) return;

      const img = $(el).find("img");
      const image = img.attr("data-src") || img.attr("src") || null;
      // Title is in a sibling div with font-black class
      const parent = $(el).parent();
      const title = parent.find(".font-black").first().text().trim() ||
                    img.attr("alt")?.replace(/(.+)\s\1$/, "$1").trim() || // Remove duplicate alt text
                    "";

      if (title) {
        results.push({ id, title, image });
      }
    });

    return Response.json({ results });
  } catch {
    return Response.json({ results: [] });
  }
}
