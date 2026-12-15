import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { requireAuthenticatedUser } from "@/lib/auth";

const ReplySchema = z.object({
  content: z.string().trim().min(1, "Reply cannot be empty"),
  clientMessageId: z.string().max(80).optional(),
});

const TakeoverSchema = z.object({
  control_mode: z.enum(["ai", "human"]),
});

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const { data: conversation, error } = await auth.supabase
    .from("conversations")
    .select(
      "*, lead:leads(id, name, phone, email, stage, score, score_tier, score_reasons, budget_display, preferred_location, property_type, purchase_timeline, ai_summary, language_pref, first_response_at)"
    )
    .eq("id", id)
    .single();

  if (error || !conversation) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  const { data: messages } = await auth.supabase
    .from("messages")
    .select("id, conversation_id, lead_id, role, sender_type, generated_by, content, created_at")
    .eq("conversation_id", id)
    .order("created_at", { ascending: true });

  // Mark agent read timestamp
  await auth.supabase
    .from("conversations")
    .update({ last_agent_read_at: new Date().toISOString() })
    .eq("id", id);

  return NextResponse.json({
    conversation,
    messages: messages ?? [],
  });
}

/**
 * Human agent sends a reply into an existing buyer conversation.
 * Appears to the buyer strictly as "EstateIQ Agent" and automatically activates
 * human takeover (`control_mode = 'human'`) so AI does not override human replies.
 */
export async function POST(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const body = await req.json();
  const parsed = ReplySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { data: conv } = await auth.supabase
    .from("conversations")
    .select("id, lead_id, lead:leads(id, first_response_at)")
    .eq("id", id)
    .single();

  if (!conv) {
    return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
  }

  if (parsed.data.clientMessageId) {
    const { data: existingMsg } = await auth.supabase
      .from("messages")
      .select("*")
      .eq("conversation_id", id)
      .eq("client_message_id", parsed.data.clientMessageId)
      .maybeSingle();

    if (existingMsg) {
      return NextResponse.json({ message: existingMsg, duplicate: true });
    }
  }

  const { data: msg, error: msgErr } = await auth.supabase
    .from("messages")
    .insert({
      conversation_id: id,
      lead_id: conv.lead_id,
      role: "assistant",
      sender_type: "estateiq_agent",
      generated_by: "human",
      client_message_id: parsed.data.clientMessageId ?? null,
      content: parsed.data.content,
    })
    .select()
    .single();

  if (msgErr || !msg) {
    return NextResponse.json({ error: msgErr?.message ?? "Failed to send reply" }, { status: 500 });
  }

  // Activate human takeover & update read/contact timestamps
  const nowIso = new Date().toISOString();
  await auth.supabase
    .from("conversations")
    .update({
      control_mode: "human",
      taken_over_by: auth.user.id,
      taken_over_at: nowIso,
      last_agent_read_at: nowIso,
    })
    .eq("id", id);

  const leadInfo = conv.lead as unknown as { first_response_at?: string | null } | null;
  await auth.supabase
    .from("leads")
    .update({
      last_contacted_at: nowIso,
      ...(leadInfo?.first_response_at ? {} : { first_response_at: nowIso }),
    })
    .eq("id", conv.lead_id);

  await auth.supabase.from("activities").insert({
    lead_id: conv.lead_id,
    type: "agent_chat_reply",
    title: "EstateIQ Agent replied in chat",
    description: parsed.data.content.slice(0, 140),
    actor_name: auth.actorName,
  });

  return NextResponse.json({ message: msg }, { status: 201 });
}

/**
 * Toggle conversation control between 'human' (Take Over) and 'ai' (Return to AI).
 */
export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;
  const { id } = await context.params;

  const body = await req.json();
  const parsed = TakeoverSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const updates: Record<string, unknown> = {
    control_mode: parsed.data.control_mode,
  };
  if (parsed.data.control_mode === "human") {
    updates.taken_over_by = auth.user.id;
    updates.taken_over_at = new Date().toISOString();
  }

  const { data: updated, error } = await auth.supabase
    .from("conversations")
    .update(updates)
    .eq("id", id)
    .select("*")
    .single();

  if (error || !updated) {
    return NextResponse.json({ error: error?.message ?? "Conversation not found" }, { status: 404 });
  }

  return NextResponse.json({ conversation: updated });
}
