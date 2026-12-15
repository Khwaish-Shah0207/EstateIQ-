"use client";

import * as React from "react";
import Link from "next/link";
import { BellRing, CalendarClock, CalendarPlus, Loader2, Plus } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Select,
  TierBadge,
} from "@/components/ui";
import { buildGoogleCalendarUrl, formatDateTime } from "@/lib/utils";
import type { Appointment, Lead, Project } from "@/types/database";

export default function VisitsPage() {
  const [appointments, setAppointments] = React.useState<Appointment[]>([]);
  const [leads, setLeads] = React.useState<Lead[]>([]);
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);

  const [leadId, setLeadId] = React.useState("");
  const [projectId, setProjectId] = React.useState("");
  const [scheduledAt, setScheduledAt] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [rescheduleId, setRescheduleId] = React.useState<string | null>(null);
  const [rescheduleTime, setRescheduleTime] = React.useState("");

  const loadAll = React.useCallback(async () => {
    try {
      const [aRes, lRes, pRes] = await Promise.all([
        fetch("/api/appointments"),
        fetch("/api/leads"),
        fetch("/api/projects"),
      ]);
      const [aData, lData, pData] = await Promise.all([aRes.json(), lRes.json(), pRes.json()]);
      setAppointments(aData.appointments ?? []);
      setLeads(lData.leads ?? []);
      setProjects(pData.projects ?? []);
      if (!leadId && lData.leads?.[0]?.id) setLeadId(lData.leads[0].id);
      if (!projectId && pData.projects?.[0]?.id) setProjectId(pData.projects[0].id);
    } finally {
      setLoading(false);
    }
  }, [leadId, projectId]);

  React.useEffect(() => {
    loadAll();
  }, [loadAll]);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  async function handleSchedule(e: React.FormEvent) {
    e.preventDefault();
    if (!leadId || !projectId || !scheduledAt) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lead_id: leadId,
          project_id: projectId,
          scheduled_at: new Date(scheduledAt).toISOString(),
          notes,
          create_confirmation_draft: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not schedule visit");
      setScheduledAt("");
      setNotes("");
      notify("Site visit booked & confirmation draft queued for approval.");
      loadAll();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Scheduling failed.");
    } finally {
      setSaving(false);
    }
  }

  async function handleStatus(id: string, status: "cancelled" | "completed") {
    const res = await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      notify(`Appointment marked as ${status}.`);
      loadAll();
    }
  }

  async function handleReschedule(id: string) {
    if (!rescheduleTime) return;
    const res = await fetch(`/api/appointments/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        scheduled_at: new Date(rescheduleTime).toISOString(),
        status: "rescheduled",
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Could not reschedule");
      return;
    }
    setRescheduleId(null);
    setRescheduleTime("");
    notify("Visit rescheduled successfully.");
    loadAll();
  }

  async function generateTomorrowReminders() {
    const res = await fetch("/api/reminders/generate", { method: "POST" });
    const data = await res.json();
    if (res.ok) {
      notify(
        data.createdCount > 0
          ? `Queued ${data.createdCount} reminder draft(s) for tomorrow's visits.`
          : "All tomorrow's visits already have pending reminders."
      );
    }
  }

  const statusColor: Record<string, string> = {
    scheduled: "bg-[#EFF29B]/70 text-[#111111]",
    rescheduled: "bg-[#F7F6F2] text-[#111111] ring-1 ring-[#E3E2DC]",
    completed: "bg-[#C8F0BE]/70 text-[#111111]",
    cancelled: "bg-[#F7F6F2] text-[#A6A6A1]",
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="v-label mb-1 text-[#5C5C57]">Appointments</p>
          <h1 className="v-h3 text-[#111111]">Site Visits</h1>
          <p className="mt-1 text-sm text-[#5C5C57]">
            Schedule project walkthroughs with double-booking protection and Google Calendar event creation.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={generateTomorrowReminders}>
          <BellRing className="h-3.5 w-3.5 text-[#111111]" />
          Generate 24h Reminder Drafts
        </Button>
      </div>

      {toast && (
        <div className="rounded-2xl border border-[#C8F0BE] bg-[#C8F0BE]/35 px-4 py-2.5 text-xs font-medium text-[#111111]">
          {toast}
        </div>
      )}
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Schedule Form */}
        <Card className="h-fit">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-4 w-4 text-[#111111]" />
              Book a Site Visit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSchedule} className="space-y-3">
              <div>
                <label className="v-label mb-1 block text-[#5C5C57]">Buyer / Lead</label>
                <Select value={leadId} onChange={(e) => setLeadId(e.target.value)} required>
                  {leads.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.name} ({l.score_tier})
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="v-label mb-1 block text-[#5C5C57]">Project</label>
                <Select value={projectId} onChange={(e) => setProjectId(e.target.value)} required>
                  {projects.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} — {p.location}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="v-label mb-1 block text-[#5C5C57]">Date &amp; Time Slot</label>
                <Input
                  type="datetime-local"
                  required
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                />
              </div>
              <div>
                <label className="v-label mb-1 block text-[#5C5C57]">Notes</label>
                <Input
                  placeholder="Parking, brochure, family visit..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full" disabled={saving}>
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Schedule Visit
              </Button>
              <p className="text-[11px] text-[#A6A6A1]">
                Automatically checks for double bookings and creates a confirmation draft for human approval.
              </p>
            </form>
          </CardContent>
        </Card>

        {/* Appointments List */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarClock className="h-4 w-4 text-[#111111]" />
              All Appointments ({appointments.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {loading ? (
              <div className="flex items-center justify-center p-8 text-sm text-[#5C5C57]">
                <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#111111]" /> Loading...
              </div>
            ) : appointments.length === 0 ? (
              <EmptyState
                title="No site visits scheduled"
                description="Use the form on the left to book your first property walkthrough."
              />
            ) : (
              appointments.map((appt) => (
                <div
                  key={appt.id}
                  className="flex flex-col gap-3 rounded-2xl border border-[#E3E2DC] bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/leads/${appt.lead_id}`}
                        className="text-sm font-semibold text-[#111111] underline-offset-2 hover:underline"
                      >
                        {appt.lead?.name ?? "Buyer"}
                      </Link>
                      {appt.lead?.score_tier && <TierBadge tier={appt.lead.score_tier} />}
                      <Badge className={statusColor[appt.status] ?? "bg-[#F7F6F2] text-[#5C5C57]"}>
                        {appt.status}
                      </Badge>
                    </div>
                    <p className="text-xs font-medium text-[#111111]">
                      {appt.project?.name ?? "Project"} · {appt.project?.location}
                    </p>
                    <p className="text-xs text-[#5C5C57]">{formatDateTime(appt.scheduled_at)}</p>
                    {appt.notes && <p className="text-[11px] text-[#A6A6A1]">{appt.notes}</p>}

                    {rescheduleId === appt.id && (
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <Input
                          type="datetime-local"
                          className="max-w-[220px]"
                          value={rescheduleTime}
                          onChange={(e) => setRescheduleTime(e.target.value)}
                        />
                        <Button size="sm" onClick={() => handleReschedule(appt.id)}>
                          Save
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => setRescheduleId(null)}>
                          Cancel
                        </Button>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <a
                      href={buildGoogleCalendarUrl({
                        leadName: appt.lead?.name ?? "Buyer",
                        projectName: appt.project?.name ?? "Property Site Visit",
                        location: appt.project?.location
                          ? `${appt.project.location}${appt.project.city ? `, ${appt.project.city}` : ""}`
                          : undefined,
                        startIso: appt.scheduled_at,
                        durationMinutes: appt.duration_minutes ?? 60,
                        notes: appt.notes,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="v-link-hover inline-flex h-8 items-center gap-1 rounded-full border border-[#E3E2DC] bg-white px-3 text-xs font-medium text-[#111111] hover:border-[#111111]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" /> Add to Calendar
                    </a>
                    {(appt.status === "scheduled" || appt.status === "rescheduled") && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => {
                            setRescheduleId(appt.id);
                            setRescheduleTime("");
                          }}
                        >
                          Reschedule
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => handleStatus(appt.id, "completed")}>
                          Complete
                        </Button>
                        <Button size="sm" variant="ghost" onClick={() => handleStatus(appt.id, "cancelled")}>
                          Cancel
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
