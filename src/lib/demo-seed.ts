import type { SupabaseClient } from "@supabase/supabase-js";
import { calculateLeadScore } from "./scoring";
import { LEAD_SPECS, SAMPLE_PROJECTS } from "./demo-seed-data";
import { DEMO_EMAIL } from "./auth";
import { formatCurrencyText } from "./utils";
import type { Project } from "@/types/database";

/** Finds the demo@estateiq.app user ID if it exists. */
export async function findDemoUserId(adminClient: SupabaseClient): Promise<string | null> {
  const { data } = await adminClient.auth.admin.listUsers();
  const user = data?.users.find((u) => u.email?.toLowerCase() === DEMO_EMAIL);
  return user?.id ?? null;
}

/**
 * Seeds (or safely resets) ONLY the shared demo workspace.
 * - Upserts the 3 sample projects without deleting existing projects.
 * - When `reset: true`, deletes ONLY leads where `is_demo = true` (cascading to
 *   their child conversations, messages, appointments, drafts, call summaries,
 *   and activities) plus demo-tagged null-lead activities.
 * - Real users' records (`is_demo = false`) are NEVER modified or deleted.
 */
export async function seedDemoWorkspace(
  adminClient: SupabaseClient,
  options: { reset?: boolean; demoUserId?: string | null } = {}
) {
  const demoUserId = options.demoUserId ?? (await findDemoUserId(adminClient));
  const shouldReset = Boolean(options.reset);

  // 1. Upsert the 3 sample projects (safe, non-destructive)
  const { data: projectsData, error: projErr } = await adminClient
    .from("projects")
    .upsert(SAMPLE_PROJECTS, { onConflict: "name" })
    .select();

  if (projErr || !projectsData) {
    throw new Error(`Failed to upsert projects: ${projErr?.message ?? "Unknown error"}`);
  }
  const projects = projectsData as Project[];

  // 2. If resetting, wipe ONLY demo leads (cascade removes child records)
  if (shouldReset) {
    const { error: delLeadsErr } = await adminClient
      .from("leads")
      .delete()
      .eq("is_demo", true);

    if (delLeadsErr) {
      throw new Error(`Failed to reset demo leads: ${delLeadsErr.message}`);
    }

    await adminClient
      .from("activities")
      .delete()
      .is("lead_id", null)
      .contains("metadata", { is_demo: true });
  }

  // 3. Check existing demo leads to stay idempotent when reset = false
  const { count: existingDemoCount, error: countErr } = await adminClient
    .from("leads")
    .select("id", { count: "exact", head: true })
    .eq("is_demo", true);

  if (countErr) {
    throw new Error(
      `Could not query leads.is_demo (${countErr.message}). Ensure migration 002_fix_grants_and_rls.sql has been applied.`
    );
  }

  let demoLeads: Array<{
    id: string;
    name: string;
    stage: string;
    score: number;
    score_tier: string;
    source: string;
    budget_display: string | null;
    preferred_location: string | null;
    preferred_project_id: string | null;
    created_at: string;
  }> = [];

  let leadsInserted = 0;

  if (!shouldReset && (existingDemoCount ?? 0) >= LEAD_SPECS.length) {
    const { data: existing } = await adminClient
      .from("leads")
      .select(
        "id, name, stage, score, score_tier, source, budget_display, preferred_location, preferred_project_id, created_at"
      )
      .eq("is_demo", true)
      .order("created_at", { ascending: false })
      .limit(40);
    demoLeads = existing ?? [];
  } else {
    const now = Date.now();
    const leadRows = LEAD_SPECS.map((spec, idx) => {
      const createdAt = new Date(
        now - spec.daysAgo * 24 * 60 * 60 * 1000 - (idx % 6) * 3600_000
      );
      const firstResponseAt =
        spec.responseMinutes != null
          ? new Date(createdAt.getTime() + spec.responseMinutes * 60_000).toISOString()
          : null;

      const scored = calculateLeadScore(
        {
          budget_min: spec.budget_min,
          budget_max: spec.budget_max,
          budget_display: spec.budget_display,
          purchase_timeline: spec.purchase_timeline,
          preferred_location: spec.preferred_location,
          property_type: spec.property_type,
          phone: spec.phone,
          email: spec.email,
          stage: spec.stage,
          ai_summary: spec.ai_summary,
          messageCount: spec.source === "Chat" ? 4 : 0,
          hasAppointment: spec.stage === "Visit" || spec.stage === "Booked",
        },
        projects
      );

      return {
        name: spec.name,
        phone: spec.phone,
        email: spec.email,
        source: spec.source,
        stage: spec.stage,
        preferred_project_id: spec.projectIdx != null ? projects[spec.projectIdx].id : null,
        preferred_location: spec.preferred_location,
        property_type: spec.property_type,
        budget_min: spec.budget_min,
        budget_max: spec.budget_max,
        budget_display: spec.budget_display,
        purchase_timeline: spec.purchase_timeline,
        language_pref: spec.language_pref,
        score: scored.score,
        score_tier: scored.tier,
        score_reasons: scored.reasons,
        ai_summary: spec.ai_summary,
        notes: spec.notes,
        assigned_to: demoUserId,
        is_demo: true,
        first_response_at: firstResponseAt,
        last_contacted_at: firstResponseAt,
        created_at: createdAt.toISOString(),
      };
    });

    const { data: inserted, error: insertErr } = await adminClient
      .from("leads")
      .insert(leadRows)
      .select(
        "id, name, stage, score, score_tier, source, budget_display, preferred_location, preferred_project_id, created_at"
      );

    if (insertErr || !inserted) {
      throw new Error(`Failed to insert demo leads: ${insertErr?.message ?? "Unknown error"}`);
    }
    demoLeads = inserted;
    leadsInserted = inserted.length;
  }

  // 4. Seed upcoming site visits for demo leads (distinct project slots, idempotent)
  const demoLeadIds = demoLeads.map((l) => l.id);
  const { count: existingDemoAppts } = demoLeadIds.length
    ? await adminClient
        .from("appointments")
        .select("id", { count: "exact", head: true })
        .in("lead_id", demoLeadIds)
    : { count: 0 };

  let appointmentsInserted = 0;
  if (shouldReset || (existingDemoAppts ?? 0) === 0) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setMinutes(0, 0, 0);

    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    dayAfter.setMinutes(0, 0, 0);

    const visitLeads = demoLeads.filter((l) => l.stage === "Visit").slice(0, 4);
    for (let idx = 0; idx < visitLeads.length; idx++) {
      const lead = visitLeads[idx];
      const dt = new Date(idx < 2 ? tomorrow : dayAfter);
      dt.setHours(10 + idx * 2, 0, 0, 0);
      const projectId = lead.preferred_project_id ?? projects[idx % projects.length].id;

      const { data: conflict } = await adminClient
        .from("appointments")
        .select("id")
        .eq("project_id", projectId)
        .eq("scheduled_at", dt.toISOString())
        .in("status", ["scheduled", "rescheduled"])
        .maybeSingle();

      if (conflict) continue;

      const { error } = await adminClient.from("appointments").insert({
        lead_id: lead.id,
        project_id: projectId,
        scheduled_at: dt.toISOString(),
        duration_minutes: 60,
        status: "scheduled",
        notes:
          idx < 2
            ? "Tomorrow's priority site visit. Prepare brochure & floor plan."
            : "Initial project walkthrough.",
        created_by: demoUserId,
      });
      if (!error) appointmentsInserted++;
    }
  }

  // 5. Seed pending follow-up drafts for demo leads (idempotent)
  const { count: existingDemoDrafts } = demoLeadIds.length
    ? await adminClient
        .from("follow_up_drafts")
        .select("id", { count: "exact", head: true })
        .in("lead_id", demoLeadIds)
    : { count: 0 };

  let draftsInserted = 0;
  if (shouldReset || (existingDemoDrafts ?? 0) === 0) {
    const drafts = demoLeads.slice(0, 5).map((lead, idx) => ({
      lead_id: lead.id,
      type: idx === 0 ? "reminder" : idx === 1 ? "post_qualification" : "welcome",
      channel: "WhatsApp",
      subject: null,
      body:
        idx === 0
          ? `Hi ${lead.name}, looking forward to welcoming you tomorrow at ${projects[0].name}! Please reply if you need the Google Maps pin or want to adjust the time.`
          : idx === 1
          ? `Hi ${lead.name}, thank you for sharing your requirements (${lead.budget_display ? formatCurrencyText(lead.budget_display) : "your budget"}). I've shortlisted matching units at ${projects[1].name}. Would Saturday morning work for a quick visit?`
          : `Hi ${lead.name}, thanks for reaching out to EstateIQ! I noticed you're exploring ${lead.preferred_location ?? "Bengaluru & Hyderabad"}. Happy to share floor plans and current availability whenever convenient.`,
      status: "pending",
      created_by: demoUserId,
    }));

    if (drafts.length > 0) {
      const { error } = await adminClient.from("follow_up_drafts").insert(drafts);
      if (!error) draftsInserted = drafts.length;
    }
  }

  // 6. Seed activity timeline logs for demo leads (idempotent)
  const { count: existingDemoActs } = demoLeadIds.length
    ? await adminClient
        .from("activities")
        .select("id", { count: "exact", head: true })
        .in("lead_id", demoLeadIds)
    : { count: 0 };

  let activitiesInserted = 0;
  if (shouldReset || (existingDemoActs ?? 0) === 0) {
    const activities = demoLeads.slice(0, 12).map((lead) => ({
      lead_id: lead.id,
      type: lead.stage === "Booked" ? "stage_changed" : "lead_created",
      title:
        lead.stage === "Booked"
          ? "Stage updated to Booked"
          : `New ${lead.source} lead captured`,
      description: `${lead.name} scored ${lead.score}/100 (${lead.score_tier})${lead.budget_display ? ` · Budget: ${formatCurrencyText(lead.budget_display)}` : ""}`,
      actor_name: lead.source === "Chat" ? "EstateIQ AI" : "System",
      metadata: { is_demo: true },
      created_at: lead.created_at,
    }));

    if (activities.length > 0) {
      const { error } = await adminClient.from("activities").insert(activities);
      if (!error) activitiesInserted = activities.length;
    }
  }

  return {
    projects: projects.length,
    leads: leadsInserted || demoLeads.length,
    appointmentsInserted,
    draftsInserted,
    activitiesInserted,
  };
}
