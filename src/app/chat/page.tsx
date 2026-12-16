"use client";

import * as React from "react";
import Link from "next/link";
import { Building2, CheckCircle2, Loader2, Mic, RotateCcw, Send, ShieldAlert, User } from "lucide-react";
import { PublicShell } from "@/components/PublicShell";
import { Button, Card, Input, Select, TierBadge } from "@/components/ui";
import { FormattedText } from "@/components/FormattedText";
import { formatCurrencyText } from "@/lib/utils";
import type { LanguagePref, ScoreTier } from "@/types/database";

interface Msg {
  id?: string;
  sender_type: "buyer" | "estateiq_agent";
  content: string;
  created_at?: string;
}

interface DemoBuyerOption {
  conversationId: string;
  leadId: string;
  name: string;
  phone: string | null;
  updatedAt: string;
}

const SESSION_KEY = "estateiq_public_chat_session";

const GREETING_EN: Msg = {
  sender_type: "estateiq_agent",
  content:
    "Hi! I'm your EstateIQ Agent. Tell me what kind of home or investment you're looking for — budget, area, or timeline — and I'll match you with the best options.",
};

const GREETING_HINGLISH: Msg = {
  sender_type: "estateiq_agent",
  content:
    "Namaste! Main EstateIQ Agent hoon. Aap kis type ka ghar ya investment dhoond rahe hain — budget, location ya timeline bataiye!",
};

