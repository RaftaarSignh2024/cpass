import { cn } from "@/lib/cn";

export function Toggle({
  checked,
  onChange,
  disabled,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-12 items-center rounded-full ring-1 transition",
        checked ? "bg-emerald-500/20 ring-emerald-500/30" : "bg-zinc-100 ring-zinc-300",
        disabled ? "opacity-60" : "hover:bg-zinc-200/60",
      )}
      aria-pressed={checked}
    >
      <span
        className={cn(
          "inline-block h-5 w-5 transform rounded-full bg-white shadow-sm shadow-zinc-900/10 transition",
          checked ? "translate-x-6" : "translate-x-1",
        )}
      />
    </button>
  );
}
