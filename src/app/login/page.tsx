"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, Lock, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";
import { Button, Input } from "@/components/ui";

const DEMO_EMAIL = "demo@estateiq.app";
const DEMO_PASSWORD = "EstateIQ#Demo2026";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = React.useState<"signin" | "signup">("signin");
  const [fullName, setFullName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [demoLoading, setDemoLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [notice, setNotice] = React.useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);

    try {
      const supabase = createClient();
      if (mode === "signin") {
        const { error: signInErr } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInErr) throw signInErr;
        router.push("/dashboard");
        router.refresh();
      } else {
        const { error: signUpErr } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName || email.split("@")[0], role: "agent" } },
        });
        if (signUpErr) throw signUpErr;
        setNotice(
          "Account created! If email confirmation is enabled in Supabase, confirm your email then sign in."
        );
        setMode("signin");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDemoLogin() {
    setError(null);
    setNotice(null);
    setDemoLoading(true);
    try {
      const supabase = createClient();
      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: DEMO_EMAIL,
        password: DEMO_PASSWORD,
      });
      if (signInErr) throw signInErr;
      router.push("/dashboard");
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? `Demo login failed: ${err.message}. Run "npm run seed:demo" if the demo account has not been created yet.`
          : "Demo login failed."
      );
    } finally {
      setDemoLoading(false);
    }
  }

  return (
    <PublicShell>
      <section className="relative overflow-hidden py-16 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#C8F0BE]/50 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#EFF29B]/60 blur-[110px]"
        />

        <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          {/* Editorial Left Column */}
          <Reveal className="lg:col-span-6">
            <p className="v-label mb-3 text-[#5C5C57]">CRM Workspace Access</p>
            <h1 className="v-h2 text-[#111111]">
              Sign in to manage buyers, visits &amp; follow-ups.
            </h1>
            <p className="v-body-large mt-5 max-w-md text-[#5C5C57]">
              Access your EstateIQ sales pipeline, deterministic intent scores, real-time buyer
              conversations, and human-approved follow-ups.
            </p>
            <div className="mt-8 rounded-2xl border border-[#E3E2DC] bg-white p-5 text-xs text-[#5C5C57]">
              <p className="v-label mb-1.5 text-[#111111]">Assessment Demo Credentials</p>
              <p>
                Email: <code className="rounded bg-[#F7F6F2] px-1.5 py-0.5 font-mono text-[#111111]">{DEMO_EMAIL}</code>
              </p>
              <p className="mt-1">
                Password: <code className="rounded bg-[#F7F6F2] px-1.5 py-0.5 font-mono text-[#111111]">{DEMO_PASSWORD}</code>
              </p>
            </div>
          </Reveal>

          {/* Auth Card */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="rounded-2xl border border-[#E3E2DC] bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex rounded-full border border-[#E3E2DC] bg-[#F7F6F2] p-1">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setError(null);
                  }}
                  className={`flex-1 rounded-full py-2 text-xs font-semibold transition-colors ${
                    mode === "signin"
                      ? "bg-[#111111] text-white"
                      : "text-[#5C5C57] hover:text-[#111111]"
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setError(null);
                  }}
                  className={`flex-1 rounded-full py-2 text-xs font-semibold transition-colors ${
                    mode === "signup"
                      ? "bg-[#111111] text-white"
                      : "text-[#5C5C57] hover:text-[#111111]"
                  }`}
                >
                  Create Agent Account
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {mode === "signup" && (
                  <div>
                    <label className="v-label mb-1.5 block text-[#5C5C57]">Full Name</label>
                    <Input
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Riya Kapoor"
                    />
                  </div>
                )}

                <div>
                  <label className="v-label mb-1.5 block text-[#5C5C57]">Work Email</label>
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="agent@estateiq.app"
                  />
                </div>

                <div>
                  <label className="v-label mb-1.5 block text-[#5C5C57]">Password</label>
                  <Input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                </div>

                {error && (
                  <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                    {error}
                  </div>
                )}
                {notice && (
                  <div className="rounded-xl border border-[#C8F0BE] bg-[#C8F0BE]/30 px-3.5 py-2.5 text-xs text-[#111111]">
                    {notice}
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={loading || demoLoading}>
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Lock className="h-3.5 w-3.5" />}
                  {mode === "signin" ? "Sign In to CRM" : "Create Account"}
                </Button>
              </form>

              {/* Demo Agent Login (still authenticates via Supabase Auth) */}
              <div className="mt-5">
                <div className="relative my-4 flex items-center">
                  <div className="flex-grow border-t border-[#E3E2DC]" />
                  <span className="v-label mx-3 text-[#A6A6A1]">Or explore instantly</span>
                  <div className="flex-grow border-t border-[#E3E2DC]" />
                </div>

                <Button
                  type="button"
                  variant="accent"
                  size="lg"
                  className="w-full"
                  onClick={handleDemoLogin}
                  disabled={loading || demoLoading}
                >
                  {demoLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="h-3.5 w-3.5" />
                  )}
                  Try Demo Account
                </Button>
              </div>

              <div className="mt-6 border-t border-[#E3E2DC] pt-4 text-center text-xs text-[#5C5C57]">
                Prospective buyer?{" "}
                <Link href="/capture" className="font-semibold text-[#111111] underline">
                  Inquiry Form
                </Link>{" "}
                ·{" "}
                <Link href="/chat" className="font-semibold text-[#111111] underline">
                  Chat with AI
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
