"use client";

import { useSubtitles } from "./subtitle-context";
import type { Bilingual } from "@/lib/journey";
import { cn } from "@/lib/utils";

export function BilingualText({
  text,
  urduClassName,
  subtitleClassName,
}: {
  text: Bilingual;
  urduClassName?: string;
  subtitleClassName?: string;
}) {
  const { showSubtitles } = useSubtitles();
  return (
    <div>
      <p dir="rtl" className={cn("urdu text-[1.2rem]", urduClassName)}>
        {text.ur}
      </p>
      {showSubtitles && (
        <p
          dir="ltr"
          className={cn(
            "latin mt-1.5 text-[0.8rem] italic leading-snug text-(--color-ink-soft)",
            subtitleClassName
          )}
        >
          {text.en}
        </p>
      )}
    </div>
  );
}
