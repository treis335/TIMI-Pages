create extension if not exists pgcrypto;
create table if not exists public.timi_orders (
 id uuid primary key default gen_random_uuid(),name text not null,email text not null,whatsapp text not null,bio text not null,city text,photo_url text,
 status text not null default 'pending' check(status in ('pending','paid','checkout_failed','refunded')),stripe_session_id text unique,paid_at timestamptz,created_at timestamptz not null default now()
);
create table if not exists public.timi_profiles (
 id uuid primary key default gen_random_uuid(),order_id uuid not null unique references public.timi_orders(id) on delete restrict,slug text not null unique,
 name text not null,bio text not null,whatsapp text not null,city text,photo_url text,active boolean not null default true,expires_at timestamptz not null,created_at timestamptz not null default now()
);
alter table public.timi_orders enable row level security;alter table public.timi_profiles enable row level security;
revoke all on public.timi_orders from anon,authenticated;revoke all on public.timi_profiles from anon,authenticated;
grant select on public.timi_profiles to anon,authenticated;
drop policy if exists "Public can view active TIMI profiles" on public.timi_profiles;
create policy "Public can view active TIMI profiles" on public.timi_profiles for select to anon,authenticated using(active=true and expires_at>now());
create index if not exists timi_profiles_active_expiry_idx on public.timi_profiles(active,expires_at);