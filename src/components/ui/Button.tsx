import type React from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type CommonProps = {
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
};

export function Button(props: ButtonAsButton | ButtonAsLink) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";

  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600/25 disabled:pointer-events-none disabled:opacity-60";
  const variants: Record<NonNullable<CommonProps["variant"]>, string> = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 shadow-sm shadow-indigo-900/10",
    secondary:
      "bg-white text-zinc-700 hover:bg-zinc-50 hover:text-zinc-900 active:bg-zinc-100 ring-1 ring-zinc-200/80",
    ghost: "bg-transparent text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900 active:bg-zinc-200/60",
  };
  const sizes: Record<NonNullable<CommonProps["size"]>, string> = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-base",
  };

  const className = cn(base, variants[variant], sizes[size], props.className);

  if (typeof (props as ButtonAsLink).href === "string") {
    const linkProps = props as ButtonAsLink;
    return (
      <Link href={linkProps.href} className={className} target={linkProps.target} rel={linkProps.rel}>
        {linkProps.children}
      </Link>
    );
  }

  return <button {...props} className={className} />;
}
