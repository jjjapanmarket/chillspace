import Link from "next/link";
import type { ReactNode } from "react";

type HubNavCardProps = {
  href: string;
  title: string;
  description: string;
  icon: ReactNode;
};

export function HubNavCard({
  href,
  title,
  description,
  icon,
}: HubNavCardProps) {
  return (
    <Link
      href={href}
      className="glass-panel group relative flex flex-col items-center justify-center gap-4 overflow-hidden rounded-[1.75rem] px-6 py-12 text-center transition duration-300 hover:border-violet-400/25 hover:bg-white/[0.07] hover:shadow-[0_0_48px_rgba(139,92,246,0.18)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-400/60"
    >
      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100"
        aria-hidden
      >
        <span className="animate-shimmer absolute inset-0" />
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/8 text-violet-200/90 ring-1 ring-white/10 transition group-hover:scale-105 group-hover:ring-violet-400/30">
        {icon}
      </span>
      <span className="relative space-y-1">
        <span className="font-display block text-lg text-white">{title}</span>
        <span className="block text-sm leading-snug text-[var(--text-muted)]">
          {description}
        </span>
      </span>
    </Link>
  );
}
