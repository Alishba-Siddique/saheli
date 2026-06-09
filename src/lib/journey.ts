// The single hardcoded chat journey for the pitch reel.
// Each step is revealed in order. Some steps wait for the viewer to tap
// something (a button, a voice note, a chip) before the thread continues.

export type Bilingual = {
  ur: string;
  en: string;
};

export type Step =
  | { id: string; kind: "intro"; from: "saheli"; lines: Bilingual[]; cta: Bilingual }
  | { id: string; kind: "voiceNote"; from: "user"; transcript: Bilingual; durationLabel: string }
  | { id: string; kind: "message"; from: "saheli" | "user"; text: Bilingual }
  | {
      id: string;
      kind: "chips";
      from: "saheli";
      prompt: Bilingual;
      options: Bilingual[];
      sendLabel: Bilingual;
    }
  | { id: string; kind: "divider"; label: Bilingual }
  | { id: string; kind: "reminderCard"; title: Bilingual; subtitle: Bilingual; action: Bilingual; confirmed: Bilingual };

export const journey: Step[] = [
  {
    id: "intro",
    kind: "intro",
    from: "saheli",
    lines: [
      { ur: "السلام علیکم۔ میں سہیلی ہوں۔", en: "Assalam-o-Alaikum. I'm Saheli." },
      {
        ur: "آپ جو بھی محسوس کر رہی ہیں، مجھے آواز میں بتا دیں۔ میں ساتھ ہوں۔",
        en: "Whatever you're feeling, tell me in your own voice. I'm here with you.",
      },
    ],
    cta: { ur: "مجھ سے بات کریں", en: "Talk to me" },
  },
  {
    id: "voice-note-user",
    kind: "voiceNote",
    from: "user",
    transcript: { ur: "مجھے گلٹی محسوس ہوئی", en: "I felt a lump (gilti)" },
    durationLabel: "0:07",
  },
  {
    id: "ack",
    kind: "message",
    from: "saheli",
    text: {
      ur: "بتانے کا شکریہ۔ یہ ہمت کی بات ہے۔ بس دو تین چھوٹی باتیں بتا دیں، تاکہ میں صحیح رہنمائی کر سکوں۔",
      en: "Thank you for telling me. That takes courage. Just answer a few quick things, so I can guide you correctly.",
    },
  },
  {
    id: "chips-situation",
    kind: "chips",
    from: "saheli",
    prompt: {
      ur: "اب تک کیا ہو چکا ہے؟",
      en: "What has happened so far?",
    },
    options: [
      { ur: "ابھی ڈاکٹر سے نہیں ملی", en: "Haven't seen a doctor yet" },
      { ur: "الٹراساؤنڈ نہیں ہوا", en: "No ultrasound yet" },
      { ur: "کوئی رپورٹ نہیں ہے", en: "No report yet" },
    ],
    sendLabel: { ur: "بھیجیں", en: "Send" },
  },
  {
    id: "next-step",
    kind: "message",
    from: "saheli",
    text: {
      ur: "سمجھ آ گئی۔ گھبرائیں نہیں، اگلا قدم بالکل واضح ہے۔",
      en: "I understand. Don't worry — the next step is very clear.",
    },
  },
  {
    id: "next-step-detail",
    kind: "message",
    from: "saheli",
    text: {
      ur: "اگلا قدم الٹراساؤنڈ ہے۔ یہ تکلیف دہ نہیں۔ سرکاری ہسپتال میں انتظار ہو سکتا ہے، اس لیے کسی کو ساتھ لے جائیں۔",
      en: "The next step is an ultrasound. It is not painful. A government hospital may have a wait, so take someone with you.",
    },
  },
  {
    id: "divider-days-later",
    kind: "divider",
    label: { ur: "چند دن بعد — رپورٹ آ گئی", en: "A few days later — the report arrived" },
  },
  {
    id: "user-result",
    kind: "message",
    from: "user",
    text: {
      ur: "رپورٹ میں لکھا ہے 'بے ضرر'۔ یہ ٹھیک ہے نا؟",
      en: "The report says 'benign (bay-zarar)'. That's good, right?",
    },
  },
  {
    id: "result-explainer-1",
    kind: "message",
    from: "saheli",
    text: {
      ur: "جی، یہ ایک اچھی خبر ہے۔ بے ضرر کا مطلب کینسر نہیں۔",
      en: "Yes — this is good news. Benign does not mean cancer.",
    },
  },
  {
    id: "result-explainer-2",
    kind: "message",
    from: "saheli",
    text: {
      ur: "لیکن بے ضرر کا مطلب 'ختم' بھی نہیں۔ یہ گلٹی وقت کے ساتھ بڑھ سکتی ہے، اس لیے دوبارہ معائنہ ضروری ہے۔",
      en: "But benign doesn't mean 'done', either. It can grow over time — so you must come back for another check.",
    },
  },
  {
    id: "reminder-card",
    kind: "reminderCard",
    title: { ur: "اگلا معائنہ", en: "Your next check-up" },
    subtitle: { ur: "چھ ماہ بعد، یعنی دسمبر میں", en: "In six months — around December" },
    action: { ur: "یاد دہانی لگائیں", en: "Set a reminder" },
    confirmed: { ur: "یاد دہانی لگ گئی۔ میں آپ کو وقت پر بتاؤں گی۔", en: "Reminder set. I'll let you know when it's time." },
  },
  {
    id: "closing",
    kind: "message",
    from: "saheli",
    text: {
      ur: "آپ نے بہت اچھا کیا کہ بات کی۔ میں یہیں ہوں، جب بھی ضرورت ہو۔",
      en: "You did so well by speaking up. I'm right here, whenever you need me.",
    },
  },
];
