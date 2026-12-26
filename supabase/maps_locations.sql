-- Monarch Marketing: administrator-managed map pins
-- Safe to run in Supabase SQL Editor. Public visitors can read pins; only admins can manage them.

create table if not exists public.map_locations (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  details text,
  area text not null check (area in ('Faisal Hills','B-17 / Multi Gardens','Faisal Margalla City')),
  latitude double precision not null check (latitude between -90 and 90),
  longitude double precision not null check (longitude between -180 and 180),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.map_locations enable row level security;
drop policy if exists "Public can view map locations" on public.map_locations;
create policy "Public can view map locations" on public.map_locations
for select to anon, authenticated using (true);
drop policy if exists "Admins manage map locations" on public.map_locations;
create policy "Admins manage map locations" on public.map_locations
for all to authenticated using (public.is_monarch_admin())
with check (public.is_monarch_admin());

create index if not exists map_locations_area_idx on public.map_locations(area);
