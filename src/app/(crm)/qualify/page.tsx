"use client";

import * as React from "react";
import Link from "next/link";
import {
  Bot,
  Building2,
  Loader2,
  MessageSquare,
  Send,
  ShieldCheck,
  User,
  UserCheck,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  StageBadge,
  TierBadge,
} from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import { FormattedText } from "@/components/FormattedText";
import { formatCurrencyText, timeAgo } from "@/lib/utils";
import type { ChatMessage, Conversation, Lead } from "@/types/database";

interface ConversationWithLead extends Conversation {
  lead: Pick<
    Lead,
    | "id"
    | "name"
    | "phone"
    | "email"
    | "stage"
    | "score"
    | "score_tier"
    | "score_reasons"
    | "budget_display"
    | "preferred_location"
    | "property_type"
    | "purchase_timeline"
    | "ai_summary"
    | "language_pref"
  >;
}

export default function QualifyPage() {
  const [conversations, setConversations] = React.useState<ConversationWithLead[]>([]);
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [activeConv, setActiveConv] = React.useState<ConversationWithLead | null>(null);
  const [messages, setMessages] = React.useState<ChatMessage[]>([]);
  const [loadingList, setLoadingList] = React.useState(true);
  const [loadingThread, setLoadingThread] = React.useState(false);

  const [replyText, setReplyText] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [togglingControl, setTogglingControl] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const scrollRef = React.useRef<HTMLDivElement>(null);

  const loadConversations = React.useCallback(async () => {
    try {
      const res = await fetch("/api/conversations");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load conversations");
      const list = (data.conversations ?? []) as ConversationWithLead[];
      setConversations(list);
      setSelectedId((prev) => prev ?? list[0]?.id ?? null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load buyer conversations.");
    } finally {
      setLoadingList(false);
    }
  }, []);

  const loadThread = React.useCallback(async (convId: string) => {
    setLoadingThread(true);
    try {
      const res = await fetch(`/api/conversations/${convId}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load conversation");
      setActiveConv(data.conversation);
      setMessages(data.messages ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load messages.");
    } finally {
      setLoadingThread(false);
    }
  }, []);

  React.useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  React.useEffect(() => {
    if (selectedId) loadThread(selectedId);
  }, [selectedId, loadThread]);

  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  // Supabase Realtime subscription for live buyer messages & takeover updates (respects RLS)
  React.useEffect(() => {
    const supabase = createClient();
    const channel = supabase
      .channel("qualify-realtime")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "messages" },
        (payload) => {
          const newMsg = payload.new as ChatMessage;
          loadConversations();
          if (newMsg.conversation_id === selectedId) {
            setMessages((prev) =>
              prev.some((m) => m.id === newMsg.id) ? prev : [...prev, newMsg]
            );
          }
        }
      )
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "conversations" },
        (payload) => {
          const updated = payload.new as Conversation;
          loadConversations();
          if (updated.id === selectedId) {
            setActiveConv((prev) => (prev ? { ...prev, ...updated } : prev));
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [selectedId, loadConversations]);

  async function handleSendAgentReply(e: React.FormEvent) {
    e.preventDefault();
    if (!replyText.trim() || !selectedId || sending) return;
    const text = replyText.trim();
    const clientMessageId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`;

    setSending(true);
    setError(null);
    try {
      const res = await fetch(`/api/conversations/${selectedId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text, clientMessageId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send reply");

      setReplyText("");
      setMessages((prev) =>
        prev.some((m) => m.id === data.message.id) ? prev : [...prev, data.message]
      );
      setActiveConv((prev) => (prev ? { ...prev, control_mode: "human" } : prev));
      loadConversations();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send reply.");
    } finally {
      setSending(false);
    }
  }

  async function handleToggleControl(nextMode: "ai" | "human") {
    if (!selectedId) return;
    setTogglingControl(true);
    setError(null);
    try {
      const res = await fetch(`/api/conversations/${selectedId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ control_mode: nextMode }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to switch control mode");
      setActiveConv((prev) => (prev ? { ...prev, ...data.conversation } : prev));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not switch control mode.");
    } finally {
      setTogglingControl(false);
    }
  }

  const lead = activeConv?.lead ?? null;
  const controlMode = activeConv?.control_mode ?? "ai";

  return (
    <div className="space-y-5">
      <div>
        <p className="v-label mb-1 text-[#5C5C57]">Live Buyer Threads</p>
        <h1 className="v-h3 text-[#111111]">AI Qualification</h1>
        <p className="mt-1 text-sm text-[#5C5C57]">
          Live buyer qualification conversations, extracted requirements, intent scoring, and human takeover.
        </p>
      </div>

      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

      {loadingList ? (
        <div className="flex items-center justify-center p-16 text-sm text-[#5C5C57]">
          <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#111111]" />
          Loading buyer conversations...
        </div>
      ) : conversations.length === 0 ? (
        <EmptyState
          icon={<MessageSquare className="h-8 w-8" />}
          title="No buyer conversations yet"
          description="Conversations initiated by prospective buyers on the public /chat page will appear here automatically in real time."
        />
      ) : (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Buyers with existing conversations */}
          <Card className="h-[620px] overflow-hidden lg:col-span-3">
            <CardHeader className="py-3.5">
              <CardTitle>Buyers ({conversations.length})</CardTitle>
            </CardHeader>
            <div className="divide-y divide-[#E3E2DC]/70 overflow-y-auto" style={{ maxHeight: "560px" }}>
              {conversations.map((c) => {
                const isSelected = c.id === selectedId;
                const hasUnread =
                  !c.last_agent_read_at ||
                  new Date(c.updated_at).getTime() > new Date(c.last_agent_read_at).getTime();

                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`w-full px-4 py-3 text-left transition-colors ${
                      isSelected ? "bg-[#F7F6F2]" : "hover:bg-[#F7F6F2]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-[#111111]">
                        {c.lead?.name ?? "Buyer"}
                      </span>
                      {hasUnread && !isSelected && (
                        <span className="h-2 w-2 shrink-0 rounded-full bg-[#D8F05E] ring-1 ring-[#111111]" />
                      )}
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-1">
                      <TierBadge tier={c.lead?.score_tier ?? "Cold"} score={c.lead?.score ?? 0} />
                      <span className="text-[10px] text-[#A6A6A1]">{timeAgo(c.updated_at)}</span>
                    </div>
                    <p className="mt-1 truncate text-[11px] text-[#5C5C57]">
                      {c.lead?.preferred_location || "Location TBD"} · {formatCurrencyText(c.lead?.budget_display) || "Budget TBD"}
                    </p>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* Center: Unified 2-participant conversation (Buyer <-> EstateIQ Agent) */}
          <Card className="flex h-[620px] flex-col lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3E2DC] px-4 py-3">
              <div>
                <p className="text-sm font-bold text-[#111111]">{lead?.name ?? "Buyer"}</p>
                <p className="text-[11px] text-[#5C5C57]">
                  {controlMode === "human"
                    ? "Human Takeover active (AI paused)"
                    : "AI Qualification active"}
                </p>
              </div>
              {activeConv && (
                <div className="flex items-center gap-2">
                  <Badge
                    className={
                      controlMode === "human"
                        ? "bg-[#EFF29B] text-[#111111]"
                        : "bg-[#C8F0BE]/70 text-[#111111]"
                    }
                  >
                    {controlMode === "human" ? (
                      <>
                        <UserCheck className="h-3 w-3" /> Human Control
                      </>
                    ) : (
                      <>
                        <Bot className="h-3 w-3" /> AI Control
                      </>
                    )}
                  </Badge>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={togglingControl}
                    onClick={() =>
                      handleToggleControl(controlMode === "human" ? "ai" : "human")
                    }
                  >
                    {controlMode === "human" ? "Return to AI" : "Take Over"}
                  </Button>
                </div>
              )}
            </div>

            <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4">
              {loadingThread ? (
                <div className="flex h-full items-center justify-center text-xs text-[#5C5C57]">
                  <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#111111]" />
                  Loading messages...
                </div>
              ) : messages.length === 0 ? (
                <p className="text-xs text-[#A6A6A1]">No messages in this conversation yet.</p>
              ) : (
                messages.map((m) => {
                  const isBuyer = (m.sender_type ?? (m.role === "user" ? "buyer" : "estateiq_agent")) === "buyer";
                  return (
                    <div
                      key={m.id}
                      className={`flex items-start gap-2.5 ${isBuyer ? "" : "flex-row-reverse"}`}
                    >
                      <div
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                          isBuyer
                            ? "border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                            : "bg-[#111111] text-[#D8F05E]"
                        }`}
                      >
                        {isBuyer ? <User className="h-3.5 w-3.5" /> : <Building2 className="h-3.5 w-3.5" />}
                      </div>
                      <div className={`max-w-[82%] space-y-0.5 ${isBuyer ? "" : "text-right"}`}>
                        <span className="block text-[10px] font-semibold text-[#A6A6A1]">
                          {isBuyer ? lead?.name ?? "Buyer" : "EstateIQ Agent"} · {timeAgo(m.created_at)}
                        </span>
                        <div
                          className={`rounded-2xl px-3.5 py-2 text-left text-xs leading-relaxed ${
                            isBuyer
                              ? "border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                              : "bg-[#111111] text-white"
                          }`}
                        >
                          {isBuyer ? m.content : <FormattedText text={m.content} />}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            <form onSubmit={handleSendAgentReply} className="border-t border-[#E3E2DC] p-3">
              <div className="flex gap-2">
                <Input
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Reply as EstateIQ Agent (auto-activates Human Takeover)..."
                />
                <Button type="submit" size="sm" disabled={sending || !replyText.trim()}>
                  {sending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                  Reply
                </Button>
              </div>
              <p className="mt-1.5 flex items-center gap-1 text-[10px] text-[#A6A6A1]">
                <ShieldCheck className="h-3 w-3 text-[#111111]" />
                Sent to the buyer as EstateIQ Agent. AI stays paused while in Human Control.
              </p>
            </form>
          </Card>

          {/* Right: Extracted Qualification Info & Explainable Score */}
          <Card className="h-[620px] overflow-y-auto lg:col-span-4">
            <CardHeader className="py-3.5">
              <CardTitle>Qualification Summary</CardTitle>
              {lead && (
                <Link href={`/leads/${lead.id}`} className="text-xs font-semibold text-[#111111] underline">
                  Open Lead →
                </Link>
              )}
            </CardHeader>
            {lead ? (
              <CardContent className="space-y-4 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <TierBadge tier={lead.score_tier} score={lead.score} />
                  <StageBadge stage={lead.stage} />
                  <Badge className="border border-[#E3E2DC] bg-[#F7F6F2] text-[#5C5C57]">
                    {lead.stage === "New" ? "In Progress" : "Qualified"}
                  </Badge>
                </div>

                {lead.ai_summary && (
                  <div className="rounded-xl border border-[#E3E2DC] bg-[#EFF29B]/40 p-3 text-[#111111]">
                    <p className="v-label mb-1 text-[10px] text-[#5C5C57]">
                      AI Summary
                    </p>
                    <FormattedText text={lead.ai_summary} />
                  </div>
                )}

                <div className="space-y-2 rounded-xl border border-[#E3E2DC] bg-[#F7F6F2]/70 p-3">
                  <div className="flex justify-between">
                    <span className="text-[#5C5C57]">Phone</span>
                    <span className="font-semibold text-[#111111]">{lead.phone || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C57]">Email</span>
                    <span className="font-semibold text-[#111111]">{lead.email || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C57]">Budget</span>
                    <span className="font-semibold text-[#111111]">{formatCurrencyText(lead.budget_display) || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C57]">Location</span>
                    <span className="font-semibold text-[#111111]">{lead.preferred_location || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C57]">Property Type</span>
                    <span className="font-semibold text-[#111111]">{lead.property_type || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5C5C57]">Timeline</span>
                    <span className="font-semibold text-[#111111]">{lead.purchase_timeline || "—"}</span>
                  </div>
                </div>

                <div>
                  <p className="v-label mb-2 text-[11px] text-[#A6A6A1]">
                    Score Breakdown ({lead.score}/100)
                  </p>
                  <div className="space-y-2">
                    {(lead.score_reasons ?? []).map((r) => (
                      <div key={r.factor} className="rounded-xl border border-[#E3E2DC] p-2.5">
                        <div className="flex justify-between font-semibold text-[#111111]">
                          <span>{r.factor}</span>
                          <span className="v-number text-xs">
                            {r.points}/{r.maxPoints}
                          </span>
                        </div>
                        <p className="mt-1 text-[11px] text-[#5C5C57]">{formatCurrencyText(r.explanation)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            ) : (
              <CardContent className="text-xs text-[#5C5C57]">Select a buyer to view details.</CardContent>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}
