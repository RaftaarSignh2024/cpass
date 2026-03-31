import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { IconZap } from "@/components/Icons";

export function MarketingHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/70 bg-white/70 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-zinc-900 ring-1 ring-zinc-900/10">
            <IconZap className="text-white" size={18} />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-semibold text-zinc-900">CPASS</span>
            <span className="text-xs text-zinc-500">CPaaS Prototype</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-zinc-600 md:flex">
          <Link className="hover:text-zinc-900" href="/#features">
            Features
          </Link>
          <Link className="hover:text-zinc-900" href="/#services">
            Services
          </Link>
          <Link className="hover:text-zinc-900" href="/#calculator">
            Calculator
          </Link>
          <Link className="hover:text-zinc-900" href="/#pricing">
            Pricing
          </Link>
          <Link className="hover:text-zinc-900" href="/about">
            About
          </Link>
          <Link className="hover:text-zinc-900" href="/contact">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Badge className="hidden md:inline-flex">No DB • Mock Data</Badge>
          <Button href="/login" variant="secondary" size="sm">
            Sign in
          </Button>
        </div>
      </Container>
    </header>
  );
}
