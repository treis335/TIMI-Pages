alter table public.timi_profiles
  add column if not exists headline text,
  add column if not exists about_title text not null default 'Vamos falar sobre o que pode fazer sentido para ti.',
  add column if not exists about_text text not null default 'Esta é a minha página pessoal. Aqui podes conhecer-me, perceber porque decidi partilhar esta proposta e falar comigo diretamente. Prefiro explicar com clareza, ouvir as tuas perguntas e ajudar-te a perceber se é algo que queres conhecer melhor.',
  add column if not exists cta_label text not null default 'Fala comigo',
  add column if not exists contact_text text not null default 'Envia-me uma mensagem. Terei todo o gosto em conversar contigo e esclarecer as tuas questões.';

grant select (headline, about_title, about_text, cta_label, contact_text) on public.timi_profiles to anon, authenticated;

create or replace view public.timi_public_profiles
with (security_invoker = true, security_barrier = true)
as
select slug, name, bio, whatsapp, city, photo_url, expires_at, active,
       website_theme, headline, about_title, about_text, cta_label, contact_text
  from public.timi_profiles
 where active = true
   and expires_at > now();

comment on view public.timi_public_profiles is
  'Security-invoker public projection of active profiles with only website display fields.';
