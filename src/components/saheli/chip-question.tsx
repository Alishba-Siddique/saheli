"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check } from "lucide-react";
import { useSubtitles } from "./subtitle-context";
import type { Bilingual } from "@/lib/journey";
import { cn } from "@/lib/utils";

export function ChipQuestion({
  options,
  sendLabel,
  onSend,
}: {
  options: Bilingual[];
  sendLabel: Bilingual;
  onSend: (chosen: Bilingual[]) => void;
}) {
  const { showSubtitles } = useSubtitles();
  const [selected, setSelected] = useState<number[]>([]);
  const [sent, setSent] = useState(false);

  function toggle(i: number) {
    if (sent) return;
    setSelected((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));
  }

  function send() {
    if (sent || selected.length === 0) return;
    setSent(true);
    onSend(selected.map((i) => options[i]));
  }

  return (
    <div className="flex flex-col items-end gap-2.5">
      <div className="flex flex-wrap justify-end gap-2">
        {options.map((opt, i) => {
          const isSelected = selected.includes(i);
          return (
            <button
              key={i}
              onClick={() => toggle(i)}
              disabled={sent}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm shadow-sm ring-1 transition-colors",
                isSelected
                  ? "bg-(--color-terracotta) text-(--color-paper) ring-(--color-terracotta)"
                  : "bg-(--color-paper) text-(--color-ink) ring-(--color-line)",
                sent && !isSelected && "opacity-40"
              )}
            >
              <span
                className={cn(
                  "flex h-4 w-4 items-center justify-center rounded-full border transition-colors",
                  isSelected ? "border-(--color-paper)/70 bg-(--color-paper)/20" : "border-(--color-ink-soft)/40"
                )}
              >
                {isSelected && <Check size={11} strokeWidth={3} />}
              </span>
              <span className="urdu text-[1rem] leading-none">{opt.ur}</span>
              {showSubtitles && <span className="latin text-[0.72rem] italic opacity-75">{opt.en}</span>}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {!sent && selected.length > 0 && (
          <motion.button
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            onClick={send}
            className="flex items-center gap-2 rounded-full bg-(--color-sage) px-5 py-2.5 text-sm text-(--color-paper) shadow-sm transition-transform active:scale-95"
          >
            <span className="urdu text-[1rem] leading-none">{sendLabel.ur}</span>
            {showSubtitles && <span className="latin text-[0.72rem] italic opacity-85">{sendLabel.en}</span>}
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
