import { NextResponse } from "next/server";
import { requireAuthenticatedUser } from "@/lib/auth";
import { createAdminClient } from "@/lib/supabase/admin";
import { isServiceRoleConfigured } from "@/lib/supabase/config";
import { seedDemoWorkspace } from "@/lib/demo-seed";

/**
 * Resets ONLY the shared demo workspace (`is_demo = true` leads and their child records).
 * Never modifies or deletes real users' records (`is_demo = false`).
 * Restricted to the demo account or admins.
 */
export async function POST() {
  const auth = await requireAuthenticatedUser();
  if ("error" in auth) return auth.error;

  if (!auth.isDemo && !auth.isAdmin) {
    return NextResponse.json(
      { error: "Only the demo account or an admin can reset demo data." },
      { status: 403 }
    );
  }

  if (!isServiceRoleConfigured()) {
    return NextResponse.json(
      { error: "SUPABASE_SERVICE_ROLE_KEY is required on the server to reset demo data." },
      { status: 503 }
    );
  }

  try {
    const adminClient = createAdminClient();
    const result = await seedDemoWorkspace(adminClient, { reset: true });

    return NextResponse.json({
      message: "Demo workspace restored to original 40 leads, 3 projects, and sample records.",
      ...result,
    });
  } catch (err) {
    console.error("POST /api/demo/reset error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to reset demo data." },
      { status: 500 }
    );
  }
}
