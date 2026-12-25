-- =============================================================================
-- ANMUAR — Migration 003: Custom Editorial CMS (Supabase-backed)
-- Stores all editable website content + SEO metadata in public.site_content
-- and provisions public storage bucket `anmuar-media` for covers, logos, video & audio.
-- =============================================================================

create table if not exists public.site_content (
  key        text primary key,
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_content_updated_at on public.site_content;
create trigger trg_site_content_updated_at
  before update on public.site_content
  for each row execute function public.set_updated_at();

alter table public.site_content enable row level security;

drop policy if exists "site_content_public_read" on public.site_content;
create policy "site_content_public_read"
  on public.site_content
  for select
  to anon, authenticated
  using (key = 'main');

grant usage on schema public to anon, authenticated;
grant select on public.site_content to anon, authenticated;

-- Writes to public.site_content are exclusively handled server-side
-- via authenticated /api/cms/* routes using SUPABASE_SERVICE_ROLE_KEY.

-- Provision public media bucket for CMS uploads (images, logos, MP4, MP3/WAV)
insert into storage.buckets (id, name, public, file_size_limit)
values ('anmuar-media', 'anmuar-media', true, 52428800)
on conflict (id) do update set
  public = true,
  file_size_limit = 52428800;

drop policy if exists "anmuar_media_public_read" on storage.objects;
create policy "anmuar_media_public_read"
  on storage.objects
  for select
  to anon, authenticated
  using (bucket_id = 'anmuar-media');
