import type { ReactNode } from "react";
import { AppBottomNav } from "@/components/AppBottomNav";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <div className="flex flex-1 flex-col pb-28">{children}</div>
      <AppBottomNav />
    </div>
  );
}
