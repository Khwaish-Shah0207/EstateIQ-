"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Card, TierBadge } from "@/components/ui";
import { formatCurrencyText } from "@/lib/utils";
import type { Lead, LeadStage } from "@/types/database";

const STAGES: { key: LeadStage; label: string; accent: string }[] = [
  { key: "New", label: "New", accent: "border-t-[#A6A6A1]" },
  { key: "Qualified", label: "Qualified", accent: "border-t-[#C8F0BE]" },
  { key: "Visit", label: "Visit", accent: "border-t-[#D8F05E]" },
  { key: "Booked", label: "Booked", accent: "border-t-[#111111]" },
];

export default function PipelinePage() {
  const [leads, setLeads] = React.useState<Lead[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [draggingId, setDraggingId] = React.useState<string | null>(null);
  const [overStage, setOverStage] = React.useState<LeadStage | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);

  React.useEffect(() => {
    fetch("/api/leads")
      .then((r) => r.json())
      .then((d) => setLeads(d.leads ?? []))
      .finally(() => setLoading(false));
  }, []);

  async function moveLead(leadId: string, nextStage: LeadStage) {
    const existing = leads.find((l) => l.id === leadId);
    if (!existing || existing.stage === nextStage) return;

    // Optimistic UI update
    setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, stage: nextStage } : l)));

    const res = await fetch(`/api/leads/${leadId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: nextStage }),
    });
    const data = await res.json();
    if (!res.ok) {
      // Revert on failure
      setLeads((prev) => prev.map((l) => (l.id === leadId ? existing : l)));
      return;
    }
    if (data.lead) {
      setLeads((prev) => prev.map((l) => (l.id === leadId ? data.lead : l)));
    }
    setToast(`Moved ${existing.name} → ${nextStage}`);
    setTimeout(() => setToast(null), 2500);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-16 text-sm text-[#5C5C57]">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#111111]" />
        Loading lead status board...
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="v-label mb-1 text-[#5C5C57]">Sales Workflow</p>
          <h1 className="v-h3 text-[#111111]">Lead Status</h1>
          <p className="mt-1 text-sm text-[#5C5C57]">
            Track and manage buyers across New, Qualified, Visit and Booked stages.
          </p>
        </div>
        {toast && (
          <span className="rounded-full border border-[#C8F0BE] bg-[#C8F0BE]/40 px-4 py-1.5 text-xs font-medium text-[#111111]">
            {toast}
          </span>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {STAGES.map((stage) => {
          const items = leads
            .filter((l) => l.stage === stage.key)
            .sort((a, b) => b.score - a.score);

          return (
            <div
              key={stage.key}
              onDragOver={(e) => {
                e.preventDefault();
                setOverStage(stage.key);
              }}
              onDragLeave={() => setOverStage(null)}
              onDrop={(e) => {
                e.preventDefault();
                setOverStage(null);
                const id = e.dataTransfer.getData("text/plain") || draggingId;
                if (id) moveLead(id, stage.key);
                setDraggingId(null);
              }}
              className={`flex min-h-[420px] flex-col rounded-2xl border border-t-4 bg-white/60 p-3.5 transition-colors ${stage.accent} ${
                overStage === stage.key ? "border-[#111111] bg-[#EFF29B]/25" : "border-[#E3E2DC]"
              }`}
            >
              <div className="mb-3 flex items-center justify-between px-1">
                <h2 className="v-label text-[#111111]">{stage.label}</h2>
                <span className="v-number rounded-full border border-[#E3E2DC] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#111111]">
                  {items.length}
                </span>
              </div>

              <div className="flex-1 space-y-2.5 overflow-y-auto pr-0.5">
                {items.map((lead) => (
                  <Card
                    key={lead.id}
                    draggable
                    onDragStart={(e) => {
                      setDraggingId(lead.id);
                      e.dataTransfer.setData("text/plain", lead.id);
                    }}
                    className="cursor-grab p-3.5 transition-shadow hover:border-[#111111]/40 hover:shadow-md active:cursor-grabbing"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        href={`/leads/${lead.id}`}
                        className="text-sm font-semibold text-[#111111] underline-offset-2 hover:underline"
                      >
                        {lead.name}
                      </Link>
                      <TierBadge tier={lead.score_tier} score={lead.score} />
                    </div>
                    <p className="mt-1 text-xs text-[#5C5C57]">
                      {lead.preferred_location || "Location TBD"} · {formatCurrencyText(lead.budget_display) || "Budget TBD"}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#A6A6A1]">
                      {lead.property_type || lead.source}
                    </p>
                    {/* Accessible mobile/keyboard stage move buttons */}
                    <div className="mt-2.5 flex flex-wrap gap-1 border-t border-[#E3E2DC]/70 pt-2">
                      {STAGES.filter((s) => s.key !== stage.key).map((s) => (
                        <button
                          key={s.key}
                          onClick={() => moveLead(lead.id, s.key)}
                          className="v-link-hover rounded-full border border-[#E3E2DC] bg-[#F7F6F2] px-2 py-0.5 text-[10px] font-medium text-[#5C5C57] hover:border-[#111111] hover:bg-[#111111] hover:text-white"
                        >
                          → {s.label}
                        </button>
                      ))}
                    </div>
                  </Card>
                ))}
                {items.length === 0 && (
                  <div className="rounded-xl border border-dashed border-[#E3E2DC] p-4 text-center text-xs text-[#A6A6A1]">
                    Drop leads here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
