import { BudgetCalculator } from "@/components/BudgetCalculator";
import { IconMail, IconPhone, IconRcs, IconShield, IconSms, IconWhatsapp, IconZap } from "@/components/Icons";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getStore } from "@/lib/mockStore";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/cn";

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl space-y-2", align === "center" ? "mx-auto text-center" : "")}>
      <div className="text-xs font-semibold tracking-wider text-zinc-500">{eyebrow}</div>
      <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">{title}</h2>
      <p className="text-sm leading-7 text-zinc-600">{subtitle}</p>
    </div>
  );
}

export default function MarketingHomePage() {
  const plans = getStore().plans;
  return (
    <main className="flex flex-col">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_10%,rgba(99,102,241,0.35),transparent_60%),radial-gradient(700px_circle_at_80%_20%,rgba(236,72,153,0.28),transparent_55%),radial-gradient(800px_circle_at_50%_80%,rgba(34,197,94,0.16),transparent_55%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-zinc-50" />

        <Container className="relative py-16 sm:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="w-fit bg-indigo-50 text-indigo-700 ring-indigo-100">CPaaS Prototype</Badge>
                <Badge className="w-fit">WhatsApp • SMS • Email • RCS • IVR</Badge>
              </div>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight text-zinc-900 sm:text-5xl">
                Run omnichannel messaging with a dashboard your team actually likes
              </h1>
              <p className="max-w-xl text-base leading-8 text-zinc-600">
                Launch WhatsApp, SMS, Email, RCS, and IVR in one place. Use the admin panel to manage plans and users, and
                the dashboard to configure channels and track usage.
              </p>
              <div className="grid gap-3 text-sm text-zinc-700 sm:grid-cols-2">
                <div className="flex items-start gap-2">
                  <span className="mt-1 grid h-6 w-6 place-items-center rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                    <IconZap size={14} />
                  </span>
                  <div>
                    <div className="font-medium text-zinc-900">Fast setup</div>
                    <div className="text-sm text-zinc-600">Configure providers and test flows in minutes.</div>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <span className="mt-1 grid h-6 w-6 place-items-center rounded-full bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                    <IconShield size={14} />
                  </span>
                  <div>
                    <div className="font-medium text-zinc-900">Role-based access</div>
                    <div className="text-sm text-zinc-600">Admin controls and user dashboards built-in.</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/login" variant="primary" size="lg">
                  Get Started
                </Button>
                <Button href="/#calculator" variant="secondary" size="lg">
                  Try Budget Calculator
                </Button>
                <Button href="/admin/login" variant="ghost" size="lg">
                  Admin Demo
                </Button>
              </div>
              <div className="flex flex-wrap gap-3 text-xs text-zinc-500">
                <span className="rounded-full bg-zinc-100 px-3 py-1 ring-1 ring-zinc-200">Role-based access</span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 ring-1 ring-zinc-200">JWT mock auth</span>
                <span className="rounded-full bg-zinc-100 px-3 py-1 ring-1 ring-zinc-200">Responsive UI</span>
              </div>
            </div>

            <Card className="relative overflow-hidden p-6">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-white" />
              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-zinc-900">Dashboard preview</div>
                  <div className="text-xs text-zinc-500">Today</div>
                </div>
                <div className="grid gap-3">
                  {[
                    { label: "WhatsApp", value: "1,240", tone: "from-emerald-400/40 to-emerald-400/0" },
                    { label: "SMS", value: "6,120", tone: "from-indigo-400/40 to-indigo-400/0" },
                    { label: "Email", value: "42,500", tone: "from-sky-400/40 to-sky-400/0" },
                    { label: "IVR Minutes", value: "180", tone: "from-pink-400/40 to-pink-400/0" },
                  ].map((row) => (
                    <div
                      key={row.label}
                      className="rounded-2xl bg-white/80 p-4 ring-1 ring-zinc-200"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-xs text-zinc-500">{row.label}</div>
                        <div className="text-sm font-semibold text-zinc-900">{row.value}</div>
                      </div>
                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-100 ring-1 ring-zinc-200">
                        <div className={cn("h-full w-2/3 bg-gradient-to-r", row.tone)} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs text-zinc-500">
                  <IconShield size={16} className="text-zinc-700" />
                  Clean UI, sensible defaults, and a consistent component system
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="How it works"
            title="A simple flow from planning to production"
            subtitle="Estimate budget, set up channels, and manage users — all from one prototype."
            align="center"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {[
              { title: "Plan your spend", desc: "Use the calculator to split budget across channels and see instant projections.", icon: IconZap },
                { title: "Configure providers", desc: "Save channel settings for WhatsApp, SMS, Email SMTP, RCS, and IVR in the dashboard.", icon: IconShield },
              { title: "Manage plans & users", desc: "Admin can edit plans, highlight best offers, and assign users to plans.", icon: IconPhone },
            ].map((step, idx) => (
              <Card key={step.title} className="p-6">
                <div className="flex items-start gap-3">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                    <span className="text-sm font-semibold">{idx + 1}</span>
                  </div>
                  <div>
                    <div className="text-base font-semibold text-zinc-900">{step.title}</div>
                    <div className="mt-1 text-sm leading-7 text-zinc-600">{step.desc}</div>
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-2 text-xs text-zinc-500">
                  <step.icon size={16} className="text-indigo-700" />
                  Prototype-ready components
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section id="features" className="bg-zinc-50 py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Channels"
            title="One platform for every customer touchpoint"
            subtitle="Start with a clean prototype, then expand into production-grade integrations."
          />

          <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 lg:grid-cols-5">
            {[
              { title: "WhatsApp", desc: "Verified templates, sessions, and opt-in flows.", icon: IconWhatsapp },
              { title: "SMS", desc: "Bulk campaigns and transactional routing.", icon: IconSms },
              { title: "Email", desc: "SMTP-based delivery and marketing journeys.", icon: IconMail },
              { title: "RCS", desc: "Rich messaging with verified senders, media, and carousels.", icon: IconRcs },
              { title: "Voice / IVR", desc: "Call tracking, IVR menus, and recordings.", icon: IconPhone },
            ].map((item) => (
              <Card key={item.title} className="min-w-[260px] p-5 sm:min-w-0">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-white ring-1 ring-zinc-200">
                    <item.icon className="text-indigo-700" />
                  </span>
                  <div className="text-base font-semibold text-zinc-900">{item.title}</div>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{item.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section id="services" className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Modules"
            title="Everything you need for a convincing demo"
            subtitle="A polished landing page, an admin panel, and a user dashboard — consistent styling throughout."
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                title: "Admin Panel",
                desc: "Manage users, plans, and channel availability in one place.",
                icon: IconShield,
              },
              { title: "User Dashboard", desc: "Usage insights, settings, and channel configuration screens.", icon: IconZap },
              {
                title: "AI Intelligence Engine",
                desc: "Predictive campaign scoring, auto-personalization, A/B testing, audience segmentation, send-time optimization, and real-time performance alerts.",
                icon: IconZap,
              },
              { title: "Plan Engine", desc: "Plans drive both pricing and budget suggestions (mock store).", icon: IconMail },
              { title: "Mock APIs", desc: "No DB required. Server routes return consistent prototype data.", icon: IconPhone },
            ].map((svc) => (
              <Card key={svc.title} className="p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 ring-1 ring-indigo-100">
                    <svc.icon className="text-indigo-700" />
                  </span>
                  <div className="text-base font-semibold text-zinc-900">{svc.title}</div>
                </div>
                <p className="mt-3 text-sm leading-7 text-zinc-600">{svc.desc}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section id="calculator" className="bg-zinc-50 py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Estimator"
            title="Budget calculator for instant planning"
            subtitle="Enter your budget and see projected WhatsApp, SMS, Email, RCS and IVR minutes — instantly."
          />
          <BudgetCalculator />
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Customers"
            title="Loved by product-led teams"
            subtitle="Prototype testimonials and logos you can replace with real customers later."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {[
              {
                name: "Aarav",
                role: "Operations Lead",
                quote: "The calculator makes it effortless to compare channels and pick a plan.",
              },
              {
                name: "Meera",
                role: "Growth Marketer",
                quote: "Clean UI, clear analytics, and the channel setup flows feel modern.",
              },
              {
                name: "Rahul",
                role: "CTO",
                quote: "Great for pitching: landing, admin, and dashboard all in one prototype.",
              },
            ].map((t) => (
              <Card key={t.name} className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-zinc-900">{t.name}</div>
                    <div className="text-xs text-zinc-500">{t.role}</div>
                  </div>
                  <IconZap className="text-zinc-700" size={18} />
                </div>
                <p className="mt-4 text-sm leading-7 text-zinc-600">“{t.quote}”</p>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {["AcmeCo", "NovaPay", "CloudKart", "ZenSupport"].map((logo) => (
              <div
                key={logo}
                className="grid h-14 place-items-center rounded-2xl bg-zinc-100 text-sm font-semibold text-zinc-600 ring-1 ring-zinc-200"
              >
                {logo}
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="pricing" className="bg-zinc-50 py-16 sm:py-20">
        <Container className="space-y-10">
          <SectionHeader
            eyebrow="Pricing"
            title="Simple plans that map to usage limits"
            subtitle="These sample plans are also used by the calculator and can be edited in the admin module."
          />

          <div className="grid gap-5 lg:grid-cols-3">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                className={cn("p-6", plan.highlighted ? "ring-2 ring-indigo-600/20" : "")}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-base font-semibold text-zinc-900">{plan.name}</div>
                    <div className="mt-1 text-sm text-zinc-600">{plan.description}</div>
                    {plan.highlighted ? (
                      <div className="mt-3">
                        <Badge className="bg-indigo-50 text-indigo-700 ring-indigo-100">Most popular</Badge>
                      </div>
                    ) : null}
                  </div>
                  <div className="text-lg font-semibold text-zinc-900">{formatINR(plan.priceRupees)}</div>
                </div>
                <div className="mt-6 grid gap-2 text-sm text-zinc-700">
                  <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-zinc-200">
                    <span>WhatsApp</span>
                    <span className="font-semibold text-zinc-900">{plan.limits.whatsapp.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-zinc-200">
                    <span>SMS</span>
                    <span className="font-semibold text-zinc-900">{plan.limits.sms.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-zinc-200">
                    <span>Email</span>
                    <span className="font-semibold text-zinc-900">{plan.limits.email.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2 ring-1 ring-zinc-200">
                    <span>IVR minutes</span>
                    <span className="font-semibold text-zinc-900">{plan.limits.ivr.toLocaleString("en-IN")}</span>
                  </div>
                </div>
                <div className="mt-6">
                  <Button href="/login" variant={plan.highlighted ? "primary" : "secondary"} size="md">
                    Start with {plan.name}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-white py-16 sm:py-20">
        <Container>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-fuchsia-600 p-8 ring-1 ring-indigo-700/20 sm:p-10">
            <div className="absolute inset-0 bg-[radial-gradient(800px_circle_at_20%_10%,rgba(255,255,255,0.18),transparent_55%),radial-gradient(700px_circle_at_80%_40%,rgba(255,255,255,0.12),transparent_60%)]" />
            <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
              <div className="space-y-3">
                <div className="text-xs font-semibold tracking-wider text-white/80">GET STARTED</div>
                <div className="text-3xl font-semibold tracking-tight text-white">Ready to demo CPASS to your team?</div>
                <div className="text-sm leading-7 text-white/80">
                  Use the calculator, explore pricing, and sign in to see the dashboard experience.
                </div>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Button href="/login" variant="secondary" size="lg" className="bg-white text-zinc-900 hover:bg-white/90">
                  Sign in
                </Button>
                <Button href="/#calculator" variant="ghost" size="lg" className="bg-white/10 text-white hover:bg-white/15">
                  Open calculator
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
