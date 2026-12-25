create extension if not exists pgcrypto;

create table if not exists public.timi_orders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  whatsapp text not null,
  bio text not null,
  city text,
  photo_url text,
  status text not null default 'request_received'
    check (status in ('request_received','payment_pending','active','expired','cancelled')),
  consent_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists public.timi_profiles (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null unique references public.timi_orders(id) on delete restrict,
  slug text not null unique,
  name text not null,
  bio text not null,
  whatsapp text not null,
  city text,
  photo_url text,
  active boolean not null default true,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

alter table public.timi_orders enable row level security;
alter table public.timi_profiles enable row level security;
revoke all on public.timi_orders from anon, authenticated;
revoke all on public.timi_profiles from anon, authenticated;
grant select on public.timi_profiles to anon, authenticated;

drop policy if exists "Public can view active TIMI profiles" on public.timi_profiles;
create policy "Public can view active TIMI profiles"
  on public.timi_profiles for select to anon, authenticated
  using (active = true and expires_at > now());

create index if not exists timi_orders_status_created_idx on public.timi_orders(status, created_at desc);
create index if not exists timi_profiles_active_expiry_idx on public.timi_profiles(active, expires_at);
