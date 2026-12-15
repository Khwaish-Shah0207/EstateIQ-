# EstateIQ — AI Real Estate Sales & Lead Management Platform

EstateIQ is a full-stack, deployment-ready AI-powered real estate CRM built with **Next.js (App Router + TypeScript)**, **Tailwind CSS**, **Supabase PostgreSQL & Auth**, and **Groq API**.

It helps real estate sales teams immediately answer:
- **Which leads need attention right now?** (Prioritized Today Queue + hot & stale alerts)
- **Which buyers are most likely to purchase?** (0–100 deterministic scoring & Hot/Warm/Cold tiers)
- **Why is a lead scored that way?** (Transparent, rule-based point breakdowns)
- **What should the agent do next?** (Property matching, AI call summaries, site visits, human-approved follow-up drafts)

---

## Demo Login

Use the **Try Demo Account** button on `/login`, or enter these credentials directly (authenticates through Supabase Auth):

- **Email:** `demo@estateiq.app`
- **Password:** `EstateIQ#Demo2026`
- **Role:** `agent` (profile stored in `public.profiles`)

To create or reset the demo user on a fresh Supabase project:
```bash
npm run seed:demo
```

---

## Architecture & Navigation

```text
Browser (Next.js App Router + Tailwind CSS)
  │
  ├── Public Buyer Views (no login required)
  │     ├── /capture  ──► POST /api/public/leads   (Supabase service_role, server-only)
  │     └── /chat     ──► POST /api/public/chat    (Groq API + Zod validation + scoring)
  │
  └── Authenticated CRM Workspace (Supabase Auth cookie sessions + RLS)
        ├── /             Dashboard (KPIs, Today Queue, alerts, visits, activity)
        ├── /leads        Leads (search, filters, manual create, CSV import)
        ├── /leads/[id]   Lead Details (edit, score reasons, matches, AI chat, call summaries, visits, drafts)
        ├── /pipeline     Pipeline (drag-and-drop Kanban: New → Qualified → Visit → Booked)
        ├── /visits       Site Visits (double-booking prevention, reschedule/cancel, reminders, .ics)
        ├── /follow-ups   Follow-up Drafts (human-in-the-loop approval queue)
        └── /settings     Settings & Inventory (integration status + 3 sample projects)
```

### Key Technical Decisions

1. **Deterministic Lead Scoring (`src/lib/scoring.ts`) vs LLM Scoring**
   - AI extracts structured buyer facts (`budget`, `location`, `property_type`, `timeline`).
   - Actual scores (0–100) are calculated using deterministic TypeScript rules:
     - **Budget compatibility:** 0–30 pts
     - **Purchase timeline urgency:** 0–25 pts
     - **Location preference match:** 0–20 pts
     - **Engagement & completeness:** 0–25 pts
   - Identical inputs always produce reproducible, auditable, explainable scores with zero LLM hallucinations.

2. **Groq AI Integration (`src/lib/groq.ts`, `src/lib/ai-service.ts`)**
   - Model configuration is centralized in `src/lib/groq.ts` (`process.env.GROQ_MODEL || "openai/gpt-oss-120b"`).
   - Every AI call uses `response_format: { type: "json_object" }` with generous `max_tokens` for reasoning models and is validated with **Zod** before persisting to Supabase.
   - Powers English & Hindi/Hinglish buyer qualification, personalized follow-up draft generation, and call transcript summarization.

3. **Security, Grants & Row Level Security (RLS)**
   - **Never disable RLS globally.** All 9 CRM tables keep RLS enabled.
   - PostgreSQL checks **table-level `GRANT`s before RLS policies**. Migration [`supabase/migrations/002_fix_grants_and_rls.sql`](supabase/migrations/002_fix_grants_and_rls.sql) grants:
     - `anon`: `SELECT` on `public.projects` only (for the public `/capture` form).
     - `authenticated`: CRUD on CRM tables (`SELECT, UPDATE` on `profiles`, gated by `auth.uid() = id` for updates).
   - `SUPABASE_SERVICE_ROLE_KEY` and `GROQ_API_KEY` are strictly server-side and never imported in client components.

4. **Double-Booking Prevention**
   - `POST /api/appointments` performs an application-level conflict check **and** PostgreSQL enforces a partial unique index (`idx_appointments_unique_active_slot`) on `(project_id, scheduled_at) WHERE status IN ('scheduled', 'rescheduled')`.