export default function PublicChatPage() {
  const [language, setLanguage] = React.useState<LanguagePref>("en");
  const [started, setStarted] = React.useState(false);
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [input, setInput] = React.useState("");
  const [listening, setListening] = React.useState(false);
  const recognitionRef = React.useRef<any>(null);

  function toggleSpeech() {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) return;

    if (listening) {
      recognitionRef.current?.stop();
      setListening(false);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = language === "hinglish" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join("");
      setInput((prev) => `${prev}${prev ? " " : ""}${transcript}`);
    };

    recognition.onend = () => setListening(false);
    recognition.onerror = () => setListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setListening(true);
  }
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const [leadId, setLeadId] = React.useState<string | undefined>();
  const [conversationId, setConversationId] = React.useState<string | undefined>();
  const [controlMode, setControlMode] = React.useState<"ai" | "human">("ai");
  const [isComplete, setIsComplete] = React.useState(false);
  const [captured, setCaptured] = React.useState<{
    name?: string | null;
    phone?: string | null;
    email?: string | null;
    score?: number;
    score_tier?: ScoreTier;
    budget_display?: string | null;
    preferred_location?: string | null;
    property_type?: string | null;
    purchase_timeline?: string | null;
  }>({});

  const [messages, setMessages] = React.useState<Msg[]>([GREETING_EN]);

  // Demo buyer switcher state
  const [demoBuyers, setDemoBuyers] = React.useState<DemoBuyerOption[]>([]);
  const [selectedDemoId, setSelectedDemoId] = React.useState<string>("");
  const [pendingDemoBuyer, setPendingDemoBuyer] = React.useState<DemoBuyerOption | null>(null);
  const [identityInput, setIdentityInput] = React.useState("");
  const [identityError, setIdentityError] = React.useState<string | null>(null);
  const [verifyingDemo, setVerifyingDemo] = React.useState(false);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  const loadDemoBuyers = React.useCallback(async () => {
    try {
      const res = await fetch("/api/public/chat?mode=demo-list");
      if (!res.ok) return;
      const data = await res.json();
      setDemoBuyers(data.demoBuyers ?? []);
    } catch {
      // ignore
    }
  }, []);

  React.useEffect(() => {
    loadDemoBuyers();
  }, [loadDemoBuyers]);

  const syncConversation = React.useCallback(
    async (cId: string, lId: string, demoName?: string): Promise<boolean> => {
      try {
        const qs = new URLSearchParams({ conversationId: cId, leadId: lId });
        if (demoName !== undefined) qs.set("demoName", demoName);

        const res = await fetch(`/api/public/chat?${qs.toString()}`);
        const data = await res.json();
        if (!res.ok) {
          if (demoName !== undefined) {
            setIdentityError(data.error || "Name did not match the selected demo buyer.");
          }
          return false;
        }

        if (Array.isArray(data.messages) && data.messages.length > 0) {
          setMessages(
            data.messages.map(
              (m: {
                id: string;
                role: string;
                sender_type?: "buyer" | "estateiq_agent";
                content: string;
                created_at?: string;
              }) => ({
                id: m.id,
                sender_type: m.sender_type ?? (m.role === "user" ? "buyer" : "estateiq_agent"),
                content: m.content,
                created_at: m.created_at,
              })
            )
          );
          setStarted(true);
        } else {
          setMessages([GREETING_EN]);
          setStarted(true);
        }

        if (data.conversation?.control_mode) {
          setControlMode(data.conversation.control_mode);
        }
        if (data.lead) {
          setCaptured(data.lead);
          setIsComplete(Boolean(data.lead.stage && data.lead.stage !== "New"));
        }
        return true;
      } catch {
        return false;
      }
    },
    []
  );

  // Restore saved buyer chat session (or selected demo buyer) across refreshes
  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw) as {
        leadId?: string;
        conversationId?: string;
        demoName?: string;
      };
      if (saved.leadId && saved.conversationId) {
        setLeadId(saved.leadId);
        setConversationId(saved.conversationId);
        if (saved.demoName) setSelectedDemoId(saved.conversationId);
        syncConversation(saved.conversationId, saved.leadId, saved.demoName);
      }
    } catch {
      // ignore storage errors
    }
  }, [syncConversation]);

  // Poll for EstateIQ Agent replies / sent follow-ups without refreshing
  React.useEffect(() => {
    if (!conversationId || !leadId) return;
    const timer = setInterval(() => {
      syncConversation(conversationId, leadId);
    }, 3000);
    return () => clearInterval(timer);
  }, [conversationId, leadId, syncConversation]);

  function handleLanguageSwitch(next: LanguagePref) {
    setLanguage(next);
    if (!started) {
      setMessages([next === "hinglish" ? GREETING_HINGLISH : GREETING_EN]);
    }
  }

  function handleResetSession() {
    localStorage.removeItem(SESSION_KEY);
    setLeadId(undefined);
    setConversationId(undefined);
    setSelectedDemoId("");
    setPendingDemoBuyer(null);
    setIdentityInput("");
    setIdentityError(null);
    setControlMode("ai");
    setStarted(false);
    setIsComplete(false);
    setCaptured({});
    setError(null);
    setInput("");
    setMessages([language === "hinglish" ? GREETING_HINGLISH : GREETING_EN]);
  }

  function handleSelectDemoBuyer(nextConvId: string) {
    setError(null);
    setIdentityError(null);
    setIdentityInput("");

    if (!nextConvId) {
      handleResetSession();
      return;
    }

    const found = demoBuyers.find((b) => b.conversationId === nextConvId);
    if (!found) return;

    // Immediately clear active conversation state so messages can never go to the previous buyer
    setLeadId(undefined);
    setConversationId(undefined);
    setStarted(false);
    setIsComplete(false);
    setCaptured({});
    setControlMode("ai");
    setMessages([]);
    setSelectedDemoId(nextConvId);
    setPendingDemoBuyer(found);
  }

  async function handleConfirmDemoIdentity(e: React.FormEvent) {
    e.preventDefault();
    if (!pendingDemoBuyer || !identityInput.trim()) return;
    setVerifyingDemo(true);
    setIdentityError(null);

    const ok = await syncConversation(
      pendingDemoBuyer.conversationId,
      pendingDemoBuyer.leadId,
      identityInput.trim()
    );

    setVerifyingDemo(false);
    if (!ok) return;

    setLeadId(pendingDemoBuyer.leadId);
    setConversationId(pendingDemoBuyer.conversationId);
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        leadId: pendingDemoBuyer.leadId,
        conversationId: pendingDemoBuyer.conversationId,
        demoName: identityInput.trim(),
      })
    );
    setPendingDemoBuyer(null);
    setIdentityInput("");
  }

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim() || loading || pendingDemoBuyer) return;
    const text = input.trim();
    const clientMessageId =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`;

    setInput("");
    setError(null);
    setStarted(true);
    setMessages((prev) => [...prev, { sender_type: "buyer", content: text }]);
    setLoading(true);

    try {
      const res = await fetch("/api/public/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          conversationId,
          clientMessageId,
          name: name.trim() || undefined,
          phone: phone.trim() || undefined,
          language,
          message: text,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unable to send message.");

      setLeadId(data.leadId);
      setConversationId(data.conversationId);

      // Preserve demoName in localStorage if currently in a demo buyer session
      let existingDemoName: string | undefined;
      try {
        const raw = localStorage.getItem(SESSION_KEY);
        if (raw) existingDemoName = JSON.parse(raw).demoName;
      } catch {
        // ignore
      }
      localStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          leadId: data.leadId,
          conversationId: data.conversationId,
          ...(existingDemoName ? { demoName: existingDemoName } : {}),
        })
      );

      if (data.humanControlled) setControlMode("human");
      if (data.reply) {
        setMessages((prev) => [...prev, { sender_type: "estateiq_agent", content: data.reply }]);
      }
      if (data.isComplete) setIsComplete(true);
      if (data.lead) setCaptured(data.lead);
      loadDemoBuyers();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Chat failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <PublicShell>
      <div className="px-4 py-8 sm:px-6 lg:py-12">
        <div className="mx-auto max-w-[1200px]">
          {/* Header */}
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="v-label mb-1.5 text-[#5C5C57]">External Buyer Assistant</p>
              <h1 className="v-h3 text-[#111111]">EstateIQ Property Chat</h1>
              <p className="v-small mt-1 text-[#5C5C57]">
                Chat with EstateIQ Agent in English &amp; Hinglish
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-full border border-[#E3E2DC] bg-white p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => handleLanguageSwitch("en")}
                  className={`rounded-full px-3 py-1 font-medium transition-colors ${
                    language === "en" ? "bg-[#111111] text-white" : "text-[#5C5C57] hover:text-[#111111]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => handleLanguageSwitch("hinglish")}
                  className={`rounded-full px-3 py-1 font-medium transition-colors ${
                    language === "hinglish" ? "bg-[#111111] text-white" : "text-[#5C5C57] hover:text-[#111111]"
                  }`}
                >
                  Hinglish
                </button>
              </div>
              {started && (
                <button
                  type="button"
                  onClick={handleResetSession}
                  title="Start a new buyer chat"
                  className="inline-flex items-center gap-1 rounded-full border border-[#E3E2DC] bg-white px-3 py-1.5 text-xs font-medium text-[#5C5C57] hover:border-[#111111] hover:text-[#111111]"
                >
                  <RotateCcw className="h-3 w-3" /> New Chat
                </button>
              )}
              <Link
                href="/capture"
                className="rounded-full border border-[#E3E2DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] hover:border-[#111111]"
              >
                Use Form
              </Link>
            </div>
          </div>

          {/* Demo Buyer Conversation Switcher (Demo-only shared portal) */}
          <Card className="mb-5 border-[#E3E2DC] bg-white p-4">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#111111]">Demo Buyer Conversation Switcher</p>
                <p className="text-[11px] text-[#5C5C57]">
                  Select an existing demo buyer to resume their conversation (demo identity check only, not secure authentication).
                </p>
              </div>
              <Select
                className="sm:max-w-xs"
                value={selectedDemoId}
                onChange={(e) => handleSelectDemoBuyer(e.target.value)}
              >
                <option value="">+ Start New Buyer Chat</option>
                {demoBuyers.map((b) => (
                  <option key={b.conversationId} value={b.conversationId}>
                    {b.name}
                    {b.phone ? ` (${b.phone})` : ""}
                  </option>
                ))}
              </Select>
            </div>

            {pendingDemoBuyer && (
              <form
                onSubmit={handleConfirmDemoIdentity}
                className="mt-3 flex flex-col gap-2 border-t border-[#E3E2DC] pt-3 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-1.5 text-xs text-[#111111]">
                  <ShieldAlert className="h-4 w-4 shrink-0 text-[#5C5C57]" />
                  <span>
                    Confirm demo buyer name (<strong>{pendingDemoBuyer.name}</strong>):
                  </span>
                </div>
                <div className="flex flex-1 gap-2">
                  <Input
                    required
                    value={identityInput}
                    onChange={(e) => setIdentityInput(e.target.value)}
                    placeholder={`Enter "${pendingDemoBuyer.name}"`}
                    className="h-9 text-xs"
                  />
                  <Button type="submit" size="sm" disabled={verifyingDemo}>
                    {verifyingDemo && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    Open Chat
                  </Button>
                </div>
                {identityError && <p className="text-xs text-red-700">{identityError}</p>}
              </form>
            )}
          </Card>

          <div className="grid gap-5 lg:grid-cols-3">
            {/* Chat Window (strictly 2 participants: Buyer & EstateIQ Agent) */}
            <Card className="flex h-[560px] flex-col lg:col-span-2">
              {!started && !pendingDemoBuyer && (
                <div className="grid gap-2 border-b border-[#E3E2DC] bg-[#F7F6F2]/70 p-3 sm:grid-cols-2">
                  <Input
                    placeholder="Your name (optional)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Input
                    placeholder="Phone number (optional)"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
              )}

              <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4">
                {pendingDemoBuyer ? (
                  <div className="flex h-full items-center justify-center text-center text-xs text-[#5C5C57]">
                    Enter the selected demo buyer&apos;s name above to load their conversation history.
                  </div>
                ) : (
                  messages.map((m, i) => {
                    const isBuyer = m.sender_type === "buyer";
                    return (
                      <div
                        key={m.id ?? i}
                        className={`flex items-start gap-2.5 ${isBuyer ? "flex-row-reverse" : ""}`}
                      >
                        <div
                          className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                            isBuyer
                              ? "bg-[#111111] text-[#D8F05E]"
                              : "border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                          }`}
                        >
                          {isBuyer ? <User className="h-3.5 w-3.5" /> : <Building2 className="h-3.5 w-3.5" />}
                        </div>
                        <div className={`max-w-[80%] space-y-1 ${isBuyer ? "items-end text-right" : ""}`}>
                          <span className="block text-[10px] font-semibold uppercase tracking-[0.04em] text-[#A6A6A1]">
                            {isBuyer ? "Buyer" : "EstateIQ Agent"}
                          </span>
                          <div
                            className={`rounded-2xl px-4 py-2.5 text-left text-sm leading-relaxed ${
                              isBuyer
                                ? "rounded-tr-sm bg-[#111111] text-white"
                                : "rounded-tl-sm border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                            }`}
                          >
                            {isBuyer ? m.content : <FormattedText text={m.content} />}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                {loading && (
                  <div className="flex items-center gap-2 text-xs text-[#5C5C57]">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#111111]" />
                    EstateIQ Agent is typing...
                  </div>
                )}
              </div>

              {error && (
                <div className="mx-4 mb-2 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={sendMessage} className="flex gap-2 border-t border-[#E3E2DC] p-3">
                <Input
                  disabled={Boolean(pendingDemoBuyer)}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    pendingDemoBuyer
                      ? "Confirm demo buyer name above to reply..."
                      : controlMode === "human"
                      ? "Reply to EstateIQ Agent..."
                      : language === "hinglish"
                      ? "Jaise: Whitefield mein 3 BHK chahiye, budget 1.2 Cr hai..."
                      : "e.g. Looking for a 3 BHK in Whitefield around 1.2 Cr..."
                  }
                />
                <button
                  type="button"
                  onClick={toggleSpeech}
                  disabled={Boolean(pendingDemoBuyer) || loading}
                  title={listening ? "Stop listening" : "Speak your message"}
                  className={`rounded-full border px-3 transition-colors ${
                    listening
                      ? "border-red-400 bg-red-50 text-red-600"
                      : "border-[#E3E2DC] text-[#5C5C57] hover:text-[#111111]"
                  }`}
                >
                  <Mic className="h-4 w-4" />
                </button>
                <Button type="submit" disabled={loading || Boolean(pendingDemoBuyer) || !input.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </form>
            </Card>

            {/* Live Extracted Requirements Card */}
            <Card className="h-fit">
              <div className="border-b border-[#E3E2DC] px-5 py-4">
                <h2 className="text-sm font-semibold text-[#111111]">Your Requirements</h2>
                <p className="text-[11px] text-[#5C5C57]">Captured automatically from chat</p>
              </div>
              <div className="space-y-3 p-5 text-xs">
                {captured.score_tier && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#5C5C57]">Lead Intent</span>
                    <TierBadge tier={captured.score_tier} score={captured.score} />
                  </div>
                )}
                <div>
                  <p className="text-[#A6A6A1]">Name</p>
                  <p className="font-medium text-[#111111]">{captured.name || "Not shared yet"}</p>
                </div>
                <div>
                  <p className="text-[#A6A6A1]">Phone</p>
                  <p className="font-medium text-[#111111]">{captured.phone || "Not shared yet"}</p>
                </div>
                <div>
                  <p className="text-[#A6A6A1]">Email</p>
                  <p className="font-medium text-[#111111]">{captured.email || "Not shared yet"}</p>
                </div>
                <div>
                  <p className="text-[#A6A6A1]">Budget</p>
                  <p className="font-medium text-[#111111]">{formatCurrencyText(captured.budget_display) || "Not shared yet"}</p>
                </div>
                <div>
                  <p className="text-[#A6A6A1]">Preferred Location</p>
                  <p className="font-medium text-[#111111]">{captured.preferred_location || "Not shared yet"}</p>
                </div>
                <div>
                  <p className="text-[#A6A6A1]">Property Type</p>
                  <p className="font-medium text-[#111111]">{captured.property_type || "Not shared yet"}</p>
                </div>
                <div>
                  <p className="text-[#A6A6A1]">Purchase Timeline</p>
                  <p className="font-medium text-[#111111]">{captured.purchase_timeline || "Not shared yet"}</p>
                </div>

                {isComplete && (
                  <div className="mt-3 flex items-start gap-2 rounded-xl border border-[#C8F0BE] bg-[#C8F0BE]/35 p-3 text-[#111111]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#111111]" />
                    <span>Requirements captured! An EstateIQ Agent can follow up with you right here.</span>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </PublicShell>
  );
}
