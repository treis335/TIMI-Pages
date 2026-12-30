create table if not exists public.timi_announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(btrim(title)) between 3 and 120),
  body text not null check (char_length(btrim(body)) between 3 and 3000),
  category text not null default 'update' check (category in ('product', 'update', 'campaign', 'news')),
  published boolean not null default true,
  published_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

create index if not exists timi_announcements_published_idx
  on public.timi_announcements (published_at desc)
  where published = true;

alter table public.timi_announcements enable row level security;
revoke all on table public.timi_announcements from anon, authenticated;
grant select, insert, update, delete on table public.timi_announcements to service_role;
