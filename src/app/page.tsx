import type { Metadata } from "next";
import { HubNavCard } from "@/components/HubNavCard";

export const metadata: Metadata = {
  title: "ホーム",
  description: "呼吸・フォーカス・ことばへ。中央からすぐ遷移できるハブ。",
};

function IconBreathe() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

function IconFocus() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function IconWords() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="M8 8h8M8 12h6" />
    </svg>
  );
}

export default function Home() {
  return (
    <main className="relative mx-auto flex min-h-[calc(100dvh-7rem)] max-w-5xl flex-col justify-center px-6 py-10 sm:px-10">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-violet-600/25 to-transparent blur-3xl"
        aria-hidden
      />

      <header className="relative z-10 mb-14 text-center sm:mb-16">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.35em] text-violet-300/80">
          chill space
        </p>
        <h1 className="font-display text-4xl font-light tracking-tight text-white sm:text-5xl">
          ゆるっと、一息
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-pretty text-base leading-relaxed text-[var(--text-muted)]">
          いまやりたいことを選ぶだけ。下のナビでもいつでも移動できます。
        </p>
      </header>

      <section className="relative z-10 mx-auto grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
        <HubNavCard
          href="/breathe"
          title="呼吸"
          description="箱呼吸 4–2–4–2 をゆっくり視覚化"
          icon={<IconBreathe />}
        />
        <HubNavCard
          href="/focus"
          title="フォーカス"
          description="タイマーで深い集中のスライスを"
          icon={<IconFocus />}
        />
        <HubNavCard
          href="/words"
          title="ことば"
          description="短い一行で気持ちを整える"
          icon={<IconWords />}
        />
      </section>

      <footer className="relative z-10 mt-16 text-center text-xs text-white/35">
        Made for calm moments — no analytics, no noise.
      </footer>
    </main>
  );
}
