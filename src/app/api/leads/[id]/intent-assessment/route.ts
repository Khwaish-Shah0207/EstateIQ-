import { NextRequest, NextResponse } from "next/server";
import { requireAuthenticatedUser } from "@/lib/auth";
import { isGroqConfigured } from "@/lib/supabase/config";
import { assessBuyerIntent } from "@/lib/buyer-intent";
import { calculateEngagementInsights } from "@/lib/engagement-insights";
import type { ChatMessage, Lead, Project } from "@/types/database";

/**
 * Generates and persists an AI Buyer Intent Assessment for a lead using
 * chronological conversation history, without altering deterministic lead scoring.
 */
export async function POST(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  if (!isGroqConfigured()) {
    return NextResponse.json(
      { error: "AI service key is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    const [{ data: leadData, error: leadErr }, { data: messagesData }, { data: projectsData }] =
      await Promise.all([
        auth.supabase.from("leads").select("*").eq("id", id).single(),
        auth.supabase
          .from("messages")
          .select("id, role, sender_type, content, created_at")
          .eq("lead_id", id)
          .order("created_at", { ascending: true }),
        auth.supabase.from("projects").select("*").order("name"),
      ]);

    if (leadErr || !leadData) {
      return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    }

    const lead = leadData as Lead;
    const messages = (messagesData ?? []) as ChatMessage[];
    const projects = (projectsData ?? []) as Project[];

    const assessment = await assessBuyerIntent({ lead, messages, projects });
    const engagementInsights = calculateEngagementInsights(messages);
    const assessedAt = new Date().toISOString();

    // Persist in existing activities table (backward-compatible, respects RLS, no migration needed)
    await auth.supabase.from("activities").insert({
      lead_id: id,
      type: "buyer_intent_assessment",
      title: `AI Buyer Intent: ${assessment.intent_level.toUpperCase()} (${assessment.confidence}% confidence)`,
      description: assessment.assessment_summary,
      actor_name: auth.actorName,
      metadata: {
        assessment,
        assessed_at: assessedAt,
        message_count: messages.length,
      },
    });

    return NextResponse.json({
      assessment,
      assessedAt,
      engagementInsights,
    });
  } catch (err) {
    console.error("POST /api/leads/[id]/intent-assessment error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to assess buyer intent." },
      { status: 500 }
    );
  }
}
