alter table public.timi_profiles
  add column if not exists owner_user_id uuid;

create index if not exists timi_profiles_owner_user_idx
  on public.timi_profiles(owner_user_id)
  where owner_user_id is not null;

comment on column public.timi_profiles.owner_user_id is
  'Supabase Auth user ID that claimed this profile after verifying the same order email. Never exposed publicly.';
