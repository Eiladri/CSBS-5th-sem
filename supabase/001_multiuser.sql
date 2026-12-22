-- Run once in a fresh Supabase project. No sample or real student emails are bundled.
begin;
create table public.mission9_members (
  email text primary key check (email = lower(trim(email)) and length(email) <= 254)
);
alter table public.mission9_members enable row level security;
revoke all on public.mission9_members from public, anon, authenticated;
grant select on public.mission9_members to authenticated;
create policy member_own_email on public.mission9_members for select to authenticated
  using (email = lower(coalesce((select auth.jwt())->>'email','')));
create table public.mission9_workspaces (
  user_id uuid primary key references auth.users(id) on delete cascade,
  state jsonb not null check (jsonb_typeof(state) = 'object' and octet_length(state::text) <= 1048576),
  revision bigint not null default 0 check (revision >= 0)
);
alter table public.mission9_workspaces enable row level security;
revoke all on public.mission9_workspaces from public, anon, authenticated;
grant select, insert on public.mission9_workspaces to authenticated;
grant update (state, revision) on public.mission9_workspaces to authenticated;
create policy workspace_select on public.mission9_workspaces for select to authenticated
 using (user_id = (select auth.uid()) and exists (select 1 from public.mission9_members));
create policy workspace_insert on public.mission9_workspaces for insert to authenticated
 with check (user_id = (select auth.uid()) and exists (select 1 from public.mission9_members));
create policy workspace_update on public.mission9_workspaces for update to authenticated
 using (user_id = (select auth.uid()) and exists (select 1 from public.mission9_members))
 with check (user_id = (select auth.uid()) and exists (select 1 from public.mission9_members));
commit;
-- Owner/admin adds APPROVED, Google-authenticated cohort emails via SQL Editor:
-- insert into public.mission9_members(email) values ('your-verified-email@example.com');
-- Remove membership to revoke access. Account owners cannot change their membership.
