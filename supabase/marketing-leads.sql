-- Beta-leads van de marketing-site. NIET automatisch toegepast: run handmatig
-- in de Supabase SQL-editor van een APART leads-project. NOOIT in het project
-- van de app (grvwdtlyjiildjhvxpye): de site mag geen key van de financiele
-- database hebben (zie docs/DECISIONS.md, 2026-12-09). Leads zijn enkel bereikbaar via de server
-- (service_role); anon en authenticated hebben geen toegang.

create schema if not exists marketing;

create table if not exists marketing.leads (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  type        text not null check (type in ('vakman', 'partner')),
  naam        text not null,
  bedrijf     text not null,
  email       text not null,
  gsm         text not null,
  grootte     text not null,
  consent_at  timestamptz not null,
  utm_source   text,
  utm_medium   text,
  utm_campaign text,
  utm_content  text,
  bron         text check (bron in ('youtube', 'tiktok', 'instagram', 'linkedin', 'google', 'kennis', 'telefoontje', 'anders')),
  status      text not null default 'nieuw'
              check (status in ('nieuw', 'gebeld', 'demo', 'tester', 'afgehaakt')),
  notities    text
);

alter table marketing.leads enable row level security;
-- Bewust geen policies: zonder policy ziet niemand rijen behalve service_role (bypasst RLS).

revoke all on schema marketing from anon, authenticated;
revoke all on all tables in schema marketing from anon, authenticated;

-- Upgrade of a project that ran the older file (D-026): add the column, drop the 11-argument function.
alter table marketing.leads add column if not exists bron text
  check (bron in ('youtube', 'tiktok', 'instagram', 'linkedin', 'google', 'kennis', 'telefoontje', 'anders'));
-- Upgrade of a column made before D-028: its check does not know 'telefoontje' yet.
alter table marketing.leads drop constraint if exists leads_bron_check;
alter table marketing.leads add constraint leads_bron_check
  check (bron in ('youtube', 'tiktok', 'instagram', 'linkedin', 'google', 'kennis', 'telefoontje', 'anders'));
drop function if exists public.submit_beta_lead(
  text, text, text, text, text, text, timestamptz, text, text, text, text
);

create or replace function public.submit_beta_lead(
  p_type         text,
  p_naam         text,
  p_bedrijf      text,
  p_email        text,
  p_gsm          text,
  p_grootte      text,
  p_consent_at   timestamptz,
  p_utm_source   text default null,
  p_utm_medium   text default null,
  p_utm_campaign text default null,
  p_utm_content  text default null,
  p_bron         text default null
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_id uuid;
begin
  insert into marketing.leads (
    type, naam, bedrijf, email, gsm, grootte, consent_at,
    utm_source, utm_medium, utm_campaign, utm_content, bron
  )
  values (
    p_type, p_naam, p_bedrijf, p_email, p_gsm, p_grootte, p_consent_at,
    p_utm_source, p_utm_medium, p_utm_campaign, p_utm_content, p_bron
  )
  returning id into v_id;
  return v_id;
end;
$$;

revoke execute on function public.submit_beta_lead(
  text, text, text, text, text, text, timestamptz, text, text, text, text, text
) from public, anon, authenticated;
grant execute on function public.submit_beta_lead(
  text, text, text, text, text, text, timestamptz, text, text, text, text, text
) to service_role;
