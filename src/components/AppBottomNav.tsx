"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    href: "/",
    label: "ホーム",
    icon: HomeIcon,
  },
  {
    href: "/breathe",
    label: "呼吸",
    icon: BreatheIcon,
  },
  {
    href: "/focus",
    label: "フォーカス",
    icon: FocusIcon,
  },
  {
    href: "/words",
    label: "ことば",
    icon: WordsIcon,
  },
] as const;

export function AppBottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="glass-panel fixed bottom-4 left-1/2 z-50 flex w-[min(100%-1.5rem,28rem)] -translate-x-1/2 items-center justify-between gap-1 rounded-full px-2 py-2 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
      aria-label="メイン"
    >
      {items.map(({ href, label, icon: Icon }) => {
        const active =
          href === "/"
            ? pathname === "/"
            : pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={href}
            href={href}
            className={`flex min-w-0 flex-1 flex-col items-center gap-1 rounded-full px-2 py-2 text-[10px] font-medium tracking-wide transition sm:text-xs ${
              active
                ? "bg-white/12 text-white"
                : "text-white/45 hover:bg-white/5 hover:text-white/80"
            }`}
          >
            <Icon className="h-5 w-5 sm:h-6 sm:w-6" active={active} />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function HomeIcon({
  className,
  active,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2 : 1.5}
      aria-hidden
    >
      <path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z" />
    </svg>
  );
}

function BreatheIcon({
  className,
  active,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2 : 1.5}
      aria-hidden
    >
      <circle cx="12" cy="12" r="8" />
      <path d="M12 8v8M8 12h8" />
    </svg>
  );
}

function FocusIcon({
  className,
  active,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2 : 1.5}
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

function WordsIcon({
  className,
  active,
}: {
  className?: string;
  active?: boolean;
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={active ? 2 : 1.5}
      aria-hidden
    >
      <path d="M7 4h10a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" />
      <path d="M8 8h8M8 12h6" />
    </svg>
  );
}
