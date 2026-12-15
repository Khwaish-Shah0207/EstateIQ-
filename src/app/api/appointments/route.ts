import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { recalculateAndSaveLeadScore } from "@/lib/lead-helpers";

const CreateAppointmentSchema = z.object({
  lead_id: z.string().uuid(),
  project_id: z.string().uuid(),
  scheduled_at: z.string().refine((v) => !Number.isNaN(new Date(v).getTime()), "Invalid date/time"),
  duration_minutes: z.number().int().min(15).max(180).default(60),
  notes: z.string().trim().optional().or(z.literal("")),
  create_confirmation_draft: z.boolean().default(true),
});

export async function GET() {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const { data, error } = await auth.supabase
    .from("appointments")
    .select(
      "*, lead:leads(id, name, phone, email, score, score_tier), project:projects(id, name, location, city)"
    )
    .order("scheduled_at", { ascending: true });

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ appointments: data ?? [] });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = CreateAppointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const input = parsed.data;
  const startIso = new Date(input.scheduled_at).toISOString();

  // Check for double booking on the same project slot
  const { data: conflict } = await auth.supabase
    .from("appointments")
    .select("id, scheduled_at")
    .eq("project_id", input.project_id)
    .eq("scheduled_at", startIso)
    .in("status", ["scheduled", "rescheduled"])
    .maybeSingle();

  if (conflict) {
    return NextResponse.json(
      { error: "This project slot is already booked. Please choose another available time." },
      { status: 409 }
    );
  }

  const { data: appt, error } = await auth.supabase
    .from("appointments")
    .insert({
      lead_id: input.lead_id,
      project_id: input.project_id,
      scheduled_at: startIso,
      duration_minutes: input.duration_minutes,
      status: "scheduled",
      notes: input.notes || null,
      created_by: auth.user.id,
    })
    .select(
      "*, lead:leads(id, name, phone, email, score, score_tier), project:projects(id, name, location, city)"
    )
    .single();

  if (error || !appt) {
    const isUniqueViolation = error?.code === "23505";
    return NextResponse.json(
      {
        error: isUniqueViolation
          ? "Double booking prevented: slot already reserved."
          : error?.message ?? "Failed to schedule appointment.",
      },
      { status: isUniqueViolation ? 409 : 500 }
    );
  }

  // Move lead to Visit stage if currently New/Qualified
  const { data: lead } = await auth.supabase.from("leads").select("stage, name").eq("id", input.lead_id).single();
  if (lead && (lead.stage === "New" || lead.stage === "Qualified")) {
    await auth.supabase.from("leads").update({ stage: "Visit" }).eq("id", input.lead_id);
  }

  await recalculateAndSaveLeadScore(auth.supabase, input.lead_id);

  const formattedDate = new Date(startIso).toLocaleString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

  await auth.supabase.from("activities").insert({
    lead_id: input.lead_id,
    type: "visit_scheduled",
    title: `Site visit scheduled: ${appt.project?.name ?? "Project"}`,
    description: `${lead?.name ?? "Lead"} scheduled for ${formattedDate}.`,
    actor_name: auth.actorName,
  });

  // Optionally queue a confirmation message draft for human approval
  if (input.create_confirmation_draft) {
    await auth.supabase.from("follow_up_drafts").insert({
      lead_id: input.lead_id,
      type: "reminder",
      channel: "WhatsApp",
      body: `Hi ${lead?.name ?? "there"}, your site visit to ${appt.project?.name ?? "our project"} (${appt.project?.location ?? ""}) is confirmed for ${formattedDate}. Looking forward to hosting you — reply if you need the location pin!`,
      status: "pending",
      created_by: auth.user.id,
    });
  }

  return NextResponse.json({ appointment: appt }, { status: 201 });
}
