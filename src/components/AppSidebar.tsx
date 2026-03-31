"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { cn } from "@/lib/cn";

export type NavItem = { href: string; label: string };

export function AppSidebar({
  brand,
  items,
}: {
  brand: { title: string; subtitle: string; href: string };
  items: NavItem[];
}) {
  const pathname = usePathname();
  const activeHref = useMemo(() => {
    const matches = items
      .filter((item) => pathname === item.href || pathname.startsWith(item.href + "/"))
      .sort((a, b) => b.href.length - a.href.length);
    return matches[0]?.href ?? null;
  }, [items, pathname]);

  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-64 shrink-0 overflow-y-auto border-r border-zinc-200 bg-white md:block">
      <div className="p-4">
        <Link
          href={brand.href}
          className="block rounded-2xl bg-white px-4 py-3 ring-1 ring-zinc-200/80 shadow-sm shadow-zinc-900/5"
        >
          <div className="text-sm font-semibold text-zinc-900">{brand.title}</div>
          <div className="text-xs text-zinc-500">{brand.subtitle}</div>
        </Link>
      </div>
      <nav className="px-3 pb-6">
        <div className="grid gap-1">
          {items.map((item) => {
            const active = item.href === activeHref;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium ring-1 transition",
                  active
                    ? "relative bg-indigo-50 text-indigo-700 ring-indigo-100 before:absolute before:left-1.5 before:top-1/2 before:h-6 before:w-1 before:-translate-y-1/2 before:rounded-full before:bg-indigo-600"
                    : "bg-transparent text-zinc-700 ring-transparent hover:bg-zinc-50 hover:text-zinc-900 hover:ring-zinc-200/70",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}
