import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { isGroqConfigured } from "@/lib/supabase/config";
import { runQualificationTurn } from "@/lib/ai-service";
import { recalculateAndSaveLeadScore } from "@/lib/lead-helpers";
import { parseBudgetText } from "@/lib/utils";
import type { Lead, Project } from "@/types/database";

const QualifySchema = z.object({
  leadId: z.string().uuid(),
  message: z.string().trim().min(1),
  language: z.enum(["en", "hinglish"]).optional(),
});

export async function POST(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  if (!isGroqConfigured()) {
    return NextResponse.json(
      { error: "GROQ_API_KEY is missing in .env.local." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const parsed = QualifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
    }

    const { leadId, message, language } = parsed.data;
    const { data: leadData } = await auth.supabase.from("leads").select("*").eq("id", leadId).single();
    if (!leadData) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    const lead = leadData as Lead;

    // Find or create agent qualification conversation
    let { data: conv } = await auth.supabase
      .from("conversations")
      .select("*")
      .eq("lead_id", leadId)
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (!conv) {
      const { data: newConv } = await auth.supabase
        .from("conversations")
        .insert({
          lead_id: leadId,
          channel: "agent_chat",
          language: language ?? lead.language_pref ?? "en",
          status: "active",
        })
        .select("*")
        .single();
      conv = newConv;
    }

    await auth.supabase.from("messages").insert({
      conversation_id: conv!.id,
      lead_id: leadId,
      role: "user",
      content: message,
    });

    const [{ data: historyData }, { data: projectsData }] = await Promise.all([
      auth.supabase
        .from("messages")
        .select("role, content")
        .eq("conversation_id", conv!.id)
        .order("created_at", { ascending: true }),
      auth.supabase.from("projects").select("*"),
    ]);

    const projects = (projectsData ?? []) as Project[];
    const history = (historyData ?? []).filter(
      (m): m is { role: "user" | "assistant"; content: string } =>
        m.role === "user" || m.role === "assistant"
    );

    const aiResult = await runQualificationTurn({
      history,
      knownLead: lead,
      projects,
      language: language ?? lead.language_pref,
    });

    await auth.supabase.from("messages").insert({
      conversation_id: conv!.id,
      lead_id: leadId,
      role: "assistant",
      content: aiResult.reply,
      extracted_data: aiResult.extracted,
    });

    const updates: Record<string, unknown> = {
      last_contacted_at: new Date().toISOString(),
    };
    if (!lead.first_response_at) updates.first_response_at = new Date().toISOString();
    if (language) updates.language_pref = language;
    if (aiResult.extracted.budget_text) {
      const b = parseBudgetText(aiResult.extracted.budget_text);
      if (b.min != null) updates.budget_min = b.min;
      if (b.max != null) updates.budget_max = b.max;
      if (b.display) updates.budget_display = b.display;
    }
    if (aiResult.extracted.preferred_location) updates.preferred_location = aiResult.extracted.preferred_location;
    if (aiResult.extracted.property_type) updates.property_type = aiResult.extracted.property_type;
    if (aiResult.extracted.purchase_timeline) updates.purchase_timeline = aiResult.extracted.purchase_timeline;
    if (aiResult.summary) updates.ai_summary = aiResult.summary;
    if (aiResult.is_complete && lead.stage === "New") updates.stage = "Qualified";

    await auth.supabase.from("leads").update(updates).eq("id", leadId);
    const updatedLead = await recalculateAndSaveLeadScore(auth.supabase, leadId);

    return NextResponse.json({
      reply: aiResult.reply,
      extracted: aiResult.extracted,
      isComplete: Boolean(aiResult.is_complete),
      lead: updatedLead,
    });
  } catch (err) {
    console.error("POST /api/ai/qualify error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "AI qualification failed" },
      { status: 500 }
    );
  }
}
