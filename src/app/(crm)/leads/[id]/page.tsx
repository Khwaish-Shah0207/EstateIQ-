"use client";

import * as React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Activity as ActivityIcon,
  AlertCircle,
  ArrowLeft,
  BarChart3,
  Building2,
  CalendarClock,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Compass,
  Edit3,
  FileAudio2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Send,
  Sparkles,
  TrendingUp,
  Upload,
  X,
  Zap,
} from "lucide-react";
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Select,
  StageBadge,
  Textarea,
  TierBadge,
} from "@/components/ui";
import { matchProjectsForLead } from "@/lib/matching";
import { buildWhatsAppUrl } from "@/lib/messaging";
import { calculateEngagementInsights, formatDurationMinutes } from "@/lib/engagement-insights";
import type { BuyerIntentAssessment } from "@/lib/buyer-intent";
import { FormattedText } from "@/components/FormattedText";
import { buildGoogleCalendarUrl, formatCurrencyText, formatDateTime, timeAgo } from "@/lib/utils";
import type {
  Activity,
  Appointment,
  CallSummary,
  ChatMessage,
  FollowUpChannel,
  FollowUpDraft,
  FollowUpType,
  Lead,
  LeadStage,
  Project,
} from "@/types/database";

function intentToneClass(value: string): string {
  switch (value) {
    case "high":
    case "confident":
    case "increasing":
      return "bg-[#C8F0BE] text-[#111111] border-[#9fd492]";
    case "medium":
    case "considering":
    case "stable":
      return "bg-[#EFF29B] text-[#111111] border-[#d7db72]";
    case "decreasing":
    case "hesitant":
      return "bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]";
    default:
      return "bg-[#F7F6F2] text-[#5C5C57] border-[#E3E2DC]";
  }
}

