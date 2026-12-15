"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Loader2, MessageSquareText } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Reveal } from "@/components/Reveal";
import { Button, Input, Textarea } from "@/components/ui";

export default function ContactPage() {
  const [form, setForm] = React.useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      // Reuse existing working public lead capture endpoint without modifying backend
      const combinedNotes = [form.subject ? `Subject: ${form.subject}` : null, form.message]
        .filter(Boolean)
        .join("\n\n");

      const res = await fetch("/api/public/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          notes: combinedNotes,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send message.");
      setSubmitted(true);
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit message.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PublicShell>
      {/* Page Hero */}
      <section className="relative overflow-hidden border-b border-[#E3E2DC] bg-[#F7F6F2] pb-16 pt-14 lg:pb-20 lg:pt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-80 w-80 rounded-full bg-[#C8F0BE]/50 blur-[110px]"
        />
        <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <p className="v-label mb-4 text-[#5C5C57]">Contact EstateIQ</p>
            <h1 className="v-h1 max-w-4xl text-[#111111]">Get in touch.</h1>
            <p className="v-body-large mt-5 max-w-2xl text-[#5C5C57]">
              Choose how you&apos;d like to connect — start an instant AI property conversation or
              leave a direct message for our advisory team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Two Distinct Contact Options */}
      <section className="bg-white py-20 lg:py-[120px]">
        <div className="mx-auto grid max-w-[1200px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
          {/* OPTION A — CHAT WITH ESTATEIQ */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-[#111111] bg-[#111111] p-8 text-[#F7F6F2]">
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <span className="v-label text-[#8C8C87]">Option A · Instant Chat</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#D8F05E] text-[#111111]">
                    <MessageSquareText className="h-4 w-4" />
                  </span>
                </div>
                <h2 className="v-h3 text-white">
                  Let&apos;s talk about what you&apos;re looking for.
                </h2>
                <p className="v-body mt-4 text-[#8C8C87]">
                  Share your budget, preferred neighbourhood, and timeline with our conversational
                  assistant in English or Hinglish to receive instant property matches.
                </p>
              </div>

              <div className="mt-10 border-t border-white/15 pt-6">
                <Link
                  href="/chat"
                  className="v-link-hover v-button-text inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#D8F05E] px-6 text-[#111111] hover:bg-[#EFF29B]"
                >
                  Start a Conversation
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <p className="mt-3 text-center text-xs text-[#8C8C87]">
                  Opens directly in /chat · No account required
                </p>
              </div>
            </div>
          </Reveal>

          {/* OPTION B — SEND US A MESSAGE */}
          <Reveal delay={0.15} className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E3E2DC] bg-[#F7F6F2] p-8">
              <div className="mb-6">
                <span className="v-label text-[#5C5C57]">Option B · Direct Message</span>
                <h2 className="v-h3 mt-2 text-[#111111]">Send us a message</h2>
              </div>

              {submitted ? (
                <div className="flex flex-col items-start rounded-2xl border border-[#E3E2DC] bg-white p-8">
                  <CheckCircle2 className="mb-3 h-9 w-9 text-[#111111]" />
                  <h3 className="v-h4 text-[#111111]">Message received</h3>
                  <p className="v-body mt-2 text-[#5C5C57]">
                    Thank you for reaching out. Your inquiry has been saved to our advisory desk
                    and a specialist will respond shortly.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-6"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="v-label mb-1.5 block text-[#5C5C57]">Full Name *</label>
                      <Input
                        required
                        placeholder="Aarav Mehta"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="v-label mb-1.5 block text-[#5C5C57]">Email Address *</label>
                      <Input
                        type="email"
                        required
                        placeholder="aarav@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="v-label mb-1.5 block text-[#5C5C57]">Phone Number *</label>
                      <Input
                        required
                        placeholder="+91 98450 11223"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="v-label mb-1.5 block text-[#5C5C57]">Subject *</label>
                      <Input
                        required
                        placeholder="Site visit or pricing inquiry"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="v-label mb-1.5 block text-[#5C5C57]">Message *</label>
                    <Textarea
                      required
                      rows={4}
                      placeholder="Tell us about the property, budget, or timeline you have in mind..."
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                    {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </PublicShell>
  );
}
