"use client";

import { useCallback, useEffect, useState } from "react";

const PRESETS = [
  { label: "5分", seconds: 5 * 60 },
  { label: "15分", seconds: 15 * 60 },
  { label: "25分", seconds: 25 * 60 },
] as const;

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function FocusTimer() {
  const [secondsLeft, setSecondsLeft] = useState(PRESETS[2].seconds);
  const [target, setTarget] = useState(PRESETS[2].seconds);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s <= 1 ? 0 : s - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  useEffect(() => {
    if (secondsLeft === 0) setRunning(false);
  }, [secondsLeft]);

  const selectPreset = useCallback((sec: number) => {
    setRunning(false);
    setTarget(sec);
    setSecondsLeft(sec);
  }, []);

  const reset = useCallback(() => {
    setRunning(false);
    setSecondsLeft(target);
  }, [target]);

  const progress =
    target > 0 ? Math.min(100, Math.round(((target - secondsLeft) / target) * 100)) : 0;

  return (
    <div className="flex w-full max-w-md flex-col items-center gap-10">
      <div
        className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64"
        aria-live="polite"
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: `conic-gradient(rgb(139 92 246 / 0.85) ${progress * 3.6}deg, rgb(255 255 255 / 0.06) 0deg)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-2 rounded-full bg-[#0c0a12]/95 shadow-inner ring-1 ring-white/10" />
        <div className="relative flex flex-col items-center gap-1">
          <span className="font-display text-4xl tabular-nums tracking-tight text-white sm:text-5xl">
            {formatTime(secondsLeft)}
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-muted)]">
            focus
          </span>
        </div>
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.seconds}
            type="button"
            onClick={() => selectPreset(p.seconds)}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              target === p.seconds
                ? "border-violet-400/50 bg-violet-500/15 text-white"
                : "border-white/10 bg-white/5 text-[var(--text-muted)] hover:border-white/20 hover:text-white/90"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          disabled={secondsLeft === 0}
          className="rounded-full bg-gradient-to-r from-violet-600/90 to-fuchsia-600/80 px-8 py-3 text-sm font-medium text-white shadow-lg shadow-violet-900/40 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {running ? "一時停止" : secondsLeft === 0 ? "完了" : "スタート"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm text-white/85 transition hover:border-white/25 hover:bg-white/10"
        >
          リセット
        </button>
      </div>
    </div>
  );
}
