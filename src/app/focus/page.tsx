import type { Metadata } from "next";
import { FocusTimer } from "@/components/FocusTimer";

export const metadata: Metadata = {
  title: "フォーカス",
  description: "シンプルな集中タイマー。プリセットとリング表示。",
};

export default function FocusPage() {
  return (
    <main className="relative mx-auto flex min-h-[calc(100dvh-7rem)] max-w-5xl flex-col items-center px-6 py-10 sm:px-10 sm:py-14">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-cyan-500/15 to-transparent blur-3xl"
        aria-hidden
      />
      <header className="relative z-10 mb-12 max-w-lg text-center sm:mb-14">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-cyan-300/75">
          focus
        </p>
        <h1 className="font-display text-3xl font-light text-white sm:text-4xl">
          いまだけ、ひと区切り
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          時間を輪にして見せます。スタートしたら、あとは画面の端までそっと置いておいてください。
        </p>
      </header>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
        <FocusTimer />
      </div>
    </main>
  );
}
