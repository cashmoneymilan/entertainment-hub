"use client";

import type { ChapterPage } from "@/types/manga";

interface MangaReaderProps {
  pages: ChapterPage[];
  className?: string;
}

export function MangaReader({ pages, className }: MangaReaderProps) {
  return (
    <div className={className}>
      <div className="max-w-3xl mx-auto space-y-1">
        {pages.map((page) => (
          <div key={page.page} className="relative w-full min-h-[200px] bg-muted/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={page.img}
              alt={`Page ${page.page}`}
              className="w-full h-auto"
              loading={page.page <= 3 ? "eager" : "lazy"}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
