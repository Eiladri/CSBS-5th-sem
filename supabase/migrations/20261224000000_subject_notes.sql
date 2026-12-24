-- Universal Notes Management System: dynamic PDF notes metadata & private Storage policies.
-- Reuses mission9_private.my_role() from 20261222214826_mission9_roles.sql.
-- Non-destructive and safe to run on the existing "CSBS - 5th sem" Supabase project.

create table if not exists public.subject_notes (
  id uuid primary key default gen_random_uuid(),
  subject_code text not null check (subject_code in ('DB','CN','SE','ML','BS','ERP','CO')),
  chapter_id text check (chapter_id is null or length(trim(chapter_id)) between 1 and 80),
  title text not null check (length(trim(title)) between 1 and 200),
  description text not null default '' check (length(description) <= 2000),
  storage_path text not null unique check (
    storage_path ~ '^(DB|CN|SE|ML|BS|ERP|CO)/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}/[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}\.pdf$'
    and position('..' in storage_path) = 0
  ),
  original_filename text not null check (length(trim(original_filename)) between 1 and 255),
  mime_type text not null default 'application/pdf' check (mime_type = 'application/pdf'),
  size_bytes bigint not null check (size_bytes > 0 and size_bytes <= 52428800),
  status text not null default 'draft' check (status in ('draft','published')),
  sort_order integer not null default 0 check (sort_order >= 0),
  created_by uuid not null default (select auth.uid()) references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create index if not exists idx_subject_notes_subject_status_order
  on public.subject_notes (subject_code, status, sort_order, created_at desc);

create index if not exists idx_subject_notes_chapter
  on public.subject_notes (subject_code, chapter_id)
  where chapter_id is not null;

create or replace function mission9_private.subject_notes_before_write() returns trigger
language plpgsql set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    new.created_at := now();
    new.updated_at := now();
    if new.status = 'published' and new.published_at is null then
      new.published_at := now();
    elsif new.status = 'draft' then
      new.published_at := null;
    end if;
  else
    new.updated_at := now();
    if new.status = 'published' and (old.status is distinct from 'published' or new.published_at is null) then
      new.published_at := now();
    elsif new.status = 'draft' then
      new.published_at := null;
    end if;
  end if;
  return new;
end $$;
revoke all on function mission9_private.subject_notes_before_write() from public;

drop trigger if exists touch_subject_notes on public.subject_notes;
create trigger touch_subject_notes
  before insert or update on public.subject_notes
  for each row execute function mission9_private.subject_notes_before_write();

-- Row-level security: owner has full access; approved students can ONLY read published metadata.
-- Unapproved accounts and anon visitors have no access at all.
alter table public.subject_notes enable row level security;
revoke all on public.subject_notes from public, anon, authenticated;
grant select, insert, update, delete on public.subject_notes to authenticated;

drop policy if exists subject_notes_select on public.subject_notes;
create policy subject_notes_select on public.subject_notes
  for select to authenticated
  using (
    (select mission9_private.my_role()) = 'owner'
    or (
      status = 'published'
      and (select mission9_private.my_role()) is not null
    )
  );

drop policy if exists subject_notes_insert on public.subject_notes;
create policy subject_notes_insert on public.subject_notes
  for insert to authenticated
  with check (
    (select mission9_private.my_role()) = 'owner'
    and created_by = (select auth.uid())
  );

drop policy if exists subject_notes_update on public.subject_notes;
create policy subject_notes_update on public.subject_notes
  for update to authenticated
  using ((select mission9_private.my_role()) = 'owner')
  with check ((select mission9_private.my_role()) = 'owner');

drop policy if exists subject_notes_delete on public.subject_notes;
create policy subject_notes_delete on public.subject_notes
  for delete to authenticated
  using ((select mission9_private.my_role()) = 'owner');

-- Private Storage bucket & policies (guarded so local PGlite tests without storage schema still run).
do $$
begin
  if exists (
    select 1 from information_schema.tables
    where table_schema = 'storage' and table_name = 'buckets'
  ) then
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('subject-notes', 'subject-notes', false, 52428800, array['application/pdf'])
    on conflict (id) do update
      set public = false,
          file_size_limit = excluded.file_size_limit,
          allowed_mime_types = excluded.allowed_mime_types;
  end if;

  if exists (
    select 1 from information_schema.tables
    where table_schema = 'storage' and table_name = 'objects'
  ) then
    -- Owner can read any file in subject-notes.
    -- Approved students can ONLY read files referenced by a PUBLISHED row in public.subject_notes.
    -- Draft files and orphaned uploads are never accessible to students even if the path is known.
    drop policy if exists subject_notes_storage_select on storage.objects;
    create policy subject_notes_storage_select on storage.objects
      for select to authenticated
      using (
        bucket_id = 'subject-notes'
        and (
          (select mission9_private.my_role()) = 'owner'
          or (
            (select mission9_private.my_role()) is not null
            and exists (
              select 1 from public.subject_notes n
              where n.storage_path = name
                and n.status = 'published'
            )
          )
        )
      );

    drop policy if exists subject_notes_storage_insert on storage.objects;
    create policy subject_notes_storage_insert on storage.objects
      for insert to authenticated
      with check (
        bucket_id = 'subject-notes'
        and (select mission9_private.my_role()) = 'owner'
      );

    drop policy if exists subject_notes_storage_update on storage.objects;
    create policy subject_notes_storage_update on storage.objects
      for update to authenticated
      using (
        bucket_id = 'subject-notes'
        and (select mission9_private.my_role()) = 'owner'
      )
      with check (
        bucket_id = 'subject-notes'
        and (select mission9_private.my_role()) = 'owner'
      );

    drop policy if exists subject_notes_storage_delete on storage.objects;
    create policy subject_notes_storage_delete on storage.objects
      for delete to authenticated
      using (
        bucket_id = 'subject-notes'
        and (select mission9_private.my_role()) = 'owner'
      );
  end if;
end $$;
