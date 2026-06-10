# Saheli (سہیلی) — Breast Diagnostic Navigator

A voice-first, Urdu-language WhatsApp-style navigator that guides women through the breast-diagnostic journey with clarity, dignity, and care.

**Saheli** (meaning "woman's closest female friend") is a **step-by-step guide**, not a comforter — it gives a clear next step every time. It is built as a high-fidelity prototype for a 2-minute pitch reel, designed to look and feel real on camera while remaining safe, private, and focused.

## Features

- **Bilingual interface**: Urdu (RTL, Noto Nastaliq) + English subtitles (toggle in header)
- **Real voice recording**: Tap "Talk to me" to record your own voice note via the device microphone — waveform visualization and playback included
- **Real Urdu text-to-speech**: Speaker button on each of Saheli's messages reads the Urdu text aloud via the browser's SpeechSynthesis API
- **Warm, grounded design**: Terracotta and sage palette, generous spacing, no pink-ribbon clichés or corporate slop
- **Hardcoded, clinician-safe journey**: Single scripted conversation thread covering lump discovery → situation questions → ultrasound guidance → benign result explanation → recheck reminder
- **Always-visible disclaimer**: "Saheli guides you. It does not diagnose. Always see a doctor." — pinned to the chat header
- **Mobile-first, 9:16 friendly**: Designed to film beautifully on a phone screen

## Screenshots

**Intro — Saheli greets, pinned disclaimer always visible**
![Intro screen](./public/screenshots/01-intro.png)

**Acknowledgment & reassurance**
![Acknowledgment](./public/screenshots/02-acknowledgment.png)

**Situation chips — "What has happened so far?"**
![Chips prompt](./public/screenshots/03-chips-prompt.png)

**Select and send**
![Chips selected](./public/screenshots/04-chips-selected.png)

**Saheli's guidance — "The next step is an ultrasound"**
![Guidance](./public/screenshots/05-guidance.png)

**Practical next-step detail**
![Ultrasound detail](./public/screenshots/06-ultrasound-detail.png)

**Result explainer — "Benign does not mean cancer, but you must recheck"**
![Result explainer](./public/screenshots/07-result-explainer.png)

**Recheck reminder card with "Set a reminder" button**
![Reminder card](./public/screenshots/08-reminder-card.png)

**Closing — Saheli affirms courage**
![Closing](./public/screenshots/09-closing.png)

## Quick Start

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Open http://localhost:3000 in your browser
```

On first load, you'll be asked to grant microphone permission. If denied, the demo continues with a fallback. TTS voice availability depends on your device; Android and Edge typically have better Urdu voices than desktop Chrome.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS 4** with custom CSS variables for the warm color palette
- **Framer Motion** for staggered reveals and voice-note waveform animations
- **Noto Nastaliq Urdu** + **Fraunces** (serif Latin) for typography
- **Lucide React** for icons
- **Web Audio API** for waveform analysis from real recordings
- **SpeechSynthesis API** for Urdu text-to-speech
- **MediaRecorder API** for voice recording

No backend, no database, no real AI, no real WhatsApp integration — all state lives in React.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts and theme
│   ├── globals.css         # Color palette, font stacks
│   └── page.tsx            # Entry point
├── components/saheli/
│   ├── chat-screen.tsx     # Main orchestrator + state management
│   ├── message-bubble.tsx  # Saheli & user messages (with TTS button)
│   ├── voice-note-bubble.tsx    # Real audio playback + waveform
│   ├── voice-recorder-button.tsx # Mic permission + recording UI
│   ├── chip-question.tsx   # Tappable situation options
│   ├── reminder-card.tsx   # Recheck-date card with confirmation
│   ├── chat-header.tsx     # Title, online status, subtitle toggle
│   ├── pinned-disclaimer.tsx    # Always-visible safety notice
│   ├── avatar.tsx          # Saheli's avatar (centered Urdu glyph)
│   ├── bilingual-text.tsx  # Urdu + English subtitle rendering
│   ├── speech-context.tsx  # TTS provider (SpeechSynthesis)
│   ├── subtitle-context.tsx # EN subtitle toggle state
│   ├── typing-indicator.tsx # Animated dots during Saheli's turn
│   └── divider-label.tsx   # Time-skip label (e.g., "A few days later")
└── lib/
    ├── journey.ts          # Hardcoded chat script (all steps)
    ├── use-voice-recorder.ts    # Mic recording + waveform analysis
    └── utils.ts            # cn() utility for class merging
```

