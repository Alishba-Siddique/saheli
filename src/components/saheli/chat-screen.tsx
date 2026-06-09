"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mic, Send } from "lucide-react";
import { journey, type Step } from "@/lib/journey";
import type { RecordedAudio } from "@/lib/use-voice-recorder";
import { SubtitleProvider, useSubtitles } from "./subtitle-context";
import { SpeechProvider } from "./speech-context";
import { ChatHeader } from "./chat-header";
import { PinnedDisclaimer } from "./pinned-disclaimer";
import { SaheliAvatar } from "./avatar";
import { TypingIndicator } from "./typing-indicator";
import { MessageBubble } from "./message-bubble";
import { VoiceNoteBubble } from "./voice-note-bubble";
import { VoiceRecorderButton } from "./voice-recorder-button";
import { ChipQuestion } from "./chip-question";
import { ReminderCard } from "./reminder-card";
import { DividerLabel } from "./divider-label";
import { BilingualText } from "./bilingual-text";

const TYPING_MS = 1250;
const AUTO_ADVANCE_MS: Partial<Record<Step["kind"], number>> = {
  message: 2000,
  divider: 1000,
  reminderCard: 2600,
};
const BLOCKING_KINDS: Step["kind"][] = ["intro", "voiceNote", "chips"];

function isSaheliTurn(step: Step): boolean {
  if (step.kind === "divider") return false;
  if (step.kind === "reminderCard") return true;
  return step.from === "saheli";
}

function ChatScreenInner() {
  const [revealed, setRevealed] = useState(1);
  const [typing, setTyping] = useState(false);
  const [recordedNote, setRecordedNote] = useState<RecordedAudio | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { showSubtitles } = useSubtitles();

  const proceed = useCallback(() => {
    setRevealed((r) => {
      const next = journey[r];
      if (!next) return r;
      if (isSaheliTurn(next)) {
        setTyping(true);
        window.setTimeout(() => {
          setTyping(false);
          setRevealed((rr) => rr + 1);
        }, TYPING_MS);
        return r;
      }
      return r + 1;
    });
  }, []);

  useEffect(() => {
    const step = journey[revealed - 1];
    if (!step || BLOCKING_KINDS.includes(step.kind)) return;
    const delay = AUTO_ADVANCE_MS[step.kind] ?? 1700;
    const t = window.setTimeout(proceed, delay);
    return () => window.clearTimeout(t);
  }, [revealed, proceed]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [revealed, typing]);

  const visible = journey.slice(0, revealed);
  const journeyEnded = revealed >= journey.length && !typing;

  return (
    <div className="mx-auto flex h-dvh w-full max-w-[460px] flex-col bg-(--color-sand) shadow-2xl sm:my-4 sm:h-[calc(100dvh-2rem)] sm:rounded-[2.25rem] sm:ring-1 sm:ring-(--color-line)">
      <div className="sm:rounded-t-[2.25rem] overflow-hidden">
        <ChatHeader />
        <PinnedDisclaimer />
      </div>

      <div className="chat-scroll flex-1 space-y-4 overflow-y-auto px-3.5 py-5">
        <AnimatePresence initial={false}>
          {visible.map((step) => (
            <StepRenderer
              key={step.id}
              step={step}
              onAdvance={proceed}
              recordedNote={recordedNote}
              onRecorded={setRecordedNote}
            />
          ))}

          {typing && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-end gap-2"
            >
              <SaheliAvatar size="sm" />
              <TypingIndicator />
            </motion.div>
          )}
        </AnimatePresence>
        <div ref={bottomRef} />
      </div>

      <div className="border-t border-(--color-line) bg-(--color-paper) px-3.5 py-3">
        {journeyEnded ? (
          <div className="flex items-center gap-2.5 rounded-full bg-(--color-sand) px-4 py-3 text-(--color-ink-soft) ring-1 ring-(--color-line)">
            <Mic size={17} className="shrink-0" />
            <span className="urdu text-[1rem]" dir="rtl">
              ایک نئی آواز کا پیغام بھیجیں
            </span>
            {showSubtitles && <span className="latin text-[0.7rem] italic opacity-70">Send a new voice note</span>}
            <span className="ms-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--color-terracotta) text-(--color-paper)">
              <Send size={15} />
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2.5 rounded-full bg-(--color-sand)/70 px-4 py-3 text-(--color-ink-soft)/50 ring-1 ring-(--color-line)">
            <Mic size={17} className="shrink-0" />
            <span className="urdu text-[1rem]" dir="rtl">
              گفتگو جاری ہے…
            </span>
            {showSubtitles && <span className="latin text-[0.7rem] italic">conversation in progress…</span>}
          </div>
        )}
      </div>
    </div>
  );
}

function StepRenderer({
  step,
  onAdvance,
  recordedNote,
  onRecorded,
}: {
  step: Step;
  onAdvance: () => void;
  recordedNote: RecordedAudio | null;
  onRecorded: (note: RecordedAudio | null) => void;
}) {
  switch (step.kind) {
    case "intro":
      return <IntroCard step={step} onStart={onAdvance} onRecorded={onRecorded} />;
    case "message":
      return <MessageBubble id={step.id} from={step.from} text={step.text} />;
    case "voiceNote":
      return (
        <VoiceNoteBubble
          transcript={step.transcript}
          durationLabel={step.durationLabel}
          audio={recordedNote}
          onPlayed={onAdvance}
        />
      );
    case "chips":
      return (
        <div className="space-y-3">
          <MessageBubble id={`${step.id}-prompt`} from="saheli" text={step.prompt} />
          <ChipQuestion options={step.options} sendLabel={step.sendLabel} onSend={onAdvance} />
        </div>
      );
    case "divider":
      return <DividerLabel label={step.label} />;
    case "reminderCard":
      return (
        <ReminderCard title={step.title} subtitle={step.subtitle} action={step.action} confirmed={step.confirmed} />
      );
    default:
      return null;
  }
}

function IntroCard({
  step,
  onStart,
  onRecorded,
}: {
  step: Extract<Step, { kind: "intro" }>;
  onStart: () => void;
  onRecorded: (note: RecordedAudio | null) => void;
}) {
  const { showSubtitles } = useSubtitles();

  function handleRecorded(note: RecordedAudio | null) {
    onRecorded(note);
    onStart();
  }

  return (
    <div className="flex flex-col gap-3">
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 320, damping: 28 }}
        className="flex items-end gap-2"
      >
        <SaheliAvatar size="sm" />
        <div className="max-w-[80%] space-y-2.5 rounded-3xl rounded-ss-md bg-(--color-paper) px-4 py-3.5 shadow-sm ring-1 ring-(--color-line)">
          {step.lines.map((line, i) => (
            <BilingualText key={i} text={line} />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex justify-center pt-1"
      >
        <VoiceRecorderButton cta={step.cta} onRecorded={handleRecorded} />
      </motion.div>
    </div>
  );
}

export function ChatScreen() {
  return (
    <SubtitleProvider>
      <SpeechProvider>
        <ChatScreenInner />
      </SpeechProvider>
    </SubtitleProvider>
  );
}
