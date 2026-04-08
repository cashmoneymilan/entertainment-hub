"use client";

import { useState } from "react";
import { useMovieSearch } from "@/hooks/use-movies";
import { useDebounce } from "@/hooks/use-debounce";
import { MovieCard } from "@/components/ui/movie-card";
import { ContentGrid } from "@/components/ui/content-grid";
import { Input } from "@/components/ui/input";

export default function MovieSearchPage() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query);
  const { data } = useMovieSearch(debouncedQuery);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight">Search Movies</h1>
      <Input
        placeholder="Search movies..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="max-w-md"
      />
      {data?.results && data.results.length > 0 && (
        <ContentGrid>
          {data.results.map((m) => (
            <MovieCard key={m.id} id={m.id} title={m.title} posterPath={m.poster_path} year={m.release_date} rating={m.vote_average} type="movie" />
          ))}
        </ContentGrid>
      )}
    </div>
  );
}