function formatEnumLabel(value: string): string {
  return value
    .split("_")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export default function LeadDetailPage() {
  const params = useParams<{ id: string }>();
  const leadId = params.id;

  const [lead, setLead] = React.useState<Lead | null>(null);
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [drafts, setDrafts] = React.useState<FollowUpDraft[]>([]);
  const [callSummaries, setCallSummaries] = React.useState<CallSummary[]>([]);
  const [activities, setActivities] = React.useState<Activity[]>([]);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [intentAssessment, setIntentAssessment] = React.useState<BuyerIntentAssessment | null>(null);
  const [intentAssessedAt, setIntentAssessedAt] = React.useState<string | null>(null);
  const [intentBusy, setIntentBusy] = React.useState(false);
  const [intentError, setIntentError] = React.useState<string | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);

  // Interactive panels
  const [audioFile, setAudioFile] = React.useState<File | null>(null);
  const [showPasteTranscript, setShowPasteTranscript] = React.useState(false);
  const [transcript, setTranscript] = React.useState("");
  const [summaryBusy, setSummaryBusy] = React.useState(false);
  const [editingSummaryId, setEditingSummaryId] = React.useState<string | null>(null);
  const [editingSummaryText, setEditingSummaryText] = React.useState("");

  const [draftType, setDraftType] = React.useState<FollowUpType>("post_qualification");
  const [draftChannel, setDraftChannel] = React.useState<FollowUpChannel>("WhatsApp");
  const [draftBusy, setDraftBusy] = React.useState(false);

  const [visitProjectId, setVisitProjectId] = React.useState("");
  const [visitDateTime, setVisitDateTime] = React.useState("");
  const [visitBusy, setVisitBusy] = React.useState(false);

  const [showEditLead, setShowEditLead] = React.useState(false);
  const [editSaving, setEditSaving] = React.useState(false);
  const [editForm, setEditForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    preferred_project_id: "",
    preferred_location: "",
    property_type: "",
    budget: "",
    purchase_timeline: "",
    language_pref: "en" as "en" | "hinglish",
    notes: "",
  });

  const loadData = React.useCallback(async () => {
    try {
      const res = await fetch(`/api/leads/${leadId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load lead");
      setLead(data.lead);
      setProjects(data.projects ?? []);
      setAppointments(data.appointments ?? []);
      setDrafts(data.drafts ?? []);
      setCallSummaries(data.callSummaries ?? []);
      setMessages(data.messages ?? []);
      const loadedActivities: Activity[] = data.activities ?? [];
      setActivities(loadedActivities);
      const latestIntentActivity = loadedActivities.find(
        (a) => a.type === "buyer_intent_assessment"
      );
      if (latestIntentActivity?.metadata) {
        const meta = latestIntentActivity.metadata as {
          assessment?: BuyerIntentAssessment;
          assessed_at?: string;
        };
        if (meta.assessment) {
          setIntentAssessment(meta.assessment);
          setIntentAssessedAt(meta.assessed_at ?? latestIntentActivity.created_at);
        }
      }
      if (!visitProjectId && data.projects?.[0]?.id) {
        setVisitProjectId(data.lead.preferred_project_id || data.projects[0].id);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load lead details.");
    } finally {
      setLoading(false);
    }
  }, [leadId, visitProjectId]);

  React.useEffect(() => {
    loadData();
  }, [loadData]);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  function openEditModal() {
    if (!lead) return;
    setEditForm({
      name: lead.name,
      phone: lead.phone ?? "",
      email: lead.email ?? "",
      preferred_project_id: lead.preferred_project_id ?? "",
      preferred_location: lead.preferred_location ?? "",
      property_type: lead.property_type ?? "",
      budget: lead.budget_display ?? "",
      purchase_timeline: lead.purchase_timeline ?? "",
      language_pref: lead.language_pref ?? "en",
      notes: lead.notes ?? "",
    });
    setShowEditLead(true);
  }

  async function handleSaveLeadEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!lead) return;
    setEditSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/leads/${lead.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update lead");
      setShowEditLead(false);
      notify(`Lead updated · Score recalculated to ${data.lead.score}/100 (${data.lead.score_tier})`);
      loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save changes.");
    } finally {
      setEditSaving(false);
    }
  }

  async function handleStageChange(nextStage: LeadStage) {
    if (!lead) return;
    const res = await fetch(`/api/leads/${lead.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stage: nextStage }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Stage update failed");
      return;
    }
    notify(`Moved to ${nextStage} · Score updated to ${data.lead.score}/100`);
    loadData();
  }

  async function handleAudioUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!audioFile || !lead) return;
    setSummaryBusy(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("leadId", lead.id);
      formData.append("audio", audioFile);

      const res = await fetch("/api/ai/call-summary", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Audio call summary failed");
      setAudioFile(null);
      notify("Call recording transcribed and summarized!");
      loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to process call recording.");
    } finally {
      setSummaryBusy(false);
    }
  }

  async function handleSummarizeCall(e: React.FormEvent) {
    e.preventDefault();
    if (!transcript.trim() || !lead) return;
    setSummaryBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/call-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId: lead.id, transcript: transcript.trim() }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Call summary failed");
      setTranscript("");
      notify("AI Call Summary created and added to timeline.");
      loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to summarize transcript.");
    } finally {
      setSummaryBusy(false);
    }
  }

  async function handleSaveSummaryEdit(summaryId: string) {
    const res = await fetch(`/api/call-summaries/${summaryId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ summary: editingSummaryText }),
    });
    if (res.ok) {
      setEditingSummaryId(null);
      notify("Call summary updated.");
      loadData();
    }
  }

  async function handleApproveSummaryTasks(summaryId: string) {
    const res = await fetch(`/api/call-summaries/${summaryId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approve_tasks: true }),
    });
    if (res.ok) {
      notify("Suggested tasks approved & logged to timeline.");
      loadData();
    }
  }

  async function handleGenerateDraft() {
    if (!lead) return;
    setDraftBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/ai/follow-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId: lead.id, type: draftType, channel: draftChannel }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate draft");
      notify("AI draft created and queued in Follow-up Drafts for approval.");
      loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Draft generation failed.");
    } finally {
      setDraftBusy(false);
    }
  }

  async function handleScheduleVisit(e: React.FormEvent) {
    e.preventDefault();
    if (!lead || !visitProjectId || !visitDateTime) return;
    setVisitBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_id: lead.id,
          project_id: visitProjectId,
          scheduled_at: new Date(visitDateTime).toISOString(),
          create_confirmation_draft: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to schedule visit");
      setVisitDateTime("");
      notify("Site visit scheduled & confirmation draft queued for approval!");
      loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scheduling failed.");
    } finally {
      setVisitBusy(false);
    }
  }

  async function handleAssessIntent() {
    if (!lead) return;
    setIntentBusy(true);
    setIntentError(null);
    try {
      const res = await fetch(`/api/leads/${lead.id}/intent-assessment`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to assess buyer intent");
      setIntentAssessment(data.assessment);
      setIntentAssessedAt(data.assessedAt ?? new Date().toISOString());
      notify("Buyer intent assessment updated.");
      loadData();
    } catch (err) {
      setIntentError(err instanceof Error ? err.message : "Could not assess buyer intent.");
    } finally {
      setIntentBusy(false);
    }
  }

  const engagementInsights = React.useMemo(
    () => calculateEngagementInsights(messages),
    [messages]
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center p-16 text-sm text-slate-500">
        <Loader2 className="mr-2 h-4 w-4 animate-spin text-blue-600" />
        Loading lead profile...
      </div>
    );
  }

  if (!lead) {
    return (
      <div className="space-y-4">
        <Link href="/leads" className="inline-flex items-center gap-1.5 text-xs font-medium text-[#111111] underline">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to Leads
        </Link>
        <Card>
          <CardContent className="p-8 text-sm text-[#5C5C57]">{error || "Lead not found."}</CardContent>
        </Card>
      </div>
    );
  }

  const projectMatches = matchProjectsForLead(lead, projects);

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link href="/leads" className="mb-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5C57] hover:text-[#111111]">
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Leads
          </Link>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="v-h3 text-[#111111]">{lead.name}</h1>
            <TierBadge tier={lead.score_tier} score={lead.score} />
            <StageBadge stage={lead.stage} />
          </div>
          <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-[#5C5C57]">
            {lead.phone && (
              <span className="inline-flex items-center gap-1">
                <Phone className="h-3.5 w-3.5" /> {lead.phone}
              </span>
            )}
            {lead.email && (
              <span className="inline-flex items-center gap-1">
                <Mail className="h-3.5 w-3.5" /> {lead.email}
              </span>
            )}
            <span>Source: {lead.source}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(() => {
            const waCallUrl = buildWhatsAppUrl(lead.phone);
            return (
              <Button
                variant="outline"
                size="sm"
                disabled={!waCallUrl}
                title={
                  waCallUrl
                    ? "Open WhatsApp chat to initiate voice call"
                    : "Valid buyer phone number required for WhatsApp Call"
                }
                onClick={() => {
                  if (waCallUrl) window.open(waCallUrl, "_blank", "noopener,noreferrer");
                }}
                className="border-[#111111]/30 text-[#111111] hover:bg-[#C8F0BE]/40"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp Call
              </Button>
            );
          })()}
          <Button variant="outline" size="sm" onClick={openEditModal}>
            <Edit3 className="h-3.5 w-3.5" />
            Edit Lead
          </Button>
          <label className="text-xs font-medium text-[#5C5C57]">Stage:</label>
          <Select
            className="w-36"
            value={lead.stage}
            onChange={(e) => handleStageChange(e.target.value as LeadStage)}
          >
            <option value="New">New</option>
            <option value="Qualified">Qualified</option>
            <option value="Visit">Visit</option>
            <option value="Booked">Booked</option>
          </Select>
        </div>
      </div>

      {toast && (
        <div className="rounded-2xl border border-[#C8F0BE] bg-[#C8F0BE]/35 px-4 py-2.5 text-xs font-medium text-[#111111]">
          {toast}
        </div>
      )}
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

      {/* Main 3-column Layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* LEFT COLUMN (2/3 width) */}
        <div className="space-y-6 lg:col-span-2">
          {/* Explainable Lead Score */}
          <Card>
            <CardHeader>
              <div>
                <CardTitle>Explainable Purchase Intent Score</CardTitle>
                <p className="mt-0.5 text-xs text-[#5C5C57]">
                  Deterministic rule-based calculation
                </p>
              </div>
              <span className="v-display-number text-[#111111]">
                {lead.score}
                <span className="text-sm font-normal text-[#A6A6A1]">/100</span>
              </span>
            </CardHeader>
            <CardContent className="space-y-3">
              {lead.ai_summary && (
                <div className="rounded-xl border border-[#E3E2DC] bg-[#EFF29B]/40 p-3 text-xs text-[#111111]">
                  <strong className="font-semibold">AI Summary:</strong>
                  <FormattedText text={lead.ai_summary} className="mt-1" />
                </div>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                {(lead.score_reasons ?? []).map((r) => {
                  const pct = r.maxPoints > 0 ? Math.round((r.points / r.maxPoints) * 100) : 0;
                  return (
                    <div key={r.factor} className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2]/70 p-3">
                      <div className="flex items-center justify-between text-xs font-semibold text-[#111111]">
                        <span>{r.factor}</span>
                        <span className="v-number text-xs">
                          {r.points}/{r.maxPoints}
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E3E2DC]">
                        <div
                          className="h-full rounded-full bg-[#111111]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-[#5C5C57]">
                        {formatCurrencyText(r.explanation)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* B. AI Buyer Intent Assessment */}
          <Card>
            <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <Compass className="h-4 w-4 text-[#111111]" />
                  AI Buyer Intent
                </CardTitle>
                <p className="text-xs text-[#5C5C57]">
                  Qualitative purchasing readiness from conversation context (separate from deterministic score)
                </p>
              </div>
              <div className="flex items-center gap-2">
                {intentAssessedAt && (
                  <span className="text-[11px] text-[#5C5C57]">
                    Updated {timeAgo(intentAssessedAt)}
                  </span>
                )}
                <Button
                  size="sm"
                  variant={intentAssessment ? "secondary" : "primary"}
                  onClick={handleAssessIntent}
                  disabled={intentBusy}
                >
                  {intentBusy ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" />
                  )}
                  {intentAssessment ? "Refresh Assessment" : "Assess Buyer Intent"}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {intentError && (
                <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                  {intentError}
                </div>
              )}

              {!intentAssessment ? (
                <div className="rounded-xl border border-dashed border-[#E3E2DC] bg-[#F7F6F2] p-5 text-center">
                  <p className="text-sm font-medium text-[#111111]">
                    No AI intent assessment generated yet
                  </p>
                  <p className="mt-1 text-xs text-[#5C5C57]">
                    Click &ldquo;Assess Buyer Intent&rdquo; to evaluate buying signals, hesitation, objections, and conversation progression across{" "}
                    {messages.filter((m) => m.role !== "system").length} recorded message
                    {messages.filter((m) => m.role !== "system").length === 1 ? "" : "s"}.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                    <div className="rounded-lg border border-[#E3E2DC] bg-[#F7F6F2] p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#5C5C57]">
                        Intent Level
                      </p>
                      <span
                        className={`mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${intentToneClass(
                          intentAssessment.intent_level
                        )}`}
                      >
                        {formatEnumLabel(intentAssessment.intent_level)}
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#E3E2DC] bg-[#F7F6F2] p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#5C5C57]">
                        Certainty
                      </p>
                      <span
                        className={`mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${intentToneClass(
                          intentAssessment.purchase_certainty
                        )}`}
                      >
                        {formatEnumLabel(intentAssessment.purchase_certainty)}
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#E3E2DC] bg-[#F7F6F2] p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#5C5C57]">
                        Interest
                      </p>
                      <span
                        className={`mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${intentToneClass(
                          intentAssessment.interest_level
                        )}`}
                      >
                        {formatEnumLabel(intentAssessment.interest_level)}
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#E3E2DC] bg-[#F7F6F2] p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#5C5C57]">
                        Urgency
                      </p>
                      <span
                        className={`mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${intentToneClass(
                          intentAssessment.urgency
                        )}`}
                      >
                        {formatEnumLabel(intentAssessment.urgency)}
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#E3E2DC] bg-[#F7F6F2] p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#5C5C57]">
                        Trend
                      </p>
                      <span
                        className={`mt-1.5 inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${intentToneClass(
                          intentAssessment.intent_trend
                        )}`}
                      >
                        {formatEnumLabel(intentAssessment.intent_trend)}
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#E3E2DC] bg-[#F7F6F2] p-2.5">
                      <p className="text-[10px] font-medium uppercase tracking-wider text-[#5C5C57]">
                        Confidence
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-[#111111]">
                        {intentAssessment.confidence}%
                      </p>
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#E3E2DC] bg-white p-3.5 text-xs leading-relaxed text-[#111111]">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5C5C57]">
                      Assessment Summary
                    </p>
                    <p className="mt-1">{intentAssessment.assessment_summary}</p>
                    <p className="mt-2 border-t border-[#E3E2DC] pt-2 text-[#5C5C57]">
                      <span className="font-medium text-[#111111]">Progression: </span>
                      {intentAssessment.conversation_progression}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                    <div className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#111111]">
                        Buying Signals ({intentAssessment.buying_signals.length})
                      </p>
                      {intentAssessment.buying_signals.length === 0 ? (
                        <p className="mt-1.5 text-xs text-[#5C5C57]">No explicit buying signals yet.</p>
                      ) : (
                        <ul className="mt-2 space-y-2">
                          {intentAssessment.buying_signals.map((item, idx) => (
                            <li key={idx} className="text-xs">
                              <p className="font-medium text-[#111111]">{item.signal}</p>
                              <p className="text-[11px] text-[#5C5C57]">&ldquo;{item.evidence}&rdquo;</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#111111]">
                        Hesitation Signals ({intentAssessment.hesitation_signals.length})
                      </p>
                      {intentAssessment.hesitation_signals.length === 0 ? (
                        <p className="mt-1.5 text-xs text-[#5C5C57]">No hesitation signals observed.</p>
                      ) : (
                        <ul className="mt-2 space-y-2">
                          {intentAssessment.hesitation_signals.map((item, idx) => (
                            <li key={idx} className="text-xs">
                              <p className="font-medium text-[#111111]">{item.signal}</p>
                              <p className="text-[11px] text-[#5C5C57]">&ldquo;{item.evidence}&rdquo;</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#111111]">
                        Explicit Objections ({intentAssessment.objections.length})
                      </p>
                      {intentAssessment.objections.length === 0 ? (
                        <p className="mt-1.5 text-xs text-[#5C5C57]">No explicit objections raised.</p>
                      ) : (
                        <ul className="mt-2 space-y-2">
                          {intentAssessment.objections.map((item, idx) => (
                            <li key={idx} className="text-xs">
                              <p className="font-medium text-[#111111]">{item.objection}</p>
                              <p className="text-[11px] text-[#5C5C57]">&ldquo;{item.evidence}&rdquo;</p>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* C. Engagement Insights */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div className="space-y-0.5">
                <CardTitle className="flex items-center gap-2 text-sm">
                  <BarChart3 className="h-4 w-4 text-[#111111]" />
                  Engagement Insights
                </CardTitle>
                <p className="text-xs text-[#5C5C57]">
                  Descriptive responsiveness metrics from conversation timestamps
                </p>
              </div>
              <span
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium ${intentToneClass(
                  engagementInsights.engagementTrend
                )}`}
              >
                <TrendingUp className="h-3 w-3" />
                {formatEnumLabel(engagementInsights.engagementTrend)}
              </span>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3">
                  <p className="text-[11px] text-[#5C5C57]">Buyer / Agent Messages</p>
                  <p className="mt-1 text-base font-semibold text-[#111111]">
                    {engagementInsights.buyerMessageCount} / {engagementInsights.agentMessageCount}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3">
                  <p className="text-[11px] text-[#5C5C57]">Avg Buyer Reply</p>
                  <p className="mt-1 text-base font-semibold text-[#111111]">
                    {formatDurationMinutes(engagementInsights.avgBuyerResponseMinutes)}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#5C5C57]">
                    Median: {formatDurationMinutes(engagementInsights.medianBuyerResponseMinutes)}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3">
                  <p className="text-[11px] text-[#5C5C57]">Active Days / 7d Replies</p>
                  <p className="mt-1 text-base font-semibold text-[#111111]">
                    {engagementInsights.activeConversationDays}d / {engagementInsights.recentReplies7d}
                  </p>
                </div>
                <div className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3">
                  <p className="text-[11px] text-[#5C5C57]">Unanswered Agent Msgs</p>
                  <p className="mt-1 text-base font-semibold text-[#111111]">
                    {engagementInsights.unansweredAgentMessages}
                  </p>
                  <p className="mt-0.5 text-[10px] text-[#5C5C57]">
                    Last reply:{" "}
                    {engagementInsights.lastBuyerReplyAt
                      ? timeAgo(engagementInsights.lastBuyerReplyAt)
                      : "None"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* D. Recommended Next Action */}
          <Card className="border-[#111111]/20 bg-[#F7F6F2]">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                <Zap className="h-4 w-4 text-[#111111]" />
                Recommended Next Action
              </CardTitle>
            </CardHeader>
            <CardContent>
              {intentAssessment ? (
                <div className="rounded-xl border border-[#E3E2DC] bg-white p-3.5 text-sm leading-relaxed text-[#111111]">
                  {intentAssessment.recommended_next_action}
                </div>
              ) : (
                <div className="flex items-center gap-2 rounded-xl border border-[#E3E2DC] bg-white p-3.5 text-xs text-[#5C5C57]">
                  <Clock className="h-3.5 w-3.5 shrink-0" />
                  Run &ldquo;Assess Buyer Intent&rdquo; above to generate an evidence-grounded next action for this buyer.
                </div>
              )}
            </CardContent>
          </Card>

          {/* Matching Properties */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#111111]" />
                Matching Properties
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-3">
              {projectMatches.map((m) => (
                <div
                  key={m.project.id}
                  className="flex flex-col rounded-xl border border-[#E3E2DC] bg-[#F7F6F2]/50 p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-bold text-[#111111]">{m.project.name}</h4>
                    <span className="v-number shrink-0 rounded-full bg-[#111111] px-2 py-0.5 text-[11px] font-semibold text-[#D8F05E]">
                      {m.matchPercent}%
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[#5C5C57]">{m.project.location}</p>
                  <p className="mt-1 text-xs font-semibold text-[#111111]">
                    {formatCurrencyText(m.project.price_display)}
                  </p>
                  <ul className="mt-2 space-y-1 text-[11px] text-[#5C5C57]">
                    {m.reasons.slice(0, 3).map((reason, idx) => (
                      <li key={idx} className="flex items-start gap-1">
                        <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-[#111111]" />
                        <span>{reason}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* AI Call Summary (Audio Recording Upload + Optional Transcript) */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileAudio2 className="h-4 w-4 text-indigo-600" />
                AI Call Summary
              </CardTitle>
              <button
                type="button"
                onClick={() => setShowPasteTranscript((v) => !v)}
                className="text-xs font-medium text-blue-600 hover:underline"
              >
                {showPasteTranscript ? "Upload Audio Recording" : "Paste Transcript Instead"}
              </button>
            </CardHeader>
            <CardContent className="space-y-4">
              {showPasteTranscript ? (
                <form onSubmit={handleSummarizeCall} className="space-y-2">
                  <Textarea
                    rows={4}
                    value={transcript}
                    onChange={(e) => setTranscript(e.target.value)}
                    placeholder="Paste call transcript between agent and buyer here..."
                  />
                  <div className="flex justify-end">
                    <Button type="submit" size="sm" disabled={summaryBusy || transcript.trim().length < 20}>
                      {summaryBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                      Summarize Call with AI
                    </Button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleAudioUpload} className="space-y-3">
                  <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center transition-colors hover:border-indigo-400 hover:bg-indigo-50/30">
                    <Upload className="mb-1.5 h-5 w-5 text-indigo-500" />
                    <span className="text-xs font-semibold text-slate-800">
                      {audioFile ? audioFile.name : "Select call recording (.mp3, .wav, .m4a, .webm)"}
                    </span>
                    <span className="mt-0.5 text-[11px] text-slate-400">
                      Transcribed with Whisper and summarized into buyer requirements &amp; next actions
                    </span>
                    <input
                      type="file"
                      accept="audio/*,.mp3,.wav,.m4a,.webm,.ogg"
                      className="hidden"
                      onChange={(e) => setAudioFile(e.target.files?.[0] ?? null)}
                    />
                  </label>
                  <div className="flex justify-end">
                    <Button type="submit" size="sm" disabled={summaryBusy || !audioFile}>
                      {summaryBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                      {summaryBusy ? "Transcribing & Summarizing..." : "Transcribe & Summarize Recording"}
                    </Button>
                  </div>
                </form>
              )}

              {callSummaries.length > 0 && (
                <div className="space-y-3 border-t border-slate-100 pt-4">
                  {callSummaries.map((cs) => (
                    <div key={cs.id} className="rounded-lg border border-slate-200 bg-slate-50/60 p-4 text-xs">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="font-semibold text-slate-900">Summary · {timeAgo(cs.created_at)}</span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingSummaryId(cs.id);
                              setEditingSummaryText(cs.summary);
                            }}
                            className="font-medium text-blue-600 hover:underline"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleApproveSummaryTasks(cs.id)}
                            className="font-medium text-emerald-600 hover:underline"
                          >
                            Approve Tasks
                          </button>
                        </div>
                      </div>

                      {editingSummaryId === cs.id ? (
                        <div className="space-y-2">
                          <Textarea
                            rows={3}
                            value={editingSummaryText}
                            onChange={(e) => setEditingSummaryText(e.target.value)}
                          />
                          <div className="flex gap-2">
                            <Button size="sm" onClick={() => handleSaveSummaryEdit(cs.id)}>
                              Save
                            </Button>
                            <Button size="sm" variant="outline" onClick={() => setEditingSummaryId(null)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <FormattedText text={cs.summary} className="text-[#111111]" />
                      )}

                      <div className="mt-3 grid gap-2 sm:grid-cols-3">
                        <div className="rounded bg-white p-2">
                          <p className="text-[10px] uppercase text-slate-400">Budget</p>
                          <p className="font-medium text-slate-800">{cs.budget_mentioned || "—"}</p>
                        </div>
                        <div className="rounded bg-white p-2">
                          <p className="text-[10px] uppercase text-slate-400">Location</p>
                          <p className="font-medium text-slate-800">{cs.location_mentioned || "—"}</p>
                        </div>
                        <div className="rounded bg-white p-2">
                          <p className="text-[10px] uppercase text-slate-400">Timeline</p>
                          <p className="font-medium text-slate-800">{cs.timeline_mentioned || "—"}</p>
                        </div>
                      </div>

                      {cs.suggested_actions?.length > 0 && (
                        <div className="mt-3">
                          <p className="font-semibold text-slate-700">Suggested Next Actions:</p>
                          <ul className="mt-1 list-disc space-y-0.5 pl-4 text-slate-600">
                            {cs.suggested_actions.map((a, i) => (
                              <li key={i}>{a}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {cs.recommended_followup && (
                        <div className="mt-3 rounded-xl border border-[#E3E2DC] bg-[#EFF29B]/40 p-2.5 text-[#111111]">
                          <strong>Recommended follow-up:</strong>
                          <FormattedText text={cs.recommended_followup} className="mt-1" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* RIGHT COLUMN (1/3 width) */}
        <div className="space-y-6">
          {/* Buyer Preferences */}
          <Card>
            <CardHeader>
              <CardTitle>Buyer Preferences</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <div className="flex justify-between gap-2">
                <span className="text-[#5C5C57]">Budget</span>
                <span className="font-semibold text-[#111111]">
                  {formatCurrencyText(lead.budget_display) || "Not specified"}
                </span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Location</span>
                <span className="font-semibold text-slate-900">{lead.preferred_location || "Not specified"}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Property Type</span>
                <span className="font-semibold text-slate-900">{lead.property_type || "Any"}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Timeline</span>
                <span className="font-semibold text-slate-900">{lead.purchase_timeline || "Not specified"}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500">Language</span>
                <span className="font-semibold text-slate-900">
                  {lead.language_pref === "hinglish" ? "Hindi / Hinglish" : "English"}
                </span>
              </div>
              {lead.notes && (
                <div className="mt-2 rounded-lg bg-slate-50 p-2.5 text-slate-600">
                  <strong className="text-slate-800">Notes:</strong> {lead.notes}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Generate AI Follow-Up Draft */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-4 w-4 text-amber-600" />
                Draft Follow-Up
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Select value={draftType} onChange={(e) => setDraftType(e.target.value as FollowUpType)}>
                <option value="welcome">Welcome Message</option>
                <option value="post_qualification">Post-Qualification Follow-up</option>
                <option value="post_visit">Post-Site-Visit Follow-up</option>
                <option value="reminder">24h Visit Reminder</option>
              </Select>
              <Select value={draftChannel} onChange={(e) => setDraftChannel(e.target.value as FollowUpChannel)}>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Email">Email (Gmail)</option>
                <option value="EstateIQ Chat">EstateIQ Chat</option>
              </Select>
              <Button className="w-full" size="sm" onClick={handleGenerateDraft} disabled={draftBusy}>
                {draftBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                Generate Draft for Approval
              </Button>
              {drafts.length > 0 && (
                <div className="space-y-2 border-t border-slate-100 pt-3">
                  {drafts.slice(0, 2).map((d) => (
                    <Link
                      key={d.id}
                      href="/follow-ups"
                      className="block rounded-lg border border-slate-100 bg-slate-50 p-2.5 text-[11px] hover:bg-slate-100"
                    >
                      <div className="flex justify-between font-semibold text-slate-800">
                        <span className="capitalize">{d.type.replace("_", " ")}</span>
                        <span className="uppercase text-slate-500">{d.status}</span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-slate-600">{d.body}</p>
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Schedule Site Visit */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-purple-600" />
                Site Visits
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <form onSubmit={handleScheduleVisit} className="space-y-2.5">
                <Select value={visitProjectId} onChange={(e) => setVisitProjectId(e.target.value)}>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </Select>
                <Input
                  type="datetime-local"
                  required
                  value={visitDateTime}
                  onChange={(e) => setVisitDateTime(e.target.value)}
                />
                <Button type="submit" size="sm" variant="secondary" className="w-full" disabled={visitBusy}>
                  {visitBusy && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Schedule Visit
                </Button>
              </form>

              {appointments.length > 0 && (
                <div className="space-y-2 border-t border-[#E3E2DC] pt-3">
                  {appointments.map((a) => (
                    <div key={a.id} className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-2.5 text-xs">
                      <p className="font-semibold text-[#111111]">{a.project?.name ?? "Project"}</p>
                      <p className="text-[11px] text-[#5C5C57]">
                        {formatDateTime(a.scheduled_at)} · {a.status}
                      </p>
                      <a
                        href={buildGoogleCalendarUrl({
                          leadName: lead.name,
                          projectName: a.project?.name ?? "Property Site Visit",
                          location: a.project?.location
                            ? `${a.project.location}${a.project.city ? `, ${a.project.city}` : ""}`
                            : undefined,
                          startIso: a.scheduled_at,
                          durationMinutes: a.duration_minutes ?? 60,
                          notes: a.notes,
                        })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#111111] underline"
                      >
                        <CalendarPlus className="h-3 w-3" /> Add to Calendar
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Activity Timeline */}
          <Card>
            <CardHeader>
              <CardTitle>Activity Timeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activities.length === 0 ? (
                <p className="text-xs text-slate-500">No recorded events yet.</p>
              ) : (
                activities.slice(0, 10).map((act) => (
                  <div key={act.id} className="border-l-2 border-slate-200 pl-3">
                    <p className="text-xs font-semibold text-slate-800">{act.title}</p>
                    {act.description && <p className="mt-0.5 text-[11px] text-slate-500">{act.description}</p>}
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      {act.actor_name} · {timeAgo(act.created_at)}
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Edit Lead Modal */}
      {showEditLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-[1px]">
          <Card className="w-full max-w-lg">
            <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
              <h2 className="text-sm font-semibold text-slate-900">Edit Lead Details</h2>
              <button onClick={() => setShowEditLead(false)} className="text-slate-400 hover:text-slate-700">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleSaveLeadEdit} className="space-y-3 p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Full Name *</label>
                  <Input
                    required
                    value={editForm.name}
                    onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Phone</label>
                  <Input
                    value={editForm.phone}
                    onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Email</label>
                  <Input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Preferred Project</label>
                  <Select
                    value={editForm.preferred_project_id}
                    onChange={(e) => setEditForm({ ...editForm, preferred_project_id: e.target.value })}
                  >
                    <option value="">None selected</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Budget</label>
                  <Input
                    placeholder="e.g. 95L - 1.3 Cr"
                    value={editForm.budget}
                    onChange={(e) => setEditForm({ ...editForm, budget: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Preferred Location</label>
                  <Input
                    value={editForm.preferred_location}
                    onChange={(e) => setEditForm({ ...editForm, preferred_location: e.target.value })}
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Property Type</label>
                  <Input
                    value={editForm.property_type}
                    onChange={(e) => setEditForm({ ...editForm, property_type: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Timeline</label>
                  <Input
                    value={editForm.purchase_timeline}
                    onChange={(e) => setEditForm({ ...editForm, purchase_timeline: e.target.value })}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-700">Language</label>
                  <Select
                    value={editForm.language_pref}
                    onChange={(e) =>
                      setEditForm({ ...editForm, language_pref: e.target.value as "en" | "hinglish" })
                    }
                  >
                    <option value="en">English</option>
                    <option value="hinglish">Hindi / Hinglish</option>
                  </Select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">Notes</label>
                <Textarea
                  rows={2}
                  value={editForm.notes}
                  onChange={(e) => setEditForm({ ...editForm, notes: e.target.value })}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowEditLead(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={editSaving}>
                  {editSaving && <Loader2 className="h-4 w-4 animate-spin" />}
                  Save &amp; Rescore
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}
    </div>
  );
}
