"use client";

import { Pin } from "lucide-react";
import { useSubtitles } from "./subtitle-context";

const DISCLAIMER = {
  ur: "سہیلی رہنمائی کرتی ہے، تشخیص نہیں۔ ڈاکٹر سے ضرور ملیں۔",
  en: "Saheli guides you. It does not diagnose. Always see a doctor.",
};

export function PinnedDisclaimer() {
  const { showSubtitles } = useSubtitles();
  return (
    <div className="flex items-start gap-2.5 border-b border-(--color-line) bg-(--color-sand-deep)/70 px-4 py-2.5 backdrop-blur-sm">
      <Pin size={14} className="mt-1 shrink-0 text-(--color-terracotta-deep)" />
      <div>
        <p dir="rtl" className="urdu text-[0.95rem] leading-snug text-(--color-ink)">
          {DISCLAIMER.ur}
        </p>
        {showSubtitles && (
          <p className="latin mt-0.5 text-[0.68rem] italic leading-snug text-(--color-ink-soft)">{DISCLAIMER.en}</p>
        )}
      </div>
    </div>
  );
}
