import type { Metadata } from "next";
import { ChillQuote } from "@/components/ChillQuote";

export const metadata: Metadata = {
  title: "ことば",
  description: "短い一行のメッセージ。今日のラインとリスト。",
};

const MORE_LINES = [
  "今日は「十分」のスタンプを、自分にも押していい。",
  "進んでいなくても、呼吸はちゃんと前に進んでいる。",
  "静かな部屋ほど、心の音が聞こえる。",
  "やることリストより先に、存在の許可を書こう。",
  "光が弱い日は、影も短くなる。",
] as const;

export default function WordsPage() {
  return (
    <main className="relative mx-auto flex min-h-[calc(100dvh-7rem)] max-w-5xl flex-col px-6 py-10 sm:px-10 sm:py-14">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-violet-500/20 to-transparent blur-3xl"
        aria-hidden
      />
      <header className="relative z-10 mb-10 max-w-lg text-center sm:mb-12 sm:text-left">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-violet-300/75">
          words
        </p>
        <h1 className="font-display text-3xl font-light text-white sm:text-4xl">
          ことばの余白
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          短い一行で、気持ちの輪郭をなぞる。下のリストはいつでも同じです。
        </p>
      </header>

      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center gap-10">
        <ChillQuote />
        <ul className="glass-panel w-full space-y-4 rounded-2xl px-6 py-6">
          {MORE_LINES.map((line) => (
            <li
              key={line}
              className="border-b border-white/[0.06] pb-4 text-sm leading-relaxed text-[var(--text-muted)] last:border-0 last:pb-0"
            >
              {line}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
