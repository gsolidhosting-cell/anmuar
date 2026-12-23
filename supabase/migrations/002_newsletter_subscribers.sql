-- =============================================================================
-- ANMUAR — Migration 002: Newsletter & Repress Alerts
-- Server-only write/read via SUPABASE_SERVICE_ROLE_KEY (RLS enabled, no anon access)
-- =============================================================================

create table if not exists public.newsletter_subscribers (
  id             uuid primary key default gen_random_uuid(),
  email          text not null,
  interest       text not null default 'vinyl_list', -- 'vinyl_list' | 'repress:ANM-049'
  locale         text not null default 'es',
  created_at     timestamptz not null default now(),
  unique (email, interest)
);

create index if not exists idx_newsletter_interest_created
  on public.newsletter_subscribers(interest, created_at desc);

alter table public.newsletter_subscribers enable row level security;
-- No anon/authenticated policies: strictly managed server-side via SERVICE_ROLE_KEY.
