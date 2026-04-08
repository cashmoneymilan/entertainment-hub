"use client";

import { use, useState } from "react";
import Image from "next/image";
import { useMovie } from "@/hooks/use-movies";
import { tmdbImage, CINESRC_BASE } from "@/lib/constants";
import { StreamPlayer } from "@/components/ui/stream-player";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Star } from "lucide-react";

export default function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: movie, isLoading } = useMovie(Number(id));
  const [playing, setPlaying] = useState(false);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="w-full aspect-video rounded-lg" />
        <Skeleton className="h-8 w-64" />
      </div>
    );
  }

  if (!movie) return <p className="text-muted-foreground">Movie not found</p>;

  const trailer = movie.videos?.results?.find(
    (v) => v.site === "YouTube" && v.type === "Trailer"
  );

  return (
    <div className="space-y-6 max-w-5xl">
      {playing ? (
        <StreamPlayer
          embedUrl={`${CINESRC_BASE}/embed/movie/${movie.id}?color=%23a855f7&autoplay=true`}
        />
      ) : (
        <div className="relative aspect-video rounded-lg overflow-hidden bg-muted">
          <Image
            src={tmdbImage(movie.backdrop_path, "w1280")}
            alt={movie.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <Button size="lg" onClick={() => setPlaying(true)} className="gap-2">
              <Play className="size-5" /> Watch Now
            </Button>
          </div>
        </div>
      )}

      <div className="flex gap-4">
        <div className="w-32 shrink-0 hidden md:block">
          <Image
            src={tmdbImage(movie.poster_path, "w342")}
            alt={movie.title}
            width={128}
            height={192}
            className="rounded-lg"
          />
        </div>
        <div className="space-y-2 flex-1">
          <h1 className="text-xl font-bold">{movie.title}</h1>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {movie.release_date && <span>{movie.release_date.slice(0, 4)}</span>}
            {movie.runtime && <span>{movie.runtime} min</span>}
            {movie.vote_average > 0 && (
              <span className="flex items-center gap-1">
                <Star className="size-3 text-yellow-400" />
                {movie.vote_average.toFixed(1)}
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {movie.genres?.map((g) => (
              <Badge key={g.id} variant="secondary" className="text-[10px]">
                {g.name}
              </Badge>
            ))}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {movie.overview}
          </p>
        </div>
      </div>

      {/* Cast */}
      {movie.credits?.cast && movie.credits.cast.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-2">Cast</h2>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {movie.credits.cast.slice(0, 10).map((c) => (
              <div key={c.id} className="shrink-0 w-16 text-center">
                <div className="size-16 rounded-full bg-muted overflow-hidden">
                  {c.profile_path && (
                    <Image
                      src={tmdbImage(c.profile_path, "w185")}
                      alt={c.name}
                      width={64}
                      height={64}
                      className="object-cover size-16"
                    />
                  )}
                </div>
                <p className="text-[10px] mt-1 truncate">{c.name}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trailer */}
      {trailer && !playing && (
        <section>
          <h2 className="text-sm font-semibold mb-2">Trailer</h2>
          <div className="aspect-video max-w-2xl rounded-lg overflow-hidden">
            <iframe
              src={`https://www.youtube.com/embed/${trailer.key}`}
              width="100%"
              height="100%"
              allowFullScreen
              className="rounded-lg"
            />
          </div>
        </section>
      )}
    </div>
  );
}
