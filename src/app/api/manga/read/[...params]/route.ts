const MANGADEX = "https://api.mangadex.org";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ params: string[] }> }
) {
  try {
    const { params: segments } = await params;
    // Last segment is the chapter ID
    const chapterId = segments[segments.length - 1];

    const res = await fetch(`${MANGADEX}/at-home/server/${chapterId}`);
    const data = await res.json();

    const baseUrl = data.baseUrl;
    const hash = data.chapter?.hash;
    const pages = (data.chapter?.data || []).map((filename: string, i: number) => ({
      page: i + 1,
      img: `${baseUrl}/data/${hash}/${filename}`,
    }));

    return Response.json(pages);
  } catch {
    return Response.json([]);
  }
}
