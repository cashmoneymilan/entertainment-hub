export type DownloadStatus = "queued" | "downloading" | "completed" | "failed";
export type DownloadFormat = "mp4" | "epub" | "zip";

export interface DownloadJob {
  id: string;
  type: "anime" | "manga";
  title: string;
  items: DownloadItem[];
  format: DownloadFormat;
  status: DownloadStatus;
  progress: number;
  outputPath?: string;
  error?: string;
  createdAt: number;
}

export interface DownloadItem {
  id: string;
  label: string;
  status: DownloadStatus;
  progress: number;
}
