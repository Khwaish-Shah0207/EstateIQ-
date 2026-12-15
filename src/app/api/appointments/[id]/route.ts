import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";

const UpdateAppointmentSchema = z.object({
  status: z.enum(["scheduled", "completed", "cancelled", "rescheduled"]).optional(),
  scheduled_at: z.string().optional(),
  notes: z.string().nullable().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const body = await req.json();
  const parsed = UpdateAppointmentSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { data: existing } = await auth.supabase
    .from("appointments")
    .select("*, project:projects(name)")
    .eq("id", id)
    .single();

  if (!existing) return NextResponse.json({ error: "Appointment not found" }, { status: 404 });

  const updates: Record<string, unknown> = {};
  if (parsed.data.status) updates.status = parsed.data.status;
  if (parsed.data.notes !== undefined) updates.notes = parsed.data.notes;
  if (parsed.data.scheduled_at) {
    const newIso = new Date(parsed.data.scheduled_at).toISOString();
    const { data: conflict } = await auth.supabase
      .from("appointments")
      .select("id")
      .eq("project_id", existing.project_id)
      .eq("scheduled_at", newIso)
      .in("status", ["scheduled", "rescheduled"])
      .neq("id", id)
      .maybeSingle();

    if (conflict) {
      return NextResponse.json(
        { error: "Selected slot is already booked for this project." },
        { status: 409 }
      );
    }
    updates.scheduled_at = newIso;
    if (!parsed.data.status) updates.status = "rescheduled";
  }

  const { data: updated, error } = await auth.supabase
    .from("appointments")
    .update(updates)
    .eq("id", id)
    .select(
      "*, lead:leads(id, name, phone, email, score, score_tier), project:projects(id, name, location, city)"
    )
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await auth.supabase.from("activities").insert({
    lead_id: existing.lead_id,
    type: "visit_updated",
    title: `Site visit ${updated.status}: ${existing.project?.name ?? "Project"}`,
    description: updated.scheduled_at
      ? `Slot: ${new Date(updated.scheduled_at).toLocaleString("en-IN")}`
      : null,
    actor_name: auth.actorName,
  });

  return NextResponse.json({ appointment: updated });
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const { error } = await auth.supabase.from("appointments").delete().eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ deleted: true });
}
