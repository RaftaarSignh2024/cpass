import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  return (
    <main className="bg-zinc-50 py-16 sm:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_0.9fr]">
        <div className="space-y-3">
          <div className="text-xs font-semibold tracking-wider text-zinc-500">CONTACT</div>
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">Talk to our team</h1>
          <p className="text-sm leading-7 text-zinc-600">
            This is a prototype contact page. Replace with real support channels and map integration later.
          </p>

          <Card className="mt-8 p-6">
            <div className="text-sm font-semibold text-zinc-900">Business details</div>
            <div className="mt-3 grid gap-2 text-sm text-zinc-600">
              <div>CPASS Communications Pvt. Ltd.</div>
              <div>support@cpass.example</div>
              <div>+91 90000 00000</div>
              <div>Hyderabad, India</div>
            </div>
          </Card>

          <div className="mt-5 rounded-2xl bg-white p-6 ring-1 ring-zinc-200">
            <div className="text-sm font-semibold text-zinc-900">Map</div>
            <div className="mt-3 grid h-48 place-items-center rounded-xl bg-zinc-100 text-sm text-zinc-500 ring-1 ring-zinc-200">
              Map placeholder
            </div>
          </div>
        </div>

        <Card className="p-6">
          <div className="text-base font-semibold text-zinc-900">Send a message</div>
          <form className="mt-5 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-700">Name</div>
                <Input placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-700">Phone</div>
                <Input placeholder="+91 9xxxx xxxxx" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Email</div>
              <Input placeholder="you@company.com" />
            </div>
            <div className="space-y-2">
              <div className="text-xs font-medium text-zinc-700">Message</div>
              <textarea
                className="min-h-32 w-full resize-none rounded-xl bg-white px-4 py-3 text-zinc-900 placeholder:text-zinc-400 ring-1 ring-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-600/25"
                placeholder="Tell us what you want to build"
              />
            </div>
            <Button type="button" variant="primary">
              Submit
            </Button>
            <div className="text-xs text-zinc-500">Prototype only: form does not submit.</div>
          </form>
        </Card>
      </Container>
    </main>
  );
}
