import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";

const PatchSummarySchema = z.object({
  summary: z.string().trim().min(1).optional(),
  requirements: z.string().nullable().optional(),
  suggested_actions: z.array(z.string()).optional(),
  approve_tasks: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const body = await req.json();
  const parsed = PatchSummarySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};
  if (parsed.data.summary !== undefined) updates.summary = parsed.data.summary;
  if (parsed.data.requirements !== undefined) updates.requirements = parsed.data.requirements;
  if (parsed.data.suggested_actions !== undefined) updates.suggested_actions = parsed.data.suggested_actions;

  const { data: updated, error } = await auth.supabase
    .from("call_summaries")
    .update(updates)
    .eq("id", id)
    .select()
    .single();

  if (error || !updated) {
    return NextResponse.json({ error: error?.message ?? "Summary not found" }, { status: 404 });
  }

  if (parsed.data.approve_tasks && Array.isArray(updated.suggested_actions)) {
    await auth.supabase.from("activities").insert({
      lead_id: updated.lead_id,
      type: "tasks_approved",
      title: `Approved ${updated.suggested_actions.length} call follow-up task(s)`,
      description: updated.suggested_actions.join(" • "),
      actor_name: auth.actorName,
    });
  }

  return NextResponse.json({ callSummary: updated });
}
