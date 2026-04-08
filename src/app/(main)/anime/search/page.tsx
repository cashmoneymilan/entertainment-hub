"use client";

import { useState } from "react";
import { useAnimeSearch } from "@/hooks/use-anime";
import { useDebounce } from "@/hooks/use-debounce";
import { MediaCard } from "@/components/ui/media-card";
import { ContentGrid } from "@/components/ui/content-grid";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const GENRES = ["Action", "Adventure", "Comedy", "Drama", "Fantasy", "Horror", "Mecha", "Music", "Mystery", "Psychological", "Romance", "Sci-Fi", "Slice of Life", "Sports", "Supernatural", "Thriller"];
const SORTS = ["TRENDING_DESC", "POPULARITY_DESC", "SCORE_DESC", "START_DATE_DESC"];

export default function AnimeSearchPage() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("");
  const [sort, setSort] = useState("TRENDING_DESC");
  const debouncedQuery = useDebounce(query);
  const { data } = useAnimeSearch(debouncedQuery, genre, sort);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold tracking-tight">Search Anime</h1>
      <div className="flex gap-2 flex-wrap">
        <Input placeholder="Search anime..." value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-md" />
        <Select value={genre} onValueChange={(v) => setGenre(v ?? "")}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Genre" /></SelectTrigger>
          <SelectContent>{GENRES.map((g) => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
        </Select>
        <Select value={sort} onValueChange={(v) => setSort(v ?? "TRENDING_DESC")}>
          <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
          <SelectContent>{SORTS.map((s) => <SelectItem key={s} value={s}>{s.replace("_DESC", "").replace("_", " ")}</SelectItem>)}</SelectContent>
        </Select>
      </div>
      {data?.results && data.results.length > 0 && (
        <ContentGrid>
          {data.results.map((a) => (
            <MediaCard key={a.id} id={a.id} title={a.title} image={a.image} score={a.rating} type="anime" episodes={a.totalEpisodes} status={a.status} />
          ))}
        </ContentGrid>
      )}
    </div>
  );
}
