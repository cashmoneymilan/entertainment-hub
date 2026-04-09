"use client";

import { use, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useStreams } from "@/hooks/use-sports";
import { StreamPlayer } from "@/components/ui/stream-player";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

export default function MatchDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const searchParams = useSearchParams();
  const source = searchParams.get("source");
  const sourceId = searchParams.get("sourceId");
  const { data: streams, isLoading } = useStreams(source, sourceId);
  const [selectedStream, setSelectedStream] = useState(0);

  const currentStream = streams?.[selectedStream];

  // Use streamed.pk's own watch page as embed (embedsports.top is dead)
  const embedUrl = currentStream
    ? `https://streamed.pk/watch/${sourceId}/${source}/${currentStream.streamNo}`
    : null;

  return (
    <div className="space-y-4 max-w-5xl">
      <h1 className="text-xl font-bold tracking-tight">Match Stream</h1>

      {isLoading ? (
        <Skeleton className="w-full aspect-video rounded-lg" />
      ) : embedUrl ? (
        <>
          <StreamPlayer embedUrl={embedUrl} />

          <div className="flex items-center gap-3">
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
                    Stream {s.streamNo} - {s.language}
                    {s.hd && " (HD)"}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {currentStream?.hd && <Badge variant="secondary">HD</Badge>}
            {currentStream?.language && <Badge variant="outline">{currentStream.language}</Badge>}
          </div>
        </>
      ) : (
        <div className="py-12 text-center text-sm text-muted-foreground">
          No streams available for this match
        </div>
      )}
    </div>
  );
}
