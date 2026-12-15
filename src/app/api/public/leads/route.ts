import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/config";
import { calculateLeadScore } from "@/lib/scoring";
import { parseBudgetText } from "@/lib/utils";
import { findDemoUserId } from "@/lib/demo-seed";
import { findMatchingLead, recordMatchedLeadInquiry } from "@/lib/lead-matching";
import type { Project } from "@/types/database";

const PublicLeadSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  phone: z.string().trim().min(7, "Valid phone number is required"),
  email: z.string().trim().email("Valid email is required").optional().or(z.literal("")),
  preferred_project_id: z.string().uuid().optional().or(z.literal("")),
  preferred_location: z.string().trim().optional().or(z.literal("")),
  property_type: z.string().trim().optional().or(z.literal("")),
  budget: z.string().trim().optional().or(z.literal("")),
  purchase_timeline: z.string().trim().optional().or(z.literal("")),
  language_pref: z.enum(["en", "hinglish"]).optional(),
  notes: z.string().trim().optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  try {
    if (!isServiceRoleConfigured()) {
      return NextResponse.json(
        { error: "Database environment variables are not configured yet." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = PublicLeadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid form input" },
        { status: 400 }
      );
    }

    const input = parsed.data;
    const supabase = createAdminClient();

    const { data: projectsData } = await supabase.from("projects").select("*");
    const projects = (projectsData ?? []) as Project[];
    const demoUserId = await findDemoUserId(supabase);

    const parsedBudget = parseBudgetText(input.budget);

    // Duplicate person detection: match BOTH normalized phone AND normalized name
    const match = await findMatchingLead(supabase, input.name, input.phone);
    if (match.matchedLead) {
      await recordMatchedLeadInquiry(
        supabase,
        match.matchedLead,
        {
          name: input.name,
          phone: input.phone,
          email: input.email || null,
          source: "Website",
          preferred_location: input.preferred_location || null,
          property_type: input.property_type || null,
          budget_display: parsedBudget.display,
          purchase_timeline: input.purchase_timeline || null,
          notes: input.notes || null,
        },
        "Public Capture Form"
      );

      return NextResponse.json(
        {
          id: match.matchedLead.id,
          matchedExisting: true,
          score: match.matchedLead.score,
          score_tier: match.matchedLead.score_tier,
          message: "Thank you! We linked your new inquiry to your existing profile.",
        },
        { status: 200 }
      );
    }

    const scoreResult = calculateLeadScore(
      {
        budget_min: parsedBudget.min,
        budget_max: parsedBudget.max,
        budget_display: parsedBudget.display,
        purchase_timeline: input.purchase_timeline || null,
        preferred_location: input.preferred_location || null,
        property_type: input.property_type || null,
        phone: input.phone,
        email: input.email || null,
        stage: "New",
      },
      projects
    );

    const { data: lead, error } = await supabase
      .from("leads")
      .insert({
        name: input.name,
        phone: input.phone,
        email: input.email || null,
        source: "Website",
        stage: "New",
        preferred_project_id: input.preferred_project_id || null,
        preferred_location: input.preferred_location || null,
        property_type: input.property_type || null,
        budget_min: parsedBudget.min,
        budget_max: parsedBudget.max,
        budget_display: parsedBudget.display,
        purchase_timeline: input.purchase_timeline || null,
        language_pref: input.language_pref ?? "en",
        score: scoreResult.score,
        score_tier: scoreResult.tier,
        score_reasons: scoreResult.reasons,
        notes: input.notes || null,
        normalized_phone: match.normalizedPhone,
        assigned_to: demoUserId,
        is_demo: false,
      })
      .select()
      .single();

    if (error?.code === "23505") {
      // Concurrent submission race: re-fetch matched lead and link inquiry
      const retry = await findMatchingLead(supabase, input.name, input.phone);
      if (retry.matchedLead) {
        await recordMatchedLeadInquiry(
          supabase,
          retry.matchedLead,
          {
            name: input.name,
            phone: input.phone,
            email: input.email || null,
            source: "Website",
            preferred_location: input.preferred_location || null,
            property_type: input.property_type || null,
            budget_display: parsedBudget.display,
            purchase_timeline: input.purchase_timeline || null,
            notes: input.notes || null,
          },
          "Public Capture Form"
        );
        return NextResponse.json(
          {
            id: retry.matchedLead.id,
            matchedExisting: true,
            score: retry.matchedLead.score,
            score_tier: retry.matchedLead.score_tier,
            message: "Thank you! Your inquiry has been linked to your existing profile.",
          },
          { status: 200 }
        );
      }
    }

    if (error || !lead) {
      console.error("Public lead insert error:", error);
      return NextResponse.json({ error: "Failed to submit inquiry." }, { status: 500 });
    }

    // If same phone exists with a DIFFERENT name, flag for agent review without merging
    if (match.samePhoneDifferentNameLead) {
      await supabase.from("activities").insert({
        lead_id: lead.id,
        type: "possible_duplicate_phone",
        title: "Same phone number with different name — review needed",
        description: `Phone ${match.normalizedPhone} is also used by "${match.samePhoneDifferentNameLead.name}". Kept separate for agent review.`,
        actor_name: "System",
        metadata: { related_lead_id: match.samePhoneDifferentNameLead.id },
      });
    }

    // Log dashboard notification activity
    await supabase.from("activities").insert({
      lead_id: lead.id,
      type: "lead_created",
      title: `New Website lead: ${lead.name}`,
      description: `Scored ${lead.score}/100 (${lead.score_tier})${lead.budget_display ? ` · Budget: ${lead.budget_display}` : ""}`,
      actor_name: "Public Capture Form",
      metadata: { source: "Website", tier: lead.score_tier },
    });

    // Queue a welcome follow-up draft for human approval (never auto-sent!)
    const projectName = projects.find((p) => p.id === lead.preferred_project_id)?.name;
    const welcomeBody =
      lead.language_pref === "hinglish"
        ? `Hi ${lead.name}, EstateIQ mein aapka swagat hai!${projectName ? ` ${projectName}` : " Hamare projects"} ke baare mein aapki enquiry mil gayi hai. Kab baat karna convenient rahega?`
        : `Hi ${lead.name}, thank you for inquiring with EstateIQ!${projectName ? ` I'd love to share floor plans and availability for ${projectName}.` : " I'd love to understand your preferences and share our best matching options."} What time works best for a quick call?`;

    await supabase.from("follow_up_drafts").insert({
      lead_id: lead.id,
      type: "welcome",
      channel: "WhatsApp",
      body: welcomeBody,
      status: "pending",
    });

    return NextResponse.json(
      {
        id: lead.id,
        score: lead.score,
        score_tier: lead.score_tier,
        message: "Thank you! Our property advisor will reach out shortly.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/public/leads error:", err);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
