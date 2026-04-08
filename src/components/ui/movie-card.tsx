"use client";

import Image from "next/image";
import Link from "next/link";
import { tmdbImage } from "@/lib/constants";

interface MovieCardProps {
  id: number;
  title: string;
  posterPath: string | null;
  year?: string;
  rating?: number;
  type: "movie" | "tv";
}

export function MovieCard({
  id,
  title,
  posterPath,
  year,
  rating,
  type,
}: MovieCardProps) {
  const href = type === "movie" ? `/movies/${id}` : `/tv/${id}`;

  return (
    <Link href={href} className="group block">
      <div className="relative aspect-[2/3] rounded-lg overflow-hidden bg-muted">
        <Image
          src={tmdbImage(posterPath, "w342")}
          alt={title}
          fill
          className="object-cover transition-transform group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
        />
        {rating && rating > 0 && (
          <div className="absolute top-2 right-2 size-7 rounded-full bg-black/70 flex items-center justify-center">
            <span className="text-[10px] font-bold text-yellow-400">
              {rating.toFixed(1)}
            </span>
          </div>
        )}
      </div>
      <div className="mt-1.5 space-y-0.5">
        <p className="text-xs font-medium truncate">{title}</p>
        {year && (
          <p className="text-[10px] text-muted-foreground">{year.slice(0, 4)}</p>
        )}
      </div>
    </Link>
  );
}
