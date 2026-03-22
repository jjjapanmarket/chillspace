import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import { AppShell } from "@/components/AppShell";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chill Space",
    template: "%s — Chill Space",
  },
  description:
    "落ち着いたグラデーションと呼吸・フォーカス。ブラウザの中の小さな休憩所。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${outfit.variable} ${dmSans.variable} font-sans antialiased selection:bg-violet-500/30 selection:text-white`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
