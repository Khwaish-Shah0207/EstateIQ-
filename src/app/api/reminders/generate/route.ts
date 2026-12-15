import { NextResponse } from "next/server";
import { requireAuthenticatedUser } from "@/lib/auth";

/**
 * Bonus feature: Generates 24-hour reminder drafts for site visits scheduled tomorrow.
 * Never auto-sends — queues them as "pending" in the Follow-up Drafts approval queue.
 */
export async function POST() {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const now = new Date();
  const startTomorrow = new Date(now);
  startTomorrow.setDate(startTomorrow.getDate() + 1);
  startTomorrow.setHours(0, 0, 0, 0);

  const endTomorrow = new Date(startTomorrow);
  endTomorrow.setHours(23, 59, 59, 999);

  const { data: appts, error } = await auth.supabase
    .from("appointments")
    .select("*, lead:leads(id, name), project:projects(name, location)")
    .in("status", ["scheduled", "rescheduled"])
    .gte("scheduled_at", startTomorrow.toISOString())
    .lte("scheduled_at", endTomorrow.toISOString());

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  let createdCount = 0;
  for (const appt of appts ?? []) {
    // Avoid creating duplicate reminder drafts for the same lead on the same day
    const { data: existingDraft } = await auth.supabase
      .from("follow_up_drafts")
      .select("id")
      .eq("lead_id", appt.lead_id)
      .eq("type", "reminder")
      .eq("status", "pending")
      .maybeSingle();

    if (existingDraft) continue;

    const visitTime = new Date(appt.scheduled_at).toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
    });

    await auth.supabase.from("follow_up_drafts").insert({
      lead_id: appt.lead_id,
      type: "reminder",
      channel: "WhatsApp",
      body: `Hi ${appt.lead?.name ?? "there"}, just a friendly reminder about your site visit tomorrow at ${visitTime} at ${appt.project?.name ?? "our project"} (${appt.project?.location ?? ""}). Let us know if you need the location pin!`,
      status: "pending",
      created_by: auth.user.id,
    });
    createdCount += 1;
  }

  return NextResponse.json({ createdCount });
}
