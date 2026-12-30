create unique index if not exists timi_profiles_one_page_per_owner_idx
  on public.timi_profiles(owner_user_id)
  where owner_user_id is not null;

alter table public.timi_profiles
  add constraint timi_profiles_owner_user_id_fkey
  foreign key (owner_user_id) references auth.users(id) on delete cascade;
