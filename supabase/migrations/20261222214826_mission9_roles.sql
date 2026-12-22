-- Mission 9+ accounts: approved members, roles and private workspaces.
-- Contains no real email addresses. Add yourself as owner after running it (see supabase/README.md).

-- Not exposed through the API: the Data API only serves the public schema.
create schema if not exists mission9_private;
revoke all on schema mission9_private from public;
grant usage on schema mission9_private to authenticated;

create table public.mission9_members (
  email text primary key check (email = lower(trim(email)) and length(email) between 3 and 254 and position('@' in email) > 1),
  role text not null default 'student' check (role in ('owner', 'student')),
  added_at timestamptz not null default now()
);

create table public.mission9_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 1048576),
  revision bigint not null default 0 check (revision >= 0),
  updated_at timestamptz not null default now()
);

-- Role of the caller, or null when not approved. Reads the Google identity recorded by
-- Supabase Auth, so an email/password signup using someone else's address never matches.
create function mission9_private.my_role() returns text
language sql stable security definer set search_path = '' as $$
  select m.role
  from auth.identities i
  join public.mission9_members m on m.email = lower(i.identity_data->>'email')
  where i.user_id = (select auth.uid()) and i.provider = 'google'
  order by m.role limit 1  -- 'owner' sorts before 'student'
$$;
revoke all on function mission9_private.my_role() from public;
grant execute on function mission9_private.my_role() to authenticated;

create function mission9_private.touch_workspace() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := now();
  return new;
end $$;
revoke all on function mission9_private.touch_workspace() from public;
create trigger touch_workspace before update on public.mission9_workspaces
  for each row execute function mission9_private.touch_workspace();

-- Members: everyone may look up their own role. Only the owner may add or remove students.
-- There is no UPDATE grant and no policy that accepts role = 'owner', so nobody can be
-- promoted through the website. Owners are created only from the Supabase dashboard.
alter table public.mission9_members enable row level security;
revoke all on public.mission9_members from public, anon, authenticated;
grant select, delete on public.mission9_members to authenticated;
grant insert (email) on public.mission9_members to authenticated;
create policy members_select on public.mission9_members for select to authenticated using (
  (select mission9_private.my_role()) = 'owner'
  or email = lower(coalesce((select auth.jwt())->>'email', '')) and (select mission9_private.my_role()) is not null
);
create policy members_insert on public.mission9_members for insert to authenticated
  with check ((select mission9_private.my_role()) = 'owner' and role = 'student');
create policy members_delete on public.mission9_members for delete to authenticated
  using ((select mission9_private.my_role()) = 'owner' and role = 'student');

-- Workspaces: private to each approved account. The owner cannot read a student's workspace.
alter table public.mission9_workspaces enable row level security;
revoke all on public.mission9_workspaces from public, anon, authenticated;
grant select on public.mission9_workspaces to authenticated;
grant insert (user_id, state, revision) on public.mission9_workspaces to authenticated;
grant update (state, revision) on public.mission9_workspaces to authenticated;
create policy workspace_select on public.mission9_workspaces for select to authenticated
  using (user_id = (select auth.uid()) and (select mission9_private.my_role()) is not null);
create policy workspace_insert on public.mission9_workspaces for insert to authenticated
  with check (user_id = (select auth.uid()) and (select mission9_private.my_role()) is not null);
create policy workspace_update on public.mission9_workspaces for update to authenticated
  using (user_id = (select auth.uid()) and (select mission9_private.my_role()) is not null)
  with check (user_id = (select auth.uid()) and (select mission9_private.my_role()) is not null);

-- What the owner's console shows: who is approved, whether they have signed in, and when
-- they last saved. Never returns notes, answers or progress.
create function public.mission9_roster()
returns table (email text, role text, added_at timestamptz, joined boolean, last_saved timestamptz)
language plpgsql stable security definer set search_path = '' as $$
begin
  if mission9_private.my_role() is distinct from 'owner' then
    raise exception 'Owner access required' using errcode = '42501';
  end if;
  return query
    select m.email, m.role, m.added_at, bool_or(i.user_id is not null), max(w.updated_at)
    from public.mission9_members m
    left join auth.identities i on i.provider = 'google' and lower(i.identity_data->>'email') = m.email
    left join public.mission9_workspaces w on w.user_id = i.user_id
    group by m.email, m.role, m.added_at
    order by m.role, m.added_at, m.email;
end $$;
revoke all on function public.mission9_roster() from public, anon;
grant execute on function public.mission9_roster() to authenticated;

-- An earlier draft schema exists in the live project (profiles, user_progress, owner_allowlist).
-- It is empty and unused, but let any signed-in user change their own role to owner.
-- Close API access to it; the tables themselves are kept.
do $$
declare t text;
begin
  foreach t in array array['profiles', 'user_progress', 'owner_allowlist'] loop
    if to_regclass('public.' || t) is not null then
      execute format('revoke all on public.%I from public, anon, authenticated', t);
    end if;
  end loop;
end $$;
