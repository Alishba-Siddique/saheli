"use client";

import { ChevronLeft, Languages } from "lucide-react";
import { SaheliAvatar } from "./avatar";
import { useSubtitles } from "./subtitle-context";
import { cn } from "@/lib/utils";

export function ChatHeader() {
  const { showSubtitles, toggle } = useSubtitles();
  return (
    <div className="flex items-center gap-3 bg-(--color-terracotta-deep) px-3 py-3 text-(--color-paper) shadow-sm">
      <button className="rounded-full p-1.5 transition-colors hover:bg-white/10" aria-label="Back">
        <ChevronLeft size={20} />
      </button>
      <SaheliAvatar size="md" />
      <div className="min-w-0 flex-1">
        <p className="urdu text-[1.15rem] leading-tight">سہیلی</p>
        <p className="latin text-[0.7rem] italic text-(--color-paper)/75">online · here for you</p>
      </div>
      <button
        onClick={toggle}
        className={cn(
          "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs ring-1 transition-colors",
          showSubtitles ? "bg-white/15 ring-white/30" : "ring-white/25 hover:bg-white/10"
        )}
        aria-pressed={showSubtitles}
      >
        <Languages size={13} />
        <span className="latin italic">EN subtitles</span>
      </button>
    </div>
  );
}
