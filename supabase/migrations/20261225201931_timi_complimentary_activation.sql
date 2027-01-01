-- Manual complimentary activation for pre-launch testing.
-- This never confirms payment, records purchase value, or creates referral rewards.
alter table public.timi_orders
  add column if not exists activation_mode text
  check (activation_mode is null or activation_mode in ('complimentary', 'paid'));

create or replace function public.timi_admin_activate_order(p_order_id uuid, p_slug text)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $function$
declare
  order_row record;
  profile_expiry timestamptz;
  existing_slug text;
begin
  if p_slug !~ '^[a-z0-9][a-z0-9-]{1,59}$' then
    raise exception 'Invalid profile slug';
  end if;

  select o.id, o.name, o.bio, o.whatsapp, o.city, o.photo_url, o.status,
         o.payment_confirmed_at, o.activation_mode
    into order_row
    from public.timi_orders as o
   where o.id = p_order_id
   for update;

  if not found then raise exception 'Order not found'; end if;

  if order_row.status = 'active' and order_row.activation_mode = 'complimentary' then
    select p.slug, p.expires_at into existing_slug, profile_expiry
      from public.timi_profiles as p where p.order_id = p_order_id;
    return pg_catalog.jsonb_build_object('slug', existing_slug, 'expires_at', profile_expiry, 'already_active', true);
  end if;

  if order_row.status <> 'request_received' or order_row.payment_confirmed_at is not null then
    raise exception 'Only unpaid requests can be activated in test mode';
  end if;

  profile_expiry := pg_catalog.now() + interval '12 months';
  insert into public.timi_profiles (
    order_id, slug, name, bio, whatsapp, city, photo_url, active, expires_at
  ) values (
    p_order_id, p_slug, order_row.name, order_row.bio, order_row.whatsapp,
    order_row.city, order_row.photo_url, true, profile_expiry
  );

  update public.timi_orders
     set status = 'active', activation_mode = 'complimentary'
   where id = p_order_id;

  return pg_catalog.jsonb_build_object('slug', p_slug, 'expires_at', profile_expiry, 'already_active', false);
end;
$function$;

revoke all on function public.timi_admin_activate_order(uuid, text) from public, anon, authenticated;
grant execute on function public.timi_admin_activate_order(uuid, text) to service_role;

comment on column public.timi_orders.activation_mode is
  'complimentary means manually activated for testing without payment; paid is reserved for a future verified payment integration.';
