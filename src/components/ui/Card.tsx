import type React from "react";
import { cn } from "@/lib/cn";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white ring-1 ring-zinc-200/70 shadow-sm shadow-zinc-900/5 transition-shadow",
        className,
      )}
    >
      {children}
    </div>
  );
}
