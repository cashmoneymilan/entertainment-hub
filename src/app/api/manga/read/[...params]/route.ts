import * as cheerio from "cheerio";

const BASE = "https://mangapill.com";
const UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ params: string[] }> }
) {
  try {
    const { params: segments } = await params;
    const chapterId = segments[segments.length - 1];

    const res = await fetch(`${BASE}/chapters/${chapterId}`, {
      headers: { "User-Agent": UA },
      next: { revalidate: 600 },
    });
    const html = await res.text();
    const $ = cheerio.load(html);

    const pages: Array<{ page: number; img: string }> = [];

    $("chapter-page img, img.js-page").each((i, el) => {
      const src = $(el).attr("data-src") || $(el).attr("src") || "";
      if (src && src.startsWith("http")) {
        pages.push({ page: i + 1, img: src });
      }
    });

    // Fallback
    if (pages.length === 0) {
      $(".container--reader img, picture img").each((i, el) => {
        const src = $(el).attr("data-src") || $(el).attr("src") || "";
        if (src && src.startsWith("http")) {
          pages.push({ page: i + 1, img: src });
        }
      });
    }

    return Response.json(pages);
  } catch {
    return Response.json([]);
  }
}
