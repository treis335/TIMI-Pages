-- Use invoker permissions for the public view and grant only its safe source columns.
grant select (slug, name, bio, whatsapp, city, photo_url, expires_at, active)
  on public.timi_profiles to anon, authenticated;

create or replace view public.timi_public_profiles
with (security_invoker = true, security_barrier = true)
as
select slug, name, bio, whatsapp, city, photo_url, expires_at, active
  from public.timi_profiles
 where active = true
   and expires_at > now();

comment on view public.timi_public_profiles is
  'Security-invoker public projection. Anonymous users can read only public profile columns; internal order identifiers remain inaccessible.';
