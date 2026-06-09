"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Pause, Play } from "lucide-react";
import { BilingualText } from "./bilingual-text";
import type { RecordedAudio } from "@/lib/use-voice-recorder";
import type { Bilingual } from "@/lib/journey";
import { cn } from "@/lib/utils";

// Fixed bar heights for the simulated fallback waveform — organic, but stable across renders.
const SIMULATED_HEIGHTS = [6, 13, 9, 17, 11, 20, 14, 8, 16, 12, 19, 10, 7, 15, 9, 13, 6];
const SIMULATED_PLAY_MS = 2400;

export function VoiceNoteBubble({
  transcript,
  durationLabel,
  audio,
  onPlayed,
}: {
  transcript: Bilingual;
  durationLabel: string;
  /** A real recorded clip — when present, the bubble plays it back for real. */
  audio?: RecordedAudio | null;
  onPlayed?: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  const [played, setPlayed] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioElRef = useRef<HTMLAudioElement>(null);

  function finish() {
    setPlaying(false);
    setPlayed(true);
    onPlayed?.();
  }

  function handleTap() {
    if (playing) return;

    if (audio) {
      const el = audioElRef.current;
      if (!el) return;
      el.currentTime = 0;
      setProgress(0);
      setPlaying(true);
      void el.play();
      return;
    }

    setPlaying(true);
    window.setTimeout(finish, SIMULATED_PLAY_MS);
  }

  const heights = audio ? audio.peaks.map((p) => 5 + p * 18) : SIMULATED_HEIGHTS;
  const label = audio ? audio.durationLabel : durationLabel;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="flex justify-end"
    >
      <div className="max-w-[82%] rounded-3xl rounded-se-md bg-(--color-terracotta-tint) px-4 py-3.5 shadow-sm ring-1 ring-(--color-terracotta)/15">
        {audio && (
          <audio
            ref={audioElRef}
            src={audio.url}
            preload="auto"
            className="hidden"
            onTimeUpdate={(e) => {
              const el = e.currentTarget;
              if (el.duration) setProgress(el.currentTime / el.duration);
            }}
            onEnded={() => {
              setProgress(1);
              finish();
            }}
          />
        )}

        <button
          onClick={handleTap}
          className="flex items-center gap-3"
          aria-label={playing ? "Playing voice note" : "Play voice note"}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--color-terracotta) text-(--color-paper) shadow-sm transition-transform active:scale-95">
            {playing ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" className="ms-0.5" />}
          </span>

          <span className="relative flex h-7 items-end gap-[3px]" aria-hidden>
            {heights.map((h, i) => (
              <span
                key={i}
                className="relative w-[3px] overflow-hidden rounded-full bg-(--color-terracotta)/25"
                style={{ height: `${h}px` }}
              >
                {audio ? (
                  <span
                    className={cn(
                      "absolute inset-0 origin-bottom rounded-full bg-(--color-terracotta-deep) transition-transform duration-150 ease-linear",
                      !played && !playing && "scale-y-0"
                    )}
                    style={{
                      transform: `scaleY(${played ? 1 : Math.min(1, Math.max(0, progress * heights.length - i))})`,
                    }}
                  />
                ) : (
                  <motion.span
                    className="absolute inset-0 origin-bottom rounded-full bg-(--color-terracotta-deep)"
                    initial={{ scaleY: played ? 1 : 0 }}
                    animate={
                      playing
                        ? {
                            scaleY: [0.25, 1, 0.4],
                            transition: {
                              duration: 0.7,
                              repeat: Infinity,
                              delay: i * 0.045,
                              ease: "easeInOut",
                            },
                          }
                        : { scaleY: played ? 1 : 0 }
                    }
                  />
                )}
              </span>
            ))}
          </span>

          <span className="latin shrink-0 text-xs text-(--color-ink-soft)">{label}</span>
        </button>

        <AnimatePresence>
          {played && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 12 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="overflow-hidden border-t border-(--color-terracotta)/15 pt-0"
            >
              <div className="pt-3">
                <BilingualText text={transcript} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
