import type { Metadata, Viewport } from "next";
import { Noto_Nastaliq_Urdu, Fraunces } from "next/font/google";
import "./globals.css";

const notoNastaliq = Noto_Nastaliq_Urdu({
  variable: "--font-urdu",
  subsets: ["arabic"],
  weight: ["400", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-latin",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "سہیلی — Saheli",
  description:
    "Saheli (سہیلی) is a voice-first Urdu companion that walks a woman through the breast-diagnostic journey, one gentle step at a time.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#fbf2ea",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${notoNastaliq.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full h-full overscroll-none">{children}</body>
    </html>
  );
}
