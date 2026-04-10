"use client";

import { useDownloadStore } from "@/stores/download-store";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Trash2, FolderOpen } from "lucide-react";

export default function DownloadsPage() {
  const { jobs, removeJob } = useDownloadStore();

  const active = jobs.filter((j) => j.status === "downloading" || j.status === "queued");
  const completed = jobs.filter((j) => j.status === "completed");
  const failed = jobs.filter((j) => j.status === "failed");

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
        <Download className="size-5" /> Downloads
      </h1>

      {jobs.length === 0 && (
        <div className="py-16 text-center">
          <Download className="size-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">No downloads yet</p>
          <p className="text-xs text-muted-foreground mt-1">
            Download anime episodes and manga chapters from their detail pages.
          </p>
        </div>
      )}

      {/* Active */}
      {active.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-2">Active ({active.length})</h2>
          <div className="space-y-2">
            {active.map((job) => (
              <div key={job.id} className="p-3 rounded-lg border border-border/50 space-y-2">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium">{job.title}</p>
                    <p className="text-[10px] text-muted-foreground">
                      {job.type} · {job.format.toUpperCase()} · {job.items.length} items
                    </p>
                  </div>
                  <Badge variant={job.status === "downloading" ? "default" : "secondary"} className="text-[10px]">
                    {job.status}
                  </Badge>
                </div>
                <Progress value={job.progress} className="h-1.5" />
                <div className="text-[10px] text-muted-foreground">{Math.round(job.progress)}%</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Completed */}
      {completed.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-2">Completed ({completed.length})</h2>
          <div className="space-y-1">
            {completed.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-2 rounded-lg border border-border/50">
                <div>
                  <p className="text-xs font-medium">{job.title}</p>
                  <p className="text-[10px] text-muted-foreground">{job.format.toUpperCase()} · {job.items.length} items</p>
                </div>
                <div className="flex gap-1">
                  {job.outputPath && (
                    <Button variant="ghost" size="icon" className="size-7">
                      <FolderOpen className="size-3" />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" className="size-7" onClick={() => removeJob(job.id)}>
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Failed */}
      {failed.length > 0 && (
        <section>
          <h2 className="text-sm font-semibold mb-2 text-destructive">Failed ({failed.length})</h2>
          <div className="space-y-1">
            {failed.map((job) => (
              <div key={job.id} className="flex items-center justify-between p-2 rounded-lg border border-destructive/30">
                <div>
                  <p className="text-xs font-medium">{job.title}</p>
                  <p className="text-[10px] text-destructive">{job.error}</p>
                </div>
                <Button variant="ghost" size="icon" className="size-7" onClick={() => removeJob(job.id)}>
                  <Trash2 className="size-3" />
                </Button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
