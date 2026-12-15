"use client";

import * as React from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, MessageSquareText } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Button, Card, CardContent, Input, Select, Textarea } from "@/components/ui";
import { formatCurrencyText } from "@/lib/utils";
import type { Project } from "@/types/database";

export default function PublicCapturePage() {
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submitted, setSubmitted] = React.useState<{ score: number; score_tier: string } | null>(null);

  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    preferred_project_id: "",
    preferred_location: "",
    property_type: "",
    budget: "",
    purchase_timeline: "0-3 months",
    language_pref: "en",
    notes: "",
  });

  React.useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => setProjects(d.projects ?? []))
      .catch(() => {});
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/public/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not submit your inquiry.");
      setSubmitted({ score: data.score, score_tier: data.score_tier });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PublicShell>
      <div className="px-4 py-12 lg:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="mb-8">
            <p className="v-label mb-2 text-[#5C5C57]">Buyer Inquiry</p>
            <h1 className="v-h2 text-[#111111]">Find your next home.</h1>
            <p className="v-body mt-2 text-[#5C5C57]">
              Share your preferences and our advisor will send matched floor plans, pricing, and available visit slots.
            </p>
          </div>

        {submitted ? (
          <Card>
            <CardContent className="flex flex-col items-center p-10 text-center">
              <CheckCircle2 className="mb-3 h-12 w-12 text-emerald-500" />
              <h2 className="text-lg font-bold text-slate-900">Inquiry Received!</h2>
              <p className="mt-1.5 max-w-sm text-sm text-slate-600">
                Thank you for reaching out. Our team has been notified and will contact you shortly with curated property options.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setSubmitted(null);
                    setForm({
                      name: "",
                      phone: "",
                      email: "",
                      preferred_project_id: "",
                      preferred_location: "",
                      property_type: "",
                      budget: "",
                      purchase_timeline: "0-3 months",
                      language_pref: "en",
                      notes: "",
                    });
                  }}
                >
                  Submit Another Inquiry
                </Button>
                <Link
                  href="/chat"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-600 px-4 text-sm font-medium text-white hover:bg-blue-700"
                >
                  <MessageSquareText className="h-4 w-4" />
                  Chat with AI Assistant
                </Link>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Full Name *</label>
                    <Input
                      required
                      placeholder="Aarav Mehta"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Phone Number *</label>
                    <Input
                      required
                      placeholder="+91 98450 11223"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Email</label>
                    <Input
                      type="email"
                      placeholder="aarav@example.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Preferred Project</label>
                    <Select
                      value={form.preferred_project_id}
                      onChange={(e) => setForm({ ...form, preferred_project_id: e.target.value })}
                    >
                      <option value="">Open to recommendations</option>
                      {projects.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatCurrencyText(p.price_display)})
                        </option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Budget Range</label>
                    <Input
                      placeholder="e.g. 90L - 1.3 Cr"
                      value={form.budget}
                      onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Preferred Location</label>
                    <Input
                      placeholder="Whitefield, Sarjapur, Gachibowli..."
                      value={form.preferred_location}
                      onChange={(e) => setForm({ ...form, preferred_location: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Property Type</label>
                    <Select
                      value={form.property_type}
                      onChange={(e) => setForm({ ...form, property_type: e.target.value })}
                    >
                      <option value="">Any type</option>
                      <option value="1 BHK Studio">1 BHK Studio</option>
                      <option value="2 BHK Apartment">2 BHK Apartment</option>
                      <option value="3 BHK Apartment">3 BHK Apartment</option>
                      <option value="4 BHK Penthouse">4 BHK Penthouse</option>
                      <option value="3 BHK Villa">3 BHK Villa</option>
                      <option value="4 BHK Villa">4 BHK Villa</option>
                      <option value="Smart Commercial Suite">Commercial Suite</option>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Purchase Timeline</label>
                    <Select
                      value={form.purchase_timeline}
                      onChange={(e) => setForm({ ...form, purchase_timeline: e.target.value })}
                    >
                      <option value="Immediate (within 30 days)">Immediate (30 days)</option>
                      <option value="0-3 months">0–3 months</option>
                      <option value="3-6 months">3–6 months</option>
                      <option value="6-12 months">6–12 months</option>
                      <option value="Just exploring">Just exploring</option>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium text-slate-700">Language</label>
                    <Select
                      value={form.language_pref}
                      onChange={(e) => setForm({ ...form, language_pref: e.target.value })}
                    >
                      <option value="en">English</option>
                      <option value="hinglish">Hindi / Hinglish</option>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Additional Preferences</label>
                  <Textarea
                    rows={3}
                    placeholder="East-facing unit, metro proximity, parking, schools..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </div>

                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                    {error}
                  </div>
                )}

                <Button type="submit" size="lg" className="w-full" disabled={submitting}>
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  Submit Property Inquiry
                </Button>
              </form>

              <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                <span>Prefer a quick conversation?</span>
                <Link href="/chat" className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline">
                  <MessageSquareText className="h-3.5 w-3.5" />
                  Try AI Chat Assistant
                </Link>
              </div>
            </CardContent>
          </Card>
        )}
        </div>
      </div>
    </PublicShell>
  );
}
