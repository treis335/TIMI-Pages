-- Phone/password authentication uses Supabase Auth. Profile ownership is assigned only by an authenticated administrator.
comment on column public.timi_profiles.owner_user_id is
  'Supabase Auth user ID explicitly assigned by a TIMI administrator after checking the account phone against the order contact.';
create index if not exists timi_profiles_owner_user_idx
  on public.timi_profiles(owner_user_id) where owner_user_id is not null;
