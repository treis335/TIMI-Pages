-- Expose only fields required by public profile pages.
-- The underlying profile table contains internal order_id and must not be readable by anonymous clients.
revoke select on public.timi_profiles from anon, authenticated;

create or replace view public.timi_public_profiles
with (security_barrier = true)
as
select slug, name, bio, whatsapp, city, photo_url, expires_at, active
  from public.timi_profiles
 where active = true
   and expires_at > now();

grant select on public.timi_public_profiles to anon, authenticated;

comment on view public.timi_public_profiles is
  'Public-safe projection of active profiles. Never expose the internal order_id or order data.';
