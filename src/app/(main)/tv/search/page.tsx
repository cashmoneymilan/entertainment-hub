"use client";

import { useState } from "react";
import { useTVSearch } from "@/hooks/use-movies";
import { useDebounce } from "@/hooks/use-debounce";
import { MovieCard } from "@/components/ui/movie-card";
import { ContentGrid } from "@/components/ui/content-grid";
import { Input } from "@/components/ui/input";

export default function TVSearchPage() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);
  const { data } = useTVSearch(debouncedQuery);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight">Search TV Shows</h1>
      <Input placeholder="Search TV shows..." value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-md" />
      {data?.results && data.results.length > 0 && (
        <ContentGrid>
          {data.results.map((s) => (
            <MovieCard key={s.id} id={s.id} title={s.name} posterPath={s.poster_path} year={s.first_air_date} rating={s.vote_average} type="tv" />
          ))}
        </ContentGrid>
      )}
    </div>
  );
}
