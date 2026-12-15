import type { ChatMessage } from "@/types/database";

export type EngagementTrend =
  | "increasing"
  | "stable"
  | "decreasing"
  | "insufficient_data";

export interface EngagementInsights {
  buyerMessageCount: number;
  agentMessageCount: number;
  activeConversationDays: number;
  avgBuyerResponseMinutes: number | null;
  medianBuyerResponseMinutes: number | null;
  lastBuyerReplyAt: string | null;
  recentReplies7d: number;
  engagementTrend: EngagementTrend;
  unansweredAgentMessages: number;
}

function isBuyerMessage(m: Pick<ChatMessage, "role" | "sender_type">): boolean {
  if (m.role === "system") return false;
  if (m.sender_type === "buyer") return true;
  if (m.sender_type === "estateiq_agent") return false;
  return m.role === "user";
}

function isAgentMessage(m: Pick<ChatMessage, "role" | "sender_type">): boolean {
  if (m.role === "system") return false;
  if (m.sender_type === "estateiq_agent") return true;
  if (m.sender_type === "buyer") return false;
  return m.role === "assistant";
}

function toValidDate(iso: string | null | undefined): Date | null {
  if (!iso) return null;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Formats a minute duration cleanly ("12m", "2h 15m", "1d 4h"). */
export function formatDurationMinutes(minutes: number | null | undefined): string {
  if (minutes == null || Number.isNaN(minutes)) return "Insufficient data";
  if (minutes < 1) return "< 1m";
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const hours = Math.floor(minutes / 60);
  const remMins = Math.round(minutes % 60);
  if (hours < 24) return remMins > 0 ? `${hours}h ${remMins}m` : `${hours}h`;
  const days = Math.floor(hours / 24);
  const remHours = hours % 24;
  return remHours > 0 ? `${days}d ${remHours}h` : `${days}d`;
}

/**
 * Programmatically computes descriptive behavioural engagement insights
 * from actual message timestamps and sender identities.
 *
 * Rules:
 * - Excludes system messages.
 * - Never fabricates missing timestamps.
 * - Measures buyer response time ONLY from agent-prompt -> buyer-reply pairs,
 *   so delayed agent replies never penalize the buyer.
 * - Descriptive analytics only — NOT a second engagement score.
 */
export function calculateEngagementInsights(
  rawMessages: Array<Pick<ChatMessage, "role" | "sender_type" | "created_at">>,
  nowMs: number = Date.now()
): EngagementInsights {
  const validMessages = rawMessages
    .filter((m) => m.role !== "system")
    .map((m) => ({
      ...m,
      date: toValidDate(m.created_at),
    }))
    .sort((a, b) => (a.date?.getTime() ?? 0) - (b.date?.getTime() ?? 0));

  const buyerMsgs = validMessages.filter(isBuyerMessage);
  const agentMsgs = validMessages.filter(isAgentMessage);

  // Distinct active days in IST (Asia/Kolkata)
  const daySet = new Set<string>();
  for (const m of validMessages) {
    if (!m.date) continue;
    const istDay = m.date.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
    daySet.add(istDay);
  }

  // Buyer response times (agent message -> next buyer message)
  const buyerResponseMinutes: number[] = [];
  let pendingAgentDate: Date | null = null;
  for (const m of validMessages) {
    if (isAgentMessage(m)) {
      if (!pendingAgentDate && m.date) pendingAgentDate = m.date;
    } else if (isBuyerMessage(m)) {
      if (pendingAgentDate && m.date) {
        const diffMins = (m.date.getTime() - pendingAgentDate.getTime()) / 60_000;
        if (diffMins >= 0) buyerResponseMinutes.push(diffMins);
      }
      pendingAgentDate = null;
    }
  }

  const avgBuyerResponseMinutes =
    buyerResponseMinutes.length > 0
      ? Math.round(
          buyerResponseMinutes.reduce((sum, v) => sum + v, 0) / buyerResponseMinutes.length
        )
      : null;

  let medianBuyerResponseMinutes: number | null = null;
  if (buyerResponseMinutes.length > 0) {
    const sorted = [...buyerResponseMinutes].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    medianBuyerResponseMinutes =
      sorted.length % 2 === 0
        ? Math.round((sorted[mid - 1] + sorted[mid]) / 2)
        : Math.round(sorted[mid]);
  }

  // Last buyer reply timestamp
  const lastBuyerWithDate = [...buyerMsgs].reverse().find((m) => m.date != null);
  const lastBuyerReplyAt = lastBuyerWithDate?.date ? lastBuyerWithDate.date.toISOString() : null;

  // Recent reply frequency (buyer messages in last 7 days)
  const sevenDaysAgo = nowMs - 7 * 24 * 60 * 60 * 1000;
  const recentReplies7d = buyerMsgs.filter(
    (m) => m.date != null && m.date.getTime() >= sevenDaysAgo
  ).length;

  // Unanswered agent messages (trailing agent messages after the final buyer message)
  let unansweredAgentMessages = 0;
  for (let i = validMessages.length - 1; i >= 0; i--) {
    if (isBuyerMessage(validMessages[i])) break;
    if (isAgentMessage(validMessages[i])) unansweredAgentMessages++;
  }

  // Engagement trend (requires >= 4 buyer messages with timestamps)
  let engagementTrend: EngagementTrend = "insufficient_data";
  const datedBuyer = buyerMsgs.filter((m) => m.date != null);
  if (datedBuyer.length >= 4) {
    const mid = Math.floor(datedBuyer.length / 2);
    const firstHalf = datedBuyer.slice(0, mid);
    const secondHalf = datedBuyer.slice(mid);
    const spanFirst = Math.max(
      1,
      (firstHalf[firstHalf.length - 1].date!.getTime() - firstHalf[0].date!.getTime()) /
        3_600_000
    );
    const spanSecond = Math.max(
      1,
      (secondHalf[secondHalf.length - 1].date!.getTime() - secondHalf[0].date!.getTime()) /
        3_600_000
    );
    const rateFirst = firstHalf.length / spanFirst;
    const rateSecond = secondHalf.length / spanSecond;

    if (rateSecond > rateFirst * 1.25) engagementTrend = "increasing";
    else if (rateSecond < rateFirst * 0.7) engagementTrend = "decreasing";
    else engagementTrend = "stable";
  }

  return {
    buyerMessageCount: buyerMsgs.length,
    agentMessageCount: agentMsgs.length,
    activeConversationDays: daySet.size,
    avgBuyerResponseMinutes,
    medianBuyerResponseMinutes,
    lastBuyerReplyAt,
    recentReplies7d,
    engagementTrend,
    unansweredAgentMessages,
  };
}
