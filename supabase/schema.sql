-- Run this SQL in the Supabase SQL Editor for the Monarch Marketing project.
-- Row Level Security ensures customers can only access their own saved concepts.
create table if not exists public.home_designs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 100),
  design jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.home_designs enable row level security;

drop policy if exists "Customers read their own designs" on public.home_designs;
create policy "Customers read their own designs"
  on public.home_designs for select
  using (auth.uid() = user_id);

drop policy if exists "Customers create their own designs" on public.home_designs;
create policy "Customers create their own designs"
  on public.home_designs for insert
  with check (auth.uid() = user_id);

drop policy if exists "Customers update their own designs" on public.home_designs;
create policy "Customers update their own designs"
  on public.home_designs for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Customers delete their own designs" on public.home_designs;
create policy "Customers delete their own designs"
  on public.home_designs for delete
  using (auth.uid() = user_id);
