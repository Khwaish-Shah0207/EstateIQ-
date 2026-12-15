"use client";

import * as React from "react";
import Link from "next/link";
import {
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  Loader2,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  EmptyState,
  Textarea,
  TierBadge,
} from "@/components/ui";
import { buildGmailComposeUrl, buildWhatsAppUrl } from "@/lib/messaging";
import { timeAgo } from "@/lib/utils";
import type { FollowUpChannel, FollowUpDraft } from "@/types/database";

const STATUS_LABELS: Record<string, string> = {
  pending: "Draft",
  approved: "Approved",
  opened: "Opened in App",
  sent: "Sent Confirmed",
  rejected: "Rejected",
};

export default function FollowUpsPage() {
  const [drafts, setDrafts] = React.useState<FollowUpDraft[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [statusFilter, setStatusFilter] = React.useState<string>("all");
  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editBody, setEditBody] = React.useState("");
  const [toast, setToast] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const loadDrafts = React.useCallback(async () => {
    setLoading(true);
    try {
      const qs = statusFilter !== "all" ? `?status=${statusFilter}` : "";
      const res = await fetch(`/api/follow-ups${qs}`);
      const data = await res.json();
      setDrafts(data.drafts ?? []);
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  React.useEffect(() => {
    loadDrafts();
  }, [loadDrafts]);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  async function runAction(
    id: string,
    action: "approve" | "reject" | "edit" | "open_app" | "send_in_chat" | "mark_sent",
    options?: { body?: string; channel?: FollowUpChannel }
  ) {
    setError(null);
    const res = await fetch(`/api/follow-ups/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, body: options?.body, channel: options?.channel }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Action failed.");
      return false;
    }
    setEditingId(null);
    if (action !== "open_app") {
      notify(
        action === "send_in_chat"
          ? "Delivered into EstateIQ Chat as EstateIQ Agent!"
          : action === "mark_sent"
          ? "Sent confirmed and logged to timeline."
          : `Draft ${action.replace("_", " ")} succeeded.`
      );
    }
    loadDrafts();
    return true;
  }

  async function handleOpenExternal(draft: FollowUpDraft, channel: "WhatsApp" | "Email") {
    const url =
      channel === "WhatsApp"
        ? buildWhatsAppUrl(draft.lead?.phone, draft.body)
        : buildGmailComposeUrl(
            draft.lead?.email,
            draft.subject || "Property Update from EstateIQ",
            draft.body
          );

    if (!url) {
      setError(
        channel === "Email"
          ? `Cannot open Gmail: ${draft.lead?.name ?? "this lead"} has no valid email address.`
          : `Cannot open WhatsApp: ${draft.lead?.name ?? "this lead"} has no valid phone number.`
      );
      return;
    }

    const ok = await runAction(draft.id, "open_app", { channel });
    if (!ok) return;

    window.open(url, "_blank", "noopener,noreferrer");
    notify(
      `Opened in ${channel === "Email" ? "Gmail" : "WhatsApp"}. Click "Confirm Sent" once you've sent the message.`
    );
  }

  async function copyText(text: string) {
    await navigator.clipboard.writeText(text);
    notify("Copied message to clipboard!");
  }

  const statusStyles: Record<string, string> = {
    pending: "bg-[#EFF29B] text-[#111111]",
    approved: "bg-[#C8F0BE]/70 text-[#111111]",
    opened: "bg-[#F7F6F2] text-[#111111] ring-1 ring-[#111111]/30",
    sent: "bg-[#111111] text-[#D8F05E]",
    rejected: "bg-[#F7F6F2] text-[#A6A6A1] ring-1 ring-[#E3E2DC]",
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="v-label mb-1 text-[#5C5C57]">Outbound Approval</p>
          <h1 className="v-h3 text-[#111111]">Follow-up Drafts</h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-[#5C5C57]">
            <ShieldCheck className="h-4 w-4 text-[#111111]" />
            Human-in-the-loop queue: approve drafts, send in EstateIQ Chat or open in WhatsApp / Gmail.
          </p>
        </div>

        <div className="flex flex-wrap rounded-full border border-[#E3E2DC] bg-white p-1 text-xs">
          {["all", "pending", "approved", "opened", "sent", "rejected"].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`rounded-full px-3 py-1 font-medium transition-colors ${
                statusFilter === s ? "bg-[#111111] text-white" : "text-[#5C5C57] hover:text-[#111111]"
              }`}
            >
              {s === "all" ? "All" : STATUS_LABELS[s]}
            </button>
          ))}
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

      {loading ? (
        <div className="flex items-center justify-center p-16 text-sm text-[#5C5C57]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#111111]" /> Loading drafts...
        </div>
      ) : drafts.length === 0 ? (
        <EmptyState
          title="No follow-up drafts in this view"
          description="Generate personalized AI follow-up drafts from any Lead Details page."
        />
      ) : (
        <div className="grid gap-4">
          {drafts.map((d) => {
            const canDeliver = d.status === "approved" || d.status === "opened";
            const waUrl = buildWhatsAppUrl(d.lead?.phone, d.body);
            const gmailUrl = buildGmailComposeUrl(
              d.lead?.email,
              d.subject || "Property Update from EstateIQ",
              d.body
            );

            return (
              <Card key={d.id}>
                <CardContent className="space-y-3 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/leads/${d.lead_id}`}
                        className="text-sm font-bold text-[#111111] underline-offset-2 hover:underline"
                      >
                        {d.lead?.name ?? "Lead"}
                      </Link>
                      {d.lead?.score_tier && <TierBadge tier={d.lead.score_tier} />}
                      <Badge className="border border-[#E3E2DC] bg-[#F7F6F2] text-[#5C5C57] capitalize">
                        {d.type.replace("_", " ")} · {d.channel}
                      </Badge>
                      <Badge className={statusStyles[d.status] ?? "bg-[#F7F6F2] text-[#5C5C57]"}>
                        {STATUS_LABELS[d.status] ?? d.status}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-2 text-[11px] text-[#A6A6A1]">
                      <span>Created {timeAgo(d.created_at)}</span>
                      {d.reviewed_at && <span>· Approved {timeAgo(d.reviewed_at)}</span>}
                      {d.opened_at && <span>· Opened {timeAgo(d.opened_at)}</span>}
                      {d.sent_at && <span>· Confirmed {timeAgo(d.sent_at)}</span>}
                    </div>
                  </div>

                  {d.subject && (
                    <p className="text-xs font-semibold text-[#111111]">Subject: {d.subject}</p>
                  )}

                  {editingId === d.id ? (
                    <div className="space-y-2">
                      <Textarea
                        rows={4}
                        value={editBody}
                        onChange={(e) => setEditBody(e.target.value)}
                      />
                      <div className="flex gap-2">
                        <Button size="sm" onClick={() => runAction(d.id, "edit", { body: editBody })}>
                          Save Edit
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setEditingId(null)}>
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="whitespace-pre-wrap rounded-xl border border-[#E3E2DC] bg-[#F7F6F2] p-3.5 text-sm leading-relaxed text-[#111111]">
                      {d.body}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {d.status === "pending" && (
                      <Button size="sm" onClick={() => runAction(d.id, "approve")}>
                        <Check className="h-3.5 w-3.5" /> Approve
                      </Button>
                    )}

                    {canDeliver && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => runAction(d.id, "send_in_chat")}
                        >
                          <Send className="h-3.5 w-3.5" /> Send in EstateIQ Chat
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={!waUrl}
                          title={waUrl ? "Open in WhatsApp" : "Valid buyer phone number required"}
                          onClick={() => handleOpenExternal(d, "WhatsApp")}
                          className="border-emerald-200 text-emerald-700 hover:bg-emerald-50"
                        >
                          <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={!gmailUrl}
                          title={gmailUrl ? "Compose in Gmail" : "Valid buyer email required"}
                          onClick={() => handleOpenExternal(d, "Email")}
                        >
                          <Mail className="h-3.5 w-3.5" /> Gmail
                        </Button>
                      </>
                    )}

                    {d.status !== "sent" && d.status !== "rejected" && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setEditingId(d.id);
                          setEditBody(d.body);
                        }}
                      >
                        <Edit3 className="h-3.5 w-3.5" /> Edit
                      </Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => copyText(d.body)}>
                      <Copy className="h-3.5 w-3.5" /> Copy
                    </Button>
                    {canDeliver && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => runAction(d.id, "mark_sent")}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" /> Confirm Sent
                      </Button>
                    )}
                    {d.status === "pending" && (
                      <Button size="sm" variant="ghost" onClick={() => runAction(d.id, "reject")}>
                        <X className="h-3.5 w-3.5" /> Reject
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
