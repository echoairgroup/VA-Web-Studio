-- VA Web Studio: private project enquiry storage and administrator-only access.
-- Apply this migration to the Supabase project used by this application.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.project_requests (
  id uuid primary key default gen_random_uuid(),
  request_code text not null unique default (
    'VAW-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8))
  ),
  airline_name text not null,
  contact_name text not null,
  contact_email text not null,
  status text not null default 'new'
    check (status in (
      'new', 'reviewing', 'awaiting_information', 'proposal_sent', 'accepted',
      'in_development', 'client_review', 'completed', 'declined', 'archived'
    )),
  budget_range text,
  target_timeline text,
  payload jsonb not null,
  attachments jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists project_requests_created_at_idx
  on public.project_requests (created_at desc);
create index if not exists project_requests_status_idx
  on public.project_requests (status, created_at desc);

create table if not exists public.project_request_notes (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.project_requests(id) on delete cascade,
  author_id uuid not null references auth.users(id) on delete restrict,
  body text not null check (char_length(body) between 1 and 4000),
  created_at timestamptz not null default now()
);
create index if not exists project_request_notes_request_idx
  on public.project_request_notes (request_id, created_at desc);

create table if not exists public.project_request_events (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.project_requests(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  event_type text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists project_request_events_request_idx
  on public.project_request_events (request_id, created_at desc);

create table if not exists private.request_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);
create index if not exists request_rate_limits_window_idx
  on private.request_rate_limits (window_started_at);

alter table public.project_requests enable row level security;
alter table public.project_request_notes enable row level security;
alter table public.project_request_events enable row level security;

revoke all on public.project_requests from anon, authenticated;
revoke all on public.project_request_notes from anon, authenticated;
revoke all on public.project_request_events from anon, authenticated;

grant select, update on public.project_requests to authenticated;
grant select, insert on public.project_request_notes to authenticated;
grant select, insert on public.project_request_events to authenticated;

drop policy if exists "Administrators can read project requests" on public.project_requests;
create policy "Administrators can read project requests"
  on public.project_requests for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Administrators can update project requests" on public.project_requests;
create policy "Administrators can update project requests"
  on public.project_requests for update to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Administrators can read project notes" on public.project_request_notes;
create policy "Administrators can read project notes"
  on public.project_request_notes for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Administrators can add project notes" on public.project_request_notes;
create policy "Administrators can add project notes"
  on public.project_request_notes for insert to authenticated
  with check (
    (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    and author_id = (select auth.uid())
  );

drop policy if exists "Administrators can read project events" on public.project_request_events;
create policy "Administrators can read project events"
  on public.project_request_events for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Administrators can add project events" on public.project_request_events;
create policy "Administrators can add project events"
  on public.project_request_events for insert to authenticated
  with check (
    (select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'
    and actor_id = (select auth.uid())
  );

create or replace function private.set_project_request_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_project_request_updated_at on public.project_requests;
create trigger set_project_request_updated_at
before update on public.project_requests
for each row execute function private.set_project_request_updated_at();

-- This function is callable only with the server-side Supabase secret.
-- Rate limiting is atomic in Postgres; raw IP addresses are never stored.
create or replace function public.submit_project_request(
  p_request_id uuid,
  p_payload jsonb,
  p_ip_hash text
)
returns table(request_id uuid, request_code text)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
  v_id uuid;
  v_code text;
begin
  if p_request_id is null or p_payload is null or p_ip_hash is null or length(p_ip_hash) < 32 then
    raise exception 'invalid_request' using errcode = '22023';
  end if;

  delete from private.request_rate_limits
  where window_started_at < now() - interval '24 hours';

  insert into private.request_rate_limits as limits (ip_hash, window_started_at, request_count)
  values (p_ip_hash, now(), 1)
  on conflict (ip_hash) do update
    set window_started_at = case
          when limits.window_started_at <= now() - interval '15 minutes' then now()
          else limits.window_started_at
        end,
        request_count = case
          when limits.window_started_at <= now() - interval '15 minutes' then 1
          else limits.request_count + 1
        end
  returning request_count into v_count;

  if v_count > 3 then
    raise exception 'rate_limit_exceeded' using errcode = 'P0001';
  end if;

  insert into public.project_requests (
    id, airline_name, contact_name, contact_email, budget_range, target_timeline, payload
  )
  values (
    p_request_id,
    p_payload #>> '{airline,name}',
    p_payload #>> '{contact,name}',
    p_payload #>> '{contact,email}',
    p_payload #>> '{plan,budget}',
    p_payload #>> '{plan,timeline}',
    p_payload
  )
  returning id, project_requests.request_code into v_id, v_code;

  insert into public.project_request_events (request_id, event_type, details)
  values (v_id, 'submitted', jsonb_build_object('channel', 'public_request'));

  return query select v_id, v_code;
end;
$$;

revoke all on function public.submit_project_request(uuid, jsonb, text) from public, anon, authenticated;
grant execute on function public.submit_project_request(uuid, jsonb, text) to service_role;

-- Enquiry files are stored in a private bucket. Access is mediated by
-- authenticated server routes that issue short-lived signed URLs.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'request-assets',
  'request-assets',
  false,
  4194304,
  array['image/jpeg', 'image/png', 'image/webp', 'application/pdf']
)
on conflict (id) do update set
  public = false,
  file_size_limit = 4194304,
  allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

comment on table public.project_requests is 'Private project enquiries received by VA Web Studio.';
comment on table public.project_request_notes is 'Private administrator notes attached to project enquiries.';
comment on table public.project_request_events is 'Private audit trail for project enquiry changes.';