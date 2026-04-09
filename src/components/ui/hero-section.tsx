"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Play, Info } from "lucide-react";
import { tmdbImage, getTitle } from "@/lib/constants";

interface HeroItem {
  id: string | number;
  title: string;
  description?: string;
  backdropUrl: string;
  href: string;
  playHref?: string;
  badges?: string[];
  rating?: number;
  type: "movie" | "tv" | "anime";
}

export function HeroSection({ items }: { items: HeroItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (items.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((i) => (i + 1) % items.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [items.length]);

  if (!items.length) return null;
  const item = items[activeIndex];

  return (
    <div className="relative w-full h-[50vh] md:h-[60vh] rounded-xl overflow-hidden">
      {/* Backdrop */}
      {items.map((it, i) => (
        <div
          key={it.id}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === activeIndex ? 1 : 0 }}
        >
          <Image
            src={it.backdropUrl}
            alt={it.title}
            fill
            className="object-cover"
            priority={i === 0}
            unoptimized
          />
        </div>
      ))}

      {/* Gradient overlays */}
      <div className="absolute inset-0 gradient-overlay-bottom" />
      <div className="absolute inset-0 gradient-overlay-left" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 pb-10 md:pb-14 space-y-3 max-w-2xl">
        <div className="flex items-center gap-2">
          {item.rating && item.rating > 0 && (
            <Badge variant="secondary" className="text-xs bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
              ★ {item.rating.toFixed(1)}
            </Badge>
          )}
          {item.badges?.map((b) => (
            <Badge key={b} variant="outline" className="text-[10px]">{b}</Badge>
          ))}
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
          {item.title}
        </h1>

        {item.description && (
          <p className="text-sm md:text-base text-foreground/80 line-clamp-2 leading-relaxed max-w-lg">
            {item.description}
          </p>
        )}

        <div className="flex items-center gap-3 pt-1">
          <Button size="lg" className="gap-2 text-sm font-semibold" render={<Link href={item.playHref || item.href} />}>
            <Play className="size-4 fill-current" /> Play
          </Button>
          <Button variant="secondary" size="lg" className="gap-2 text-sm bg-white/10 hover:bg-white/20 border-0" render={<Link href={item.href} />}>
            <Info className="size-4" /> More Info
          </Button>
        </div>
      </div>

      {/* Dots indicator */}
      {items.length > 1 && (
        <div className="absolute bottom-6 right-6 md:right-10 flex gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === activeIndex ? "w-6 bg-primary" : "w-1.5 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
