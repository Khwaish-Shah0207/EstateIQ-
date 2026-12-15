import { Building2, MapPin } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { DEMO_EMAIL } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle, EmptyState } from "@/components/ui";
import { ResetDemoButton } from "@/components/ResetDemoButton";
import { formatCurrencyText } from "@/lib/utils";
import type { Project } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function InventoryPage() {
  const supabase = await createClient();
  const [{ data: projectsData, error: projectsError }, { data: userData }] = await Promise.all([
    supabase.from("projects").select("*").order("name"),
    supabase.auth.getUser(),
  ]);

  const { data: currentProfile } = userData.user
    ? await supabase.from("profiles").select("role").eq("id", userData.user.id).maybeSingle()
    : { data: null };

  const canResetDemo =
    currentProfile?.role === "demo" ||
    currentProfile?.role === "admin" ||
    userData.user?.email?.toLowerCase() === DEMO_EMAIL;

  const projects = (projectsData ?? []) as Project[];

  return (
    <div className="space-y-6">
      <div>
        <p className="v-label mb-1 text-[#5C5C57]">Portfolio Catalog</p>
        <h1 className="v-h3 text-[#111111]">Inventory</h1>
        <p className="mt-1 text-sm text-[#5C5C57]">
          Active real estate projects, pricing bands, property configurations, and unit availability used by AI matching and qualification.
        </p>
      </div>

      {projectsError && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
          <strong>Database error:</strong> {projectsError.message}
        </div>
      )}

      {/* Projects Inventory */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-4 w-4 text-[#111111]" />
            Active Projects ({projects.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {projects.length === 0 ? (
            <EmptyState
              title="No projects available"
              description="Run npm run seed to populate the 3 sample real estate projects."
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-3">
              {projects.map((p) => {
                const availabilityPct =
                  p.total_units > 0 ? Math.round((p.available_units / p.total_units) * 100) : 0;
                return (
                  <div key={p.id} className="flex flex-col rounded-2xl border border-[#E3E2DC] bg-[#F7F6F2]/50 p-5">
                    <h3 className="text-base font-bold text-[#111111]">{p.name}</h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[#5C5C57]">
                      <MapPin className="h-3.5 w-3.5 text-[#A6A6A1]" />
                      {p.location} · {p.city}
                    </p>
                    <p className="mt-3 text-base font-bold text-[#111111]">{formatCurrencyText(p.price_display)}</p>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5C5C57]">
                      {p.description}
                    </p>

                    <div className="mt-4">
                      <p className="v-label mb-1.5 text-[#A6A6A1]">
                        Property Types
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {p.property_types.map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#E3E2DC] bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#111111]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {p.highlights?.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {p.highlights.map((h) => (
                          <span
                            key={h}
                            className="rounded-full bg-[#C8F0BE]/45 px-2 py-0.5 text-[10px] font-medium text-[#111111]"
                          >
                            {h}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-4 border-t border-[#E3E2DC] pt-3">
                      <div className="flex items-center justify-between text-xs font-medium text-[#111111]">
                        <span>Available Units</span>
                        <span className="v-number text-xs">
                          {p.available_units} / {p.total_units} ({availabilityPct}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#E3E2DC]">
                        <div
                          className="h-full rounded-full bg-[#111111]"
                          style={{ width: `${availabilityPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Demo Workspace Controls (visible only to demo account & admins) */}
      {canResetDemo && (
        <Card className="border-[#E3E2DC] bg-[#EFF29B]/35">
          <CardHeader className="border-[#E3E2DC]">
            <div>
              <CardTitle>Demo Workspace Reset</CardTitle>
              <p className="mt-0.5 text-xs text-[#5C5C57]">
                Restore the shared demo workspace back to the original 40 sample leads, 3 projects, site visits, and follow-up drafts. Real users&apos; records are never affected.
              </p>
            </div>
          </CardHeader>
          <CardContent>
            <ResetDemoButton />
          </CardContent>
        </Card>
      )}
    </div>
  );
}