## The Journey (What Plays)

1. **Intro** — Saheli greets in Urdu, explains her role, invites the user to speak
2. **Voice note** — User records her own message (or skips to continue); transcript displays after playback
3. **Situation chips** — Saheli asks tappable questions (have you seen a doctor? had an ultrasound?)
4. **Guidance** — Saheli explains the next step (ultrasound) with reassurance and practical tips
5. **Time skip** — Visual divider ("A few days later — the report arrived")
6. **Result explainer** — User expresses relief; Saheli explains "benign" (bay-zarar) means not cancer, but requires rechecking
7. **Reminder card** — Tap "Set a reminder" for the six-month follow-up check
8. **Closing** — Saheli affirms the user's courage and availability

All text is pre-written in clinician-reviewed Urdu. Saheli never diagnoses, never gives treatment advice — only guidance and clarity.

## Hard Rules (Do Not Break)

1. **No diagnosis, no treatment advice.** Saheli guides *process* and explains *terminology*. Every reply points forward to a clinician.
2. **Urdu-first.** Real Nastaliq script, RTL. English is a subtitle for admissions panels, not the main voice.
3. **Private.** No login, no account, no public labels. The word "gilti" (لٹی) appears in the chat, never as a billboard.
4. **Voice is real or simulated, never fake-real.** Real recording + playback, real TTS, or animated simulated waveforms — not synthetic pretense.
5. **No em dashes in copy or comments.** Use endash (–) or rewrite.

## Building & Deploying

```bash
# Type-check and build
npm run build

# Start production server
npm start

# Deploy to Vercel (free tier)
vercel deploy
```

The prototype is fully static (no API routes, no backend). Once built, it runs client-side only. TTS and mic recording work entirely in the browser.

## Known Limitations

- **No speech-to-text.** The user's recorded voice note is real, but the transcript is always the same scripted line. A real product would use speech-to-text (e.g., Deepgram, Google Cloud Speech) to transcribe what she actually said.
- **Urdu TTS quality depends on device.** Android and Windows 11 Edge ship with better Urdu voices than desktop Chrome. Test on your filming device beforehand.
- **Simulated vs. real.** The intro's "Talk to me" button now opens a real mic recorder. If testing without mic permission, use "Continue anyway" to see the rest of the flow.
- **Single journey, no branching.** The hardcoded script is linear; responses don't branch on what the user records or selects. A real product would use an LLM to generate contextual replies (see [CLAUDE.md](CLAUDE.md) for the roadmap to "DeepDive" phase).

## Files to Customize for Different Scenarios

- **Journey script** → [src/lib/journey.ts](src/lib/journey.ts)
- **Colors & fonts** → [src/app/globals.css](src/app/globals.css)
- **Copy (Urdu/English)** → Bilingual strings are inline in each component; search for `.ur` / `.en` keys

## For the Pitch Reel

Film at **390 × 844** (phone size) in landscape. The UI scales to fit and looks crisp at 2× resolution. The journey auto-advances except at three blocking steps:

1. "Talk to me" button — tap to start recording
2. Voice note — tap to play (or let it auto-advance after playback)
3. Situation chips — select options and tap send

All animations are orchestrated for camera. Typing pauses feel natural, message reveals are gentle, and the reminder card lands with emphasis.

## Questions?

See [CLAUDE.md](CLAUDE.md) for the full design brief, hard rules, and context. This prototype was built with Next.js, TypeScript, and Tailwind CSS, ready to film or hand off to the real DeepDive phase (which will add Gemini integration, real speech-to-text, hospital booking, and actual WhatsApp deployment).

---

**Saheli guides you. It does not diagnose. Always see a doctor.**
