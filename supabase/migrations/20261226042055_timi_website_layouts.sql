alter table public.timi_profiles
  add column if not exists website_layout text not null default 'split'
  check (website_layout in ('split', 'portrait-left', 'centered'));

grant select (website_layout) on public.timi_profiles to anon, authenticated;

create or replace view public.timi_public_profiles
with (security_invoker = true, security_barrier = true)
as
select slug, name, bio, whatsapp, city, photo_url, expires_at, active,
       website_theme, headline, about_title, about_text, cta_label, contact_text,
       website_layout
  from public.timi_profiles
 where active = true
   and expires_at > now();

comment on view public.timi_public_profiles is
  'Security-invoker public projection of active profiles with only website display fields.';
