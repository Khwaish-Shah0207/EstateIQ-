import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  CalendarClock,
  Flame,
  Send,
  UserPlus,
  Users,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle, EmptyState, StageBadge, TierBadge } from "@/components/ui";
import { formatCurrencyText, formatDateTime, isLeadStale, timeAgo } from "@/lib/utils";
import type { Activity, Appointment, FollowUpDraft, Lead } from "@/types/database";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const supabase = await createClient();

  const now = new Date();
  const startTomorrow = new Date(now);
  startTomorrow.setDate(startTomorrow.getDate() + 1);
  startTomorrow.setHours(0, 0, 0, 0);
  const endTomorrow = new Date(startTomorrow);
  endTomorrow.setHours(23, 59, 59, 999);

  const [
    { data: leadsData, error: leadsErr },
    { data: apptsData, error: apptsErr },
    { data: draftsData, error: draftsErr },
    { data: activitiesData, error: actErr },
  ] = await Promise.all([
      supabase.from("leads").select("*").order("score", { ascending: false }),
      supabase
        .from("appointments")
        .select("*, lead:leads(id, name, phone, score_tier), project:projects(id, name, location)")
        .in("status", ["scheduled", "rescheduled"])
        .gte("scheduled_at", now.toISOString())
        .order("scheduled_at", { ascending: true }),
      supabase
        .from("follow_up_drafts")
        .select("*, lead:leads(id, name, score_tier, stage)")
        .eq("status", "pending")
        .order("created_at", { ascending: false }),
      supabase
        .from("activities")
        .select("*, lead:leads(id, name, score_tier)")
        .order("created_at", { ascending: false })
        .limit(10),
    ]);

  const leads = (leadsData ?? []) as Lead[];
  const upcomingVisits = (apptsData ?? []) as Appointment[];
  const pendingDrafts = (draftsData ?? []) as FollowUpDraft[];
  const recentActivities = (activitiesData ?? []) as Activity[];
  const dbError = leadsErr?.message || apptsErr?.message || draftsErr?.message || actErr?.message || null;

  const totalLeads = leads.length;
  const newLeads = leads.filter((l) => l.stage === "New").length;
  const hotLeads = leads.filter((l) => l.score_tier === "Hot").length;

  // Average response time where first_response_at exists
  const responseDiffs = leads
    .filter((l) => l.first_response_at)
    .map((l) => (new Date(l.first_response_at!).getTime() - new Date(l.created_at).getTime()) / 60_000)
    .filter((m) => m >= 0 && m < 60 * 24 * 7);
  const avgResponseMins =
    responseDiffs.length > 0
      ? Math.round(responseDiffs.reduce((sum, v) => sum + v, 0) / responseDiffs.length)
      : null;

  const tomorrowVisits = upcomingVisits.filter((v) => {
    const t = new Date(v.scheduled_at).getTime();
    return t >= startTomorrow.getTime() && t <= endTomorrow.getTime();
  });

  const staleLeads = leads.filter((l) => isLeadStale(l.last_contacted_at ?? l.updated_at, l.stage));
  const followUpNeeded = leads.filter(
    (l) => l.stage !== "Booked" && (!l.last_contacted_at || isLeadStale(l.last_contacted_at, l.stage))
  );

  // Recent new leads alert (last 24h)
  const freshLeads = leads.filter(
    (l) => Date.now() - new Date(l.created_at).getTime() <= 24 * 60 * 60 * 1000
  );

  // Today Queue: prioritized urgent actions (Hot uncontacted -> Tomorrow visits -> Pending drafts -> Stale warm/hot)
  const todayQueue = [
    ...leads
      .filter((l) => l.score_tier === "Hot" && l.stage !== "Booked" && !l.first_response_at)
      .slice(0, 3)
      .map((l) => ({
        id: `hot-${l.id}`,
        href: `/leads/${l.id}`,
        priority: "Urgent · Hot Lead",
        badgeClass: "bg-[#111111] text-[#D8F05E]",
        title: `Call ${l.name} immediately`,
        detail: `${l.score}/100 · ${formatCurrencyText(l.budget_display) || "Budget pending"} · ${l.preferred_location ?? "Location pending"}`,
        action: "Open Lead",
      })),
    ...tomorrowVisits.slice(0, 2).map((v) => ({
      id: `visit-${v.id}`,
      href: "/visits",
      priority: "Visit Tomorrow",
      badgeClass: "bg-[#C8F0BE]/70 text-[#111111]",
      title: `Confirm visit for ${v.lead?.name ?? "buyer"}`,
      detail: `${v.project?.name ?? "Project"} · ${formatDateTime(v.scheduled_at)}`,
      action: "View Visit",
    })),
    ...pendingDrafts.slice(0, 2).map((d) => ({
      id: `draft-${d.id}`,
      href: "/follow-ups",
      priority: "Awaiting Approval",
      badgeClass: "bg-[#EFF29B] text-[#111111]",
      title: `Approve ${d.type.replace("_", " ")} draft for ${d.lead?.name ?? "lead"}`,
      detail: `${d.channel} · "${d.body.slice(0, 68)}..."`,
      action: "Review Draft",
    })),
    ...staleLeads
      .filter((l) => l.score_tier !== "Cold")
      .slice(0, 2)
      .map((l) => ({
        id: `stale-${l.id}`,
        href: `/leads/${l.id}`,
        priority: "Stale Alert",
        badgeClass: "bg-[#F7F6F2] text-[#5C5C57] ring-1 ring-[#E3E2DC]",
        title: `Re-engage ${l.name} (${l.score_tier})`,
        detail: `No contact since ${timeAgo(l.last_contacted_at ?? l.updated_at)}`,
        action: "Follow Up",
      })),
  ].slice(0, 7);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="v-label mb-1 text-[#5C5C57]">Operations Overview</p>
          <h1 className="v-h3 text-[#111111]">Dashboard</h1>
          <p className="mt-1 text-sm text-[#5C5C57]">
            Your Today queue prioritizes urgent buyers, tomorrow&apos;s visits, and pending approvals.
            {avgResponseMins != null ? ` Avg response time: ${avgResponseMins}m.` : ""}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/leads"
            className="v-link-hover inline-flex h-10 items-center gap-2 rounded-full bg-[#111111] px-5 text-xs font-semibold text-white hover:bg-[#D8F05E] hover:text-[#111111]"
          >
            <UserPlus className="h-3.5 w-3.5" />
            Add / Import Leads
          </Link>
        </div>
      </div>

      {dbError && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs text-red-800">
          <strong>Database error:</strong> {dbError}. Run{" "}
          <code className="rounded bg-red-100 px-1 font-mono">supabase/migrations/002_fix_grants_and_rls.sql</code>{" "}
          in the Supabase SQL Editor to grant authenticated CRM access while keeping RLS enabled.
        </div>
      )}

      {/* Live Notification Banners (New Lead + Hot Alert + Stale Alert) */}
      {(freshLeads.length > 0 || staleLeads.length > 0) && (
        <div className="grid gap-3 md:grid-cols-2">
          {freshLeads.length > 0 && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#C8F0BE] bg-[#C8F0BE]/35 px-4 py-3 text-xs text-[#111111]">
              <div className="flex items-center gap-2.5">
                <Bell className="h-4 w-4 shrink-0 text-[#111111]" />
                <span>
                  <strong>{freshLeads.length} new lead{freshLeads.length > 1 ? "s" : ""}</strong> arrived in the last 24 hours.
                </span>
              </div>
              <Link href="/leads?stage=New" className="shrink-0 font-semibold text-[#111111] underline">
                View →
              </Link>
            </div>
          )}
          {staleLeads.length > 0 && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E3E2DC] bg-[#EFF29B]/55 px-4 py-3 text-xs text-[#111111]">
              <div className="flex items-center gap-2.5">
                <AlertTriangle className="h-4 w-4 shrink-0 text-[#111111]" />
                <span>
                  <strong>{staleLeads.length} stale lead{staleLeads.length > 1 ? "s" : ""}</strong> haven&apos;t been contacted in 3+ days.
                </span>
              </div>
              <Link href="/leads" className="shrink-0 font-semibold text-[#111111] underline">
                Review →
              </Link>
            </div>
          )}
        </div>
      )}

      {/* KPI Metrics Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Total Leads", value: totalLeads, icon: Users, color: "text-[#111111] bg-[#F7F6F2]" },
          { label: "New Leads", value: newLeads, icon: UserPlus, color: "text-[#111111] bg-[#C8F0BE]/50" },
          { label: "Hot Leads", value: hotLeads, icon: Flame, color: "text-[#D8F05E] bg-[#111111]" },
          { label: "Upcoming Visits", value: upcomingVisits.length, icon: CalendarClock, color: "text-[#111111] bg-[#EFF29B]/70" },
          { label: "Pending Follow-ups", value: pendingDrafts.length, icon: Send, color: "text-[#111111] bg-[#F7F6F2] border border-[#E3E2DC]" },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <p className="v-label text-[#5C5C57]">{kpi.label}</p>
                  <p className="v-display-number mt-1 text-[#111111]">{kpi.value}</p>
                </div>
                <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${kpi.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Main Grid: Today Queue + Side Panels */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Today Queue */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>Today Queue</CardTitle>
              <p className="mt-0.5 text-xs text-[#5C5C57]">Most urgent sales actions ranked first</p>
            </div>
            <span className="rounded-full border border-[#E3E2DC] bg-[#F7F6F2] px-2.5 py-0.5 text-xs font-medium text-[#5C5C57]">
              {todayQueue.length} items
            </span>
          </CardHeader>
          <CardContent className="divide-y divide-[#E3E2DC]/70 p-0">
            {todayQueue.length === 0 ? (
              <div className="p-6">
                <EmptyState
                  title="All caught up!"
                  description="No urgent leads, approvals, or tomorrow visits need attention right now."
                />
              </div>
            ) : (
              todayQueue.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-[#F7F6F2]/70 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0 space-y-1">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-medium ${item.badgeClass}`}>
                      {item.priority}
                    </span>
                    <p className="text-sm font-semibold text-[#111111]">{item.title}</p>
                    <p className="truncate text-xs text-[#5C5C57]">{item.detail}</p>
                  </div>
                  <Link
                    href={item.href}
                    className="v-link-hover inline-flex shrink-0 items-center gap-1 rounded-full border border-[#E3E2DC] bg-white px-3.5 py-1.5 text-xs font-medium text-[#111111] hover:border-[#111111]"
                  >
                    {item.action}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Right Stack: Drafts Awaiting Approval + Tomorrow's Visits */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Send className="h-4 w-4 text-[#111111]" />
                Drafts Awaiting Approval
              </CardTitle>
              <Link href="/follow-ups" className="text-xs font-semibold text-[#111111] underline">
                Queue ({pendingDrafts.length})
              </Link>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {pendingDrafts.length === 0 ? (
                <p className="text-xs text-[#5C5C57]">No pending follow-up drafts.</p>
              ) : (
                pendingDrafts.slice(0, 3).map((d) => (
                  <Link
                    key={d.id}
                    href="/follow-ups"
                    className="v-link-hover block rounded-xl border border-[#E3E2DC] bg-[#F7F6F2]/70 p-3 hover:border-[#111111]/40 hover:bg-white"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#111111]">{d.lead?.name ?? "Lead"}</span>
                      <span className="text-[11px] font-medium text-[#5C5C57]">{d.channel}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-[#5C5C57]">{d.body}</p>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CalendarClock className="h-4 w-4 text-[#111111]" />
                Visits Tomorrow
              </CardTitle>
              <Link href="/visits" className="text-xs font-semibold text-[#111111] underline">
                All ({upcomingVisits.length})
              </Link>
            </CardHeader>
            <CardContent className="space-y-3 p-4">
              {tomorrowVisits.length === 0 ? (
                <p className="text-xs text-[#5C5C57]">No site visits scheduled for tomorrow.</p>
              ) : (
                tomorrowVisits.map((v) => (
                  <div key={v.id} className="rounded-xl border border-[#E3E2DC] bg-[#F7F6F2]/70 p-3">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-[#111111]">{v.lead?.name ?? "Buyer"}</p>
                      {v.lead?.score_tier && <TierBadge tier={v.lead.score_tier} />}
                    </div>
                    <p className="mt-1 text-xs text-[#5C5C57]">{v.project?.name ?? "Project"}</p>
                    <p className="mt-0.5 text-[11px] text-[#A6A6A1]">{formatDateTime(v.scheduled_at)}</p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Grid: Leads Requiring Follow-Up + Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Leads Requiring Follow-Up</CardTitle>
            <Link href="/leads" className="text-xs font-semibold text-[#111111] underline">
              See all →
            </Link>
          </CardHeader>
          <CardContent className="divide-y divide-[#E3E2DC]/70 p-0">
            {followUpNeeded.slice(0, 5).map((lead) => (
              <Link
                key={lead.id}
                href={`/leads/${lead.id}`}
                className="flex items-center justify-between gap-3 px-5 py-3 hover:bg-[#F7F6F2]/70"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-[#111111]">{lead.name}</p>
                  <p className="truncate text-xs text-[#5C5C57]">
                    {lead.preferred_location ?? "Location TBD"} · {formatCurrencyText(lead.budget_display) || "Budget TBD"}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <StageBadge stage={lead.stage} />
                  <TierBadge tier={lead.score_tier} score={lead.score} />
                </div>
              </Link>
            ))}
            {followUpNeeded.length === 0 && (
              <p className="p-5 text-xs text-[#5C5C57]">Every active lead has been followed up recently.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-[#E3E2DC]/70 p-0">
            {recentActivities.length === 0 ? (
              <p className="p-5 text-xs text-[#5C5C57]">Activity will appear here as leads arrive and progress.</p>
            ) : (
              recentActivities.slice(0, 6).map((act) => (
                <div key={act.id} className="px-5 py-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#111111]">{act.title}</p>
                    <span className="shrink-0 text-[11px] text-[#A6A6A1]">{timeAgo(act.created_at)}</span>
                  </div>
                  {act.description && <p className="mt-0.5 text-xs text-[#5C5C57]">{formatCurrencyText(act.description)}</p>}
                  <p className="mt-0.5 text-[11px] text-[#A6A6A1]">by {act.actor_name}</p>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
