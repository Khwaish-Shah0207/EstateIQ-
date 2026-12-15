-- =============================================================================
-- EstateIQ: Initial Database Schema Migration
-- Run this SQL in the Supabase SQL Editor (or via Supabase CLI).
-- =============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- -----------------------------------------------------------------------------
-- 1. PROFILES (extends Supabase auth.users)
-- -----------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default 'Sales Agent',
  email text not null unique,
  role text not null default 'agent' check (role in ('admin', 'agent')),
  created_at timestamptz not null default now()
);

-- Automatically create a profile row when a new user signs up in Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data ->> 'role', 'agent')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- -----------------------------------------------------------------------------
-- 2. PROJECTS (Real Estate Inventory)
-- -----------------------------------------------------------------------------
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  location text not null,
  city text not null,
  property_types text[] not null default '{}',
  min_price numeric(14, 2) not null, -- INR (e.g., 7500000 = 75 Lakh)
  max_price numeric(14, 2) not null, -- INR (e.g., 15000000 = 1.5 Cr)
  price_display text not null,
  available_units integer not null default 0 check (available_units >= 0),
  total_units integer not null default 0 check (total_units >= 0),
  description text not null,
  highlights text[] not null default '{}',
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 3. LEADS (Prospective Buyers)
-- -----------------------------------------------------------------------------
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text,
  email text,
  source text not null default 'Manual' check (source in ('Website', 'Chat', 'CSV Import', 'Manual')),
  stage text not null default 'New' check (stage in ('New', 'Qualified', 'Visit', 'Booked')),
  preferred_project_id uuid references public.projects (id) on delete set null,
  preferred_location text,
  property_type text,
  budget_min numeric(14, 2),
  budget_max numeric(14, 2),
  budget_display text,
  purchase_timeline text,
  language_pref text not null default 'en' check (language_pref in ('en', 'hinglish')),
  score integer not null default 0 check (score >= 0 and score <= 100),
  score_tier text not null default 'Cold' check (score_tier in ('Hot', 'Warm', 'Cold')),
  score_reasons jsonb not null default '[]'::jsonb,
  ai_summary text,
  notes text,
  assigned_to uuid references public.profiles (id) on delete set null,
  first_response_at timestamptz,
  last_contacted_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 4. CONVERSATIONS (AI Qualification Sessions)
