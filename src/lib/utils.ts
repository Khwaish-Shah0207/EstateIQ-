import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combines Tailwind CSS classes cleanly without conflicting utilities. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Repairs any UTF-8/Windows-1252 mojibake in stored currency strings (e.g. "â‚¹" -> "₹", "â€“" -> "–")
 * while preserving numeric values and Lakh/Crore formatting.
 */
export function formatCurrencyText(value: string | null | undefined): string {
  if (!value) return "";
  return value
    .replace(/â‚¹/g, "₹")
    .replace(/â€“/g, "–")
    .replace(/â€”/g, "—");
}

/**
 * Builds a Google Calendar event-creation URL (`https://calendar.google.com/calendar/render`)
 * using UTC timestamps plus `ctz=Asia/Kolkata` so IST times render accurately.
 */
export function buildGoogleCalendarUrl(params: {
  leadName: string;
  projectName: string;
  location?: string | null;
  startIso: string;
  durationMinutes?: number;
  notes?: string | null;
}): string {
  const start = new Date(params.startIso);
  const duration = params.durationMinutes ?? 60;
  const end = new Date(start.getTime() + duration * 60_000);

  const toCalDate = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const details = [
    `EstateIQ Site Visit`,
    `Buyer: ${params.leadName}`,
    `Project: ${params.projectName}`,
    params.location ? `Location: ${params.location}` : null,
    params.notes ? `Notes: ${params.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `Site Visit: ${params.projectName} — ${params.leadName}`,
    dates: `${toCalDate(start)}/${toCalDate(end)}`,
    ctz: "Asia/Kolkata",
    location: params.location ?? params.projectName,
    details,
  });

  return `https://calendar.google.com/calendar/render?${query.toString()}`;
}

/** Formats INR amounts into readable Lakh / Crore strings (e.g., 15000000 -> "₹1.5 Cr"). */
export function formatINR(amount: number | null | undefined): string {
  if (amount == null || Number.isNaN(amount)) return "Not specified";
  if (amount >= 10_000_000) {
    const cr = amount / 10_000_000;
    return `₹${Number.isInteger(cr) ? cr : cr.toFixed(2).replace(/\.?0+$/, "")} Cr`;
  }
  if (amount >= 100_000) {
    const lakh = amount / 100_000;
    return `₹${Number.isInteger(lakh) ? lakh : lakh.toFixed(1).replace(/\.0$/, "")} L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}

/** Formats a date/time nicely in local readable format. */
export function formatDateTime(value: string | Date | null | undefined): string {
  if (!value) return "—";
  const d = typeof value === "string" ? new Date(value) : value;
  if (Number.isNaN(d.getTime())) return "—";
  return d.toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });
}

/** Returns relative human-friendly time ("12m ago", "3h ago", "2d ago"). */
export function timeAgo(value: string | Date | null | undefined): string {
  if (!value) return "Never";
  const d = typeof value === "string" ? new Date(value) : value;
  const diffMs = Date.now() - d.getTime();
  const minutes = Math.floor(diffMs / 60_000);
  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

/** Returns whether a lead is considered stale (no contact or update in >= 3 days, not Booked). */
export function isLeadStale(lastActivityIso: string | null | undefined, stage: string): boolean {
  if (stage === "Booked" || !lastActivityIso) return false;
  const diffMs = Date.now() - new Date(lastActivityIso).getTime();
  return diffMs >= 3 * 24 * 60 * 60 * 1000;
}

/** Safely parses a budget string like "85L", "1.2 Cr", "75 lakh - 1.1 cr" into numeric INR bounds. */
export function parseBudgetText(input: string | null | undefined): {
  min: number | null;
  max: number | null;
  display: string | null;
} {
  if (!input || !input.trim()) return { min: null, max: null, display: null };
  const cleaned = input.trim();
  const lower = cleaned.toLowerCase();

  const matches = [...lower.matchAll(/(\d+(?:\.\d+)?)\s*(cr|crore|crores|l|lakh|lakhs|lac|k)?/g)];
  if (matches.length === 0) return { min: null, max: null, display: cleaned };

  const toAmount = (numStr: string, unit?: string) => {
    const n = parseFloat(numStr);
    if (Number.isNaN(n)) return 0;
    if (!unit) {
      if (n >= 100_000) return n;
      // Heuristic for Indian real estate: <= 15 usually means Cr, > 15 means Lakh
      return n <= 15 ? n * 10_000_000 : n * 100_000;
    }
    if (unit.startsWith("cr")) return n * 10_000_000;
    if (unit.startsWith("l")) return n * 100_000;
    if (unit === "k") return n * 1_000;
    return n;
  };

  const amounts = matches.map((m) => toAmount(m[1], m[2])).filter((v) => v > 0);
  if (amounts.length === 0) return { min: null, max: null, display: cleaned };
  if (amounts.length === 1) {
    const val = amounts[0];
    return { min: Math.round(val * 0.85), max: Math.round(val * 1.15), display: formatINR(val) };
  }
  const min = Math.min(...amounts);
  const max = Math.max(...amounts);
  return { min, max, display: `${formatINR(min)} – ${formatINR(max)}` };
}
