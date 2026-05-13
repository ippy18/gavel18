-- Optional production schema for GAVEL. The current MVP saves locally in the browser.
-- Run this in Supabase SQL editor when you are ready to enable cloud accounts/history.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  circuit_preference text,
  school_or_club text,
  created_at timestamptz default now()
);

create table if not exists public.analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  tool text not null,
  title text not null,
  input jsonb not null,
  output jsonb not null,
  created_at timestamptz default now()
);

create table if not exists public.conference_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  name text not null,
  committee text,
  country_or_role text,
  topic text,
  circuit text,
  notes jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.analyses enable row level security;
alter table public.conference_sessions enable row level security;

create policy "Users can read own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);

create policy "Users can read own analyses" on public.analyses for select using (auth.uid() = user_id);
create policy "Users can insert own analyses" on public.analyses for insert with check (auth.uid() = user_id);
create policy "Users can delete own analyses" on public.analyses for delete using (auth.uid() = user_id);

create policy "Users can read own sessions" on public.conference_sessions for select using (auth.uid() = user_id);
create policy "Users can write own sessions" on public.conference_sessions for insert with check (auth.uid() = user_id);
create policy "Users can update own sessions" on public.conference_sessions for update using (auth.uid() = user_id);
create policy "Users can delete own sessions" on public.conference_sessions for delete using (auth.uid() = user_id);
