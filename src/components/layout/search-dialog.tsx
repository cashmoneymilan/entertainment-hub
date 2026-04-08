"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Film, Tv, Play, BookOpen, Trophy } from "lucide-react";
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
} from "@/components/ui/command";
import { useDebounce } from "@/hooks/use-debounce";
import { getTitle } from "@/lib/constants";

interface SearchResult {
  id: string;
  title: string;
  type: "sports" | "movie" | "tv" | "anime" | "manga" | "footballia";
  href: string;
  image?: string;
}

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async (q: string) => {
    if (!q || q.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const [animeRes, mangaRes, movieRes, tvRes] = await Promise.allSettled([
        fetch(`/api/anime/search?query=${encodeURIComponent(q)}`).then((r) => r.json()),
        fetch(`/api/manga/search?q=${encodeURIComponent(q)}`).then((r) => r.json()),
        fetch(`/api/movies/search?q=${encodeURIComponent(q)}`).then((r) => r.json()),
        fetch(`/api/tv/search?q=${encodeURIComponent(q)}`).then((r) => r.json()),
      ]);

      const items: SearchResult[] = [];

      if (animeRes.status === "fulfilled" && animeRes.value?.results) {
        for (const r of animeRes.value.results.slice(0, 5)) {
          items.push({
            id: r.id,
            title: getTitle(r.title),
            type: "anime",
            href: `/anime/${r.id}`,
            image: r.image,
          });
        }
      }
      if (mangaRes.status === "fulfilled" && mangaRes.value?.results) {
        for (const r of mangaRes.value.results.slice(0, 5)) {
          items.push({
            id: r.id,
            title: getTitle(r.title),
            type: "manga",
            href: `/manga/${r.id}`,
            image: r.image,
          });
        }
      }
      if (movieRes.status === "fulfilled" && movieRes.value?.results) {
        for (const r of movieRes.value.results.slice(0, 5)) {
          items.push({
            id: String(r.id),
            title: r.title,
            type: "movie",
            href: `/movies/${r.id}`,
          });
        }
      }
      if (tvRes.status === "fulfilled" && tvRes.value?.results) {
        for (const r of tvRes.value.results.slice(0, 5)) {
          items.push({
            id: String(r.id),
            title: r.name,
            type: "tv",
            href: `/tv/${r.id}`,
          });
        }
      }

      setResults(items);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    search(debouncedQuery);
  }, [debouncedQuery, search]);

  const typeIcon = {
    sports: Tv,
    movie: Film,
    tv: Tv,
    anime: Play,
    manga: BookOpen,
    footballia: Trophy,
  };

  const grouped = results.reduce(
    (acc, r) => {
      if (!acc[r.type]) acc[r.type] = [];
      acc[r.type].push(r);
      return acc;
    },
    {} as Record<string, SearchResult[]>
  );

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput
        placeholder="Search anime, manga, movies, TV shows..."
        value={query}
        onValueChange={setQuery}
      />
      <CommandList>
        <CommandEmpty>
          {loading ? "Searching..." : "No results found."}
        </CommandEmpty>
        {Object.entries(grouped).map(([type, items]) => {
          const Icon = typeIcon[type as keyof typeof typeIcon] || Film;
          return (
            <CommandGroup key={type} heading={type.charAt(0).toUpperCase() + type.slice(1)}>
              {items.map((item) => (
                <CommandItem
                  key={`${item.type}-${item.id}`}
                  onSelect={() => {
                    router.push(item.href);
                    onOpenChange(false);
                    setQuery("");
                  }}
                >
                  <Icon className="mr-2 size-4 text-muted-foreground" />
                  <span>{item.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          );
        })}
      </CommandList>
    </CommandDialog>
  );
}
