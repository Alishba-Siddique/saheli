"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Mic, Square } from "lucide-react";
import { useVoiceRecorder, type RecordedAudio } from "@/lib/use-voice-recorder";
import { useSubtitles } from "./subtitle-context";
import type { Bilingual } from "@/lib/journey";

function formatElapsed(ms: number) {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function VoiceRecorderButton({
  cta,
  onRecorded,
}: {
  cta: Bilingual;
  onRecorded: (note: RecordedAudio | null) => void;
}) {
  const recorder = useVoiceRecorder();
  const { showSubtitles } = useSubtitles();
  const [elapsedMs, setElapsedMs] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (recorder.status !== "recording") return;
    const startedAt = Date.now();
    const id = window.setInterval(() => setElapsedMs(Date.now() - startedAt), 200);
    return () => window.clearInterval(id);
  }, [recorder.status]);

  async function handleStop() {
    const note = await recorder.stop();
    setDone(true);
    onRecorded(note);
  }

  function continueWithoutMic() {
    setDone(true);
    onRecorded(null);
  }

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex items-center gap-2 rounded-full bg-(--color-paper) px-5 py-2.5 text-(--color-ink-soft) ring-1 ring-(--color-line)"
      >
        <span className="urdu text-[0.95rem]" dir="rtl">
          آواز کا پیغام بھیج دیا گیا
        </span>
        {showSubtitles && <span className="latin text-[0.7rem] italic opacity-70">Voice note sent</span>}
      </motion.div>
    );
  }

  return (
    <AnimatePresence mode="wait" initial={false}>
      {recorder.status === "recording" && (
        <motion.button
          key="recording"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={handleStop}
          className="flex items-center gap-3 rounded-full bg-(--color-terracotta-deep) px-5 py-3.5 text-(--color-paper) shadow-md"
        >
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-300 opacity-70" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-red-400" />
          </span>
          <span className="latin text-sm tabular-nums">{formatElapsed(elapsedMs)}</span>
          <span className="urdu text-[1rem] leading-none" dir="rtl">
            بولیں… ختم کرنے کے لیے دبائیں
          </span>
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/15">
            <Square size={13} fill="currentColor" />
          </span>
        </motion.button>
      )}

      {(recorder.status === "requesting" || recorder.status === "processing") && (
        <motion.div
          key="loading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex items-center gap-2.5 rounded-full bg-(--color-terracotta)/85 px-6 py-3.5 text-(--color-paper) shadow-md"
        >
          <Loader2 size={16} className="animate-spin" />
          <span className="urdu text-[1rem] leading-none" dir="rtl">
            {recorder.status === "requesting" ? "اجازت طلب کی جا رہی ہے…" : "ایک لمحہ…"}
          </span>
        </motion.div>
      )}

      {recorder.status === "error" && (
        <motion.div
          key="error"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center gap-2 text-center"
        >
          <p className="urdu text-[0.95rem] text-(--color-ink-soft)" dir="rtl">
            مائیکروفون تک رسائی نہیں مل سکی
          </p>
          {showSubtitles && (
            <p className="latin text-[0.68rem] italic text-(--color-ink-soft)/70">Couldn&apos;t access the microphone</p>
          )}
          <button
            onClick={continueWithoutMic}
            className="mt-1 rounded-full bg-(--color-terracotta) px-5 py-2.5 text-sm text-(--color-paper) shadow-sm transition-transform active:scale-95"
          >
            <span className="urdu text-[1rem] leading-none" dir="rtl">
              جاری رکھیں
            </span>
            {showSubtitles && <span className="latin ms-1.5 text-[0.7rem] italic opacity-85">Continue anyway</span>}
          </button>
        </motion.div>
      )}

      {recorder.status === "idle" && (
        <motion.button
          key="idle"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          onClick={recorder.start}
          className="flex items-center gap-2.5 rounded-full bg-(--color-terracotta) px-6 py-3.5 text-(--color-paper) shadow-md transition-transform active:scale-95"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
            <Mic size={15} />
          </span>
          <span className="urdu text-[1.1rem] leading-none">{cta.ur}</span>
          {showSubtitles && <span className="latin text-[0.78rem] italic opacity-85">{cta.en}</span>}
        </motion.button>
      )}
    </AnimatePresence>
  );
}
