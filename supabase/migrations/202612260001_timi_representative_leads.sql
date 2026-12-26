create table if not exists public.timi_leads (
  id uuid primary key default gen_random_uuid(),
  profile_id uuid not null references public.timi_profiles(id) on delete cascade,
  name text not null check (char_length(name) between 2 and 80),
  email text not null check (char_length(email) between 5 and 254),
  whatsapp text,
  message text,
  status text not null default 'new'
    check (status in ('new','contacted','qualified','not_interested')),
  consent_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists timi_leads_profile_created_idx
  on public.timi_leads(profile_id, created_at desc);

create index if not exists timi_leads_profile_status_idx
  on public.timi_leads(profile_id, status, created_at desc);

alter table public.timi_leads enable row level security;
revoke all on public.timi_leads from public, anon, authenticated;
grant select, insert, update, delete on public.timi_leads to service_role;

comment on table public.timi_leads is
  'Private contact requests submitted through representative replicated TIMI Pages; accessible only through authenticated server routes.';
