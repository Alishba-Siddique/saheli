"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

type SubtitleContextValue = {
  showSubtitles: boolean;
  toggle: () => void;
};

const SubtitleContext = createContext<SubtitleContextValue | null>(null);

export function SubtitleProvider({ children }: { children: ReactNode }) {
  const [showSubtitles, setShowSubtitles] = useState(true);
  return (
    <SubtitleContext.Provider
      value={{ showSubtitles, toggle: () => setShowSubtitles((v) => !v) }}
    >
      {children}
    </SubtitleContext.Provider>
  );
}

export function useSubtitles() {
  const ctx = useContext(SubtitleContext);
  if (!ctx) throw new Error("useSubtitles must be used within SubtitleProvider");
  return ctx;
}
