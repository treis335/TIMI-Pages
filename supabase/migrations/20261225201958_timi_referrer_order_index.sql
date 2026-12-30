-- Index the direct-referrer foreign key for efficient lookups and deletes.
create index if not exists timi_orders_referred_by_order_id_idx
  on public.timi_orders(referred_by_order_id);
