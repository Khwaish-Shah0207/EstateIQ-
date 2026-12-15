import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";
import { calculateLeadScore } from "@/lib/scoring";
import { parseBudgetText } from "@/lib/utils";
import { findMatchingLead, recordMatchedLeadInquiry } from "@/lib/lead-matching";
import type { Project } from "@/types/database";

const CreateLeadSchema = z.object({
  name: z.string().trim().min(2, "Lead name is required"),
  phone: z.string().trim().optional().or(z.literal("")),
  email: z.string().trim().email("Invalid email").optional().or(z.literal("")),
  source: z.enum(["Website", "Chat", "CSV Import", "Manual"]).default("Manual"),
  stage: z.enum(["New", "Qualified", "Visit", "Booked"]).default("New"),
  preferred_project_id: z.string().uuid().optional().or(z.literal("")),
  preferred_location: z.string().trim().optional().or(z.literal("")),
  property_type: z.string().trim().optional().or(z.literal("")),
  budget: z.string().trim().optional().or(z.literal("")),
  purchase_timeline: z.string().trim().optional().or(z.literal("")),
  language_pref: z.enum(["en", "hinglish"]).default("en"),
  notes: z.string().trim().optional().or(z.literal("")),
});

export async function GET(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const { searchParams } = req.nextUrl;
  const search = searchParams.get("search")?.trim() ?? "";
  const stage = searchParams.get("stage")?.trim() ?? "";
  const tier = searchParams.get("tier")?.trim() ?? "";
  const source = searchParams.get("source")?.trim() ?? "";

  let query = auth.supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (stage && stage !== "all") query = query.eq("stage", stage);
  if (tier && tier !== "all") query = query.eq("score_tier", tier);
  if (source && source !== "all") query = query.eq("source", source);
  if (search) {
    query = query.or(
      `name.ilike.%${search}%,email.ilike.%${search}%,phone.ilike.%${search}%,preferred_location.ilike.%${search}%`
    );
  }

  const { data, error } = await query;
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ leads: data ?? [] });
}

export async function POST(req: NextRequest) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const body = await req.json();
  const parsed = CreateLeadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid lead data" },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const { data: projectsData } = await auth.supabase.from("projects").select("*");
  const projects = (projectsData ?? []) as Project[];
  const parsedBudget = parseBudgetText(input.budget);

  // Check duplicate person before inserting (normalized phone + normalized name)
  const match = await findMatchingLead(auth.supabase, input.name, input.phone);
  if (match.matchedLead) {
    await recordMatchedLeadInquiry(
      auth.supabase,
      match.matchedLead,
      {
        name: input.name,
        phone: input.phone || null,
        email: input.email || null,
        source: input.source,
        preferred_location: input.preferred_location || null,
        property_type: input.property_type || null,
        budget_display: parsedBudget.display,
        purchase_timeline: input.purchase_timeline || null,
        notes: input.notes || null,
      },
      auth.actorName
    );
    return NextResponse.json({ lead: match.matchedLead, matchedExisting: true }, { status: 200 });
  }

  const scoreResult = calculateLeadScore(
    {
      budget_min: parsedBudget.min,
      budget_max: parsedBudget.max,
      budget_display: parsedBudget.display,
      purchase_timeline: input.purchase_timeline || null,
      preferred_location: input.preferred_location || null,
      property_type: input.property_type || null,
      phone: input.phone || null,
      email: input.email || null,
      stage: input.stage,
    },
    projects
  );

  const { data: lead, error } = await auth.supabase
    .from("leads")
    .insert({
      name: input.name,
      phone: input.phone || null,
      email: input.email || null,
      source: input.source,
      stage: input.stage,
      preferred_project_id: input.preferred_project_id || null,
      preferred_location: input.preferred_location || null,
      property_type: input.property_type || null,
      budget_min: parsedBudget.min,
      budget_max: parsedBudget.max,
      budget_display: parsedBudget.display,
      purchase_timeline: input.purchase_timeline || null,
      language_pref: input.language_pref,
      score: scoreResult.score,
      score_tier: scoreResult.tier,
      score_reasons: scoreResult.reasons,
      notes: input.notes || null,
      normalized_phone: match.normalizedPhone,
      assigned_to: auth.user.id,
      is_demo: auth.isDemo,
    })
    .select()
    .single();

  if (error || !lead) {
    return NextResponse.json({ error: error?.message ?? "Failed to create lead" }, { status: 500 });
  }

  await auth.supabase.from("activities").insert({
    lead_id: lead.id,
    type: "lead_created",
    title: `Lead created manually: ${lead.name}`,
    description: `Score: ${lead.score}/100 (${lead.score_tier})`,
    actor_name: auth.actorName,
    metadata: { is_demo: auth.isDemo, actor_id: auth.user.id },
  });

  return NextResponse.json({ lead }, { status: 201 });
}
