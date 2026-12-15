"use client";

import * as React from "react";
import Link from "next/link";
import Papa from "papaparse";
import {
  Download,
  Loader2,
  Plus,
  Search,
  Upload,
  X,
} from "lucide-react";
import {
  Button,
  Card,
  EmptyState,
  Input,
  Select,
  StageBadge,
  Textarea,
  TierBadge,
} from "@/components/ui";
import { formatCurrencyText, timeAgo } from "@/lib/utils";
import type { Lead, Project } from "@/types/database";

export default function LeadsPage() {
  const [leads, setLeads] = React.useState<Lead[]>([]);
  const [projects, setProjects] = React.useState<Project[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [toast, setToast] = React.useState<string | null>(null);

  // Filters
  const [search, setSearch] = React.useState("");
  const [stageFilter, setStageFilter] = React.useState("all");
  const [tierFilter, setTierFilter] = React.useState("all");
  const [sourceFilter, setSourceFilter] = React.useState("all");

  // Modals
  const [showAdd, setShowAdd] = React.useState(false);
  const [showImport, setShowImport] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [form, setForm] = React.useState({
    name: "",
    phone: "",
    email: "",
    source: "Manual",
    stage: "New",
    preferred_project_id: "",
    preferred_location: "",
    property_type: "",
    budget: "",
    purchase_timeline: "",
    notes: "",
  });

  const loadLeads = React.useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (stageFilter !== "all") params.set("stage", stageFilter);
      if (tierFilter !== "all") params.set("tier", tierFilter);
      if (sourceFilter !== "all") params.set("source", sourceFilter);

      const res = await fetch(`/api/leads?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to load leads");
      setLeads(data.leads ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load leads.");
    } finally {
      setLoading(false);
    }
  }, [search, stageFilter, tierFilter, sourceFilter]);

  React.useEffect(() => {
    const t = setTimeout(loadLeads, 200);
    return () => clearTimeout(t);
  }, [loadLeads]);

  React.useEffect(() => {
    fetch("/api/projects")
      .then((r) => r.json())
      .then((d) => setProjects(d.projects ?? []))
      .catch(() => {});
  }, []);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  }

  async function handleCreateLead(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create lead");
      setShowAdd(false);
      setForm({
        name: "",
        phone: "",
        email: "",
        source: "Manual",
        stage: "New",
        preferred_project_id: "",
        preferred_location: "",
        property_type: "",
        budget: "",
        purchase_timeline: "",
        notes: "",
      });
      notify(`Created lead "${data.lead.name}" (Score: ${data.lead.score})`);
      loadLeads();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save lead");
    } finally {
      setSaving(false);
    }
  }

  function downloadSampleCSV() {
    const sample = [
      "name,phone,email,preferred_location,property_type,budget,purchase_timeline,notes",
      "Riya Kapoor,+91 98100 12345,riya.kapoor@example.com,Whitefield,3 BHK Apartment,1.2 Cr,0-3 months,Prefers east facing",
      "Sameer Joshi,+91 98200 23456,sameer.j@example.com,Gachibowli,2 BHK Loft,85L,3-6 months,Investor inquiry",
      "Kavya Menon,+91 98300 34567,kavya.m@example.com,Sarjapur Road,4 BHK Villa,2.5 Cr,Immediate,Relocating next month",
    ].join("\n");
    const blob = new Blob([sample], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "estateiq-sample-leads.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleCSVUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSaving(true);
    setError(null);

    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: async (results) => {
        try {
          const rows = results.data
            .map((r) => ({
              name: (r.name || r.Name || r["Full Name"] || "").trim(),
              phone: (r.phone || r.Phone || "").trim(),
              email: (r.email || r.Email || "").trim(),
              preferred_location: (r.preferred_location || r.location || r.Location || "").trim(),
              property_type: (r.property_type || r.type || "").trim(),
              budget: (r.budget || r.Budget || "").trim(),
              purchase_timeline: (r.purchase_timeline || r.timeline || r.Timeline || "").trim(),
              notes: (r.notes || r.Notes || "").trim(),
            }))
            .filter((r) => r.name.length > 0);

          if (rows.length === 0) {
            throw new Error("No valid rows found. Ensure your CSV has a 'name' column.");
          }

          const res = await fetch("/api/leads/import", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ rows }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Import failed");
          setShowImport(false);
          notify(`Imported ${data.importedCount} leads successfully!`);
          loadLeads();
        } catch (err) {
          setError(err instanceof Error ? err.message : "CSV import failed.");
        } finally {
          setSaving(false);
          e.target.value = "";
        }
      },
      error: (err) => {
        setError(`CSV parse error: ${err.message}`);
        setSaving(false);
      },
    });
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="v-label mb-1 text-[#5C5C57]">Buyer Directory</p>
          <h1 className="v-h3 text-[#111111]">Leads</h1>
          <p className="mt-1 text-sm text-[#5C5C57]">
            Search, filter, score, and manage all prospective buyers ({leads.length} shown).
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" onClick={() => setShowImport(true)}>
            <Upload className="h-4 w-4" />
            Import CSV
          </Button>
          <Button onClick={() => setShowAdd(true)}>
            <Plus className="h-4 w-4" />
            Add Lead
          </Button>
        </div>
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

      {/* Filters */}
      <Card>
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#A6A6A1]" />
            <Input
              className="pl-9"
              placeholder="Search name, phone, location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Select value={stageFilter} onChange={(e) => setStageFilter(e.target.value)}>
            <option value="all">All Stages</option>
            <option value="New">New</option>
            <option value="Qualified">Qualified</option>
            <option value="Visit">Visit</option>
            <option value="Booked">Booked</option>
          </Select>
          <Select value={tierFilter} onChange={(e) => setTierFilter(e.target.value)}>
            <option value="all">All Tiers</option>
            <option value="Hot">Hot (70–100)</option>
            <option value="Warm">Warm (42–69)</option>
            <option value="Cold">Cold (0–41)</option>
          </Select>
          <Select value={sourceFilter} onChange={(e) => setSourceFilter(e.target.value)}>
            <option value="all">All Sources</option>
            <option value="Website">Website</option>
            <option value="Chat">Chat</option>
            <option value="CSV Import">CSV Import</option>
            <option value="Manual">Manual</option>
          </Select>
        </div>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-12 text-sm text-[#5C5C57]">
            <Loader2 className="mr-2 h-4 w-4 animate-spin text-[#111111]" />
            Loading leads...
          </div>
        ) : leads.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title="No matching leads"
              description="Try clearing your filters, adding a lead manually, or importing a sample CSV."
              action={
                <Button variant="outline" size="sm" onClick={() => setShowAdd(true)}>
                  Add first lead
                </Button>
              }
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[#E3E2DC] bg-[#F7F6F2] text-[11px] font-semibold uppercase tracking-wider text-[#5C5C57]">
                <tr>
                  <th className="px-5 py-3">Buyer</th>
                  <th className="px-4 py-3">Stage</th>
                  <th className="px-4 py-3">Score &amp; Intent</th>
                  <th className="px-4 py-3">Budget</th>
                  <th className="px-4 py-3">Location / Timeline</th>
                  <th className="px-4 py-3">Source</th>
                  <th className="px-4 py-3 text-right">Added</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3E2DC]/70">
                {leads.map((lead) => (
                  <tr key={lead.id} className="transition-colors hover:bg-[#F7F6F2]/70">
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/leads/${lead.id}`}
                        className="font-semibold text-[#111111] underline-offset-2 hover:underline"
                      >
                        {lead.name}
                      </Link>
                      <p className="text-xs text-[#5C5C57]">{lead.phone || lead.email || "No contact info"}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <StageBadge stage={lead.stage} />
                    </td>
                    <td className="px-4 py-3.5">
                      <TierBadge tier={lead.score_tier} score={lead.score} />
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#111111]">
                      {formatCurrencyText(lead.budget_display) || "—"}
                    </td>
                    <td className="px-4 py-3.5 text-xs">
                      <p className="font-medium text-[#111111]">{lead.preferred_location || "—"}</p>
                      <p className="text-[#A6A6A1]">{lead.purchase_timeline || "Timeline TBD"}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="rounded-full border border-[#E3E2DC] bg-[#F7F6F2] px-2.5 py-0.5 text-[11px] font-medium text-[#5C5C57]">
                        {lead.source}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right text-xs text-[#A6A6A1]">
                      {timeAgo(lead.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Add Lead Modal */}
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/40 p-4 backdrop-blur-[1px]">
          <Card className="w-full max-w-lg">
            <div className="flex items-center justify-between border-b border-[#E3E2DC] px-5 py-4">
              <h2 className="text-sm font-semibold text-[#111111]">Add New Lead</h2>
              <button onClick={() => setShowAdd(false)} className="text-[#A6A6A1] hover:text-[#111111]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <form onSubmit={handleCreateLead} className="space-y-3 p-5">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Name *</label>
                  <Input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Phone</label>
                  <Input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 ..."
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Email</label>
                  <Input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Preferred Project</label>
                  <Select
                    value={form.preferred_project_id}
                    onChange={(e) => setForm({ ...form, preferred_project_id: e.target.value })}
                  >
                    <option value="">None selected</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({formatCurrencyText(p.price_display)})
                      </option>
                    ))}
                  </Select>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Budget</label>
                  <Input
                    value={form.budget}
                    onChange={(e) => setForm({ ...form, budget: e.target.value })}
                    placeholder="e.g. 95L - 1.3 Cr"
                  />
                </div>
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Preferred Location</label>
                  <Input
                    value={form.preferred_location}
                    onChange={(e) => setForm({ ...form, preferred_location: e.target.value })}
                    placeholder="Whitefield, Gachibowli..."
                  />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Property Type</label>
                  <Input
                    value={form.property_type}
                    onChange={(e) => setForm({ ...form, property_type: e.target.value })}
                    placeholder="3 BHK Apartment"
                  />
                </div>
                <div>
                  <label className="v-label mb-1 block text-[#5C5C57]">Timeline</label>
                  <Input
                    value={form.purchase_timeline}
                    onChange={(e) => setForm({ ...form, purchase_timeline: e.target.value })}
                    placeholder="0-3 months"
                  />
                </div>
              </div>
              <div>
                <label className="v-label mb-1 block text-[#5C5C57]">Notes</label>
                <Textarea
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <Button type="button" variant="outline" onClick={() => setShowAdd(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={saving}>
                  {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                  Save Lead
                </Button>
              </div>
            </form>
          </Card>
        </div>
      )}

      {/* CSV Import Modal */}
      {showImport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/40 p-4 backdrop-blur-[1px]">
          <Card className="w-full max-w-md">
            <div className="flex items-center justify-between border-b border-[#E3E2DC] px-5 py-4">
              <h2 className="text-sm font-semibold text-[#111111]">Import Leads from CSV</h2>
              <button onClick={() => setShowImport(false)} className="text-[#A6A6A1] hover:text-[#111111]">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="space-y-4 p-5 text-xs text-[#5C5C57]">
              <p>
                Upload a CSV file with columns like <code className="rounded bg-[#F7F6F2] px-1 font-mono text-[#111111]">name</code>,{" "}
                <code className="rounded bg-[#F7F6F2] px-1 font-mono text-[#111111]">phone</code>,{" "}
                <code className="rounded bg-[#F7F6F2] px-1 font-mono text-[#111111]">email</code>,{" "}
                <code className="rounded bg-[#F7F6F2] px-1 font-mono text-[#111111]">preferred_location</code>,{" "}
                <code className="rounded bg-[#F7F6F2] px-1 font-mono text-[#111111]">budget</code>, and{" "}
                <code className="rounded bg-[#F7F6F2] px-1 font-mono text-[#111111]">purchase_timeline</code>. Every imported lead is automatically scored.
              </p>

              <Button type="button" variant="outline" size="sm" onClick={downloadSampleCSV}>
                <Download className="h-3.5 w-3.5" />
                Download Sample CSV Template
              </Button>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E3E2DC] bg-[#F7F6F2]/70 px-4 py-8 text-center transition-colors hover:border-[#111111] hover:bg-[#F7F6F2]">
                <Upload className="mb-2 h-6 w-6 text-[#5C5C57]" />
                <span className="text-sm font-medium text-[#111111]">
                  {saving ? "Importing..." : "Click to select CSV file"}
                </span>
                <span className="mt-1 text-[11px] text-[#A6A6A1]">Up to 200 leads per upload</span>
                <input
                  type="file"
                  accept=".csv,text/csv"
                  disabled={saving}
                  onChange={handleCSVUpload}
                  className="hidden"
                />
              </label>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
