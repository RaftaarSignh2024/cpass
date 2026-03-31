import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { IconShield, IconZap } from "@/components/Icons";

export default function AboutPage() {
  return (
    <main className="bg-zinc-50 py-16 sm:py-20">
      <Container className="space-y-10">
        <div className="max-w-2xl space-y-3">
          <div className="text-xs font-semibold tracking-wider text-zinc-500">ABOUT</div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">Built for modern communication teams</h1>
          <p className="text-sm leading-7 text-zinc-600">
            CPASS is a clean CPaaS prototype that demonstrates a landing website, admin panel, and user dashboard for
            WhatsApp, SMS, Email, RCS, and Voice/IVR.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          <Card className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100">
                <IconZap className="text-indigo-600" />
              </span>
              <div className="text-base font-semibold text-zinc-900">Mission</div>
            </div>
            <p className="mt-3 text-sm leading-7 text-zinc-600">
              Make it easy for businesses to plan, launch, and measure customer communications across channels.
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100">
                <IconShield className="text-indigo-600" />
              </span>
              <div className="text-base font-semibold text-zinc-900">Vision</div>
            </div>
            <p className="mt-3 text-sm leading-7 text-zinc-600">
              A single workspace where marketing, operations, and engineering collaborate with shared analytics.
            </p>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100">
                <IconZap className="text-indigo-600" />
              </span>
              <div className="text-base font-semibold text-zinc-900">Why choose us</div>
            </div>
            <ul className="mt-3 grid gap-2 text-sm text-zinc-600">
              <li>Modern UI with clean layouts and gradients</li>
              <li>Role-based flows for Admin and User</li>
              <li>Mock APIs and sample data for fast demos</li>
            </ul>
          </Card>
        </div>
      </Container>
    </main>
  );
}
