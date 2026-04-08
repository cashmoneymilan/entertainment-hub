import { create } from "zustand";

export type ContentType = "sports" | "movie" | "tv" | "anime" | "manga" | "footballia";
export type LayoutMode = "2-panel" | "3-panel" | "4-panel";

export interface PanelContent {
  type: ContentType;
  title: string;
  embedUrl?: string;
  streamUrl?: string;
  mangaChapterUrl?: string;
  meta?: Record<string, string>;
}

export interface MultiviewState {
  layout: LayoutMode;
  panels: (PanelContent | null)[];
  audioFocusIndex: number;
  maximizedIndex: number | null;
  setLayout: (layout: LayoutMode) => void;
  setPanel: (index: number, content: PanelContent | null) => void;
  removePanel: (index: number) => void;
  setAudioFocus: (index: number) => void;
  setMaximized: (index: number | null) => void;
  swapPanels: (a: number, b: number) => void;
}

function panelCount(layout: LayoutMode): number {
  return layout === "2-panel" ? 2 : layout === "3-panel" ? 3 : 4;
}

export const useMultiviewStore = create<MultiviewState>((set) => ({
  layout: "4-panel",
  panels: [null, null, null, null],
  audioFocusIndex: 0,
  maximizedIndex: null,

  setLayout: (layout) =>
    set((s) => {
      const count = panelCount(layout);
      const panels = [...s.panels];
      while (panels.length < count) panels.push(null);
      return { layout, panels: panels.slice(0, count) };
    }),

  setPanel: (index, content) =>
    set((s) => {
      const panels = [...s.panels];
      panels[index] = content;
      return { panels };
    }),

  removePanel: (index) =>
    set((s) => {
      const panels = [...s.panels];
      panels[index] = null;
      return { panels };
    }),

  setAudioFocus: (audioFocusIndex) => set({ audioFocusIndex }),

  setMaximized: (maximizedIndex) => set({ maximizedIndex }),

  swapPanels: (a, b) =>
    set((s) => {
      const panels = [...s.panels];
      [panels[a], panels[b]] = [panels[b], panels[a]];
      return { panels };
    }),
}));
