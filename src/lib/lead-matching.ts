import type { SupabaseClient } from "@supabase/supabase-js";
import { normalizeName, normalizePhone } from "./messaging";
import type { Lead } from "@/types/database";

export interface IncomingLeadCandidate {
  name: string;
  phone?: string | null;
  email?: string | null;
  source: "Website" | "Chat" | "CSV Import" | "Manual";
  preferred_location?: string | null;
  property_type?: string | null;
  budget_display?: string | null;
  purchase_timeline?: string | null;
  notes?: string | null;
}

export interface DuplicateMatchResult {
  matchedLead: Lead | null;
  normalizedPhone: string | null;
  samePhoneDifferentNameLead: Lead | null;
}

/**
 * Shared server-side person matching utility used by BOTH form capture, AI chat,
 * and manual lead creation before inserting a new lead.
 *
 * Rules:
 * - Phone must normalize to a valid international number; invalid/missing phone never matches.
 * - Exact match requires BOTH normalized phone AND normalized name.
 * - Same phone + different name is NOT auto-merged; returned as `samePhoneDifferentNameLead`
 *   so the caller can flag it for agent review.
 */
export async function findMatchingLead(
  supabase: SupabaseClient,
  name: string,
  phone: string | null | undefined
): Promise<DuplicateMatchResult> {
  const normalizedPhone = normalizePhone(phone);
  const targetName = normalizeName(name);

  if (!normalizedPhone || !targetName) {
    return { matchedLead: null, normalizedPhone, samePhoneDifferentNameLead: null };
  }

  // Query by normalized_phone first, and fall back to scanning phone digits for legacy rows
  const { data: candidates } = await supabase
    .from("leads")
    .select("*")
    .or(`normalized_phone.eq.${normalizedPhone},phone.not.is.null`);

  const phoneMatches = ((candidates ?? []) as Lead[]).filter(
    (l) => (l.normalized_phone ?? normalizePhone(l.phone)) === normalizedPhone
  );

  if (phoneMatches.length === 0) {
    return { matchedLead: null, normalizedPhone, samePhoneDifferentNameLead: null };
  }

  const exactMatch = phoneMatches.find((l) => normalizeName(l.name) === targetName) ?? null;
  const differentNameMatch =
    exactMatch ? null : phoneMatches[0] ?? null;

  return {
    matchedLead: exactMatch,
    normalizedPhone,
    samePhoneDifferentNameLead: differentNameMatch,
  };
}

/**
 * Records a new inquiry on an existing matched lead without overwriting existing
 * buyer information, and logs any differing requirements as a separate activity
 * for agent review.
 */
export async function recordMatchedLeadInquiry(
  supabase: SupabaseClient,
  existingLead: Lead,
  incoming: IncomingLeadCandidate,
  actorName: string
) {
  const diffs: string[] = [];
  if (incoming.email && existingLead.email && incoming.email.toLowerCase() !== existingLead.email.toLowerCase()) {
    diffs.push(`Email: ${incoming.email} (existing: ${existingLead.email})`);
  }
  if (
    incoming.budget_display &&
    existingLead.budget_display &&
    incoming.budget_display !== existingLead.budget_display
  ) {
    diffs.push(`Budget: ${incoming.budget_display} (existing: ${existingLead.budget_display})`);
  }
  if (
    incoming.preferred_location &&
    existingLead.preferred_location &&
    incoming.preferred_location.toLowerCase() !== existingLead.preferred_location.toLowerCase()
  ) {
    diffs.push(`Location: ${incoming.preferred_location} (existing: ${existingLead.preferred_location})`);
  }
  if (
    incoming.property_type &&
    existingLead.property_type &&
    incoming.property_type.toLowerCase() !== existingLead.property_type.toLowerCase()
  ) {
    diffs.push(`Type: ${incoming.property_type} (existing: ${existingLead.property_type})`);
  }
  if (
    incoming.purchase_timeline &&
    existingLead.purchase_timeline &&
    incoming.purchase_timeline.toLowerCase() !== existingLead.purchase_timeline.toLowerCase()
  ) {
    diffs.push(`Timeline: ${incoming.purchase_timeline} (existing: ${existingLead.purchase_timeline})`);
  }

  const descriptionParts = [
    `Matched existing person via ${incoming.source} (${existingLead.phone ?? existingLead.normalized_phone}).`,
    diffs.length > 0 ? `New differing details for review: ${diffs.join(" | ")}` : null,
    incoming.notes ? `Note: ${incoming.notes}` : null,
  ].filter(Boolean);

  await supabase.from("activities").insert({
    lead_id: existingLead.id,
    type: "duplicate_inquiry_matched",
    title: `Repeat ${incoming.source} inquiry linked`,
    description: descriptionParts.join(" "),
    actor_name: actorName,
    metadata: {
      source: incoming.source,
      differing_fields: diffs,
    },
  });
}
