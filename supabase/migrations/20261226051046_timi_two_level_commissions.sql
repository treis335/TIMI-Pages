-- Two-level referral commissions, calculated from the amount actually received.
-- Level 1: 40%; Level 2: 10%. Both are held for 14 days and cancelled with the sale.

alter table public.timi_referral_rewards
  add column if not exists level smallint not null default 1,
  add column if not exists commission_rate_bps smallint not null default 4000;

alter table public.timi_referral_rewards
  drop constraint if exists timi_referral_rewards_amount_cents_check,
  drop constraint if exists timi_referral_rewards_referred_order_id_key;

alter table public.timi_referral_rewards
  add constraint timi_referral_rewards_level_check check (level in (1, 2)),
  add constraint timi_referral_rewards_rate_check check (
    (level = 1 and commission_rate_bps = 4000) or
    (level = 2 and commission_rate_bps = 1000)
  ),
  add constraint timi_referral_rewards_amount_check check (amount_cents > 0),
  add constraint timi_referral_rewards_sale_level_unique unique (referred_order_id, level);

create index if not exists timi_referral_rewards_level_owner_status_idx
  on public.timi_referral_rewards(referrer_order_id, level, status, created_at desc);

create or replace function private.timi_create_direct_referral_reward()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $function$
declare
  direct_referrer_order_id uuid;
  second_referrer_order_id uuid;
  direct_referrer_email text;
  second_referrer_email text;
  second_referrer_slug text;
  direct_amount integer;
  second_amount integer;
begin
  if old.payment_confirmed_at is null
     and new.payment_confirmed_at is not null
     and new.status <> 'cancelled'
     and new.referred_by_slug is not null
     and new.referred_by_order_id is not null
     and new.purchase_amount_cents > 0
  then
    select id, email, referred_by_order_id
      into direct_referrer_order_id, direct_referrer_email, second_referrer_order_id
      from public.timi_orders
     where id = new.referred_by_order_id
       and lower(email) <> lower(new.email)
       and status <> 'cancelled'
     limit 1;

    if direct_referrer_order_id is not null then
      direct_amount := round(new.purchase_amount_cents * 0.40)::integer;

      if direct_amount > 0 then
        insert into public.timi_referral_rewards (
          referred_order_id, referrer_order_id, referrer_slug,
          amount_cents, level, commission_rate_bps, available_at
        )
        values (
          new.id, direct_referrer_order_id, new.referred_by_slug,
          direct_amount, 1, 4000, now() + interval '14 days'
        )
        on conflict (referred_order_id, level) do nothing;
      end if;

      if second_referrer_order_id is not null
         and second_referrer_order_id <> direct_referrer_order_id
      then
        select email into second_referrer_email
          from public.timi_orders
         where id = second_referrer_order_id
           and id <> new.id
           and status <> 'cancelled'
         limit 1;

        if second_referrer_email is not null
           and lower(second_referrer_email) <> lower(new.email)
           and lower(second_referrer_email) <> lower(direct_referrer_email)
        then
          select slug into second_referrer_slug
            from public.timi_profiles
           where order_id = second_referrer_order_id
           limit 1;

          second_amount := round(new.purchase_amount_cents * 0.10)::integer;

          if second_amount > 0 then
            insert into public.timi_referral_rewards (
              referred_order_id, referrer_order_id, referrer_slug,
              amount_cents, level, commission_rate_bps, available_at
            )
            values (
              new.id, second_referrer_order_id, coalesce(second_referrer_slug, ''),
              second_amount, 2, 1000, now() + interval '14 days'
            )
            on conflict (referred_order_id, level) do nothing;
          end if;
        end if;
      end if;
    end if;
  end if;

  return new;
end;
$function$;

revoke all on function private.timi_create_direct_referral_reward() from public, anon, authenticated;

comment on table public.timi_referral_rewards is
  'Private EUR commission ledger. Level 1 receives 40% and level 2 receives 10% of the settled referred sale amount. Commissions are created only after payment confirmation and mature after 14 days.';
comment on column public.timi_referral_rewards.level is
  'Commission depth: 1 is the direct referrer; 2 is the referrer of the direct referrer.';
comment on column public.timi_referral_rewards.commission_rate_bps is
  'Commission rate in basis points: 4000 = 40%, 1000 = 10%.';
