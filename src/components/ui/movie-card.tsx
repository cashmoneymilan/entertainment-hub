"use client";

import { memo } from "react";
import Image from "next/image";
import Link from "next/link";
import { tmdbImage } from "@/lib/constants";
import { Play } from "lucide-react";

interface MovieCardProps {
  id: number;
  title: string;
  posterPath: string | null;
  year?: string;
  rating?: number;
  type: "movie" | "tv";
  overview?: string;
}

export const MovieCard = memo(function MovieCard({
  id,
  title,
  posterPath,
  year,
  rating,
  type,
  overview,
}: MovieCardProps) {
  const href = type === "movie" ? `/movies/${id}` : `/tv/${id}`;

  return (
    <Link href={href} className="group block shrink-0 w-[160px] md:w-[180px]">
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-muted card-hover">
        <Image
          src={tmdbImage(posterPath, "w342")}
          alt={title}
          fill
          className="object-cover"
          sizes="180px"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

        {/* Rating badge */}
        {rating && rating > 0 && (
          <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-black/60 backdrop-blur-sm">
            <span className="text-[10px] font-bold text-yellow-400">★ {rating.toFixed(1)}</span>
          </div>
        )}

        {/* Hover content */}
        <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-200">
          <p className="text-xs font-semibold leading-tight mb-1">{title}</p>
          {year && <p className="text-[10px] text-muted-foreground">{year.slice(0, 4)}</p>}
          {overview && <p className="text-[10px] text-muted-foreground line-clamp-2 mt-0.5">{overview}</p>}
          <div className="flex items-center gap-1 mt-1.5">
            <div className="size-6 rounded-full bg-primary flex items-center justify-center">
              <Play className="size-3 fill-current text-primary-foreground" />
            </div>
            <span className="text-[10px] font-medium">Watch</span>
          </div>
        </div>
      </div>
      <p className="text-xs font-medium truncate mt-1.5 px-0.5 group-hover:text-primary transition-colors">{title}</p>
    </Link>
  );
});
