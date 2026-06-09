"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type SpeechContextValue = {
  supported: boolean;
  speakingId: string | null;
  speak: (id: string, text: string) => void;
  stop: () => void;
};

const SpeechContext = createContext<SpeechContextValue | null>(null);

function pickUrduVoice(voices: SpeechSynthesisVoice[]) {
  return (
    voices.find((v) => v.lang?.toLowerCase().startsWith("ur")) ??
    voices.find((v) => v.lang?.toLowerCase().startsWith("hi")) ??
    null
  );
}

export function SpeechProvider({ children }: { children: ReactNode }) {
  const [supported, setSupported] = useState(false);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    setSupported(true);
    const synth = window.speechSynthesis;

    const refreshVoices = () => {
      voicesRef.current = synth.getVoices();
    };
    refreshVoices();
    synth.addEventListener("voiceschanged", refreshVoices);
    return () => {
      synth.removeEventListener("voiceschanged", refreshVoices);
      synth.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingId(null);
  }, []);

  const speak = useCallback(
    (id: string, text: string) => {
      if (!supported) return;
      const synth = window.speechSynthesis;
      synth.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "ur-PK";
      utterance.rate = 0.9;
      utterance.pitch = 1.02;
      const voice = pickUrduVoice(voicesRef.current.length ? voicesRef.current : synth.getVoices());
      if (voice) utterance.voice = voice;

      utterance.onstart = () => setSpeakingId(id);
      utterance.onend = () => setSpeakingId((current) => (current === id ? null : current));
      utterance.onerror = () => setSpeakingId((current) => (current === id ? null : current));

      synth.speak(utterance);
    },
    [supported]
  );

  return (
    <SpeechContext.Provider value={{ supported, speakingId, speak, stop }}>{children}</SpeechContext.Provider>
  );
}

export function useSpeech() {
  const ctx = useContext(SpeechContext);
  if (!ctx) throw new Error("useSpeech must be used within SpeechProvider");
  return ctx;
}
