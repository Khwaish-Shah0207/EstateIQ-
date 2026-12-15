import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { isGroqConfigured } from "@/lib/supabase/config";
import { runAgentAssistantTurn } from "@/lib/ai-service";
import type { Project } from "@/types/database";

const AssistantRequestSchema = z.object({
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1),
      })
    )
    .min(1)
    .max(20),
  pageContext: z
    .object({
      page: z.string().max(60).optional(),
      leadId: z.string().uuid().optional(),
    })
    .optional(),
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
    const body = await req.json();
    const parsed = AssistantRequestSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
    }

    // Validate focused leadId server-side via RLS (returns null if unauthorized/not found)
    const focusedLeadPromise = parsed.data.pageContext?.leadId
      ? auth.supabase
          .from("leads")
          .select(
            "id, name, stage, score, score_tier, phone, email, budget_display, preferred_location, property_type, purchase_timeline, ai_summary, score_reasons"
          )
          .eq("id", parsed.data.pageContext.leadId)
          .maybeSingle()
      : Promise.resolve({ data: null });

    // Strictly uses auth.supabase (RLS-enforced) — never uses adminClient
    const [
      { data: leadsData },
      { data: apptsData },
      { count: pendingDraftsCount },
      { data: projectsData },
      { data: focusedLead },
    ] = await Promise.all([
        auth.supabase
          .from("leads")
          .select(
            "id, name, stage, score, score_tier, budget_display, preferred_location, property_type, purchase_timeline, last_contacted_at, updated_at, ai_summary, score_reasons"
          )
          .order("score", { ascending: false })
          .limit(45),
        auth.supabase
          .from("appointments")
          .select("id, scheduled_at, status, lead:leads(name), project:projects(name)")
          .in("status", ["scheduled", "rescheduled"])
          .order("scheduled_at", { ascending: true })
          .limit(15),
        auth.supabase
          .from("follow_up_drafts")
          .select("id", { count: "exact", head: true })
          .eq("status", "pending"),
        auth.supabase.from("projects").select("*").order("name"),
        focusedLeadPromise,
      ]);

    const formattedAppts = (apptsData ?? []).map((a) => ({
      id: a.id,
      lead_name: (a.lead as unknown as { name?: string } | null)?.name ?? "Buyer",
      project_name: (a.project as unknown as { name?: string } | null)?.name ?? "Project",
      scheduled_at: a.scheduled_at,
      status: a.status,
    }));

    const result = await runAgentAssistantTurn({
      agentName: auth.actorName,
      history: parsed.data.history,
      pageContext: {
        page: parsed.data.pageContext?.page,
        focusedLead: focusedLead ?? null,
      },
      crmContext: {
        leads: leadsData ?? [],
        appointments: formattedAppts,
        pendingDraftsCount: pendingDraftsCount ?? 0,
        projects: (projectsData ?? []) as Project[],
      },
    });

    return NextResponse.json(result);
  } catch (err) {
    console.error("POST /api/ai/assistant error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Assistant request failed." },
      { status: 500 }
    );
  }
}
