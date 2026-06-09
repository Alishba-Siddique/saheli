import { motion } from "motion/react";

export function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 rounded-3xl rounded-ss-md bg-(--color-paper) px-4 py-3.5 shadow-sm ring-1 ring-(--color-line)">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-(--color-ink-soft)"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -2, 0] }}
          transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.16 }}
        />
      ))}
    </div>
  );
}
