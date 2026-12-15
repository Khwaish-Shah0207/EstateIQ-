/**
 * Generates an RFC 5545 compliant .ics calendar file string for a site visit appointment.
 */
function formatICSDate(date: Date): string {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeICSText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

export function generateAppointmentICS(params: {
  id: string;
  leadName: string;
  projectName: string;
  location: string;
  startIso: string;
  durationMinutes: number;
  notes?: string | null;
}): string {
  const start = new Date(params.startIso);
  const end = new Date(start.getTime() + params.durationMinutes * 60_000);
  const now = new Date();

  const summary = `Site Visit: ${params.projectName} — ${params.leadName}`;
  const description = [
    `EstateIQ scheduled site visit for ${params.leadName}.`,
    `Project: ${params.projectName}`,
    `Location: ${params.location}`,
    params.notes ? `Notes: ${params.notes}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EstateIQ//Real Estate CRM//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${params.id}@estateiq.app`,
    `DTSTAMP:${formatICSDate(now)}`,
    `DTSTART:${formatICSDate(start)}`,
    `DTEND:${formatICSDate(end)}`,
    `SUMMARY:${escapeICSText(summary)}`,
    `LOCATION:${escapeICSText(params.location)}`,
    `DESCRIPTION:${escapeICSText(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}
