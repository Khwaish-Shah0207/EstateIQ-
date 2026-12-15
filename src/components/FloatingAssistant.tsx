"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { Bot, CheckCircle2, Loader2, Send, Sparkles, User, X } from "lucide-react";
import { Button, Input } from "./ui";
import { FormattedText } from "./FormattedText";

interface ProposedAction {
  type: "update_stage" | "create_draft" | "schedule_visit";
  leadId: string;
  leadName: string;
  summary: string;
  stage?: "New" | "Qualified" | "Visit" | "Booked";
  draftType?: "welcome" | "post_qualification" | "post_visit" | "reminder";
  channel?: "WhatsApp" | "SMS" | "Email";
  draftBody?: string;
  projectId?: string;
  scheduledAtIso?: string;
}

interface Msg {
  role: "user" | "assistant";
  content: string;
  proposedAction?: ProposedAction | null;
  executedMessage?: string;
}

const STORAGE_KEY = "estateiq_floating_assistant_history";

const INITIAL_MSG: Msg = {
  role: "assistant",
  content:
    "Hi! I'm your EstateIQ Sales Copilot. Ask me about your leads, scores, stale buyers, site visits, or follow-ups.",
};

function getPageContext(pathname: string): { page: string; label: string; leadId?: string } {
  const leadMatch = pathname.match(/^\/leads\/([0-9a-f-]{36})$/i);
  if (leadMatch) return { page: "lead_detail", label: "Lead Context", leadId: leadMatch[1] };
  if (pathname.startsWith("/leads")) return { page: "leads", label: "Leads" };
  if (pathname.startsWith("/pipeline")) return { page: "pipeline", label: "Pipeline" };
  if (pathname.startsWith("/visits")) return { page: "visits", label: "Site Visits" };
  if (pathname.startsWith("/follow-ups")) return { page: "follow_ups", label: "Follow-up Drafts" };
  if (pathname.startsWith("/inventory")) return { page: "inventory", label: "Inventory" };
  if (pathname.startsWith("/qualify")) return { page: "qualify", label: "AI Qualification" };
  return { page: "dashboard", label: "Dashboard" };
}

export function FloatingAssistant() {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Msg[]>([INITIAL_MSG]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [executingIdx, setExecutingIdx] = React.useState<number | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const ctx = getPageContext(pathname);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Hydrate conversation history from sessionStorage
  React.useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMessages(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  React.useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-20)));
    } catch {
      // ignore storage errors
    }
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading, open]);

  async function sendPrompt(text: string) {
    if (!text.trim() || loading) return;
    const nextMessages: Msg[] = [...messages, { role: "user", content: text.trim() }];
    setMessages(nextMessages);
    setInput("");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch("/api/ai/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          history: nextMessages.map((m) => ({ role: m.role, content: m.content })),
          pageContext: { page: ctx.page, leadId: ctx.leadId },
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Assistant request failed.");

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
          proposedAction: data.proposedAction ?? null,
        },
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not reach assistant.");
    } finally {
      setLoading(false);
    }
  }

  async function handleConfirmAction(idx: number, action: ProposedAction) {
    setExecutingIdx(idx);
    setError(null);
    try {
      const res = await fetch("/api/ai/assistant/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Action failed.");

      setMessages((prev) =>
        prev.map((m, i) =>
          i === idx ? { ...m, proposedAction: null, executedMessage: data.message } : m
        )
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not execute action.");
    } finally {
      setExecutingIdx(null);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end">
      {open && (
        <div className="mb-3 flex h-[480px] max-h-[75vh] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-[#E3E2DC] bg-white shadow-2xl sm:w-96">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#E3E2DC] bg-[#111111] px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#D8F05E]" />
              <div>
                <p className="text-xs font-semibold">EstateIQ Copilot</p>
                <p className="text-[10px] text-[#8C8C87]">Context: {ctx.label}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-md p-1 text-[#8C8C87] hover:bg-white/10 hover:text-white"
              aria-label="Close AI Assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-3.5">
            {messages.map((m, idx) => (
              <div key={idx} className="space-y-2">
                <div
                  className={`flex items-start gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      m.role === "user"
                        ? "bg-[#111111] text-[#D8F05E]"
                        : "border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                    }`}
                  >
                    {m.role === "user" ? (
                      <User className="h-3 w-3" />
                    ) : (
                      <Bot className="h-3 w-3" />
                    )}
                  </div>
                  <div
                    className={`max-w-[82%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                      m.role === "user"
                        ? "bg-[#111111] text-white"
                        : "border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                    }`}
                  >
                    {m.role === "user" ? m.content : <FormattedText text={m.content} />}
                  </div>
                </div>

                {m.proposedAction && (
                  <div className="ml-8 rounded-lg border border-amber-200 bg-amber-50 p-2.5 text-[11px]">
                    <p className="font-semibold text-amber-900">Confirm Action</p>
                    <p className="mt-0.5 text-amber-800">{m.proposedAction.summary}</p>
                    <div className="mt-2 flex gap-1.5">
                      <Button
                        size="sm"
                        disabled={executingIdx === idx}
                        onClick={() => handleConfirmAction(idx, m.proposedAction!)}
                      >
                        {executingIdx === idx && <Loader2 className="h-3 w-3 animate-spin" />}
                        Confirm
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setMessages((prev) =>
                            prev.map((msg, i) =>
                              i === idx ? { ...msg, proposedAction: null } : msg
                            )
                          )
                        }
                      >
                        Dismiss
                      </Button>
                    </div>
                  </div>
                )}

                {m.executedMessage && (
                  <div className="ml-8 inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-800">
                    <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                    {m.executedMessage}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-2 text-[11px] text-[#5C5C57]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#111111]" />
                Thinking...
              </div>
            )}
          </div>

          {error && (
            <div className="mx-3 mb-2 rounded-md border border-red-200 bg-red-50 px-2.5 py-1.5 text-[11px] text-red-700">
              {error}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="flex gap-2 border-t border-[#E3E2DC] p-2.5"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                ctx.leadId
                  ? "Ask about this buyer or next follow-up..."
                  : "Ask about leads, visits, or drafts..."
              }
              className="h-8 text-xs"
            />
            <Button type="submit" size="sm" disabled={loading || !input.trim()}>
              <Send className="h-3.5 w-3.5" />
            </Button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
        className="v-link-hover flex h-12 items-center gap-2 rounded-full bg-[#111111] px-4 text-xs font-semibold text-white shadow-lg hover:bg-[#D8F05E] hover:text-[#111111]"
      >
        {open ? <X className="h-4 w-4" /> : <Bot className="h-4 w-4 text-[#D8F05E]" />}
        <span className="hidden sm:inline">{open ? "Close" : "AI Copilot"}</span>
      </button>
    </div>
  );
}
