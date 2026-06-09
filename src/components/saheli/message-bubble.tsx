"use client";

import { motion } from "motion/react";
import { Volume2 } from "lucide-react";
import { BilingualText } from "./bilingual-text";
import { SaheliAvatar } from "./avatar";
import { useSpeech } from "./speech-context";
import type { Bilingual } from "@/lib/journey";
import { cn } from "@/lib/utils";

export function MessageBubble({
  id,
  from,
  text,
}: {
  id: string;
  from: "saheli" | "user";
  text: Bilingual;
}) {
  const isSaheli = from === "saheli";
  const { supported, speakingId, speak, stop } = useSpeech();
  const speaking = speakingId === id;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className={cn("flex items-end gap-2", isSaheli ? "justify-start" : "justify-end")}
    >
      {isSaheli && <SaheliAvatar size="sm" />}
      <div
        className={cn(
          "max-w-[78%] rounded-3xl px-4 py-3 shadow-sm",
          isSaheli
            ? "rounded-ss-md bg-(--color-paper) ring-1 ring-(--color-line)"
            : "rounded-se-md bg-(--color-terracotta-tint) ring-1 ring-(--color-terracotta)/15"
        )}
      >
        <div className="flex items-start gap-2.5">
          <div className="min-w-0 flex-1">
            <BilingualText text={text} />
          </div>
          {isSaheli && supported && (
            <button
              onClick={() => (speaking ? stop() : speak(id, text.ur))}
              aria-label={speaking ? "Stop listening" : "Listen to this message"}
              aria-pressed={speaking}
              className={cn(
                "mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors",
                speaking
                  ? "bg-(--color-terracotta) text-(--color-paper)"
                  : "bg-(--color-sand) text-(--color-ink-soft) hover:bg-(--color-sand-deep)"
              )}
            >
              <Volume2 size={13} className={speaking ? "animate-pulse" : ""} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
