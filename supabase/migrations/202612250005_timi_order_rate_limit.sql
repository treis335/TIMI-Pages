-- Server-side order throttling. Only an HMAC fingerprint is stored; raw IP addresses are not persisted.
create table if not exists private.timi_order_rate_limits (
  fingerprint text primary key check (fingerprint ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

create index if not exists timi_order_rate_limits_window_idx
  on private.timi_order_rate_limits(window_started_at);

alter table private.timi_order_rate_limits enable row level security;
revoke all on private.timi_order_rate_limits from public, anon, authenticated;

create or replace function private.timi_consume_order_rate_limit(
  p_fingerprint text,
  p_limit integer default 5,
  p_window_seconds integer default 900
)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, private
as $rate_limit$
declare
  current_count integer;
  safe_window integer := greatest(60, least(coalesce(p_window_seconds, 900), 3600));
  safe_limit integer := greatest(1, least(coalesce(p_limit, 5), 20));
begin
  if p_fingerprint !~ '^[0-9a-f]{64}$' then
    return false;
  end if;

  insert into private.timi_order_rate_limits (fingerprint, window_started_at, request_count)
  values (p_fingerprint, now(), 1)
  on conflict (fingerprint) do update
    set window_started_at = case
          when private.timi_order_rate_limits.window_started_at <= now() - make_interval(secs => safe_window)
          then now()
          else private.timi_order_rate_limits.window_started_at
        end,
        request_count = case
          when private.timi_order_rate_limits.window_started_at <= now() - make_interval(secs => safe_window)
          then 1
          else private.timi_order_rate_limits.request_count + 1
        end
  returning request_count into current_count;

  delete from private.timi_order_rate_limits
   where window_started_at < now() - interval '1 day';

  return current_count <= safe_limit;
end;
$rate_limit$;

revoke all on function private.timi_consume_order_rate_limit(text, integer, integer) from public, anon, authenticated;
grant usage on schema private to service_role;
grant execute on function private.timi_consume_order_rate_limit(text, integer, integer) to service_role;

comment on table private.timi_order_rate_limits is
  'Private rate-limit counters keyed by HMAC-SHA256 fingerprints; raw client IP addresses are never stored.';
