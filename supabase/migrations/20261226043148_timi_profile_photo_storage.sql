insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'timi-profile-photos',
  'timi-profile-photos',
  true,
  4194304,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

-- Uploads and profile changes are performed only by authenticated server routes
-- using the service role. No direct anon/authenticated write policy is created.
