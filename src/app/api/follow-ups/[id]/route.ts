import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";

const ActionSchema = z.object({
  action: z.enum(["approve", "reject", "edit", "open_app", "send_in_chat", "mark_sent"]),
  body: z.string().trim().min(1).optional(),
  subject: z.string().trim().nullable().optional(),
  channel: z.enum(["WhatsApp", "Email", "EstateIQ Chat"]).optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const body = await req.json();
  const parsed = ActionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { data: existing } = await auth.supabase
    .from("follow_up_drafts")
    .select("*, lead:leads(id, name, language_pref, first_response_at)")
    .eq("id", id)
    .single();

  if (!existing) return NextResponse.json({ error: "Draft not found" }, { status: 404 });

  const updates: Record<string, unknown> = {};
  let activityTitle = "";
  const effectiveChannel = parsed.data.channel ?? existing.channel;

  switch (parsed.data.action) {
    case "approve":
      updates.status = "approved";
      updates.reviewed_by = auth.user.id;
      updates.reviewed_at = new Date().toISOString();
      activityTitle = `Follow-up draft approved (${effectiveChannel})`;
      break;

    case "reject":
      updates.status = "rejected";
      updates.reviewed_by = auth.user.id;
      updates.reviewed_at = new Date().toISOString();
      activityTitle = `Follow-up draft rejected (${effectiveChannel})`;
      break;

    case "edit":
      if (parsed.data.body) updates.body = parsed.data.body;
      if (parsed.data.subject !== undefined) updates.subject = parsed.data.subject;
      activityTitle = `Follow-up draft edited (${effectiveChannel})`;
      break;

    case "open_app":
      if (existing.status !== "approved" && existing.status !== "opened") {
        return NextResponse.json(
          { error: "Approve the draft before opening WhatsApp or Gmail." },
          { status: 400 }
        );
      }
      updates.status = "opened";
      updates.channel = effectiveChannel;
      updates.opened_at = new Date().toISOString();
      activityTitle = `Follow-up opened in ${effectiveChannel}`;
      break;

    case "send_in_chat": {
      if (existing.status !== "approved" && existing.status !== "opened") {
        return NextResponse.json(
          { error: "Approve the draft before sending in EstateIQ Chat." },
          { status: 400 }
        );
      }

      // Find buyer's existing conversation, or create one if none exists yet
      let { data: conv } = await auth.supabase
        .from("conversations")
        .select("id")
        .eq("lead_id", existing.lead_id)
        .order("updated_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!conv) {
        const { data: newConv, error: convErr } = await auth.supabase
          .from("conversations")
          .insert({
            lead_id: existing.lead_id,
            channel: "web_chat",
            language: existing.lead?.language_pref ?? "en",
            status: "active",
            control_mode: "ai",
          })
          .select("id")
          .single();

        if (convErr || !newConv) {
          return NextResponse.json(
            { error: convErr?.message ?? "Could not locate buyer conversation." },
            { status: 500 }
          );
        }
        conv = newConv;
      }

      // Prevent duplicate delivery using client_message_id = draft-<id>
      const clientMsgId = `draft-${existing.id}`;
      const { data: dup } = await auth.supabase
        .from("messages")
        .select("id")
        .eq("conversation_id", conv.id)
        .eq("client_message_id", clientMsgId)
        .maybeSingle();

      if (!dup) {
        const { error: msgErr } = await auth.supabase.from("messages").insert({
          conversation_id: conv.id,
          lead_id: existing.lead_id,
          role: "assistant",
          sender_type: "estateiq_agent",
          generated_by: "human",
          client_message_id: clientMsgId,
          content: existing.body,
        });
        if (msgErr) {
          return NextResponse.json(
            { error: `Failed to persist message in chat: ${msgErr.message}` },
            { status: 500 }
          );
        }
      }

      const nowIso = new Date().toISOString();
      await auth.supabase
        .from("conversations")
        .update({ last_agent_read_at: nowIso })
        .eq("id", conv.id);

      await auth.supabase
        .from("leads")
        .update({
          last_contacted_at: nowIso,
          ...(existing.lead?.first_response_at ? {} : { first_response_at: nowIso }),
        })
        .eq("id", existing.lead_id);

      updates.status = "sent";
      updates.sent_at = nowIso;
      if (!existing.reviewed_at) {
        updates.reviewed_by = auth.user.id;
        updates.reviewed_at = nowIso;
      }
      activityTitle = "Follow-up sent in EstateIQ Chat";
      break;
    }

    case "mark_sent":
      if (existing.status === "pending" || existing.status === "rejected") {
        return NextResponse.json(
          { error: "Approve the draft before confirming it as sent." },
          { status: 400 }
        );
      }
      updates.status = "sent";
      updates.sent_at = new Date().toISOString();
      if (!existing.reviewed_at) {
        updates.reviewed_by = auth.user.id;
        updates.reviewed_at = new Date().toISOString();
      }
      activityTitle = `Follow-up sent confirmed (${effectiveChannel})`;
      await auth.supabase
        .from("leads")
        .update({
          last_contacted_at: new Date().toISOString(),
          ...(existing.lead?.first_response_at ? {} : { first_response_at: new Date().toISOString() }),
        })
        .eq("id", existing.lead_id);
      break;
  }

  const { data: updated, error } = await auth.supabase
    .from("follow_up_drafts")
    .update(updates)
    .eq("id", id)
    .select("*, lead:leads(id, name, phone, email, score_tier, stage)")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  await auth.supabase.from("activities").insert({
    lead_id: existing.lead_id,
    type: `draft_${parsed.data.action}`,
    title: activityTitle,
    description: updated.body.slice(0, 140),
    actor_name: auth.actorName,
  });

  return NextResponse.json({ draft: updated });
}
