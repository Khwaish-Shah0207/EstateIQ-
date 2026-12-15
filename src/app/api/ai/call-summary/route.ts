import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { isGroqConfigured } from "@/lib/supabase/config";
import { summarizeCallTranscript, transcribeCallAudio } from "@/lib/ai-service";
import { recalculateAndSaveLeadScore } from "@/lib/lead-helpers";
import { parseBudgetText } from "@/lib/utils";
import type { Lead, Project } from "@/types/database";

const CallSummaryRequestSchema = z.object({
  leadId: z.string().uuid(),
  transcript: z.string().trim().min(20, "Please provide at least 20 characters of call transcript."),
});

export async function POST(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  if (!isGroqConfigured()) {
    return NextResponse.json(
      { error: "AI service key is not configured on the server." },
      { status: 503 }
    );
  }

  try {
    let leadId = "";
    let transcript = "";
    const contentType = req.headers.get("content-type") ?? "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const rawLeadId = formData.get("leadId");
      const audioFile = formData.get("audio");

      if (typeof rawLeadId !== "string" || !z.string().uuid().safeParse(rawLeadId).success) {
        return NextResponse.json({ error: "Valid leadId is required." }, { status: 400 });
      }
      if (!(audioFile instanceof File) || audioFile.size === 0) {
        return NextResponse.json({ error: "Please upload an audio recording file." }, { status: 400 });
      }
      if (audioFile.size > 25 * 1024 * 1024) {
        return NextResponse.json({ error: "Audio file must be 25 MB or smaller." }, { status: 400 });
      }

      leadId = rawLeadId;
      transcript = await transcribeCallAudio(audioFile);
    } else {
      const body = await req.json();
      const parsed = CallSummaryRequestSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
      }
      leadId = parsed.data.leadId;
      transcript = parsed.data.transcript;
    }

    const [{ data: leadData }, { data: projectsData }] = await Promise.all([
      auth.supabase.from("leads").select("*").eq("id", leadId).single(),
      auth.supabase.from("projects").select("*"),
    ]);

    if (!leadData) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    const lead = leadData as Lead;
    const projects = (projectsData ?? []) as Project[];

    const aiSummary = await summarizeCallTranscript({
      leadName: lead.name,
      transcript,
      projects,
    });

    const { data: saved, error } = await auth.supabase
      .from("call_summaries")
      .insert({
        lead_id: leadId,
        transcript,
        summary: aiSummary.summary,
        requirements: aiSummary.requirements ?? null,
        budget_mentioned: aiSummary.budget_mentioned ?? null,
        location_mentioned: aiSummary.location_mentioned ?? null,
        timeline_mentioned: aiSummary.timeline_mentioned ?? null,
        concerns: aiSummary.concerns,
        key_points: aiSummary.key_points,
        suggested_actions: aiSummary.suggested_actions,
        recommended_followup: aiSummary.recommended_followup ?? null,
        created_by: auth.user.id,
      })
      .select()
      .single();

    if (error || !saved) {
      return NextResponse.json(
        { error: error?.message ?? "Failed to save call summary" },
        { status: 500 }
      );
    }

    // Fill missing structured fields on the lead if discovered in the call
    const leadUpdates: Record<string, unknown> = {
      last_contacted_at: new Date().toISOString(),
    };
    if (!lead.first_response_at) leadUpdates.first_response_at = new Date().toISOString();
    if (!lead.budget_display && aiSummary.budget_mentioned) {
      const b = parseBudgetText(aiSummary.budget_mentioned);
      if (b.min != null) leadUpdates.budget_min = b.min;
      if (b.max != null) leadUpdates.budget_max = b.max;
      if (b.display) leadUpdates.budget_display = b.display;
    }
    if (!lead.preferred_location && aiSummary.location_mentioned) {
      leadUpdates.preferred_location = aiSummary.location_mentioned;
    }
    if (!lead.purchase_timeline && aiSummary.timeline_mentioned) {
      leadUpdates.purchase_timeline = aiSummary.timeline_mentioned;
    }
    if (!lead.ai_summary) {
      leadUpdates.ai_summary = aiSummary.summary;
    }

    await auth.supabase.from("leads").update(leadUpdates).eq("id", leadId);
    const updatedLead = await recalculateAndSaveLeadScore(auth.supabase, leadId);

    await auth.supabase.from("activities").insert({
      lead_id: leadId,
      type: "call_summary",
      title: "AI Call Summary generated",
      description: aiSummary.summary,
      actor_name: auth.actorName,
      metadata: { callSummaryId: saved.id },
    });

    return NextResponse.json({ callSummary: saved, lead: updatedLead }, { status: 201 });
  } catch (err) {
    console.error("POST /api/ai/call-summary error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to summarize call recording" },
      { status: 500 }
    );
  }
}
