"use client";

import { useState, useEffect, useCallback } from "react";
import { useMultiviewStore, type PanelContent, type LayoutMode } from "@/stores/multiview-store";
import { StreamPlayer } from "@/components/ui/stream-player";
import { VideoPlayer } from "@/components/ui/video-player";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, X, Maximize2, Minimize2, Volume2, VolumeX, LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";

function PanelRenderer({ content, muted }: { content: PanelContent; muted: boolean }) {
  if (content.embedUrl) {
    return (
      <iframe
        src={content.embedUrl}
        width="100%"
        height="100%"
        frameBorder="0"
        allowFullScreen
        allow="autoplay; fullscreen; picture-in-picture"
        className="absolute inset-0"
      />
    );
  }
  if (content.streamUrl) {
    return (
      <video
        src={content.streamUrl}
        className="absolute inset-0 w-full h-full object-contain bg-black"
        controls
        muted={muted}
        autoPlay
      />
    );
  }
  return (
    <div className="absolute inset-0 flex items-center justify-center text-xs text-muted-foreground">
      {content.title}
    </div>
  );
}

function AddContentDialog({ onAdd }: { onAdd: (content: PanelContent) => void }) {
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button variant="ghost" className="size-full min-h-32 border-2 border-dashed border-border/50 hover:border-primary/30 rounded-lg gap-2">
            <Plus className="size-5" />
            <span className="text-xs">Add Content</span>
          </Button>
        }
      />
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-sm">Add Content to Panel</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="sports">
          <TabsList className="w-full">
            <TabsTrigger value="sports" className="text-xs">Sports</TabsTrigger>
            <TabsTrigger value="movie" className="text-xs">Movie/TV</TabsTrigger>
            <TabsTrigger value="anime" className="text-xs">Anime</TabsTrigger>
            <TabsTrigger value="custom" className="text-xs">Custom URL</TabsTrigger>
          </TabsList>
          <TabsContent value="sports" className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Browse to a sports match first, then copy the stream embed URL here.
            </p>
            <Input placeholder="Stream embed URL" value={url} onChange={(e) => setUrl(e.target.value)} />
            <Input placeholder="Label (e.g. PSG vs LIV)" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Button size="sm" className="text-xs" onClick={() => { if (url) onAdd({ type: "sports", title: title || "Sports Stream", embedUrl: url }); }}>
              Add Stream
            </Button>
          </TabsContent>
          <TabsContent value="movie" className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Enter a TMDB ID to embed a movie or TV episode.
            </p>
            <Input placeholder="TMDB ID (e.g. 1084242)" value={url} onChange={(e) => setUrl(e.target.value)} />
            <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Button size="sm" className="text-xs" onClick={() => {
              if (url) onAdd({ type: "movie", title: title || "Movie", embedUrl: `https://cinesrc.st/embed/movie/${url}?color=%23a855f7` });
            }}>
              Add Movie
            </Button>
          </TabsContent>
          <TabsContent value="anime" className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Paste a direct video URL (MP4 or M3U8) from an anime episode.
            </p>
            <Input placeholder="Video URL" value={url} onChange={(e) => setUrl(e.target.value)} />
            <Input placeholder="Label" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Button size="sm" className="text-xs" onClick={() => { if (url) onAdd({ type: "anime", title: title || "Anime", streamUrl: url }); }}>
              Add Episode
            </Button>
          </TabsContent>
          <TabsContent value="custom" className="space-y-2">
            <Input placeholder="Any embed URL" value={url} onChange={(e) => setUrl(e.target.value)} />
            <Input placeholder="Label" value={title} onChange={(e) => setTitle(e.target.value)} />
            <Button size="sm" className="text-xs" onClick={() => { if (url) onAdd({ type: "sports", title: title || "Custom", embedUrl: url }); }}>
              Add
            </Button>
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

  const panelCount = layout === "2-panel" ? 2 : layout === "3-panel" ? 3 : 4;

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key >= "1" && e.key <= "4") {
        const idx = Number(e.key) - 1;
        if (idx < panelCount) setAudioFocus(idx);
      }
      if (e.key === "m" || e.key === "M") {
        // Toggle mute handled by audio focus
      }
      if (e.key === "f" || e.key === "F") {
        setMaximized(maximizedIndex !== null ? null : audioFocusIndex);
      }
      if (e.key === "Escape") {
        setMaximized(null);
      }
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
          <Select value={layout} onValueChange={(v) => setLayout(v as LayoutMode)}>
            <SelectTrigger className="w-32 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="2-panel">2 Panels</SelectItem>
              <SelectItem value="3-panel">3 Panels</SelectItem>
              <SelectItem value="4-panel">4 Panels</SelectItem>
            </SelectContent>
          </Select>
          <div className="text-[10px] text-muted-foreground">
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
                "relative rounded-lg overflow-hidden bg-black border-2 transition-colors",
                isFocused ? "border-primary" : "border-border/30",
                maximizedIndex === i && "col-span-2 row-span-2",
                layout === "3-panel" && i === 0 && maximizedIndex === null && "row-span-2"
              )}
              onClick={() => setAudioFocus(i)}
            >
              {content ? (
                <>
                  <PanelRenderer content={content} muted={!isFocused} />
                  {/* Controls overlay */}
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
                <AddContentDialog onAdd={(c) => setPanel(i, c)} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
