import { NextResponse } from "next/server";
import { createClient } from "./supabase/server";
import { isSupabaseConfigured } from "./supabase/config";

export const DEMO_EMAIL = "demo@estateiq.app";

/**
 * Ensures the current API request comes from an authenticated agent/admin/demo user.
 * Returns { supabase, user, actorName, role, isDemo, isAdmin } or a 401/503 NextResponse.
 */
export async function requireAuthenticatedUser() {
  if (!isSupabaseConfigured()) {
    return {
      error: NextResponse.json(
        { error: "Supabase is not configured. Add keys to .env.local." },
        { status: 503 }
      ),
    };
  }

  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return {
      error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, email, role")
    .eq("id", user.id)
    .maybeSingle();

  const role = profile?.role || "agent";
  const isDemo = role === "demo" || user.email?.toLowerCase() === DEMO_EMAIL;
  const isAdmin = role === "admin";

  return {
    supabase,
    user,
    actorName: profile?.full_name || user.email?.split("@")[0] || "Agent",
    role,
    isDemo,
    isAdmin,
  };
}
