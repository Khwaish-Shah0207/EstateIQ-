import { NextRequest, NextResponse } from "next/server";
import { requireAuthenticatedUser } from "@/lib/auth";
import { generateAppointmentICS } from "@/lib/ics";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const { data: appt, error } = await auth.supabase
    .from("appointments")
    .select("*, lead:leads(name), project:projects(name, location, city)")
    .eq("id", id)
    .single();

  if (error || !appt) {
    return NextResponse.json({ error: "Appointment not found" }, { status: 404 });
  }

  const ics = generateAppointmentICS({
    id: appt.id,
    leadName: appt.lead?.name ?? "Buyer",
    projectName: appt.project?.name ?? "Property Site Visit",
    location: `${appt.project?.location ?? ""}, ${appt.project?.city ?? ""}`.replace(/^,\s*|,\s*$/g, ""),
    startIso: appt.scheduled_at,
    durationMinutes: appt.duration_minutes ?? 60,
    notes: appt.notes,
  });

  return new NextResponse(ics, {
    status: 200,
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="estateiq-visit-${appt.id.slice(0, 8)}.ics"`,
    },
  });
}
