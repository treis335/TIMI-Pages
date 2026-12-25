alter table public.timi_orders
  add column if not exists referred_by_slug text;

create index if not exists timi_orders_referred_by_created_idx
  on public.timi_orders(referred_by_slug, created_at desc)
  where referred_by_slug is not null;
