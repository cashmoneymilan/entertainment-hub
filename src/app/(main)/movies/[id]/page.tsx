"use client";

import { use, useState } from "react";
import Image from "next/image";
import { useMovie } from "@/hooks/use-movies";
import { tmdbImage, CINESRC_BASE } from "@/lib/constants";
import { StreamPlayer } from "@/components/ui/stream-player";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Star, ArrowLeft, Clock } from "lucide-react";
import Link from "next/link";

export default function MovieDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { data: movie, isLoading } = useMovie(Number(id));
  const [playing, setPlaying] = useState(false);

  if (isLoading) return <Skeleton className="w-full h-[60vh] rounded-xl" />;
  if (!movie) return <p className="text-muted-foreground">Movie not found</p>;

  const trailer = movie.videos?.results?.find((v) => v.site === "YouTube" && v.type === "Trailer");

  if (playing) {
    return (
      <div className="space-y-4 -mt-2">
        <Button variant="ghost" size="sm" className="gap-1 text-xs" onClick={() => setPlaying(false)}>
          <ArrowLeft className="size-3" /> Back to details
        </Button>
        <StreamPlayer
          embedUrl={`${CINESRC_BASE}/embed/movie/${movie.id}?color=%23a855f7&autoplay=true`}
          className="rounded-xl overflow-hidden"
        />
        <h2 className="text-xl font-bold">{movie.title}</h2>
      </div>
    );
  }

  return (
    <div className="space-y-8 -mt-2">
      {/* Cinematic hero */}
      <div className="relative h-[55vh] md:h-[65vh] rounded-xl overflow-hidden">
        <Image
          src={tmdbImage(movie.backdrop_path, "w1280")}
          alt={movie.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 gradient-overlay-bottom" />
        <div className="absolute inset-0 gradient-overlay-left" />

        {/* Play button center */}
        <button
          onClick={() => setPlaying(true)}
          className="absolute inset-0 flex items-center justify-center group/play"
        >
          <div className="size-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover/play:bg-primary/80 group-hover/play:scale-110 transition-all duration-300">
            <Play className="size-8 fill-white text-white ml-1" />
          </div>
        </button>

        {/* Content overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
          <div className="flex gap-6 items-end max-w-4xl">
            {/* Poster */}
            <div className="hidden md:block w-36 shrink-0">
              <Image
                src={tmdbImage(movie.poster_path, "w342")}
                alt={movie.title}
                width={144}
                height={216}
                className="rounded-lg shadow-2xl"
              />
            </div>

            <div className="space-y-3 flex-1">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{movie.title}</h1>

              <div className="flex items-center gap-3 text-sm">
                {movie.release_date && <span className="text-foreground/70">{movie.release_date.slice(0, 4)}</span>}
                {movie.runtime && (
                  <span className="flex items-center gap-1 text-foreground/70">
                    <Clock className="size-3" /> {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                  </span>
                )}
                {movie.vote_average > 0 && (
                  <Badge variant="secondary" className="text-xs bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                    <Star className="size-3 mr-0.5" /> {movie.vote_average.toFixed(1)}
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5">
                {movie.genres?.map((g) => (
                  <Badge key={g.id} variant="outline" className="text-[11px]">{g.name}</Badge>
                ))}
              </div>

              <p className="text-sm text-foreground/70 leading-relaxed line-clamp-3 max-w-2xl">
                {movie.overview}
              </p>

              <div className="flex gap-3 pt-1">
                <Button size="lg" className="gap-2 font-semibold" onClick={() => setPlaying(true)}>
                  <Play className="size-4 fill-current" /> Watch Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cast */}
      {movie.credits?.cast && movie.credits.cast.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold mb-4">Cast</h2>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {movie.credits.cast.slice(0, 12).map((c) => (
              <div key={c.id} className="shrink-0 w-20 text-center">
                <div className="size-20 rounded-full bg-muted overflow-hidden">
                  {c.profile_path && (
                    <Image src={tmdbImage(c.profile_path, "w185")} alt={c.name} width={80} height={80} className="object-cover size-20" />
                  )}
                </div>
                <p className="text-[11px] mt-2 font-medium truncate">{c.name}</p>
                <p className="text-[10px] text-muted-foreground truncate">{c.character}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Trailer */}
      {trailer && (
        <section>
          <h2 className="text-lg font-semibold mb-4">Trailer</h2>
          <div className="aspect-video max-w-3xl rounded-xl overflow-hidden">
            <iframe src={`https://www.youtube.com/embed/${trailer.key}`} width="100%" height="100%" allowFullScreen />
          </div>
        </section>
      )}
    </div>
  );
}
