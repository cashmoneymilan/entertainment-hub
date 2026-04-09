"use client";

import { useState, useEffect } from "react";
import { useMultiviewStore, type PanelContent, type LayoutMode } from "@/stores/multiview-store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X, Maximize2, Minimize2, Volume2, VolumeX, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDebounce } from "@/hooks/use-debounce";
import { getTitle } from "@/lib/constants";
import useSWR from "swr";
import type { Match } from "@/types/sports";

const fetcher = (url: string) => fetch(url).then((r) => r.json());

function PanelRenderer({ content, muted }: { content: PanelContent; muted: boolean }) {
  if (content.embedUrl) {
    return (
      <iframe
        src={content.embedUrl + (muted ? "" : "")}
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; fullscreen; picture-in-picture"
        className="absolute inset-0"
      />
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
      {content.title}
    </div>
  );
}

function AddContentDialog({
  open,
  onOpenChange,
  onAdd,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (content: PanelContent) => void;
}) {
  const [movieQuery, setMovieQuery] = useState("");
  const [tvQuery, setTvQuery] = useState("");
  const debouncedMovie = useDebounce(movieQuery);
  const debouncedTv = useDebounce(tvQuery);

  const { data: liveMatches } = useSWR<Match[]>(open ? "/api/matches/live" : null, fetcher);
  const { data: movieResults } = useSWR(
    debouncedMovie ? `/api/movies/search?q=${encodeURIComponent(debouncedMovie)}` : null,
    fetcher
  );
  const { data: tvResults } = useSWR(
    debouncedTv ? `/api/tv/search?q=${encodeURIComponent(debouncedTv)}` : null,
    fetcher
  );

  const addMatch = (match: Match) => {
    const src = match.sources[0];
    if (!src) return;
    onAdd({
      type: "sports",
      title: match.title,
      embedUrl: `https://streamed.pk/watch/${src.id}/${src.source}/1`,
    });
    onOpenChange(false);
  };

  const addMovie = (movie: { id: number; title: string }) => {
    onAdd({
      type: "movie",
      title: movie.title,
      embedUrl: `https://cinesrc.st/embed/movie/${movie.id}?color=%23a855f7&autoplay=true`,
    });
    onOpenChange(false);
  };

  const addTV = (show: { id: number; name: string }) => {
    onAdd({
      type: "tv",
      title: show.name,
      embedUrl: `https://cinesrc.st/embed/tv/${show.id}?s=1&e=1&color=%23a855f7&autoplay=true`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[80vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-sm">Add Content to Panel</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="sports" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="w-full shrink-0">
            <TabsTrigger value="sports" className="text-xs">Sports</TabsTrigger>
            <TabsTrigger value="movie" className="text-xs">Movies</TabsTrigger>
            <TabsTrigger value="tv" className="text-xs">TV Shows</TabsTrigger>
          </TabsList>

          <TabsContent value="sports" className="flex-1 overflow-y-auto space-y-1 mt-2">
            {liveMatches && liveMatches.length > 0 ? (
              liveMatches.map((m) => (
                <button
                  key={m.id}
                  onClick={() => addMatch(m)}
                  className="w-full text-left p-2 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
                >
                  <p className="text-xs font-medium">{m.title}</p>
                  <p className="text-[10px] text-muted-foreground">{m.category}</p>
                </button>
              ))
            ) : (
              <p className="text-xs text-muted-foreground py-4 text-center">No live matches</p>
            )}
          </TabsContent>

          <TabsContent value="movie" className="flex-1 overflow-y-auto space-y-2 mt-2">
            <Input
              placeholder="Search movies..."
              value={movieQuery}
              onChange={(e) => setMovieQuery(e.target.value)}
              className="shrink-0"
            />
            {movieResults?.results?.map((m: { id: number; title: string; release_date?: string }) => (
              <button
                key={m.id}
                onClick={() => addMovie(m)}
                className="w-full text-left p-2 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
              >
                <p className="text-xs font-medium">{m.title}</p>
                {m.release_date && <p className="text-[10px] text-muted-foreground">{m.release_date.slice(0, 4)}</p>}
              </button>
            ))}
          </TabsContent>

          <TabsContent value="tv" className="flex-1 overflow-y-auto space-y-2 mt-2">
            <Input
              placeholder="Search TV shows..."
              value={tvQuery}
              onChange={(e) => setTvQuery(e.target.value)}
              className="shrink-0"
            />
            {tvResults?.results?.map((s: { id: number; name: string; first_air_date?: string }) => (
              <button
                key={s.id}
                onClick={() => addTV(s)}
                className="w-full text-left p-2 rounded-lg border border-border/50 hover:border-primary/30 transition-colors"
              >
                <p className="text-xs font-medium">{s.name}</p>
                {s.first_air_date && <p className="text-[10px] text-muted-foreground">{s.first_air_date.slice(0, 4)}</p>}
              </button>
            ))}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}

export default function MultiviewPage() {
  const {
    layout, panels, audioFocusIndex, maximizedIndex,
    setLayout, setPanel, removePanel, setAudioFocus, setMaximized,
  } = useMultiviewStore();

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [addingPanelIndex, setAddingPanelIndex] = useState(0);
  const panelCount = layout === "2-panel" ? 2 : layout === "3-panel" ? 3 : 4;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key >= "1" && e.key <= "4") {
        const idx = Number(e.key) - 1;
        if (idx < panelCount) setAudioFocus(idx);
      }
      if (e.key === "f" || e.key === "F") {
        setMaximized(maximizedIndex !== null ? null : audioFocusIndex);
      }
      if (e.key === "Escape") setMaximized(null);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [panelCount, audioFocusIndex, maximizedIndex, setAudioFocus, setMaximized]);

  const gridClass =
    layout === "2-panel"
      ? "grid-cols-2"
      : layout === "3-panel"
        ? "grid-cols-2 grid-rows-2"
        : "grid-cols-2 grid-rows-2";

  return (
    <div className="space-y-3 h-[calc(100dvh-6rem)]">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-bold tracking-tight flex items-center gap-2">
          <LayoutGrid className="size-4" /> Multi-View
        </h1>
        <div className="flex items-center gap-2">
          <Select value={layout} onValueChange={(v) => setLayout((v ?? "4-panel") as LayoutMode)}>
            <SelectTrigger className="w-32 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2-panel">2 Panels</SelectItem>
              <SelectItem value="3-panel">3 Panels</SelectItem>
              <SelectItem value="4-panel">4 Panels</SelectItem>
            </SelectContent>
          </Select>
          <div className="text-[10px] text-muted-foreground hidden md:block">
            1-4: focus | F: fullscreen | Esc: exit
          </div>
        </div>
      </div>

      <div className={cn("grid gap-2 flex-1 h-full", gridClass)}>
        {Array.from({ length: panelCount }).map((_, i) => {
          if (maximizedIndex !== null && maximizedIndex !== i) return null;
          const content = panels[i];
          const isFocused = audioFocusIndex === i;

          return (
            <div
              key={i}
              className={cn(
                "relative rounded-lg overflow-hidden bg-black border-2 transition-colors min-h-[200px]",
                isFocused ? "border-primary" : "border-border/30",
                maximizedIndex === i && "col-span-2 row-span-2",
                layout === "3-panel" && i === 0 && maximizedIndex === null && "row-span-2"
              )}
              onClick={() => setAudioFocus(i)}
            >
              {content ? (
                <>
                  <PanelRenderer content={content} muted={!isFocused} />
                  <div className="absolute top-1 left-1 right-1 flex items-center justify-between z-10 opacity-0 hover:opacity-100 transition-opacity">
                    <Badge variant="secondary" className="text-[9px] bg-black/70 text-white border-0">
                      {isFocused ? <Volume2 className="size-2.5 mr-1" /> : <VolumeX className="size-2.5 mr-1" />}
                      {content.title}
                    </Badge>
                    <div className="flex gap-0.5">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-6 bg-black/50 hover:bg-black/70 text-white"
                        onClick={(e) => { e.stopPropagation(); setMaximized(maximizedIndex === i ? null : i); }}
                      >
                        {maximizedIndex === i ? <Minimize2 className="size-3" /> : <Maximize2 className="size-3" />}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-6 bg-black/50 hover:bg-red-500/70 text-white"
                        onClick={(e) => { e.stopPropagation(); removePanel(i); }}
                      >
                        <X className="size-3" />
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <button
                  onClick={() => { setAddingPanelIndex(i); setAddDialogOpen(true); }}
                  className="size-full min-h-32 flex flex-col items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                >
                  <Plus className="size-6" />
                  <span className="text-xs">Add Content</span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      <AddContentDialog
        open={addDialogOpen}
        onOpenChange={setAddDialogOpen}
        onAdd={(content) => setPanel(addingPanelIndex, content)}
      />
    </div>
  );
}
