"use client";

import { motion } from "motion/react";
import { useSubtitles } from "./subtitle-context";
import type { Bilingual } from "@/lib/journey";

export function DividerLabel({ label }: { label: Bilingual }) {
  const { showSubtitles } = useSubtitles();
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="mx-auto flex flex-col items-center gap-0.5 py-1 text-center"
    >
      <span dir="rtl" className="urdu rounded-full bg-(--color-sand-deep) px-4 py-1.5 text-[0.92rem] text-(--color-ink-soft)">
        {label.ur}
      </span>
      {showSubtitles && <span className="latin text-[0.68rem] italic text-(--color-ink-soft)/70">{label.en}</span>}
    </motion.div>
  );
}
