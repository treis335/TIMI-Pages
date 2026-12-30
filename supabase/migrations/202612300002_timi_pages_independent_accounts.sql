-- TIMI Pages is an independent page builder. Accounts and pages do not require TIMI orders or manual approval.
alter table public.timi_profiles alter column order_id drop not null;

alter table public.timi_orders
  add column if not exists intent text not null default 'website'
    check (intent in ('website', 'opportunity')),
  add column if not exists opportunity_ref_slug text;

create index if not exists timi_orders_intent_status_created_idx
  on public.timi_orders(intent, status, created_at desc);

comment on column public.timi_profiles.order_id is
  'Optional legacy order reference. TIMI Pages accounts and representative landing pages do not require a TIMI order or approval.';
comment on column public.timi_profiles.owner_user_id is
  'Supabase Auth user ID that owns this landing page. Ownership is independent of TIMI representative validation.';
comment on column public.timi_orders.intent is
  'Legacy order intent. TIMI Pages accounts do not require an order.';
comment on column public.timi_orders.opportunity_ref_slug is
  'Legacy opportunity reference. TIMI Pages does not validate or administer the underlying opportunity.';

-- Keep public profile reads limited to fields intended for display.
revoke all on table public.timi_profiles from anon, authenticated;
grant select (slug, name, bio, whatsapp, city, photo_url, expires_at, active, website_theme, headline, about_title, about_text, cta_label, contact_text, website_layout)
  on table public.timi_profiles to anon, authenticated;
revoke all on table public.timi_public_profiles from anon, authenticated;
grant select on table public.timi_public_profiles to anon, authenticated;

-- Private operational tables remain server/service-role only.
revoke all on table public.timi_orders from anon, authenticated;
revoke all on table public.timi_leads from anon, authenticated;
revoke all on table public.timi_referral_rewards from anon, authenticated;
revoke all on table public.timi_announcements from anon, authenticated;
