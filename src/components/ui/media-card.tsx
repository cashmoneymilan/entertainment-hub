"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { getTitle } from "@/lib/constants";
import { Play } from "lucide-react";

interface MediaCardProps {
  id: string;
  title: string | Record<string, string>;
  image?: string;
  score?: number;
  format?: string;
  type: "anime" | "manga";
  episodes?: number;
  chapters?: number;
  status?: string;
  genres?: string[];
}

export const MediaCard = memo(function MediaCard({
  id,
  title,
  image,
  score,
  format,
  type,
  episodes,
  chapters,
  status,
  genres,
}: MediaCardProps) {
  const displayTitle = getTitle(title);
  const href = type === "anime" ? `/anime/${id}` : `/manga/${encodeURIComponent(id)}`;

  return (
    <Link href={href} className="group block shrink-0 w-[160px] md:w-[180px]">
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted card-hover">
        {image && (
          <Image
            src={image}
            alt={displayTitle}
            fill
            className="object-cover"
            sizes="180px"
            unoptimized
          />
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        {/* Score */}
        {score && score > 0 && (
          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm">
            <span className="text-[10px] font-bold text-yellow-400">★ {score}</span>
          </div>
        )}

        {/* Hover content */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
          <p className="text-xs font-semibold leading-tight mb-1">{displayTitle}</p>
          <div className="flex items-center gap-1.5 flex-wrap">
            {format && <Badge variant="secondary" className="text-[9px] px-1 py-0">{format}</Badge>}
            {status && <span className="text-[9px] text-muted-foreground">{status}</span>}
          </div>
          {episodes ? (
            <p className="text-[10px] text-muted-foreground mt-0.5">{episodes} episodes</p>
          ) : chapters ? (
            <p className="text-[10px] text-muted-foreground mt-0.5">{chapters} chapters</p>
          ) : null}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="size-6 rounded-full bg-primary flex items-center justify-center">
              <Play className="size-3 fill-current text-primary-foreground" />
            </div>
            <span className="text-[10px] font-medium">{type === "anime" ? "Watch" : "Read"}</span>
          </div>
        </div>
      </div>
      <p className="text-xs font-medium truncate mt-1.5 px-0.5 group-hover:text-primary transition-colors">{displayTitle}</p>
    </Link>
  );
});
