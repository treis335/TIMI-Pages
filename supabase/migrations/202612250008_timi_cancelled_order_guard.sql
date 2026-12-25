-- Do not create a referral reward for an order that was already cancelled before payment confirmation.
create or replace function private.timi_create_direct_referral_reward()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $reward$
declare
  referring_order_id uuid;
begin
  if old.payment_confirmed_at is null
     and new.payment_confirmed_at is not null
     and new.status <> 'cancelled'
     and new.referred_by_slug is not null
     and new.referred_by_order_id is not null
     and new.purchase_amount_cents = 5000
  then
    select id
      into referring_order_id
      from public.timi_orders
     where id = new.referred_by_order_id
       and lower(email) <> lower(new.email)
     limit 1;

    if referring_order_id is not null then
      insert into public.timi_referral_rewards (
        referred_order_id, referrer_order_id, referrer_slug,
        amount_cents, available_at
      )
      values (
        new.id, referring_order_id, new.referred_by_slug,
        2000, now() + interval '14 days'
      )
      on conflict (referred_order_id) do nothing;
    end if;
  end if;
  return new;
end;
$reward$;

revoke all on function private.timi_create_direct_referral_reward() from public, anon, authenticated;
