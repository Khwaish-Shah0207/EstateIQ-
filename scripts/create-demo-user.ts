import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceRoleKey) {
  console.error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const DEMO_EMAIL = process.env.DEMO_AGENT_EMAIL || "demo@estateiq.app";
const DEMO_PASSWORD = process.env.DEMO_AGENT_PASSWORD || "EstateIQ#Demo2026";

async function main() {
  const admin = createClient(url!, serviceRoleKey!, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: userList, error: listErr } = await admin.auth.admin.listUsers();
  if (listErr) throw listErr;

  let demoUser = userList.users.find((u) => u.email?.toLowerCase() === DEMO_EMAIL.toLowerCase());
  if (!demoUser) {
    const { data: created, error: createErr } = await admin.auth.admin.createUser({
      email: DEMO_EMAIL,
      password: DEMO_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: "Demo Sales Agent", role: "demo" },
    });
    if (createErr) throw createErr;
    demoUser = created.user;
    console.log(`✓ Created confirmed demo agent: ${DEMO_EMAIL}`);
  } else {
    const { error: updateErr } = await admin.auth.admin.updateUserById(demoUser.id, {
      password: DEMO_PASSWORD,
      email_confirm: true,
      user_metadata: { full_name: "Demo Sales Agent", role: "demo" },
    });
    if (updateErr) throw updateErr;
    console.log(`✓ Updated & confirmed existing demo agent: ${DEMO_EMAIL}`);
  }

  const { error: profErr } = await admin.from("profiles").upsert(
    {
      id: demoUser.id,
      full_name: "Demo Sales Agent",
      email: DEMO_EMAIL,
      role: "demo",
    },
    { onConflict: "id" }
  );
  if (profErr) {
    console.error("✗ Failed to upsert profile:", profErr.message);
    process.exit(1);
  }
  console.log("✓ Demo profile ensured in public.profiles with role 'demo'.");
}

main().catch((err) => {
  console.error("Demo setup failed:", err);
  process.exit(1);
});
