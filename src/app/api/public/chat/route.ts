import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";
import { isGroqConfigured, isServiceRoleConfigured } from "@/lib/supabase/config";
import { runQualificationTurn } from "@/lib/ai-service";
import { recalculateAndSaveLeadScore } from "@/lib/lead-helpers";
import { parseBudgetText } from "@/lib/utils";
import { findDemoUserId } from "@/lib/demo-seed";
import { findMatchingLead, recordMatchedLeadInquiry } from "@/lib/lead-matching";
import { normalizeName, normalizePhone } from "@/lib/messaging";
import type { Lead, Project } from "@/types/database";

const PublicChatSchema = z.object({
  leadId: z.string().uuid().optional(),
  conversationId: z.string().uuid().optional(),
  clientMessageId: z.string().max(80).optional(),
  name: z.string().trim().min(1).optional(),
  phone: z.string().trim().optional(),
  email: z.string().trim().email().optional().or(z.literal("")),
  language: z.enum(["en", "hinglish"]).default("en"),
  message: z.string().trim().min(1, "Message cannot be empty"),
});

/**
 * Supports:
 * 1. `GET ?mode=demo-list` -> lists ONLY demo-tagged leads (`is_demo = true`) with existing conversations.
 * 2. `GET ?conversationId=...&leadId=...(&demoName=...)` -> fetches chronological messages for that
 *    exact conversation. If `demoName` is provided, verifies `lead.is_demo === true` and name match.
 */
export async function GET(req: NextRequest) {
  if (!isServiceRoleConfigured()) {
    return NextResponse.json({ error: "Service not configured." }, { status: 503 });
  }

  const supabase = createAdminClient();
  const mode = req.nextUrl.searchParams.get("mode");

  if (mode === "demo-list") {
    const { data, error } = await supabase
      .from("conversations")
      .select("id, lead_id, updated_at, lead:leads!inner(id, name, phone, is_demo)")
      .eq("leads.is_demo", true)
      .order("updated_at", { ascending: false });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const demoBuyers = (data ?? []).map((row) => {
      const leadObj = row.lead as unknown as { id: string; name: string; phone: string | null };
      return {
        conversationId: row.id,
        leadId: row.lead_id,
        name: leadObj.name,
        phone: leadObj.phone,
        updatedAt: row.updated_at,
      };
    });

    return NextResponse.json({ demoBuyers });
  }

  const conversationId = req.nextUrl.searchParams.get("conversationId");
  const leadId = req.nextUrl.searchParams.get("leadId");
  const demoName = req.nextUrl.searchParams.get("demoName");

  if (!conversationId || !leadId) {
    return NextResponse.json({ error: "conversationId and leadId are required." }, { status: 400 });
  }

  const { data: conv } = await supabase
    .from("conversations")
    .select("*")
    .eq("id", conversationId)
    .eq("lead_id", leadId)
    .maybeSingle();

  if (!conv) {
    return NextResponse.json({ error: "Conversation not found." }, { status: 404 });
  }

  const { data: leadRow } = await supabase
    .from("leads")
    .select(
      "id, name, phone, email, is_demo, score, score_tier, budget_display, preferred_location, property_type, purchase_timeline, stage"
    )
    .eq("id", leadId)
    .single();

  if (!leadRow) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }

  // Demo identity verification: strictly restrict to is_demo = true and matching buyer name
  if (demoName !== null) {
    if (!leadRow.is_demo) {
      return NextResponse.json(
        { error: "Access denied: non-demo conversations are not accessible from the demo switcher." },
        { status: 403 }
      );
    }
    if (normalizeName(demoName) !== normalizeName(leadRow.name)) {
      return NextResponse.json(
        { error: "Entered name does not match the selected demo buyer." },
        { status: 403 }
      );
    }
  }

  const { data: messages } = await supabase
    .from("messages")
    .select("id, role, sender_type, content, created_at")
    .eq("conversation_id", conversationId)
    .order("created_at", { ascending: true });

  await supabase
    .from("conversations")
    .update({ last_buyer_read_at: new Date().toISOString() })
    .eq("id", conversationId);

  return NextResponse.json({
    conversation: conv,
    messages: messages ?? [],
    lead: {
      id: leadRow.id,
      name: leadRow.name,
      phone: leadRow.phone,
      email: leadRow.email,
      score: leadRow.score,
      score_tier: leadRow.score_tier,
      budget_display: leadRow.budget_display,
      preferred_location: leadRow.preferred_location,
      property_type: leadRow.property_type,
      purchase_timeline: leadRow.purchase_timeline,
      stage: leadRow.stage,
    },
  });
}

