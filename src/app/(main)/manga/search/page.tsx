"use client";

import { useState } from "react";
import { useMangaSearch } from "@/hooks/use-manga";
import { useDebounce } from "@/hooks/use-debounce";
import { MediaCard } from "@/components/ui/media-card";
import { ContentGrid } from "@/components/ui/content-grid";
import { Input } from "@/components/ui/input";

export default function MangaSearchPage() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);
  const { data } = useMangaSearch(debouncedQuery);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight">Search Manga</h1>
      <Input placeholder="Search manga..." value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-md" />
      {data?.results && data.results.length > 0 && (
        <ContentGrid>
          {data.results.map((m) => (
            <MediaCard key={m.id} id={m.id} title={m.title} image={m.image} type="manga" />
          ))}
        </ContentGrid>
      )}
    </div>
  );
}
