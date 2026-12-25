-- Direct referral rewards only. No multi-level commissions.
alter table public.timi_orders
  add column if not exists payment_confirmed_at timestamptz,
  add column if not exists purchase_amount_cents integer;

create table if not exists public.timi_referral_rewards (
  id uuid primary key default gen_random_uuid(),
  referred_order_id uuid not null unique references public.timi_orders(id) on delete restrict,
  referrer_slug text not null,
  amount_cents integer not null default 2000 check (amount_cents = 2000),
  currency text not null default 'EUR' check (currency = 'EUR'),
  status text not null default 'pending'
    check (status in ('pending','available','paid','cancelled')),
  created_at timestamptz not null default now(),
  available_at timestamptz not null default (now() + interval '14 days'),
  paid_at timestamptz
);

create index if not exists timi_referral_rewards_slug_status_idx
  on public.timi_referral_rewards(referrer_slug, status, created_at desc);

alter table public.timi_referral_rewards enable row level security;
revoke all on public.timi_referral_rewards from anon, authenticated;

create or replace function public.timi_create_direct_referral_reward()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if old.payment_confirmed_at is null
     and new.payment_confirmed_at is not null
     and new.referred_by_slug is not null
     and new.purchase_amount_cents = 5000
     and exists (
       select 1
       from public.timi_profiles p
       join public.timi_orders referrer_order on referrer_order.id = p.order_id
       where p.slug = new.referred_by_slug
         and p.active = true
         and p.expires_at > now()
         and lower(referrer_order.email) <> lower(new.email)
     )
  then
    insert into public.timi_referral_rewards (
      referred_order_id, referrer_slug, amount_cents, available_at
    )
    values (
      new.id, new.referred_by_slug, 2000, now() + interval '14 days'
    )
    on conflict (referred_order_id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists timi_order_direct_referral_reward on public.timi_orders;
create trigger timi_order_direct_referral_reward
after update of payment_confirmed_at on public.timi_orders
for each row
execute function public.timi_create_direct_referral_reward();

comment on table public.timi_referral_rewards is
  'Private EUR reward ledger for one-level direct referrals. Rewards are created only after payment confirmation and become eligible after 14 days.';
