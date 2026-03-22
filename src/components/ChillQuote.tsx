"use client";

import { useEffect, useState } from "react";

const QUOTES: readonly string[] = [
  "いまこの画面にいるだけで十分。",
  "深呼吸は、未来へのいちばん静かな投資。",
  "急がなくていい。光はいつも、ここにある。",
  "小さな空白が、次のひらめきを運ぶ。",
];

export function ChillQuote() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const day = Math.floor(Date.now() / 86400000);
    setIndex(day % QUOTES.length);
  }, []);

  return (
    <blockquote className="glass-panel animate-float relative max-w-md rounded-2xl px-8 py-6 text-center">
      <p className="font-display text-lg leading-relaxed text-white/90">
        {QUOTES[index]}
      </p>
      <footer className="mt-4 text-xs tracking-widest text-[var(--text-muted)]">
        TODAY&apos;S LINE
      </footer>
    </blockquote>
  );
}
