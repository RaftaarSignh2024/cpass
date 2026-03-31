import type React from "react";
import { cn } from "@/lib/cn";

export function Input({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { className?: string }) {
  return (
    <input
      {...props}
      className={cn(
        "h-11 w-full rounded-xl bg-white px-4 text-sm text-zinc-900 placeholder:text-zinc-400 ring-1 ring-zinc-200/80 focus:outline-none focus:ring-2 focus:ring-indigo-600/25 disabled:cursor-not-allowed disabled:bg-zinc-100 disabled:text-zinc-600 disabled:placeholder:text-zinc-400/80",
        className,
      )}
    />
  );
}
