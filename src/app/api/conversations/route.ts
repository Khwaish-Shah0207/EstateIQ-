import { NextResponse } from "next/server";
import { requireAuthenticatedUser } from "@/lib/auth";

/**
 * Lists existing buyer conversations accessible to the authenticated agent (RLS-enforced).
 * Never creates a new conversation on read.
 */
export async function GET() {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  const { data, error } = await auth.supabase
    .from("conversations")
    .select(
      "*, lead:leads(id, name, phone, email, stage, score, score_tier, score_reasons, budget_display, preferred_location, property_type, purchase_timeline, ai_summary, language_pref)"
    )
    .order("updated_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ conversations: data ?? [] });
}
