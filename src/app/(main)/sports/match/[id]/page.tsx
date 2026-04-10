"use client";

import { use, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStreams } from "@/hooks/use-sports";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink } from "lucide-react";

export default function MatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const source = searchParams.get("source");
  const sourceId = searchParams.get("sourceId");
  const { data: streams, isLoading } = useStreams(source, sourceId);
  const [selectedStream, setSelectedStream] = useState(0);

  const currentStream = streams?.[selectedStream];

  // Use the API-provided embedUrl first, fallback to streamed.pk watch page
  const embedUrl = currentStream?.embedUrl || null;
  const watchUrl = sourceId && source
    ? `https://streamed.pk/watch/${sourceId}/${source}/${currentStream?.streamNo || 1}`
    : null;

  return (
    <div className="space-y-4 max-w-5xl mx-auto">
      <h1 className="text-xl font-semibold">Match Stream</h1>

      {isLoading ? (
        <Skeleton className="w-full aspect-video rounded-xl" />
      ) : embedUrl ? (
        <>
          <div className="aspect-video rounded-xl overflow-hidden bg-black">
            <iframe
              src={embedUrl}
              width="100%"
              height="100%"
              frameBorder="0"
              allowFullScreen
              allow="autoplay; fullscreen; picture-in-picture"
              title="Match stream"
              className="w-full h-full"
            />
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <Select
              value={String(selectedStream)}
              onValueChange={(v) => setSelectedStream(Number(v ?? "0"))}
            >
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select stream" />
              </SelectTrigger>
              <SelectContent>
                {streams?.map((s, i) => (
                  <SelectItem key={s.id} value={String(i)}>
                    Stream {s.streamNo} — {s.language}
                    {s.hd && " (HD)"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {currentStream?.hd && <Badge variant="secondary">HD</Badge>}
            {currentStream?.language && <Badge variant="outline">{currentStream.language}</Badge>}

            {watchUrl && (
              <a href={watchUrl} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                  <ExternalLink className="size-3" /> Open on Streamed.pk
                </Button>
              </a>
            )}
          </div>
        </>
      ) : watchUrl ? (
        <div className="space-y-4">
          <div className="aspect-video rounded-xl bg-[#111] flex items-center justify-center">
            <div className="text-center space-y-3">
              <p className="text-sm text-white/50">Embed source is currently unavailable</p>
              <a href={watchUrl} target="_blank" rel="noopener noreferrer">
                <Button className="gap-2">
                  <ExternalLink className="size-4" /> Watch on Streamed.pk
                </Button>
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div className="aspect-video rounded-xl bg-[#111] flex items-center justify-center">
          <p className="text-sm text-white/40">No streams available for this match</p>
        </div>
      )}
    </div>
  );
}
