alter table public.timi_profiles
  add column if not exists website_theme text not null default 'signature'
  check (website_theme in ('signature', 'editorial', 'minimal'));

grant select (website_theme) on public.timi_profiles to anon, authenticated;

create or replace view public.timi_public_profiles
with (security_invoker = true, security_barrier = true)
as
select slug, name, bio, whatsapp, city, photo_url, expires_at, active, website_theme
  from public.timi_profiles
 where active = true
   and expires_at > now();

comment on view public.timi_public_profiles is
  'Security-invoker public projection of active profiles with only website display fields.';
