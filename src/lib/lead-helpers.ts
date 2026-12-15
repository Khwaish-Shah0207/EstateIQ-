import type { SupabaseClient } from "@supabase/supabase-js";
import { calculateLeadScore } from "./scoring";
import type { Lead, Project } from "@/types/database";

/**
 * Recalculates a lead's deterministic score using current projects and engagement signals,
 * and persists score, score_tier, and score_reasons back to Supabase.
 */
export async function recalculateAndSaveLeadScore(
  supabase: SupabaseClient,
  leadId: string
): Promise<Lead | null> {
  const [{ data: lead }, { data: projects }, { count: msgCount }, { count: apptCount }, { count: callCount }] =
    await Promise.all([
      supabase.from("leads").select("*").eq("id", leadId).single(),
      supabase.from("projects").select("*"),
      supabase
        .from("messages")
        .select("id", { count: "exact", head: true })
        .eq("lead_id", leadId),
      supabase
        .from("appointments")
        .select("id", { count: "exact", head: true })
        .eq("lead_id", leadId)
        .in("status", ["scheduled", "rescheduled", "completed"]),
      supabase
        .from("call_summaries")
        .select("id", { count: "exact", head: true })
        .eq("lead_id", leadId),
    ]);

  if (!lead) return null;

  const result = calculateLeadScore(
    {
      ...lead,
      messageCount: msgCount ?? 0,
      hasAppointment: (apptCount ?? 0) > 0,
      hasCallSummary: (callCount ?? 0) > 0,
    },
    (projects ?? []) as Project[]
  );

  const { data: updated } = await supabase
    .from("leads")
    .update({
      score: result.score,
      score_tier: result.tier,
      score_reasons: result.reasons,
    })
    .eq("id", leadId)
    .select("*")
    .single();

  return (updated as Lead) ?? null;
}