5. **Human-in-the-Loop Follow-ups**
   - No message is ever auto-sent to customers. All drafts enter a `pending` queue for an agent to **Approve, Edit, Reject, Copy, or Mark as Sent**.

---

## Database Schema

SQL migrations:
1. [`supabase/migrations/001_initial_schema.sql`](supabase/migrations/001_initial_schema.sql) — tables, triggers, indexes, RLS policies.
2. [`supabase/migrations/002_fix_grants_and_rls.sql`](supabase/migrations/002_fix_grants_and_rls.sql) — explicit `anon`/`authenticated` table grants + verified RLS policies.

Tables: `profiles`, `projects`, `leads`, `conversations`, `messages`, `appointments`, `follow_up_drafts`, `call_summaries`, `activities`.

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in your credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
   SUPABASE_SERVICE_ROLE_KEY=your-supabase-service-role-key
   GROQ_API_KEY=gsk_your-groq-api-key
   GROQ_MODEL=openai/gpt-oss-120b
   ```

3. **Run SQL migrations** in the Supabase SQL Editor:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_fix_grants_and_rls.sql`

4. **Seed sample data & demo agent:**
   ```bash
   npm run seed
   npm run seed:demo
   ```

5. **Start the dev server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) and click **Try Demo Account** on `/login`.

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in [vercel.com](https://vercel.com).
3. Add all 5 environment variables from `.env.local` in **Vercel → Project Settings → Environment Variables**.
4. Deploy.
5. In Supabase → **Authentication → URL Configuration**, add your Vercel deployment URL to **Site URL** and **Redirect URLs**.

---

## Feature Status

### 1. Implemented
- Supabase Auth login/signup + confirmed Demo Agent account (`Try Demo Account`)
- Dashboard with KPIs (`Total Leads`, `New Leads`, `Hot Leads`, `Upcoming Visits`, `Pending Follow-ups`), Today queue, stale-lead alerts, upcoming visits, and recent activity
- Public lead capture form (`/capture`) and conversational AI capture (`/chat`)
- Full lead management: create, view, edit (with auto-rescore), search/filter, CSV import with sample template
- Deterministic 0–100 explainable lead scoring (Hot / Warm / Cold) with point breakdowns
- Property recommendations across 3 seeded projects (*Apex Crest Residences*, *Veridian Park Villas*, *Horizon Business Lofts*)
- English & Hindi/Hinglish buyer qualification via Groq (`openai/gpt-oss-120b`) with Zod validation
- Call transcript summarization with edit & task approval
- Drag-and-drop Kanban pipeline (`New`, `Qualified`, `Visit`, `Booked`) persisted to Supabase
- Site-visit scheduling with DB-level double-booking prevention, reschedule/cancel/complete, 24h reminder drafts, and `.ics` download
- Human-in-the-loop Follow-up Drafts queue (Approve / Edit / Reject / Copy / Mark as Sent)
- Settings & Inventory page displaying all 3 projects, inventory bars, and live integration checks
- Complete activity timeline across leads and actions

### 2. Partially Implemented
- **Stale-lead & reminder alerts**: Computed dynamically on the Dashboard and triggered via a manual button on `/visits` (no background cron job yet).
- **Multi-role profiles**: `profiles.role` supports `agent` and `admin`, though all authenticated agents currently share the workspace dataset.

### 3. Planned Future Enhancements
- Automated WhatsApp/SMS/email delivery
- Audio transcription and recording upload (Groq Whisper)
- Google Calendar synchronisation
- Telephony and power dialler
- Advanced reporting & conversion analytics
- Multi-agent team management and lead assignment rules

---

## Assumptions, Trade-offs & AI Tools Disclosure

- **Assumptions & Trade-offs**:
  - Kept stack intentionally minimal (no LangChain, Redis, vector DBs, or separate Python backend) for maintainability and interview clarity.
  - Outbound messaging uses copy + manual "Mark as Sent" instead of paid WhatsApp/SMS/email APIs.
  - Currency parsing defaults to INR (Lakh / Crore heuristics).
- **AI Tools Disclosure**:
  - AI coding assistance was used to accelerate scaffolding, UI authoring, SQL migration drafting, and documentation.
  - Application runtime AI features use the **Groq API** (`openai/gpt-oss-120b`) strictly server-side with **Zod** validation and deterministic rule-based scoring.