-- -----------------------------------------------------------------------------
create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  channel text not null default 'web_chat' check (channel in ('web_chat', 'agent_chat')),
  language text not null default 'en' check (language in ('en', 'hinglish')),
  status text not null default 'active' check (status in ('active', 'completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 5. MESSAGES (Chat History)
-- -----------------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations (id) on delete cascade,
  lead_id uuid not null references public.leads (id) on delete cascade,
  role text not null check (role in ('user', 'assistant', 'system')),
  content text not null,
  extracted_data jsonb,
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 6. APPOINTMENTS (Site Visits)
-- -----------------------------------------------------------------------------
create table if not exists public.appointments (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  project_id uuid not null references public.projects (id) on delete cascade,
  scheduled_at timestamptz not null,
  duration_minutes integer not null default 60 check (duration_minutes > 0),
  status text not null default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled', 'rescheduled')),
  notes text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Prevent double-booking the exact same project slot for active visits
create unique index if not exists idx_appointments_unique_active_slot
  on public.appointments (project_id, scheduled_at)
  where status in ('scheduled', 'rescheduled');

-- -----------------------------------------------------------------------------
-- 7. FOLLOW_UP_DRAFTS (Human-Approved Outbound Messages)
-- -----------------------------------------------------------------------------
create table if not exists public.follow_up_drafts (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  type text not null check (type in ('welcome', 'post_qualification', 'post_visit', 'reminder')),
  channel text not null default 'WhatsApp' check (channel in ('WhatsApp', 'SMS', 'Email')),
  subject text,
  body text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected', 'sent')),
  created_by uuid references public.profiles (id) on delete set null,
  reviewed_by uuid references public.profiles (id) on delete set null,
  reviewed_at timestamptz,
  sent_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 8. CALL_SUMMARIES (AI-Summarized Call Transcripts)
-- -----------------------------------------------------------------------------
create table if not exists public.call_summaries (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  transcript text not null,
  summary text not null,
  requirements text,
  budget_mentioned text,
  location_mentioned text,
  timeline_mentioned text,
  concerns jsonb not null default '[]'::jsonb,
  key_points jsonb not null default '[]'::jsonb,
  suggested_actions jsonb not null default '[]'::jsonb,
  recommended_followup text,
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- 9. ACTIVITIES (Immutable-Style Audit & Timeline Log)
-- -----------------------------------------------------------------------------
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads (id) on delete cascade,
  type text not null,
  title text not null,
  description text,
  metadata jsonb not null default '{}'::jsonb,
  actor_name text not null default 'System',
  created_at timestamptz not null default now()
);

-- -----------------------------------------------------------------------------
-- INDEXES (For fast dashboard, filtering, and timeline queries)
-- -----------------------------------------------------------------------------
create index if not exists idx_leads_stage on public.leads (stage);
create index if not exists idx_leads_score_tier on public.leads (score_tier);
create index if not exists idx_leads_created_at on public.leads (created_at desc);
create index if not exists idx_leads_updated_at on public.leads (updated_at desc);
create index if not exists idx_conversations_lead_id on public.conversations (lead_id);
create index if not exists idx_messages_conversation_id on public.messages (conversation_id, created_at asc);
create index if not exists idx_messages_lead_id on public.messages (lead_id, created_at asc);
create index if not exists idx_appointments_scheduled_at on public.appointments (scheduled_at asc);
create index if not exists idx_appointments_lead_id on public.appointments (lead_id);
create index if not exists idx_follow_up_drafts_status on public.follow_up_drafts (status, created_at desc);
create index if not exists idx_follow_up_drafts_lead_id on public.follow_up_drafts (lead_id);
create index if not exists idx_call_summaries_lead_id on public.call_summaries (lead_id, created_at desc);
create index if not exists idx_activities_lead_id on public.activities (lead_id, created_at desc);
create index if not exists idx_activities_created_at on public.activities (created_at desc);

-- -----------------------------------------------------------------------------
-- UPDATED_AT TRIGGER HELPER
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_leads_updated_at on public.leads;
create trigger trg_leads_updated_at
  before update on public.leads
  for each row execute procedure public.set_updated_at();

drop trigger if exists trg_conversations_updated_at on public.conversations;
create trigger trg_conversations_updated_at
  before update on public.conversations
  for each row execute procedure public.set_updated_at();

drop trigger if exists trg_appointments_updated_at on public.appointments;
create trigger trg_appointments_updated_at
  before update on public.appointments
  for each row execute procedure public.set_updated_at();

drop trigger if exists trg_follow_up_drafts_updated_at on public.follow_up_drafts;
create trigger trg_follow_up_drafts_updated_at
  before update on public.follow_up_drafts
  for each row execute procedure public.set_updated_at();

drop trigger if exists trg_call_summaries_updated_at on public.call_summaries;
create trigger trg_call_summaries_updated_at
  before update on public.call_summaries
  for each row execute procedure public.set_updated_at();

-- -----------------------------------------------------------------------------
-- ROW LEVEL SECURITY (RLS)
-- Authenticated CRM users (agents & admins) can read and manage CRM records.
-- Anonymous public users access projects read-only and submit leads/chats via
-- server-side Next.js API routes that use the service_role key.
-- -----------------------------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.leads enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.appointments enable row level security;
alter table public.follow_up_drafts enable row level security;
alter table public.call_summaries enable row level security;
alter table public.activities enable row level security;

-- Profiles
create policy "Authenticated users can view profiles"
  on public.profiles for select to authenticated using (true);
create policy "Users can update own profile"
  on public.profiles for update to authenticated using (auth.uid() = id);

-- Projects (also readable on public lead capture form)
create policy "Anyone can view projects"
  on public.projects for select to anon, authenticated using (true);
create policy "Authenticated users can manage projects"
  on public.projects for all to authenticated using (true) with check (true);

-- Leads
create policy "Authenticated users can manage leads"
  on public.leads for all to authenticated using (true) with check (true);

-- Conversations
create policy "Authenticated users can manage conversations"
  on public.conversations for all to authenticated using (true) with check (true);

-- Messages
create policy "Authenticated users can manage messages"
  on public.messages for all to authenticated using (true) with check (true);

-- Appointments
create policy "Authenticated users can manage appointments"
  on public.appointments for all to authenticated using (true) with check (true);

-- Follow-up drafts
create policy "Authenticated users can manage follow-up drafts"
  on public.follow_up_drafts for all to authenticated using (true) with check (true);

-- Call summaries
create policy "Authenticated users can manage call summaries"
  on public.call_summaries for all to authenticated using (true) with check (true);

-- Activities
create policy "Authenticated users can manage activities"
  on public.activities for all to authenticated using (true) with check (true);
