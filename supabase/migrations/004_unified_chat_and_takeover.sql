-- =============================================================================
-- EstateIQ: Migration 004 — Unified 2-Participant Chat, Human Takeover & Realtime
-- Minimal, backward-compatible, idempotent. Preserves all existing records.
-- =============================================================================

-- 1. Human takeover & read-tracking fields on public.conversations
alter table public.conversations
  add column if not exists control_mode text not null default 'ai'
    check (control_mode in ('ai', 'human'));

alter table public.conversations
  add column if not exists taken_over_by uuid references public.profiles (id) on delete set null;

alter table public.conversations
  add column if not exists taken_over_at timestamptz;

alter table public.conversations
  add column if not exists last_buyer_read_at timestamptz;

alter table public.conversations
  add column if not exists last_agent_read_at timestamptz;

-- 2. Two-participant sender identity & origin audit metadata on public.messages
alter table public.messages
  add column if not exists sender_type text;

alter table public.messages
  add column if not exists generated_by text;

alter table public.messages
  add column if not exists client_message_id text;

-- Backfill existing messages safely
update public.messages
set
  sender_type = case when role = 'user' then 'buyer' else 'estateiq_agent' end,
  generated_by = case when role = 'user' then 'human' when role = 'system' then 'system' else 'ai' end
where sender_type is null or generated_by is null;

alter table public.messages
  alter column sender_type set default 'estateiq_agent',
  alter column sender_type set not null;

alter table public.messages
  alter column generated_by set default 'ai',
  alter column generated_by set not null;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.messages'::regclass
      and conname = 'messages_sender_type_check'
  ) then
    alter table public.messages
      add constraint messages_sender_type_check
      check (sender_type in ('buyer', 'estateiq_agent'));
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.messages'::regclass
      and conname = 'messages_generated_by_check'
  ) then
    alter table public.messages
      add constraint messages_generated_by_check
      check (generated_by in ('ai', 'human', 'system'));
  end if;
end $$;

-- Prevent duplicate message insertion on retries
create unique index if not exists idx_messages_unique_client_id
  on public.messages (conversation_id, client_message_id)
  where client_message_id is not null;


-- 4. Allow EstateIQ Chat while preserving historical SMS records
alter table public.follow_up_drafts
  drop constraint if exists follow_up_drafts_channel_check;

alter table public.follow_up_drafts
  add constraint follow_up_drafts_channel_check
  check (channel in ('WhatsApp', 'SMS', 'Email', 'EstateIQ Chat'));


-- 3. Enable Supabase Realtime on conversations & messages (idempotent)
do $$
begin
  alter publication supabase_realtime add table public.messages;
exception when duplicate_object then
  null;
end $$;

do $$
begin
  alter publication supabase_realtime add table public.conversations;
exception when duplicate_object then
  null;
end $$;
