"use client";

import { useEffect, useState } from "react";

const PHASES = [
  { label: "吸う", ms: 4000, scaleClass: "scale-110" },
  { label: "止める", ms: 2000, scaleClass: "scale-110" },
  { label: "吐く", ms: 4000, scaleClass: "scale-90" },
  { label: "止める", ms: 2000, scaleClass: "scale-90" },
] as const;

const CYCLE_MS = PHASES.reduce((acc, p) => acc + p.ms, 0);

export function BreathingOrb() {
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [running, setRunning] = useState(true);

  const phase = PHASES[phaseIndex];

  useEffect(() => {
    if (!running) return;
    const id = window.setTimeout(() => {
      setPhaseIndex((i) => (i + 1) % PHASES.length);
    }, phase.ms);
    return () => window.clearTimeout(id);
  }, [running, phaseIndex, phase.ms]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
        <div
          className={`absolute h-44 w-44 rounded-full bg-gradient-to-br from-violet-500/40 via-fuchsia-500/25 to-cyan-400/30 blur-2xl transition-transform ease-in-out ${phase.scaleClass}`}
          style={{ transitionDuration: `${phase.ms}ms` }}
          aria-hidden
        />
        <div
          className={`relative flex h-40 w-40 items-center justify-center rounded-full border border-white/15 bg-white/5 shadow-[0_0_60px_rgba(139,92,246,0.25)] backdrop-blur-md transition-transform ease-in-out ${phase.scaleClass}`}
          style={{ transitionDuration: `${phase.ms}ms` }}
        >
          <span className="font-display text-lg tracking-wide text-white/90">
            {phase.label}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-3">
        <p className="text-sm text-[var(--text-muted)]">
          4–2–4–2 の箱呼吸（ボックスブリージング）
        </p>
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className="rounded-full border border-white/15 bg-white/5 px-5 py-2 text-sm text-white/85 transition hover:border-white/25 hover:bg-white/10"
        >
          {running ? "一時停止" : "再開"}
        </button>
      </div>
      <p className="sr-only" aria-live="polite">
        現在のフェーズ: {phase.label}。1周およそ{CYCLE_MS / 1000}秒です。
      </p>
    </div>
  );
}
