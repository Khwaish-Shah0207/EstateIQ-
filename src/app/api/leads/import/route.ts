import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { calculateLeadScore } from "@/lib/scoring";
import { parseBudgetText } from "@/lib/utils";
import type { Project } from "@/types/database";

const ImportRowSchema = z.object({
  name: z.string().trim().min(1),
  phone: z.string().trim().optional(),
  email: z.string().trim().optional(),
  preferred_location: z.string().trim().optional(),
  property_type: z.string().trim().optional(),
  budget: z.string().trim().optional(),
  purchase_timeline: z.string().trim().optional(),
  notes: z.string().trim().optional(),
});

const ImportPayloadSchema = z.object({
  rows: z.array(ImportRowSchema).min(1).max(200),
});

export async function POST(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = ImportPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "CSV payload must contain between 1 and 200 valid rows with at least a 'name' column." },
      { status: 400 }
    );
  }

  const { data: projectsData } = await auth.supabase.from("projects").select("*");
  const projects = (projectsData ?? []) as Project[];

  const leadsToInsert = parsed.data.rows.map((row) => {
    const b = parseBudgetText(row.budget);
    const scored = calculateLeadScore(
      {
        budget_min: b.min,
        budget_max: b.max,
        budget_display: b.display,
        purchase_timeline: row.purchase_timeline || null,
        preferred_location: row.preferred_location || null,
        property_type: row.property_type || null,
        phone: row.phone || null,
        email: row.email || null,
        stage: "New",
      },
      projects
    );

    return {
      name: row.name,
      phone: row.phone || null,
      email: row.email || null,
      source: "CSV Import" as const,
      stage: "New" as const,
      preferred_location: row.preferred_location || null,
      property_type: row.property_type || null,
      budget_min: b.min,
      budget_max: b.max,
      budget_display: b.display,
      purchase_timeline: row.purchase_timeline || null,
      score: scored.score,
      score_tier: scored.tier,
      score_reasons: scored.reasons,
      notes: row.notes || null,
      assigned_to: auth.user.id,
      is_demo: auth.isDemo,
    };
  });

  const { data: inserted, error } = await auth.supabase
    .from("leads")
    .insert(leadsToInsert)
    .select("id, name, score, score_tier");

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await auth.supabase.from("activities").insert({
    lead_id: null,
    type: "csv_import",
    title: `Imported ${inserted?.length ?? 0} leads via CSV`,
    description: `Bulk CSV upload processed by ${auth.actorName}.`,
    actor_name: auth.actorName,
    metadata: { is_demo: auth.isDemo, actor_id: auth.user.id },
  });

  return NextResponse.json({ importedCount: inserted?.length ?? 0, leads: inserted ?? [] }, { status: 201 });
}
