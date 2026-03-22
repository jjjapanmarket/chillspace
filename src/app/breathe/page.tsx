import type { Metadata } from "next";
import { BreathingOrb } from "@/components/BreathingOrb";

export const metadata: Metadata = {
  title: "呼吸",
  description: "箱呼吸 4–2–4–2。円のリズムに合わせて深呼吸。",
};

export default function BreathePage() {
  return (
    <main className="relative mx-auto flex min-h-[calc(100dvh-7rem)] max-w-5xl flex-col items-center px-6 py-10 sm:px-10 sm:py-14">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-fuchsia-600/20 to-transparent blur-3xl"
        aria-hidden
      />
      <header className="relative z-10 mb-12 max-w-lg text-center sm:mb-14">
        <p className="mb-2 text-xs uppercase tracking-[0.3em] text-fuchsia-300/75">
          breathe
        </p>
        <h1 className="font-display text-3xl font-light text-white sm:text-4xl">
          呼吸を、ながす
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          吸う・止める・吐く・止める。円がゆっくり動くのに合わせれば、考えすぎなくて大丈夫です。
        </p>
      </header>
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
        <BreathingOrb />
      </div>
    </main>
  );
}