export async function POST(req: NextRequest) {
  try {
    if (!isServiceRoleConfigured()) {
      return NextResponse.json(
        { error: "Supabase service role key is not configured." },
        { status: 503 }
      );
    }
    if (!isGroqConfigured()) {
      return NextResponse.json(
        { error: "AI service key is not configured." },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = PublicChatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid chat request" },
        { status: 400 }
      );
    }

    const { message, language, clientMessageId } = parsed.data;
    const supabase = createAdminClient();

    let leadId = parsed.data.leadId;
    let conversationId = parsed.data.conversationId;

    // 1. Resolve existing person (matching BOTH normalized phone & name) or create a new Chat lead
    if (!leadId) {
      const leadName = parsed.data.name || "Website Chat Buyer";
      const match =
        parsed.data.name && parsed.data.phone
          ? await findMatchingLead(supabase, parsed.data.name, parsed.data.phone)
          : {
              matchedLead: null,
              normalizedPhone: normalizePhone(parsed.data.phone),
              samePhoneDifferentNameLead: null,
            };

      if (match.matchedLead) {
        leadId = match.matchedLead.id;
        await recordMatchedLeadInquiry(
          supabase,
          match.matchedLead,
          {
            name: leadName,
            phone: parsed.data.phone,
            email: parsed.data.email || null,
            source: "Chat",
          },
          "EstateIQ Agent"
        );
      } else {
        const demoUserId = await findDemoUserId(supabase);
        const { data: newLead, error: leadErr } = await supabase
          .from("leads")
          .insert({
            name: leadName,
            phone: parsed.data.phone || null,
            normalized_phone: match.normalizedPhone,
            email: parsed.data.email || null,
            source: "Chat",
            stage: "New",
            language_pref: language,
            score: 10,
            score_tier: "Cold",
            score_reasons: [],
            assigned_to: demoUserId,
            is_demo: false,
          })
          .select("*")
          .single();

        if (leadErr?.code === "23505" && parsed.data.name && parsed.data.phone) {
          const retry = await findMatchingLead(supabase, parsed.data.name, parsed.data.phone);
          if (retry.matchedLead) {
            leadId = retry.matchedLead.id;
          }
        } else if (leadErr || !newLead) {
          return NextResponse.json({ error: "Could not start chat session." }, { status: 500 });
        } else {
          leadId = newLead.id;
          await supabase.from("activities").insert({
            lead_id: leadId,
            type: "lead_created",
            title: `New Chat lead started: ${leadName}`,
            description: "Buyer initiated an AI qualification conversation.",
            actor_name: "EstateIQ Agent",
          });
          if (match.samePhoneDifferentNameLead) {
            await supabase.from("activities").insert({
              lead_id: leadId,
              type: "possible_duplicate_phone",
              title: "Same phone number with different name — review needed",
              description: `Phone ${match.normalizedPhone} is also used by "${match.samePhoneDifferentNameLead.name}". Kept separate for agent review.`,
              actor_name: "System",
              metadata: { related_lead_id: match.samePhoneDifferentNameLead.id },
            });
          }
        }
      }
    }

    // 2. Ensure conversation exists (reuse existing active conversation for matched lead if present)
    if (!conversationId) {
      const { data: existingConv } = await supabase
        .from("conversations")
        .select("*")
        .eq("lead_id", leadId)
        .eq("channel", "web_chat")
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (existingConv) {
        conversationId = existingConv.id;
      } else {
        const { data: conv, error: convErr } = await supabase
          .from("conversations")
          .insert({
            lead_id: leadId,
            channel: "web_chat",
            language,
            status: "active",
            control_mode: "ai",
          })
          .select("*")
          .single();

        if (convErr || !conv) {
          return NextResponse.json({ error: "Could not create conversation." }, { status: 500 });
        }
        conversationId = conv.id;
      }
    }

    // Fetch current conversation state (to check human takeover & verify lead ownership)
    const { data: convState } = await supabase
      .from("conversations")
      .select("id, lead_id, control_mode")
      .eq("id", conversationId)
      .eq("lead_id", leadId)
      .maybeSingle();

    if (!convState) {
      return NextResponse.json(
        { error: "Conversation does not match the selected buyer." },
        { status: 400 }
      );
    }

    // 3. Save buyer message (idempotent on clientMessageId)
    if (clientMessageId) {
      const { data: dupMsg } = await supabase
        .from("messages")
        .select("id")
        .eq("conversation_id", conversationId)
        .eq("client_message_id", clientMessageId)
        .maybeSingle();

      if (!dupMsg) {
        await supabase.from("messages").insert({
          conversation_id: conversationId,
          lead_id: leadId,
          role: "user",
          sender_type: "buyer",
          generated_by: "human",
          client_message_id: clientMessageId,
          content: message,
        });
      }
    } else {
      await supabase.from("messages").insert({
        conversation_id: conversationId,
        lead_id: leadId,
        role: "user",
        sender_type: "buyer",
        generated_by: "human",
        content: message,
      });
    }

    // Touch conversation updated_at + buyer read timestamp
    await supabase
      .from("conversations")
      .update({ last_buyer_read_at: new Date().toISOString() })
      .eq("id", conversationId);

    // 4. Fetch lead, history, and projects
    const [{ data: leadData }, { data: historyData }, { data: projectsData }] = await Promise.all([
      supabase.from("leads").select("*").eq("id", leadId).single(),
      supabase
        .from("messages")
        .select("role, content")
        .eq("conversation_id", conversationId)
        .order("created_at", { ascending: true }),
      supabase.from("projects").select("*"),
    ]);

    const lead = leadData as Lead;
    const projects = (projectsData ?? []) as Project[];

    // If a human agent has taken over, DO NOT generate a competing AI reply
    if (convState?.control_mode === "human") {
      return NextResponse.json({
        leadId,
        conversationId,
        reply: null,
        humanControlled: true,
        isComplete: lead.stage !== "New",
        lead: {
          name: lead.name,
          phone: lead.phone,
          email: lead.email,
          score: lead.score,
          score_tier: lead.score_tier,
          budget_display: lead.budget_display,
          preferred_location: lead.preferred_location,
          property_type: lead.property_type,
          purchase_timeline: lead.purchase_timeline,
        },
      });
    }

    const history = (historyData ?? []).filter(
      (m): m is { role: "user" | "assistant"; content: string } =>
        m.role === "user" || m.role === "assistant"
    );

    // 5. Run LangGraph qualification turn (structured JSON validated via Zod)
    const aiResult = await runQualificationTurn({
      history,
      knownLead: lead,
      projects,
      language,
    });

    // 6. Save EstateIQ Agent (AI) reply + extracted JSON
    await supabase.from("messages").insert({
      conversation_id: conversationId,
      lead_id: leadId,
      role: "assistant",
      sender_type: "estateiq_agent",
      generated_by: "ai",
      content: aiResult.reply,
      extracted_data: aiResult.extracted,
    });

    // 7. Merge ONLY non-empty extracted fields onto the lead (never overwrite existing valid info)
    const updates: Record<string, unknown> = { language_pref: language };
    if (aiResult.extracted.name?.trim() && lead.name === "Website Chat Buyer") {
      updates.name = aiResult.extracted.name.trim();
    }
    if (aiResult.extracted.phone?.trim() && !lead.phone) {
      updates.phone = aiResult.extracted.phone.trim();
      const norm = normalizePhone(aiResult.extracted.phone);
      if (norm) updates.normalized_phone = norm;
    }
    if (aiResult.extracted.email?.trim() && !lead.email) {
      updates.email = aiResult.extracted.email.trim();
    }
    if (aiResult.extracted.budget_text?.trim()) {
      const b = parseBudgetText(aiResult.extracted.budget_text);
      if (b.min != null) updates.budget_min = b.min;
      if (b.max != null) updates.budget_max = b.max;
      if (b.display) updates.budget_display = b.display;
    }
    if (aiResult.extracted.preferred_location?.trim()) {
      updates.preferred_location = aiResult.extracted.preferred_location.trim();
    }
    if (aiResult.extracted.property_type?.trim()) {
      updates.property_type = aiResult.extracted.property_type.trim();
    }
    if (aiResult.extracted.purchase_timeline?.trim()) {
      updates.purchase_timeline = aiResult.extracted.purchase_timeline.trim();
    }
    if (aiResult.extracted.preferred_project_name?.trim()) {
      const matchedProj = projects.find((p) =>
        p.name.toLowerCase().includes(aiResult.extracted.preferred_project_name!.toLowerCase())
      );
      if (matchedProj) updates.preferred_project_id = matchedProj.id;
    }
    if (aiResult.summary?.trim()) {
      updates.ai_summary = aiResult.summary.trim();
    }
    if (aiResult.is_complete && lead.stage === "New") {
      updates.stage = "Qualified";
    }

    const { error: updateErr } = await supabase.from("leads").update(updates).eq("id", leadId);
    if (updateErr) {
      console.error("Failed to update lead from public chat:", updateErr);
    }

    // 8. Recalculate deterministic score
    const updatedLead = await recalculateAndSaveLeadScore(supabase, leadId!);

    if (aiResult.is_complete && lead.stage === "New") {
      await supabase.from("activities").insert({
        lead_id: leadId,
        type: "qualified",
        title: "Lead qualified via AI chat",
        description: aiResult.summary ?? "Buyer completed qualification.",
        actor_name: "EstateIQ Agent",
      });
    }

    return NextResponse.json({
      leadId,
      conversationId,
      reply: aiResult.reply,
      humanControlled: false,
      extracted: aiResult.extracted,
      isComplete: Boolean(aiResult.is_complete),
      lead: updatedLead
        ? {
            name: updatedLead.name,
            phone: updatedLead.phone,
            email: updatedLead.email,
            score: updatedLead.score,
            score_tier: updatedLead.score_tier,
            budget_display: updatedLead.budget_display,
            preferred_location: updatedLead.preferred_location,
            property_type: updatedLead.property_type,
            purchase_timeline: updatedLead.purchase_timeline,
          }
        : null,
    });
  } catch (err) {
    console.error("POST /api/public/chat error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "AI chat request failed." },
      { status: 500 }
    );
  }
}
