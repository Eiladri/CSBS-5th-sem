-- Mission 9+ role-based learning platform: initial schema.
-- Applied via Supabase management API. Keep credentials out of the repo.

-- Owner allowlist: populate via SQL dashboard before first sign-in.
-- Emails here never appear in the repository.
create table if not exists public.owner_allowlist (
  email text primary key,
  created_at timestamptz not null default now()
);

alter table public.owner_allowlist enable row level security;

create policy "owner_allowlist_owner_all"
  on public.owner_allowlist
  for all
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'owner'))
  with check (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'owner'));

-- User profiles with role.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  display_name text,
  role text not null default 'student' check (role in ('owner', 'student')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id);

create policy "profiles_select_owner"
  on public.profiles for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'owner'));

-- Per-user progress (whole app state as JSONB).
create table if not exists public.user_progress (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.user_progress enable row level security;

create policy "progress_select_own"
  on public.user_progress for select
  using (auth.uid() = user_id);

create policy "progress_insert_own"
  on public.user_progress for insert
  with check (auth.uid() = user_id);

create policy "progress_update_own"
  on public.user_progress for update
  using (auth.uid() = user_id);

create policy "progress_select_owner"
  on public.user_progress for select
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'owner'));

-- Auto-create profile on signup, promoting owners from allowlist.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_role text := 'student';
begin
  if exists (select 1 from public.owner_allowlist where lower(email) = lower(new.email)) then
    v_role := 'owner';
  end if;
  insert into public.profiles (id, email, display_name, role)
  values (new.id, new.email, coalesce(new.raw_user_meta_data->>'full_name', new.email), v_role)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
