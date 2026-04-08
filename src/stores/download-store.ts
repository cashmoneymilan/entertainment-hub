import { create } from "zustand";
import type { DownloadJob } from "@/types/download";

interface DownloadState {
  jobs: DownloadJob[];
  addJob: (job: DownloadJob) => void;
  updateJob: (id: string, updates: Partial<DownloadJob>) => void;
  removeJob: (id: string) => void;
}

export const useDownloadStore = create<DownloadState>((set) => ({
  jobs: [],

  addJob: (job) => set((s) => ({ jobs: [...s.jobs, job] })),

  updateJob: (id, updates) =>
    set((s) => ({
      jobs: s.jobs.map((j) => (j.id === id ? { ...j, ...updates } : j)),
    })),

  removeJob: (id) => set((s) => ({ jobs: s.jobs.filter((j) => j.id !== id) })),
}));
