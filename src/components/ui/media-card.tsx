"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ScoreBadge } from "@/components/ui/score-badge";
import { getTitle } from "@/lib/constants";

interface MediaCardProps {
  id: string;
  title: string | { romaji?: string; english?: string; native?: string };
  image?: string;
  score?: number;
  format?: string;
  type: "anime" | "manga";
  episodes?: number;
  chapters?: number;
  status?: string;
}

export function MediaCard({
  id,
  title,
  image,
  score,
  format,
  type,
  episodes,
  chapters,
  status,
}: MediaCardProps) {
  const displayTitle = getTitle(title);
  const href = type === "anime" ? `/anime/${id}` : `/manga/${id}`;

  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[3/4] rounded-lg overflow-hidden bg-muted">
        {image && (
          <Image
            src={image}
            alt={displayTitle}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {format && (
            <Badge variant="secondary" className="text-[10px]">
              {format}
            </Badge>
          )}
        </div>
        {score && (
          <div className="absolute top-2 right-2">
            <ScoreBadge score={score} />
          </div>
        )}
      </div>
      <div className="mt-1.5 space-y-0.5">
        <p className="text-xs font-medium truncate">{displayTitle}</p>
        <p className="text-[10px] text-muted-foreground">
          {episodes ? `${episodes} episodes` : chapters ? `${chapters} chapters` : status || ""}
        </p>
      </div>
    </Link>
  );
}
