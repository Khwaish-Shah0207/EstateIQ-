import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { recalculateAndSaveLeadScore } from "@/lib/lead-helpers";
import { parseBudgetText } from "@/lib/utils";

const UpdateLeadSchema = z.object({
  name: z.string().trim().min(2).optional(),
  phone: z.string().trim().nullable().optional(),
  email: z.string().trim().email().nullable().optional().or(z.literal("")),
  stage: z.enum(["New", "Qualified", "Visit", "Booked"]).optional(),
  preferred_project_id: z.string().uuid().nullable().optional().or(z.literal("")),
  preferred_location: z.string().trim().nullable().optional(),
  property_type: z.string().trim().nullable().optional(),
  budget: z.string().trim().nullable().optional(),
  purchase_timeline: z.string().trim().nullable().optional(),
  language_pref: z.enum(["en", "hinglish"]).optional(),
  ai_summary: z.string().nullable().optional(),
  notes: z.string().nullable().optional(),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const [{ data: lead, error }, { data: projects }, { data: messages }, { data: appointments }, { data: drafts }, { data: callSummaries }, { data: activities }] =
    await Promise.all([
      auth.supabase.from("leads").select("*").eq("id", id).single(),
      auth.supabase.from("projects").select("*").order("name"),
      auth.supabase.from("messages").select("*").eq("lead_id", id).order("created_at", { ascending: true }),
      auth.supabase
        .from("appointments")
        .select("*, project:projects(id, name, location, city)")
        .eq("lead_id", id)
        .order("scheduled_at", { ascending: true }),
      auth.supabase.from("follow_up_drafts").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
      auth.supabase.from("call_summaries").select("*").eq("lead_id", id).order("created_at", { ascending: false }),
      auth.supabase.from("activities").select("*").eq("lead_id", id).order("created_at", { ascending: false }).limit(50),
    ]);

  if (error || !lead) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  return NextResponse.json({
    lead,
    projects: projects ?? [],
    messages: messages ?? [],
    appointments: appointments ?? [],
    drafts: drafts ?? [],
    callSummaries: callSummaries ?? [],
    activities: activities ?? [],
  });
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const body = await req.json();
  const parsed = UpdateLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid update payload" },
      { status: 400 }
    );
  }

  const { data: existing } = await auth.supabase
    .from("leads")
    .select("*")
    .eq("id", id)
    .single();

  if (!existing) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  const input = parsed.data;
  const updates: Record<string, unknown> = {};

  if (input.name !== undefined) updates.name = input.name;
  if (input.phone !== undefined) updates.phone = input.phone || null;
  if (input.email !== undefined) updates.email = input.email || null;
  if (input.stage !== undefined) updates.stage = input.stage;
  if (input.preferred_project_id !== undefined) {
    updates.preferred_project_id = input.preferred_project_id || null;
  }
  if (input.preferred_location !== undefined) updates.preferred_location = input.preferred_location || null;
  if (input.property_type !== undefined) updates.property_type = input.property_type || null;
  if (input.purchase_timeline !== undefined) updates.purchase_timeline = input.purchase_timeline || null;
  if (input.language_pref !== undefined) updates.language_pref = input.language_pref;
  if (input.ai_summary !== undefined) updates.ai_summary = input.ai_summary || null;
  if (input.notes !== undefined) updates.notes = input.notes || null;

  if (input.budget !== undefined) {
    const b = parseBudgetText(input.budget);
    updates.budget_min = b.min;
    updates.budget_max = b.max;
    updates.budget_display = b.display;
  }

  if (!existing.first_response_at) {
    updates.first_response_at = new Date().toISOString();
  }
  updates.last_contacted_at = new Date().toISOString();

  const { error: updateErr } = await auth.supabase.from("leads").update(updates).eq("id", id);
  if (updateErr) {
    return NextResponse.json({ error: updateErr.message }, { status: 500 });
  }

  // Always recalculate deterministic score after relevant changes
  const updatedLead = await recalculateAndSaveLeadScore(auth.supabase, id);

  if (input.stage && input.stage !== existing.stage) {
    await auth.supabase.from("activities").insert({
      lead_id: id,
      type: "stage_changed",
      title: `Stage moved: ${existing.stage} → ${input.stage}`,
      description: `${existing.name} updated in pipeline.`,
      actor_name: auth.actorName,
      metadata: { from: existing.stage, to: input.stage },
    });
  } else {
    await auth.supabase.from("activities").insert({
      lead_id: id,
      type: "lead_updated",
      title: "Lead profile updated",
      description: updatedLead ? `Updated score: ${updatedLead.score}/100 (${updatedLead.score_tier})` : null,
      actor_name: auth.actorName,
    });
  }

  return NextResponse.json({ lead: updatedLead });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const { error } = await auth.supabase.from("leads").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ deleted: true });
}
