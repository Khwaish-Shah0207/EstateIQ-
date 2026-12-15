import { NextRequest, NextResponse } from "next/server";
import { requireAuthenticatedUser } from "@/lib/auth";
import { ProposedAgentActionSchema } from "@/lib/ai-service";
import { recalculateAndSaveLeadScore } from "@/lib/lead-helpers";

/**
 * Executes a confirmed CRM action proposed by the Internal Agent Assistant.
 * Strictly enforces RLS via auth.supabase and logs every completed action to `activities`.
 */
export async function POST(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = ProposedAgentActionSchema.safeParse(body.action);
  if (!parsed.success || !parsed.data) {
    return NextResponse.json({ error: "Invalid action payload." }, { status: 400 });
  }

  const action = parsed.data;

  // Verify the lead is accessible under RLS
  const { data: lead } = await auth.supabase
    .from("leads")
    .select("id, name, stage")
    .eq("id", action.leadId)
    .maybeSingle();

  if (!lead) {
    return NextResponse.json(
      { error: "Lead not found or not accessible under your permissions." },
      { status: 404 }
    );
  }

  if (action.type === "update_stage" && action.stage) {
    const { error } = await auth.supabase
      .from("leads")
      .update({ stage: action.stage, last_contacted_at: new Date().toISOString() })
      .eq("id", action.leadId);

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    await recalculateAndSaveLeadScore(auth.supabase, action.leadId);
    await auth.supabase.from("activities").insert({
      lead_id: action.leadId,
      type: "stage_changed",
      title: `Stage moved: ${lead.stage} → ${action.stage}`,
      description: `Confirmed by ${auth.actorName} via AI Assistant.`,
      actor_name: auth.actorName,
    });

    return NextResponse.json({ message: `Updated ${lead.name} to ${action.stage} stage.` });
  }

  if (action.type === "create_draft" && action.draftBody) {
    const { error } = await auth.supabase.from("follow_up_drafts").insert({
      lead_id: action.leadId,
      type: action.draftType ?? "post_qualification",
      channel: action.channel ?? "WhatsApp",
      body: action.draftBody,
      status: "pending",
      created_by: auth.user.id,
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    await auth.supabase.from("activities").insert({
      lead_id: action.leadId,
      type: "draft_created",
      title: `Follow-up draft queued via AI Assistant`,
      description: `${action.channel ?? "WhatsApp"} draft awaiting human approval.`,
      actor_name: auth.actorName,
    });

    return NextResponse.json({
      message: `Created follow-up draft for ${lead.name} in the Follow-up Drafts approval queue.`,
    });
  }

  if (action.type === "schedule_visit" && action.projectId && action.scheduledAtIso) {
    const startIso = new Date(action.scheduledAtIso).toISOString();
    const { data: conflict } = await auth.supabase
      .from("appointments")
      .select("id")
      .eq("project_id", action.projectId)
      .eq("scheduled_at", startIso)
      .in("status", ["scheduled", "rescheduled"])
      .maybeSingle();

    if (conflict) {
      return NextResponse.json(
        { error: "Selected slot is already booked for this project." },
        { status: 409 }
      );
    }

    const { error } = await auth.supabase.from("appointments").insert({
      lead_id: action.leadId,
      project_id: action.projectId,
      scheduled_at: startIso,
      duration_minutes: 60,
      status: "scheduled",
      created_by: auth.user.id,
    });

    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    await auth.supabase.from("activities").insert({
      lead_id: action.leadId,
      type: "visit_scheduled",
      title: `Site visit scheduled via AI Assistant`,
      description: `Scheduled for ${new Date(startIso).toLocaleString("en-IN")}.`,
      actor_name: auth.actorName,
    });

    return NextResponse.json({ message: `Scheduled site visit for ${lead.name}.` });
  }

  return NextResponse.json({ error: "Missing required fields for this action." }, { status: 400 });
}
