import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { isGroqConfigured } from "@/lib/supabase/config";
import { generateFollowUpDraft } from "@/lib/ai-service";
import { matchProjectsForLead } from "@/lib/matching";
import type { Lead, Project } from "@/types/database";

const GenerateDraftSchema = z.object({
  leadId: z.string().uuid(),
  type: z.enum(["welcome", "post_qualification", "post_visit", "reminder"]),
  channel: z.enum(["WhatsApp", "Email", "EstateIQ Chat"]).default("WhatsApp"),
});

export async function POST(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  if (!isGroqConfigured()) {
    return NextResponse.json(
      { error: "GROQ_API_KEY is not configured in .env.local." },
      { status: 503 }
    );
  }

  try {
    const body = await req.json();
    const parsed = GenerateDraftSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
    }

    const { leadId, type, channel } = parsed.data;

    const [{ data: leadData }, { data: projectsData }, { data: messagesData }] = await Promise.all([
      auth.supabase.from("leads").select("*").eq("id", leadId).single(),
      auth.supabase.from("projects").select("*"),
      auth.supabase
        .from("messages")
        .select("role, content")
        .eq("lead_id", leadId)
        .order("created_at", { ascending: false })
        .limit(8),
    ]);

    if (!leadData) return NextResponse.json({ error: "Lead not found" }, { status: 404 });
    const lead = leadData as Lead;
    const projects = (projectsData ?? []) as Project[];
    const matched = matchProjectsForLead(lead, projects).map((m) => m.project);

    const recentConversation = (messagesData ?? [])
      .reverse()
      .map((m) => `${m.role === "user" ? "Buyer" : "Assistant"}: ${m.content}`)
      .join("\n");

    const draftContent = await generateFollowUpDraft({
      lead,
      type,
      channel,
      matchedProjects: matched,
      recentConversation,
    });

    const { data: draft, error } = await auth.supabase
      .from("follow_up_drafts")
      .insert({
        lead_id: leadId,
        type,
        channel,
        subject: draftContent.subject,
        body: draftContent.body,
        status: "pending",
        created_by: auth.user.id,
      })
      .select()
      .single();

    if (error || !draft) {
      return NextResponse.json({ error: error?.message ?? "Failed to save draft" }, { status: 500 });
    }

    await auth.supabase.from("activities").insert({
      lead_id: leadId,
      type: "draft_created",
      title: `AI follow-up draft created (${type.replace("_", " ")})`,
      description: `Queued for human approval via ${channel}.`,
      actor_name: "EstateIQ AI",
    });

    return NextResponse.json({ draft }, { status: 201 });
  } catch (err) {
    console.error("POST /api/ai/follow-up error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to generate follow-up draft" },
      { status: 500 }
    );
  }
}
