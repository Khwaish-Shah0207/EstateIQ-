-- =============================================================================
-- EstateIQ: Migration 003 — Messaging Status Tracking & Lead Person Matching
-- Forward-only, minimal, idempotent. Does NOT drop, rename, or reset data.
-- =============================================================================

-- 1. Add opened_at timestamp to follow_up_drafts
alter table public.follow_up_drafts
  add column if not exists opened_at timestamptz;

-- 2. Extend follow_up_drafts status check constraint to include 'opened'
-- Lifecycle: pending (Draft) -> approved -> opened (Opened in App) -> sent (Sent Confirmed) | rejected
do $$
declare
  cname text;
begin
  select conname into cname
  from pg_constraint
  where conrelid = 'public.follow_up_drafts'::regclass
    and contype = 'c'
    and pg_get_constraintdef(oid) ilike '%status%';

  if cname is not null then
    execute format('alter table public.follow_up_drafts drop constraint %I', cname);
  end if;
end $$;

alter table public.follow_up_drafts
  add constraint follow_up_drafts_status_check
  check (status in ('pending', 'approved', 'opened', 'rejected', 'sent'));

-- 3. Add normalized_phone to leads for fast, consistent duplicate person matching
alter table public.leads
  add column if not exists normalized_phone text;

-- Backfill normalized_phone safely for existing leads (Indian 10-digit -> +91XXXXXXXXXX)
update public.leads
set normalized_phone = case
  when phone is null or btrim(phone) = '' then null
  when length(regexp_replace(phone, '\D', '', 'g')) = 10
       and left(regexp_replace(phone, '\D', '', 'g'), 1) in ('6','7','8','9')
    then '+91' || regexp_replace(phone, '\D', '', 'g')
  when length(regexp_replace(phone, '\D', '', 'g')) = 12
       and left(regexp_replace(phone, '\D', '', 'g'), 2) = '91'
    then '+' || regexp_replace(phone, '\D', '', 'g')
  when length(regexp_replace(phone, '\D', '', 'g')) >= 8
       and length(regexp_replace(phone, '\D', '', 'g')) <= 15
    then '+' || regexp_replace(phone, '\D', '', 'g')
  else null
end
where normalized_phone is null and phone is not null;

create index if not exists idx_leads_normalized_phone on public.leads (normalized_phone);

-- Prevent concurrent duplicate inserts for the exact same (normalized_phone + normalized name)
-- while still allowing same phone + different name (flagged for agent review, never auto-merged).
create unique index if not exists idx_leads_unique_person_phone_name
  on public.leads (normalized_phone, lower(btrim(name)))
  where normalized_phone is not null;
