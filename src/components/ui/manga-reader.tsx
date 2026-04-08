"use client";

import Image from "next/image";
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
          <div key={page.page} className="relative w-full">
            <Image
              src={page.img}
              alt={`Page ${page.page}`}
              width={800}
              height={1200}
              className="w-full h-auto"
              loading={page.page <= 3 ? "eager" : "lazy"}
              unoptimized
            />
          </div>
        ))}
      </div>
    </div>
  );
}
