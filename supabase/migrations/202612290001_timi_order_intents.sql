alter table public.timi_orders
  add column if not exists intent text not null default 'website'
    check (intent in ('website', 'opportunity')),
  add column if not exists opportunity_ref_slug text;

create index if not exists timi_orders_intent_status_created_idx
  on public.timi_orders(intent, status, created_at desc);

comment on column public.timi_orders.intent is
  'Separates TIMI Pages service requests from TIMI opportunity information requests.';
comment on column public.timi_orders.opportunity_ref_slug is
  'Representative slug associated with an opportunity information request; not eligible for TIMI Pages commissions.';
