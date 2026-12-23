-- Mission 9+ Universal Course Engine: protected media asset registry.
-- Idempotent and non-destructive. Keeps raw provider_file_id values inaccessible
-- from browser clients; server-side functions resolve them using a privileged key
-- or environment configuration.

create table if not exists public.mission9_courses (
  course_id text primary key check (course_id ~ '^[\w-]+$'),
  subject_id text not null,
  title text not null,
  version text not null default '1.0.0',
  schema_version integer not null default 1 check (schema_version >= 1),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived', 'coming-soon')),
  updated_at timestamptz not null default now()
);

create table if not exists public.mission9_media_assets (
  asset_id text primary key check (asset_id ~ '^[\w-]+$'),
  course_id text not null check (course_id ~ '^[\w-]+$'),
  lesson_id text,
  provider text not null default 'gdrive' check (provider in ('gdrive', 'direct', 'local')),
  provider_file_id text not null check (length(trim(provider_file_id)) > 0),
  mime_type text not null default 'video/mp4',
  file_size bigint check (file_size is null or file_size >= 0),
  duration_seconds integer check (duration_seconds is null or duration_seconds >= 0),
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  access_policy text not null default 'members' check (access_policy in ('members', 'owner')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.mission9_courses enable row level security;
alter table public.mission9_media_assets enable row level security;

-- Course metadata: approved members may read published courses; owners may read/manage all.
revoke all on public.mission9_courses from public, anon, authenticated;
grant select on public.mission9_courses to authenticated;
grant insert, update, delete on public.mission9_courses to authenticated;

drop policy if exists courses_select on public.mission9_courses;
create policy courses_select on public.mission9_courses for select to authenticated using (
  (status = 'published' and (select mission9_private.my_role()) is not null)
  or (select mission9_private.my_role()) = 'owner'
);
drop policy if exists courses_owner_write on public.mission9_courses;
create policy courses_owner_write on public.mission9_courses for all to authenticated
  using ((select mission9_private.my_role()) = 'owner')
  with check ((select mission9_private.my_role()) = 'owner');

-- Protected media registry: NO direct browser grants.
-- Students and anonymous callers can never enumerate provider_file_id values.
-- Backend /api/video resolves provider_file_id server-side using SUPABASE_SERVICE_ROLE_KEY
-- or server environment mappings after verifying caller membership and role.
revoke all on public.mission9_media_assets from public, anon, authenticated;
