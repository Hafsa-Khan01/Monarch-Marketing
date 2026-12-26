-- Monarch Marketing production data foundation
-- Run in Supabase SQL Editor. Safe to re-run.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  role text not null default 'customer' check (role in ('customer','admin')),
  created_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = ''
as $$
begin
  insert into public.profiles (id,email,full_name)
  values (new.id,new.email,coalesce(new.raw_user_meta_data->>'full_name',''))
  on conflict (id) do update set email=excluded.email;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_monarch_admin()
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

drop policy if exists "Users can read own profile" on public.profiles;
create policy "Users can read own profile" on public.profiles
for select to authenticated using (id = (select auth.uid()) or public.is_monarch_admin());

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique,
  description text not null default '',
  property_type text not null default 'house',
  listing_type text not null default 'sale' check (listing_type in ('sale','rent')),
  price numeric(14,2),
  currency text not null default 'PKR',
  bedrooms integer,
  bathrooms integer,
  area_value numeric(12,2),
  area_unit text default 'marla',
  location text not null,
  address text,
  cover_image text,
  gallery text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft','published','archived')),
  featured boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.properties enable row level security;
drop policy if exists "Public can view published properties" on public.properties;
create policy "Public can view published properties" on public.properties
for select using (status = 'published' or public.is_monarch_admin());
drop policy if exists "Admins manage properties" on public.properties;
create policy "Admins manage properties" on public.properties
for all to authenticated using (public.is_monarch_admin()) with check (public.is_monarch_admin());

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  property_id uuid references public.properties(id) on delete set null,
  source text not null default 'website',
  status text not null default 'new' check (status in ('new','in_review','contacted','closed')),
  created_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;
drop policy if exists "Visitors can submit enquiries" on public.enquiries;
create policy "Visitors can submit enquiries" on public.enquiries
for insert to anon, authenticated with check (true);
drop policy if exists "Admins manage enquiries" on public.enquiries;
create policy "Admins manage enquiries" on public.enquiries
for all to authenticated using (public.is_monarch_admin()) with check (public.is_monarch_admin());

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references auth.users(id) on delete set null,
  customer_name text not null,
  email text not null,
  phone text,
  booking_type text not null default 'consultation',
  property_id uuid references public.properties(id) on delete set null,
  scheduled_at timestamptz,
  notes text,
  status text not null default 'requested' check (status in ('requested','confirmed','completed','cancelled')),
  created_at timestamptz not null default now()
);
alter table public.bookings enable row level security;
drop policy if exists "Customers can create bookings" on public.bookings;
create policy "Customers can create bookings" on public.bookings
for insert to authenticated with check (customer_id = (select auth.uid()));
drop policy if exists "Customers view own bookings" on public.bookings;
create policy "Customers view own bookings" on public.bookings
for select to authenticated using (customer_id = (select auth.uid()) or public.is_monarch_admin());
drop policy if exists "Admins manage bookings" on public.bookings;
create policy "Admins manage bookings" on public.bookings
for all to authenticated using (public.is_monarch_admin()) with check (public.is_monarch_admin());

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references auth.users(id) on delete set null,
  booking_id uuid references public.bookings(id) on delete set null,
  provider text,
  provider_reference text unique,
  amount numeric(14,2) not null,
  currency text not null default 'PKR',
  status text not null default 'pending' check (status in ('pending','paid','failed','refunded')),
  created_at timestamptz not null default now()
);
alter table public.payments enable row level security;
drop policy if exists "Admins view and manage payments" on public.payments;
create policy "Admins view and manage payments" on public.payments
for all to authenticated using (public.is_monarch_admin()) with check (public.is_monarch_admin());

create table if not exists public.home_designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  design jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.home_designs enable row level security;
drop policy if exists "Customers read their own designs" on public.home_designs;
create policy "Customers read their own designs" on public.home_designs
for select to authenticated using (auth.uid() = user_id or public.is_monarch_admin());
drop policy if exists "Customers create their own designs" on public.home_designs;
create policy "Customers create their own designs" on public.home_designs
for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Customers update their own designs" on public.home_designs;
create policy "Customers update their own designs" on public.home_designs
for update to authenticated using (auth.uid() = user_id or public.is_monarch_admin())
with check (auth.uid() = user_id or public.is_monarch_admin());
drop policy if exists "Customers delete their own designs" on public.home_designs;
create policy "Customers delete their own designs" on public.home_designs
for delete to authenticated using (auth.uid() = user_id or public.is_monarch_admin());

-- After creating your first admin account, promote that exact account:
-- update public.profiles set role='admin' where email='YOUR_ADMIN_EMAIL';
-- Never expose a Supabase service_role key in the browser or repository.


-- Administrator-managed public map pins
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
