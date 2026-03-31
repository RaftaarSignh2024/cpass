import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function MarketingFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <div className="text-base font-semibold text-zinc-900">CPASS</div>
            <p className="text-sm text-zinc-600">
              Modern CPaaS prototype for WhatsApp, SMS, Email, RCS, and Voice/IVR.
            </p>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-zinc-900">Product</div>
            <div className="grid gap-2 text-sm text-zinc-600">
              <Link href="/#features" className="hover:text-zinc-900">
                Features
              </Link>
              <Link href="/#pricing" className="hover:text-zinc-900">
                Pricing
              </Link>
              <Link href="/#calculator" className="hover:text-zinc-900">
                Budget Calculator
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-zinc-900">Company</div>
            <div className="grid gap-2 text-sm text-zinc-600">
              <Link href="/about" className="hover:text-zinc-900">
                About
              </Link>
              <Link href="/contact" className="hover:text-zinc-900">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-zinc-900">Contact</div>
            <div className="grid gap-2 text-sm text-zinc-600">
              <div>support@cpass.example</div>
              <div>+91 90000 00000</div>
              <div>Hyderabad, India</div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-zinc-200 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} CPASS. Prototype only.</div>
          <div className="flex gap-4">
            <a className="hover:text-zinc-900" href="#">
              Privacy
            </a>
            <a className="hover:text-zinc-900" href="#">
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
