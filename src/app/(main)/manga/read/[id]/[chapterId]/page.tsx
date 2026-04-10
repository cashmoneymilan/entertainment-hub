"use client";

import { use } from "react";
import Link from "next/link";
import { useChapterPages, useMangaInfo } from "@/hooks/use-manga";
import { MangaReader } from "@/components/ui/manga-reader";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { getTitle } from "@/lib/constants";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

export default function MangaReadPage({
  params,
}: {
  params: Promise<{ id: string; chapterId: string }>;
}) {
  const { id: rawId, chapterId: rawChapterId } = use(params);
  const id = decodeURIComponent(rawId);
  const chapterId = decodeURIComponent(rawChapterId);
  const { data: pages, isLoading } = useChapterPages(id, chapterId);
  const { data: info } = useMangaInfo(id);

  const chapters = info?.chapters || [];
  const currentIdx = chapters.findIndex((c) => c.id === chapterId);
  const prevCh = currentIdx > 0 ? chapters[currentIdx - 1] : null;
  const nextCh = currentIdx < chapters.length - 1 ? chapters[currentIdx + 1] : null;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="size-8" render={<Link href={`/manga/${encodeURIComponent(id)}`} />}>
          <ArrowLeft className="size-4" />
        </Button>
        <h1 className="text-sm font-medium truncate">
          {info ? getTitle(info.title) : "Manga"} — {chapters[currentIdx]?.title || `Chapter ${chapters[currentIdx]?.chapterNumber || "?"}`}
        </h1>
      </div>

      <div className="flex items-center justify-center gap-2">
        {prevCh && (
          <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/manga/read/${encodeURIComponent(id)}/${encodeURIComponent(prevCh.id)}`} />}>
            <ChevronLeft className="size-3" /> Prev
          </Button>
        )}
        {nextCh && (
          <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/manga/read/${encodeURIComponent(id)}/${encodeURIComponent(nextCh.id)}`} />}>
            Next <ChevronRight className="size-3" />
          </Button>
        )}
      </div>

      {isLoading ? (
        <div className="max-w-3xl mx-auto space-y-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="w-full aspect-[2/3] rounded" />
          ))}
        </div>
      ) : pages && pages.length > 0 ? (
        <MangaReader pages={pages} />
      ) : (
        <p className="text-sm text-muted-foreground text-center py-8">
          No pages available for this chapter
        </p>
      )}

      <div className="flex items-center justify-center gap-2 pb-8">
        {prevCh && (
          <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/manga/read/${encodeURIComponent(id)}/${encodeURIComponent(prevCh.id)}`} />}>
            <ChevronLeft className="size-3" /> Previous Chapter
          </Button>
        )}
        {nextCh && (
          <Button variant="outline" size="sm" className="text-xs gap-1" render={<Link href={`/manga/read/${encodeURIComponent(id)}/${encodeURIComponent(nextCh.id)}`} />}>
            Next Chapter <ChevronRight className="size-3" />
          </Button>
        )}
      </div>
    </div>
  );
}
