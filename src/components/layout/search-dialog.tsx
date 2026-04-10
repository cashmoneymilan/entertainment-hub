"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { Search, Film, Tv, Play, BookOpen, X } from "lucide-react";
import { useDebounce } from "@/hooks/use-debounce";
import { getTitle } from "@/lib/constants";

interface SearchResult {
  id: string;
  title: string;
  type: "movie" | "tv" | "anime" | "manga";
  href: string;
}

const TYPE_ICONS = { movie: Film, tv: Tv, anime: Play, manga: BookOpen };
const TYPE_LABELS = { movie: "Movie", tv: "TV Show", anime: "Anime", manga: "Manga" };

export function SearchDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 300);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery("");
      setResults([]);
    }
  }, [open]);

  const search = useCallback(async (q: string) => {
    if (!q || q.length < 2) {
      setResults([]);
      return;
    }
    setLoading(true);
    try {
      const [movieRes, tvRes, mangaRes] = await Promise.allSettled([
        fetch(`/api/movies/search?q=${encodeURIComponent(q)}`).then((r) => r.json()),
        fetch(`/api/tv/search?q=${encodeURIComponent(q)}`).then((r) => r.json()),
        fetch(`/api/manga/search?q=${encodeURIComponent(q)}`).then((r) => r.json()),
      ]);

      const items: SearchResult[] = [];

      if (movieRes.status === "fulfilled" && movieRes.value?.results) {
        for (const r of movieRes.value.results.slice(0, 4)) {
          items.push({ id: String(r.id), title: r.title, type: "movie", href: `/movies/${r.id}` });
        }
      }
      if (tvRes.status === "fulfilled" && tvRes.value?.results) {
        for (const r of tvRes.value.results.slice(0, 4)) {
          items.push({ id: String(r.id), title: r.name, type: "tv", href: `/tv/${r.id}` });
        }
      }
      if (mangaRes.status === "fulfilled" && mangaRes.value?.results) {
        for (const r of mangaRes.value.results.slice(0, 4)) {
          items.push({ id: r.id, title: getTitle(r.title), type: "manga", href: `/manga/${encodeURIComponent(r.id)}` });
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

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]" onClick={() => onOpenChange(false)}>
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Dialog */}
      <div className="relative flex items-start justify-center pt-[15vh]" onClick={(e) => e.stopPropagation()}>
        <div className="w-full max-w-lg bg-[#111114] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
          {/* Search input */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
            <Search className="size-5 text-white/40 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              placeholder="Search movies, TV, manga..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm text-white placeholder:text-white/30 outline-none"
            />
            {query && (
              <button onClick={() => setQuery("")} className="text-white/30 hover:text-white/60">
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Results */}
          <div className="max-h-[400px] overflow-y-auto">
            {loading && (
              <div className="px-4 py-8 text-center text-sm text-white/30">Searching...</div>
            )}

            {!loading && results.length === 0 && query.length >= 2 && (
              <div className="px-4 py-8 text-center text-sm text-white/30">No results found</div>
            )}

            {!loading && results.length === 0 && query.length < 2 && (
              <div className="px-4 py-8 text-center text-sm text-white/30">Type to search...</div>
            )}

            {results.length > 0 && (
              <div className="py-2">
                {results.map((r) => {
                  const Icon = TYPE_ICONS[r.type];
                  return (
                    <button
                      key={`${r.type}-${r.id}`}
                      onClick={() => {
                        router.push(r.href);
                        onOpenChange(false);
                      }}
                      className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 transition-colors text-left"
                    >
                      <Icon className="size-4 text-white/40 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-white truncate">{r.title}</p>
                        <p className="text-[11px] text-white/40">{TYPE_LABELS[r.type]}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
