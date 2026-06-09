"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BellRing, CalendarHeart } from "lucide-react";
import { useSubtitles } from "./subtitle-context";
import { BilingualText } from "./bilingual-text";
import type { Bilingual } from "@/lib/journey";

export function ReminderCard({
  title,
  subtitle,
  action,
  confirmed,
}: {
  title: Bilingual;
  subtitle: Bilingual;
  action: Bilingual;
  confirmed: Bilingual;
}) {
  const { showSubtitles } = useSubtitles();
  const [set, setSet] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="mx-auto w-full max-w-[88%] rounded-3xl bg-(--color-paper) p-5 text-center shadow-sm ring-1 ring-(--color-line)"
    >
      <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-(--color-sage)/15 text-(--color-sage-deep)">
        <CalendarHeart size={22} />
      </div>
      <p dir="rtl" className="urdu text-[1.15rem] text-(--color-ink)">
        {title.ur}
      </p>
      {showSubtitles && <p className="latin mt-1 text-xs italic text-(--color-ink-soft)">{title.en}</p>}

      <p dir="rtl" className="urdu mt-2 text-[1rem] text-(--color-ink-soft)">
        {subtitle.ur}
      </p>
      {showSubtitles && <p className="latin mt-0.5 text-[0.72rem] italic text-(--color-ink-soft)/80">{subtitle.en}</p>}

      <div className="mt-4">
        <AnimatePresence mode="wait" initial={false}>
          {!set ? (
            <motion.button
              key="action"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSet(true)}
              className="inline-flex items-center gap-2 rounded-full bg-(--color-sage) px-5 py-2.5 text-sm text-(--color-paper) shadow-sm transition-transform active:scale-95"
            >
              <BellRing size={15} />
              <span className="urdu text-[1rem] leading-none">{action.ur}</span>
              {showSubtitles && <span className="latin text-[0.7rem] italic opacity-85">{action.en}</span>}
            </motion.button>
          ) : (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl bg-(--color-sage)/12 px-4 py-3 text-(--color-sage-deep)"
            >
              <BilingualText text={confirmed} urduClassName="text-[1rem] text-(--color-sage-deep)" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
