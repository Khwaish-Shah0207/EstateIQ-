-- =============================================================================
-- EstateIQ: Migration 002 — Grants, Multi-Role Ownership RLS & Demo Workspace
--
-- Migration status:
--   - 001_initial_schema.sql is ALREADY APPLIED. Do NOT rerun or overwrite 001.
--   - This migration is SAFE and IDEMPOTENT (uses IF NOT EXISTS / DROP IF EXISTS).
--   - All existing data is preserved; nothing is deleted.
--
-- Access model:
--   1. admin  -> Full access to all CRM records & project inventory.
--   2. demo   -> Full interactive CRUD inside the shared demo workspace
--                (leads where is_demo = true OR assigned_to = auth.uid()).
--                Never sees real agents' private records.
--   3. agent  -> Strictly isolated ownership-based access
--                (leads where assigned_to = auth.uid() AND is_demo = false).
--   4. anon   -> Read-only access to public.projects (for /capture form).
--                Public form/chat writes go strictly through server API routes.
--
-- Child records (conversations, messages, appointments, follow_up_drafts,
-- call_summaries, activities) INHERIT access directly from their parent lead
-- via public.can_access_lead(lead_id).
-- =============================================================================

-- 1. Schema usage & table-level GRANTs
-- PostgreSQL evaluates GRANTs BEFORE RLS policies. Missing GRANTs caused
-- error 42501 ("permission denied for table leads").
grant usage on schema public to anon, authenticated;

revoke all on all tables in schema public from anon;
grant select on public.projects to anon;

grant select, update on public.profiles to authenticated;
grant select, insert, update, delete on public.projects to authenticated;
grant select, insert, update, delete on public.leads to authenticated;
grant select, insert, update, delete on public.conversations to authenticated;
grant select, insert, update, delete on public.messages to authenticated;
grant select, insert, update, delete on public.appointments to authenticated;
grant select, insert, update, delete on public.follow_up_drafts to authenticated;
grant select, insert, update, delete on public.call_summaries to authenticated;
grant select, insert, update, delete on public.activities to authenticated;
grant usage, select on all sequences in schema public to authenticated;

-- 2. Add is_demo flag on leads to isolate demo workspace from real users
alter table public.leads
  add column if not exists is_demo boolean not null default false;

create index if not exists idx_leads_assigned_to on public.leads (assigned_to);
create index if not exists idx_leads_is_demo on public.leads (is_demo);

-- 3. Allow 'demo' role alongside 'admin' and 'agent' in public.profiles
do $$
declare
  cname text;
begin
  select conname into cname
  from pg_constraint
  where conrelid = 'public.profiles'::regclass
    and contype = 'c'
    and pg_get_constraintdef(oid) ilike '%role%';

  if cname is not null then
    execute format('alter table public.profiles drop constraint %I', cname);
  end if;
end $$;

alter table public.profiles
  add constraint profiles_role_check check (role in ('admin', 'agent', 'demo'));

-- Ensure demo@estateiq.app has role = 'demo' if it already exists
update public.profiles
set role = 'demo'
where lower(email) = 'demo@estateiq.app';

-- 4. Security-definer helper functions for clean, fast RLS evaluation
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

create or replace function public.is_demo_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid()
      and (role = 'demo' or lower(email) = 'demo@estateiq.app')
  );
$$;

create or replace function public.can_access_lead(target_lead_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.leads l
    where l.id = target_lead_id
      and (
        public.is_admin()
        or l.assigned_to = auth.uid()
        or (public.is_demo_user() and l.is_demo = true)
      )
  );
$$;

revoke all on function public.is_admin() from public;
revoke all on function public.is_demo_user() from public;
revoke all on function public.can_access_lead(uuid) from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_demo_user() to authenticated;
grant execute on function public.can_access_lead(uuid) to authenticated;

-- 5. Keep RLS explicitly enabled on every CRM table
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.leads enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.appointments enable row level security;
alter table public.follow_up_drafts enable row level security;
alter table public.call_summaries enable row level security;
alter table public.activities enable row level security;

-- 6. PROFILES policies (self + admin)
drop policy if exists "Authenticated users can view profiles" on public.profiles;
drop policy if exists "Users can view own profile or admin views all" on public.profiles;
create policy "Users can view own profile or admin views all"
  on public.profiles for select to authenticated
  using (auth.uid() = id or public.is_admin());

drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users can update own profile or admin updates all" on public.profiles;
create policy "Users can update own profile or admin updates all"
  on public.profiles for update to authenticated
  using (auth.uid() = id or public.is_admin())
  with check (auth.uid() = id or public.is_admin());

-- 7. PROJECTS policies (shared catalog: readable by all, writable by admin)
drop policy if exists "Anyone can view projects" on public.projects;
create policy "Anyone can view projects"
  on public.projects for select to anon, authenticated
  using (true);

drop policy if exists "Authenticated users can manage projects" on public.projects;
drop policy if exists "Admins can manage projects" on public.projects;
create policy "Admins can manage projects"
  on public.projects for all to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- 8. LEADS policies (admin all | demo owns demo workspace | agent owns own leads)
drop policy if exists "Authenticated users can manage leads" on public.leads;
drop policy if exists "Leads select policy" on public.leads;
create policy "Leads select policy"
  on public.leads for select to authenticated
  using (
    public.is_admin()
    or assigned_to = auth.uid()
    or (public.is_demo_user() and is_demo = true)
  );

drop policy if exists "Leads insert policy" on public.leads;
create policy "Leads insert policy"
  on public.leads for insert to authenticated
  with check (
    public.is_admin()
    or (public.is_demo_user() and is_demo = true and assigned_to = auth.uid())
    or (not public.is_demo_user() and is_demo = false and assigned_to = auth.uid())
  );

drop policy if exists "Leads update policy" on public.leads;
create policy "Leads update policy"
  on public.leads for update to authenticated
  using (
    public.is_admin()
    or assigned_to = auth.uid()
    or (public.is_demo_user() and is_demo = true)
  )
  with check (
    public.is_admin()
    or assigned_to = auth.uid()
    or (public.is_demo_user() and is_demo = true)
  );

drop policy if exists "Leads delete policy" on public.leads;
create policy "Leads delete policy"
  on public.leads for delete to authenticated
  using (
    public.is_admin()
    or assigned_to = auth.uid()
    or (public.is_demo_user() and is_demo = true)
  );

-- 9. Child tables — inherit access restrictions from parent lead
drop policy if exists "Authenticated users can manage conversations" on public.conversations;
create policy "Conversations inherit lead access"
  on public.conversations for all to authenticated
  using (public.can_access_lead(lead_id))
  with check (public.can_access_lead(lead_id));

drop policy if exists "Authenticated users can manage messages" on public.messages;
create policy "Messages inherit lead access"
  on public.messages for all to authenticated
  using (public.can_access_lead(lead_id))
  with check (public.can_access_lead(lead_id));

drop policy if exists "Authenticated users can manage appointments" on public.appointments;
create policy "Appointments inherit lead access"
  on public.appointments for all to authenticated
  using (public.can_access_lead(lead_id))
  with check (public.can_access_lead(lead_id));

drop policy if exists "Authenticated users can manage follow-up drafts" on public.follow_up_drafts;
create policy "Follow-up drafts inherit lead access"
  on public.follow_up_drafts for all to authenticated
  using (public.can_access_lead(lead_id))
  with check (public.can_access_lead(lead_id));

drop policy if exists "Authenticated users can manage call summaries" on public.call_summaries;
create policy "Call summaries inherit lead access"
  on public.call_summaries for all to authenticated
  using (public.can_access_lead(lead_id))
  with check (public.can_access_lead(lead_id));

drop policy if exists "Authenticated users can manage activities" on public.activities;
create policy "Activities inherit lead access"
  on public.activities for select to authenticated
  using (
    (lead_id is not null and public.can_access_lead(lead_id))
    or (
      lead_id is null and (
        public.is_admin()
        or (public.is_demo_user() and coalesce((metadata ->> 'is_demo')::boolean, false) = true)
        or (metadata ->> 'actor_id' = auth.uid()::text)
      )
    )
  );

drop policy if exists "Activities insert policy" on public.activities;
create policy "Activities insert policy"
  on public.activities for insert to authenticated
  with check (
    (lead_id is not null and public.can_access_lead(lead_id))
    or (
      lead_id is null and (
        public.is_admin()
        or (public.is_demo_user() and coalesce((metadata ->> 'is_demo')::boolean, false) = true)
        or (metadata ->> 'actor_id' = auth.uid()::text)
      )
    )
  );

drop policy if exists "Activities update delete policy" on public.activities;
create policy "Activities update delete policy"
  on public.activities for delete to authenticated
  using (
    public.is_admin()
    or (lead_id is not null and public.can_access_lead(lead_id))
  );
