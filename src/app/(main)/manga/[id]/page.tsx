"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useMangaInfo } from "@/hooks/use-manga";
import { getTitle } from "@/lib/constants";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Download } from "lucide-react";

export default function MangaDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: rawId } = use(params);
  const id = decodeURIComponent(rawId);
  const { data: info, isLoading } = useMangaInfo(id);

  if (isLoading) return <div className="space-y-4"><Skeleton className="h-40 rounded-lg" /><Skeleton className="h-8 w-48" /></div>;
  if (!info) return <p className="text-muted-foreground">Manga not found</p>;

  const title = getTitle(info.title);
  const chapters = info.chapters || [];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex gap-4">
        {info.image && (
          <Image src={info.image} alt={title} width={128} height={192} className="rounded-lg shrink-0" unoptimized />
        )}
        <div className="space-y-2 flex-1">
          <h1 className="text-xl font-bold">{title}</h1>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            {info.status && <span>{info.status}</span>}
            {chapters.length > 0 && <span>{chapters.length} chapters</span>}
          </div>
          <div className="flex flex-wrap gap-1">
            {info.genres?.map((g) => <Badge key={g} variant="secondary" className="text-[10px]">{g}</Badge>)}
          </div>
          {info.description && <p className="text-xs text-muted-foreground leading-relaxed">{info.description}</p>}
          <Button variant="outline" size="sm" className="text-xs gap-1">
            <Download className="size-3" /> Download All (EPUB)
          </Button>
        </div>
      </div>

      {/* Chapters */}
      {chapters.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-3">Chapters</h2>
          <div className="space-y-1 max-h-[600px] overflow-y-auto">
            {chapters.map((ch) => (
              <Link
                key={ch.id}
                href={`/manga/read/${encodeURIComponent(id)}/${encodeURIComponent(ch.id)}`}
                className="flex items-center gap-2 p-2 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
              >
                <BookOpen className="size-4 text-muted-foreground shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium truncate">
                    {ch.title || `Chapter ${ch.chapterNumber || "?"}`}
                  </p>
                  {ch.releaseDate && <p className="text-[10px] text-muted-foreground">{ch.releaseDate}</p>}
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
