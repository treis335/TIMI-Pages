-- Phone/password authentication uses Supabase Auth. Each account owns its own landing page without an order, manual assignment or identity verification.
comment on column public.timi_profiles.owner_user_id is
  'Supabase Auth user ID that owns this landing page. Ownership is self-service and does not verify identity or TIMI representative status.';
create index if not exists timi_profiles_owner_user_idx
  on public.timi_profiles(owner_user_id) where owner_user_id is not null;
