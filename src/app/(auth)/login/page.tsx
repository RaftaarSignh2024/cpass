"use client";

import { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";

export default function LoginPage() {
  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_10%,rgba(99,102,241,0.35),transparent_60%),radial-gradient(700px_circle_at_80%_20%,rgba(236,72,153,0.28),transparent_55%),radial-gradient(800px_circle_at_50%_80%,rgba(34,197,94,0.16),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-white" />

      <Container className="relative flex min-h-dvh items-center py-12">
        <div className="mx-auto w-full max-w-xl space-y-6">
          <div className="space-y-3">
            <Badge className="w-fit">Prototype Auth</Badge>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">Sign in to CPASS</h1>
            <p className="text-sm leading-7 text-zinc-600">
              Use demo credentials to access the admin panel or user dashboard. No database required.
            </p>
          </div>

          <Suspense
            fallback={
              <Card className="p-6">
                <div className="text-sm text-zinc-600">Loading…</div>
              </Card>
            }
          >
            <LoginCard />
          </Suspense>

          <div className="text-center text-sm text-zinc-500">
            <Link href="/" className="hover:text-zinc-900">
              Back to website
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}

function LoginCard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextUrl = searchParams.get("next") || "";

  const [email, setEmail] = useState("meera@demo.com");
  const [password, setPassword] = useState("demo");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const safeNext = useMemo(() => {
    if (nextUrl.startsWith("/")) return nextUrl;
    return "/dashboard";
  }, [nextUrl]);

  async function login() {
    setLoading(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password, role: "user" }),
    }).catch(() => null);

    if (!res || !res.ok) {
      setError("Login failed. Try demo credentials.");
      setLoading(false);
      return;
    }

    router.push(safeNext);
    router.refresh();
  }

  return (
    <Card className="p-6">
      <div className="mt-5 grid gap-4">
        <div className="space-y-2">
          <div className="text-xs font-medium text-zinc-700">Login ID</div>
          <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-medium text-zinc-700">Password</div>
          <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="demo" />
        </div>

        {error ? <div className="text-sm text-rose-300">{error}</div> : null}

        <Button type="button" variant="primary" onClick={login} className="w-full">
          {loading ? "Signing in…" : "Sign in"}
        </Button>

        <div className="flex flex-col gap-1 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
          <div>
            User demo: <span className="text-zinc-900">meera@demo.com</span> • Password: <span className="text-zinc-900">demo</span>
          </div>
          <Link href="/admin/login" className="text-zinc-600 underline-offset-4 hover:text-zinc-900 hover:underline">
            Admin login
          </Link>
        </div>
      </div>
    </Card>
  );
}
