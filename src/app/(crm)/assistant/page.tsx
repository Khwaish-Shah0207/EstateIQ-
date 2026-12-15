"use client";

import * as React from "react";
import { Bot, CheckCircle2, Loader2, Send, ShieldCheck, Sparkles, User } from "lucide-react";
import { Button, Card, Input } from "@/components/ui";
import { FormattedText } from "@/components/FormattedText";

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

interface AssistantMsg {
  role: "user" | "assistant";
  content: string;
  proposedAction?: ProposedAction | null;
  executedMessage?: string;
}

const QUICK_PROMPTS = [
  "Summarize my top Hot leads and what I should do next",
  "Which leads are stale and need immediate follow-up?",
  "Summarize my upcoming site visits and pending drafts",
  "Recommend matching projects for Aarav Mehta",
];

export default function AgentAssistantPage() {
  const [messages, setMessages] = React.useState<AssistantMsg[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm your EstateIQ Sales Assistant. Ask me about your leads, intent scores, stale follow-ups, property matches, or upcoming site visits. If you want me to update a stage, queue a follow-up draft, or schedule a visit, I'll ask for your confirmation first.",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [executingIdx, setExecutingIdx] = React.useState<number | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const scrollRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  async function sendPrompt(text: string) {
    if (!text.trim() || loading) return;
    const nextMessages: AssistantMsg[] = [...messages, { role: "user", content: text.trim() }];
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
    <div className="space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="v-label mb-1 text-[#5C5C57]">Internal Copilot</p>
          <h1 className="v-h3 text-[#111111]">AI Sales Assistant</h1>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-[#5C5C57]">
            <ShieldCheck className="h-4 w-4 text-[#111111]" />
            Internal agent copilot — scoped strictly to your accessible CRM records &amp; inventory.
          </p>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={loading}
            onClick={() => sendPrompt(q)}
            className="v-link-hover inline-flex items-center gap-1.5 rounded-full border border-[#E3E2DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] hover:border-[#111111] hover:bg-[#EFF29B]/40"
          >
            <Sparkles className="h-3 w-3 text-[#111111]" />
            {q}
          </button>
        ))}
      </div>

      <Card className="flex h-[560px] flex-col">
        <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-5">
          {messages.map((m, idx) => (
            <div key={idx} className="space-y-2">
              <div
                className={`flex items-start gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                    m.role === "user"
                      ? "bg-[#111111] text-[#D8F05E]"
                      : "border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                  }`}
                >
                  {m.role === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                </div>
                <div
                  className={`max-w-[82%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "rounded-tr-sm bg-[#111111] text-white"
                      : "rounded-tl-sm border border-[#E3E2DC] bg-[#F7F6F2] text-[#111111]"
                  }`}
                >
                  {m.role === "user" ? m.content : <FormattedText text={m.content} />}
                </div>
              </div>

              {m.proposedAction && (
                <div className="ml-9 max-w-lg rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs">
                  <p className="font-semibold text-amber-900">Confirmation Required</p>
                  <p className="mt-1 text-amber-800">{m.proposedAction.summary}</p>
                  {m.proposedAction.draftBody && (
                    <p className="mt-2 rounded bg-white p-2 text-slate-700">
                      &ldquo;{m.proposedAction.draftBody}&rdquo;
                    </p>
                  )}
                  <div className="mt-3 flex gap-2">
                    <Button
                      size="sm"
                      disabled={executingIdx === idx}
                      onClick={() => handleConfirmAction(idx, m.proposedAction!)}
                    >
                      {executingIdx === idx && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      Confirm &amp; Execute
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setMessages((prev) =>
                          prev.map((msg, i) => (i === idx ? { ...msg, proposedAction: null } : msg))
                        )
                      }
                    >
                      Dismiss
                    </Button>
                  </div>
                </div>
              )}

              {m.executedMessage && (
                <div className="ml-9 inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  {m.executedMessage}
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-xs text-[#5C5C57]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[#111111]" />
              Analyzing your CRM records...
            </div>
          )}
        </div>

        {error && (
          <div className="mx-4 mb-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
            {error}
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="flex gap-2 border-t border-slate-100 p-3.5"
        >
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about leads, scores, stale buyers, matching projects, or draft a follow-up..."
          />
          <Button type="submit" disabled={loading || !input.trim()}>
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </Card>
    </div>
  );
}
