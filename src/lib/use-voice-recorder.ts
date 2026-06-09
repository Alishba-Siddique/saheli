"use client";

import { useCallback, useRef, useState } from "react";

export type RecordedAudio = {
  url: string;
  durationLabel: string;
  /** Relative loudness per slice, 0..1 — drives the waveform bars. */
  peaks: number[];
};

export type RecorderStatus = "idle" | "requesting" | "recording" | "processing" | "error";

const PEAK_COUNT = 26;

export function useVoiceRecorder() {
  const [status, setStatus] = useState<RecorderStatus>("idle");
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const streamRef = useRef<MediaStream | null>(null);
  const startedAtRef = useRef(0);

  const start = useCallback(async () => {
    setStatus("requesting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      recorderRef.current = recorder;
      startedAtRef.current = Date.now();
      recorder.start();
      setStatus("recording");
    } catch {
      setStatus("error");
    }
  }, []);

  const stop = useCallback((): Promise<RecordedAudio | null> => {
    return new Promise((resolve) => {
      const recorder = recorderRef.current;
      if (!recorder || recorder.state === "inactive") {
        resolve(null);
        return;
      }
      setStatus("processing");
      recorder.onstop = async () => {
        streamRef.current?.getTracks().forEach((track) => track.stop());
        const elapsedMs = Date.now() - startedAtRef.current;
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType });
        const url = URL.createObjectURL(blob);
        const peaks = await computePeaks(blob);
        setStatus("idle");
        resolve({ url, durationLabel: formatDuration(elapsedMs), peaks });
      };
      recorder.stop();
    });
  }, []);

  const reset = useCallback(() => setStatus("idle"), []);

  return { status, start, stop, reset };
}

function formatDuration(ms: number) {
  const totalSeconds = Math.max(1, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

async function computePeaks(blob: Blob): Promise<number[]> {
  try {
    const buffer = await blob.arrayBuffer();
    const AudioContextCtor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new AudioContextCtor();
    const audioBuffer = await ctx.decodeAudioData(buffer);
    const channel = audioBuffer.getChannelData(0);
    const blockSize = Math.max(1, Math.floor(channel.length / PEAK_COUNT));

    const raw: number[] = [];
    for (let i = 0; i < PEAK_COUNT; i++) {
      let sum = 0;
      const start = i * blockSize;
      for (let j = 0; j < blockSize; j++) {
        sum += Math.abs(channel[start + j] ?? 0);
      }
      raw.push(sum / blockSize);
    }
    void ctx.close();

    const max = Math.max(...raw, 0.0001);
    return raw.map((value) => Math.max(0.12, Math.min(1, value / max)));
  } catch {
    return Array.from({ length: PEAK_COUNT }, (_, i) => 0.25 + 0.5 * Math.abs(Math.sin(i * 1.3)));
  }
}
