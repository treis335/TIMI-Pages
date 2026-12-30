alter table public.timi_profiles
  drop constraint if exists timi_profiles_website_theme_check;

alter table public.timi_profiles
  add constraint timi_profiles_website_theme_check
  check (website_theme in ('signature', 'editorial', 'minimal', 'studio', 'horizon', 'atelier'));
