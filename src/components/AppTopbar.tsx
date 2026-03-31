"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { IconLogout } from "@/components/Icons";
import { cn } from "@/lib/cn";

function initialsFromName(name: string) {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (!parts.length) return "U";
  const first = parts[0]?.slice(0, 1) ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.slice(0, 1) ?? "" : "";
  return (first + last).toUpperCase() || "U";
}

function avatarDataUrl(name: string) {
  const initials = initialsFromName(name);
  const svg = `<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4F46E5"/><stop offset="1" stop-color="#7C3AED"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g)"/><text x="50%" y="54%" text-anchor="middle" font-family="ui-sans-serif,system-ui,-apple-system,Segoe UI,Roboto,Helvetica,Arial" font-size="26" font-weight="700" fill="#ffffff">${initials}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

export function AppTopbar({
  user,
  className,
}: {
  user: { name: string; email: string; role: "admin" | "user" };
  className?: string;
}) {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const roleLabel = useMemo(() => (user.role === "admin" ? "Admin" : "User"), [user.role]);
  const settingsHref = useMemo(() => (user.role === "admin" ? "/admin/settings" : "/dashboard/settings"), [user.role]);
  const avatarSrc = useMemo(() => avatarDataUrl(user.name), [user.name]);

  async function logout() {
    setIsLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    router.push(user.role === "admin" ? "/admin/login" : "/login");
    router.refresh();
  }

  useEffect(() => {
    if (!menuOpen) return;
    function onPointerDown(e: PointerEvent) {
      const root = menuRef.current;
      if (!root) return;
      if (e.target instanceof Node && root.contains(e.target)) return;
      setMenuOpen(false);
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className={cn("sticky top-0 z-50 border-b border-zinc-200 bg-white/90 backdrop-blur", className)}>
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2 text-sm text-zinc-600 md:hidden">
          <span className="font-semibold text-zinc-900">CPASS</span>
          <span className="text-zinc-400">•</span>
          <span>{roleLabel}</span>
        </div>
        <div className="hidden text-sm text-zinc-600 md:block">{roleLabel} Panel</div>

        <div className="flex items-center gap-3">
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              className={cn(
                "flex items-center gap-3 rounded-2xl bg-white px-2 py-1 ring-1 ring-zinc-200/80 shadow-sm shadow-zinc-900/5 transition hover:bg-zinc-50",
                menuOpen ? "ring-indigo-600/30" : "",
              )}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
            >
              <Image
                src={avatarSrc}
                alt={user.name}
                className="h-9 w-9 rounded-full ring-1 ring-zinc-200"
                width={36}
                height={36}
              />
              <div className="hidden min-w-0 flex-col text-left text-xs md:flex">
                <span className="truncate font-medium text-zinc-900">{user.name}</span>
                <span className="truncate text-zinc-500">{user.email}</span>
              </div>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={cn("hidden text-zinc-500 md:block", menuOpen ? "rotate-180" : "")}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            {menuOpen ? (
              <div
                role="menu"
                className="absolute right-0 top-12 z-50 w-56 overflow-hidden rounded-2xl bg-white shadow-lg shadow-zinc-900/10 ring-1 ring-zinc-200"
              >
                <div className="border-b border-zinc-200 px-4 py-3 md:hidden">
                  <div className="text-sm font-semibold text-zinc-900">{user.name}</div>
                  <div className="text-xs text-zinc-500">{user.email}</div>
                </div>

                <button
                  type="button"
                  role="menuitem"
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm text-zinc-700 hover:bg-zinc-50"
                  onClick={() => {
                    setMenuOpen(false);
                    router.push(settingsHref);
                  }}
                >
                  <span>Settings</span>
                  <span className="text-xs text-zinc-400">{roleLabel}</span>
                </button>

                <div className="border-t border-zinc-200">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={async () => {
                      setMenuOpen(false);
                      await logout();
                    }}
                    disabled={isLoggingOut}
                    className="h-auto w-full justify-start rounded-none px-4 py-3 text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-50 ring-1 ring-rose-100">
                      <IconLogout size={16} className="text-rose-600" />
                    </span>
                    {isLoggingOut ? "Signing out…" : "Sign out"}
                  </Button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
