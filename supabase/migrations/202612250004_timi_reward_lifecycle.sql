-- Separate the quoted checkout amount from money actually received.
-- A future payment integration must set purchase_amount_cents only after settlement.
alter table public.timi_orders
  add column if not exists quoted_amount_cents integer
    check (quoted_amount_cents is null or quoted_amount_cents in (5000, 10000));

-- Release eligible rewards through a trusted scheduled call, never from a public client.
create or replace function private.timi_release_matured_rewards()
returns integer
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  released_count integer;
begin
  update public.timi_referral_rewards rewards
     set status = 'available'
    from public.timi_orders referred_order
   where rewards.referred_order_id = referred_order.id
     and rewards.status = 'pending'
     and rewards.available_at <= now()
     and referred_order.status <> 'cancelled';

  get diagnostics released_count = row_count;
  return released_count;
end;
$$;

-- If a referred order is cancelled/refunded during the hold period, cancel its unpaid reward.
create or replace function private.timi_cancel_direct_referral_reward()
returns trigger
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
begin
  if new.status = 'cancelled' and old.status is distinct from new.status then
    update public.timi_referral_rewards
       set status = 'cancelled'
     where referred_order_id = new.id
       and status in ('pending', 'available');
  end if;
  return new;
end;
$$;

drop trigger if exists timi_order_cancel_direct_referral_reward on public.timi_orders;
create trigger timi_order_cancel_direct_referral_reward
after update of status on public.timi_orders
for each row
execute function private.timi_cancel_direct_referral_reward();

revoke all on function private.timi_release_matured_rewards() from public, anon, authenticated;
revoke all on function private.timi_cancel_direct_referral_reward() from public, anon, authenticated;
grant usage on schema private to service_role;
grant execute on function private.timi_release_matured_rewards() to service_role;

comment on column public.timi_orders.quoted_amount_cents is
  'Price displayed/quoted at request time. Not evidence of payment.';
comment on function private.timi_release_matured_rewards() is
  'Must be invoked by a trusted scheduled job. Moves matured pending rewards to available only when the referred order is not cancelled.';
