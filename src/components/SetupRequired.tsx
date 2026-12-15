import Link from "next/link";
import { Building2, CheckCircle2, KeyRound, Terminal } from "lucide-react";
import { Card, CardContent } from "./ui";

export function SetupRequired() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F7F6F2] p-6">
      <Card className="w-full max-w-xl border-[#E3E2DC]">
        <CardContent className="p-8">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#111111] text-[#D8F05E]">
              <Building2 className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-[#111111]">EstateIQ Setup Required</h1>
              <p className="text-xs text-[#5C5C57]">Connect Supabase &amp; AI keys to launch the CRM</p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-slate-600">
            <p>
              Your application is built and ready. Before logging in, copy{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono text-slate-800">
                .env.example
              </code>{" "}
              to{" "}
              <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-mono text-slate-800">
                .env.local
              </code>{" "}
              and fill in your credentials:
            </p>

            <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-4 text-xs font-mono text-slate-700">
              <div className="flex items-center gap-2">
                <KeyRound className="h-3.5 w-3.5 text-blue-600" />
                NEXT_PUBLIC_SUPABASE_URL
              </div>
              <div className="flex items-center gap-2">
                <KeyRound className="h-3.5 w-3.5 text-blue-600" />
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </div>
              <div className="flex items-center gap-2">
                <KeyRound className="h-3.5 w-3.5 text-amber-600" />
                SUPABASE_SERVICE_ROLE_KEY <span className="text-slate-400">(server-only)</span>
              </div>
              <div className="flex items-center gap-2">
                <KeyRound className="h-3.5 w-3.5 text-amber-600" />
                GROQ_API_KEY <span className="text-slate-400">(server-only)</span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Run <code className="rounded bg-slate-100 px-1 font-mono">supabase/migrations/001_initial_schema.sql</code> in the Supabase SQL Editor.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <Terminal className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                <span>
                  Run <code className="rounded bg-slate-100 px-1 font-mono">npm run seed</code> to load 3 projects and 40 sample leads.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs text-slate-600">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>
                  Restart <code className="rounded bg-slate-100 px-1 font-mono">npm run dev</code> after saving <code className="rounded bg-slate-100 px-1 font-mono">.env.local</code>.
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              <Link
                href="/capture"
                className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Preview Public Capture Form
              </Link>
              <Link
                href="/chat"
                className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-white px-4 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                Preview Public AI Chat
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
