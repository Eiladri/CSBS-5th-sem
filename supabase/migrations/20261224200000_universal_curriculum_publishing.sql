-- Universal curriculum publishing: per-subject remote drafts, published snapshots and history.
-- Reuses mission9_private.my_role() from 20261222214826_mission9_roles.sql.
-- The bundled data/courses/*.js files remain the baseline until the owner publishes a
-- remote version for a subject; nothing here overrides a working course by itself.
-- Non-destructive: only creates new tables, policies and functions.

create table if not exists public.curriculum_drafts (
  subject text primary key check (subject in ('DB','CN','SE','ML','BS','ERP','CO')),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  revision bigint not null default 1 check (revision >= 1),
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.curriculum_versions (
  id uuid primary key default gen_random_uuid(),
  subject text not null check (subject in ('DB','CN','SE','ML','BS','ERP','CO')),
  version bigint not null check (version >= 1),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  published_by uuid references auth.users(id) on delete set null,
  published_at timestamptz not null default now(),
  note text check (note is null or length(note) <= 500),
  unique (subject, version)
);

create table if not exists public.curriculum_published (
  subject text primary key check (subject in ('DB','CN','SE','ML','BS','ERP','CO')),
  payload jsonb not null check (jsonb_typeof(payload) = 'object'),
  version bigint not null check (version >= 1),
  version_id uuid not null references public.curriculum_versions(id),
  published_by uuid references auth.users(id) on delete set null,
  published_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Server-side structural validation shared by save/publish/rollback. Mirrors the invariants in
-- tools/courses/validate.cjs and docs/COURSE_SCHEMA.md: supported subject, schema 1, unique and
-- well-formed chapter/lesson/topic/segment IDs, required titles, numeric segment bounds with
-- end after start (fullVideo clips may omit end), media assets that resolve, and references from
-- questions, syllabus items, session plans and pyqClips that point at existing lessons/segments.
-- A lesson still needs a segment, a resource or a notice (the Studio always writes a notice
-- placeholder for unfinished lessons, so pending media never blocks an otherwise valid publish).
create or replace function mission9_private.validate_curriculum(p_subject text, p_payload jsonb) returns void
language plpgsql stable set search_path = '' as $$
declare
  v_unit jsonb; v_lesson jsonb; v_clip jsonb; v_topic jsonb; v_ref jsonb; v_q jsonb; v_item jsonb;
  v_key text; v_val jsonb;
  v_lesson_ids text[] := '{}'; v_segment_ids text[] := '{}'; v_topic_ids text[] := '{}'; v_pyqs numeric[] := '{}';
  v_lesson_clip_ids text[]; v_id text; v_asset text; v_n int := 0; v_has boolean;
begin
  if p_subject not in ('DB','CN','SE','ML','BS','ERP','CO') then
    raise exception 'unsupported subject: %', p_subject using errcode = '22023';
  end if;
  if jsonb_typeof(p_payload) is distinct from 'object' then
    raise exception 'curriculum payload must be a JSON object' using errcode = '22023';
  end if;
  if octet_length(p_payload::text) > 2097152 then
    raise exception 'curriculum payload is too large' using errcode = '22023';
  end if;
  if coalesce(p_payload->>'schema', '') <> '1' then
    raise exception 'curriculum schema must be 1' using errcode = '22023';
  end if;
  if p_payload->>'subject' is distinct from p_subject then
    raise exception 'payload subject "%" does not match %', p_payload->>'subject', p_subject using errcode = '22023';
  end if;
  if p_payload->>'id' is distinct from lower(p_subject) then
    raise exception 'payload id "%" must be "%"', p_payload->>'id', lower(p_subject) using errcode = '22023';
  end if;
  if jsonb_typeof(p_payload->'units') is distinct from 'array' or jsonb_array_length(p_payload->'units') = 0 then
    raise exception 'units must be a non-empty array' using errcode = '22023';
  end if;

  for v_unit in select value from jsonb_array_elements(p_payload->'units') loop
    if jsonb_typeof(v_unit) is distinct from 'object' then
      raise exception 'every unit must be an object' using errcode = '22023';
    end if;
    if coalesce(btrim(v_unit->>'title'), '') = '' then
      raise exception 'every unit needs a title' using errcode = '22023';
    end if;
    if v_unit ? 'lessons' and jsonb_typeof(v_unit->'lessons') is distinct from 'array' then
      raise exception 'unit "%" lessons must be an array', v_unit->>'title' using errcode = '22023';
    end if;

    for v_lesson in select value from jsonb_array_elements(coalesce(v_unit->'lessons', '[]'::jsonb)) loop
      v_n := v_n + 1;
      v_id := v_lesson->>'id';
      if v_id is null or v_id !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
        raise exception 'lesson id "%" is invalid', v_id using errcode = '22023';
      end if;
      if v_id = any(v_lesson_ids) then
        raise exception 'duplicate lesson id %', v_id using errcode = '22023';
      end if;
      v_lesson_ids := v_lesson_ids || v_id;
      if coalesce(btrim(v_lesson->>'title'), '') = '' then
        raise exception 'lesson % needs a title', v_id using errcode = '22023';
      end if;
      if v_lesson ? 'pyq' and v_lesson->'pyq' <> 'null'::jsonb then
        if jsonb_typeof(v_lesson->'pyq') is distinct from 'number'
           or (v_lesson->>'pyq')::numeric <> trunc((v_lesson->>'pyq')::numeric) then
          raise exception 'lesson % pyq must be a whole number', v_id using errcode = '22023';
        end if;
        if (v_lesson->>'pyq')::numeric = any(v_pyqs) then
          raise exception 'duplicate pyq number in lesson %', v_id using errcode = '22023';
        end if;
        v_pyqs := v_pyqs || (v_lesson->>'pyq')::numeric;
      end if;
      if v_lesson ? 'clips' and jsonb_typeof(v_lesson->'clips') is distinct from 'array' then
        raise exception 'lesson % clips must be an array', v_id using errcode = '22023';
      end if;

      v_lesson_clip_ids := '{}';
      for v_clip in select value from jsonb_array_elements(coalesce(v_lesson->'clips', '[]'::jsonb)) loop
        if coalesce(v_clip->>'id', '') !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
          raise exception 'segment id "%" is invalid in lesson %', v_clip->>'id', v_id using errcode = '22023';
        end if;
        if v_clip->>'id' = any(v_segment_ids) then
          raise exception 'duplicate segment id %', v_clip->>'id' using errcode = '22023';
        end if;
        v_segment_ids := v_segment_ids || (v_clip->>'id');
        v_lesson_clip_ids := v_lesson_clip_ids || (v_clip->>'id');
        if jsonb_typeof(v_clip->'start') is distinct from 'number' or (v_clip->>'start')::numeric < 0 then
          raise exception 'segment % needs a numeric start at or after 0', v_clip->>'id' using errcode = '22023';
        end if;
        if coalesce(v_clip->>'fullVideo', 'false') = 'true' then
          if v_clip ? 'end' and v_clip->'end' <> 'null'::jsonb
             and (jsonb_typeof(v_clip->'end') is distinct from 'number'
                  or (v_clip->>'end')::numeric <= (v_clip->>'start')::numeric) then
            raise exception 'segment % end must be later than start', v_clip->>'id' using errcode = '22023';
          end if;
        elsif jsonb_typeof(v_clip->'end') is distinct from 'number'
           or (v_clip->>'end')::numeric <= (v_clip->>'start')::numeric then
          raise exception 'segment % needs an end later than its start', v_clip->>'id' using errcode = '22023';
        end if;
        v_asset := coalesce(v_clip->>'asset', p_payload->>'video');
        if v_asset is null then
          raise exception 'segment % is missing, and the course has no default video', v_clip->>'id' using errcode = '22023';
        elsif not coalesce(p_payload->'media' ? v_asset, false) then
          raise exception 'segment % asset "%" is not in media', v_clip->>'id', v_asset using errcode = '22023';
        end if;
      end loop;

      v_has := coalesce(btrim(v_lesson->>'notice'), '') <> ''
        or coalesce(jsonb_array_length(case when jsonb_typeof(v_lesson->'resources') = 'array' then v_lesson->'resources' else '[]'::jsonb end), 0) > 0
        or array_length(v_lesson_clip_ids, 1) is not null;
      if v_lesson ? 'topics' and jsonb_typeof(v_lesson->'topics') is distinct from 'array' then
        raise exception 'lesson % topics must be an array', v_id using errcode = '22023';
      end if;
      for v_topic in select value from jsonb_array_elements(coalesce(v_lesson->'topics', '[]'::jsonb)) loop
        if coalesce(v_topic->>'id', '') !~ '^[a-z0-9]+(-[a-z0-9]+)*$' then
          raise exception 'topic id "%" is invalid in lesson %', v_topic->>'id', v_id using errcode = '22023';
        end if;
        if v_topic->>'id' = any(v_topic_ids) then
          raise exception 'duplicate topic id %', v_topic->>'id' using errcode = '22023';
        end if;
        v_topic_ids := v_topic_ids || (v_topic->>'id');
        if coalesce(btrim(v_topic->>'title'), '') = '' then
          raise exception 'topic % in lesson % needs a title', v_topic->>'id', v_id using errcode = '22023';
        end if;
        if coalesce(jsonb_array_length(case when jsonb_typeof(v_topic->'resources') = 'array' then v_topic->'resources' else '[]'::jsonb end), 0) > 0 then
          v_has := true;
        end if;
        if jsonb_typeof(v_topic->'clips') = 'array' then
          for v_ref in select value from jsonb_array_elements(v_topic->'clips') loop
            if not ((v_ref #>> '{}') = any(v_lesson_clip_ids)) then
              raise exception 'topic % in lesson % references segment "%" outside the lesson', v_topic->>'id', v_id, v_ref #>> '{}' using errcode = '22023';
            end if;
          end loop;
        end if;
      end loop;
      if not v_has then
        raise exception 'lesson % has no video, no resource and no notice, so there is nothing to study', v_id using errcode = '22023';
      end if;
    end loop;
  end loop;

  if v_n = 0 then
    raise exception 'curriculum must contain at least one lesson' using errcode = '22023';
  end if;

  if jsonb_typeof(p_payload->'questions') = 'array' then
    for v_q in select value from jsonb_array_elements(p_payload->'questions') loop
      if coalesce(v_q->>'lessonId', '') <> '' and not ((v_q->>'lessonId') = any(v_lesson_ids)) then
        raise exception 'question % references missing lesson %', coalesce(v_q->>'id', '?'), v_q->>'lessonId' using errcode = '22023';
      end if;
    end loop;
  end if;

  if jsonb_typeof(p_payload->'syllabus') = 'object' and jsonb_typeof(p_payload->'syllabus'->'items') = 'array' then
    for v_item in select value from jsonb_array_elements(p_payload->'syllabus'->'items') loop
      if jsonb_typeof(v_item->'lessons') = 'array' then
        for v_ref in select value from jsonb_array_elements(v_item->'lessons') loop
          if not ((v_ref #>> '{}') = any(v_lesson_ids)) then
            raise exception 'syllabus item "%" references missing lesson %', coalesce(v_item->>'title', '?'), v_ref #>> '{}' using errcode = '22023';
          end if;
        end loop;
      end if;
    end loop;
  end if;

  if jsonb_typeof(p_payload->'sessions') = 'array' then
    for v_ref in select value from jsonb_array_elements(p_payload->'sessions') loop
      if jsonb_typeof(v_ref) <> 'null' and not ((v_ref #>> '{}') = any(v_lesson_ids)) then
        raise exception 'session plan references missing lesson %', v_ref #>> '{}' using errcode = '22023';
      end if;
    end loop;
  end if;

  if jsonb_typeof(p_payload->'pyqClips') = 'object' then
    for v_key, v_val in select key, value from jsonb_each(p_payload->'pyqClips') loop
      if not ((v_val #>> '{}') = any(v_segment_ids)) then
        raise exception 'pyqClips.% references missing segment %', v_key, v_val #>> '{}' using errcode = '22023';
      end if;
    end loop;
  end if;
end $$;
revoke all on function mission9_private.validate_curriculum(text, jsonb) from public;

-- Save (create or replace) the owner's draft for one subject. p_expected_revision is the revision
-- the caller based its edits on (0 = no draft exists yet); a mismatch is a conflict (40001) and
-- nothing is written. Only the owner can call this, and writes go through this function only.
create or replace function public.curriculum_save_draft(p_subject text, p_payload jsonb, p_expected_revision bigint)
returns bigint
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := (select auth.uid());
  v_current bigint;
begin
  if (select mission9_private.my_role()) is distinct from 'owner' then
    raise exception 'Owner access required' using errcode = '42501';
  end if;
  if p_expected_revision is null or p_expected_revision < 0 then
    raise exception 'expected revision is required' using errcode = '22023';
  end if;
  perform mission9_private.validate_curriculum(p_subject, p_payload);
  select revision into v_current from public.curriculum_drafts where subject = p_subject for update;
  if not found then
    if p_expected_revision <> 0 then
      raise exception 'curriculum draft revision conflict for %', p_subject using errcode = '40001';
    end if;
    begin
      insert into public.curriculum_drafts(subject, payload, revision, updated_by, updated_at)
      values (p_subject, p_payload, 1, v_actor, now());
    exception when unique_violation then
      raise exception 'curriculum draft revision conflict for %', p_subject using errcode = '40001';
    end;
    return 1;
  end if;
  if v_current <> p_expected_revision then
    raise exception 'curriculum draft revision conflict for %', p_subject using errcode = '40001';
  end if;
  update public.curriculum_drafts
    set payload = p_payload, revision = v_current + 1, updated_by = v_actor, updated_at = now()
    where subject = p_subject;
  return v_current + 1;
end $$;
revoke all on function public.curriculum_save_draft(text, jsonb, bigint) from public, anon;
grant execute on function public.curriculum_save_draft(text, jsonb, bigint) to authenticated;

-- Atomically publish the current draft as the next version for the subject. The draft row lock
-- serialises concurrent publishers; the previous version stays in curriculum_versions, and any
-- failure leaves the active published curriculum untouched.
create or replace function public.curriculum_publish(p_subject text, p_expected_revision bigint, p_note text default null)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := (select auth.uid());
  v_payload jsonb; v_revision bigint; v_version bigint; v_id uuid; v_at timestamptz;
begin
  if (select mission9_private.my_role()) is distinct from 'owner' then
    raise exception 'Owner access required' using errcode = '42501';
  end if;
  if p_expected_revision is null then
    raise exception 'expected revision is required' using errcode = '22023';
  end if;
  select payload, revision into v_payload, v_revision
    from public.curriculum_drafts where subject = p_subject for update;
  if not found then
    raise exception 'no draft to publish for %', p_subject using errcode = '40001';
  end if;
  if v_revision <> p_expected_revision then
    raise exception 'curriculum draft revision conflict for %', p_subject using errcode = '40001';
  end if;
  perform mission9_private.validate_curriculum(p_subject, v_payload);
  select coalesce(max(version), 0) + 1 into v_version
    from public.curriculum_versions where subject = p_subject;
  insert into public.curriculum_versions(subject, version, payload, published_by, published_at, note)
  values (p_subject, v_version, v_payload, v_actor, now(), p_note)
  returning id, published_at into v_id, v_at;
  insert into public.curriculum_published(subject, payload, version, version_id, published_by, published_at, updated_at)
  values (p_subject, v_payload, v_version, v_id, v_actor, v_at, now())
  on conflict (subject) do update set
    payload = excluded.payload, version = excluded.version, version_id = excluded.version_id,
    published_by = excluded.published_by, published_at = excluded.published_at, updated_at = now();
  return jsonb_build_object('subject', p_subject, 'version', v_version, 'version_id', v_id,
                            'published_at', v_at, 'revision', v_revision);
end $$;
revoke all on function public.curriculum_publish(text, bigint, text) from public, anon;
grant execute on function public.curriculum_publish(text, bigint, text) to authenticated;

-- Roll back by publishing a previous version again as a NEW version. History is never deleted
-- or rewritten, and student progress/workspaces are not touched.
create or replace function public.curriculum_rollback(p_subject text, p_version_id uuid, p_note text default null)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_actor uuid := (select auth.uid());
  v_payload jsonb; v_src_version bigint; v_version bigint; v_id uuid; v_at timestamptz;
begin
  if (select mission9_private.my_role()) is distinct from 'owner' then
    raise exception 'Owner access required' using errcode = '42501';
  end if;
  select payload, version into v_payload, v_src_version
    from public.curriculum_versions where id = p_version_id and subject = p_subject;
  if not found then
    raise exception 'version % not found for %', p_version_id, p_subject using errcode = '22023';
  end if;
  perform mission9_private.validate_curriculum(p_subject, v_payload);
  select coalesce(max(version), 0) + 1 into v_version
    from public.curriculum_versions where subject = p_subject;
  insert into public.curriculum_versions(subject, version, payload, published_by, published_at, note)
  values (p_subject, v_version, v_payload, v_actor, now(),
          coalesce(p_note, 'Rollback to version ' || v_src_version))
  returning id, published_at into v_id, v_at;
  insert into public.curriculum_published(subject, payload, version, version_id, published_by, published_at, updated_at)
  values (p_subject, v_payload, v_version, v_id, v_actor, v_at, now())
  on conflict (subject) do update set
    payload = excluded.payload, version = excluded.version, version_id = excluded.version_id,
    published_by = excluded.published_by, published_at = excluded.published_at, updated_at = now();
  return jsonb_build_object('subject', p_subject, 'version', v_version, 'version_id', v_id,
                            'published_at', v_at, 'restored_version', v_src_version);
end $$;
revoke all on function public.curriculum_rollback(text, uuid, text) from public, anon;
grant execute on function public.curriculum_rollback(text, uuid, text) to authenticated;

-- Owner-only version history with headline counts.
create or replace function public.curriculum_history(p_subject text)
returns table (version bigint, version_id uuid, published_at timestamptz, published_by uuid,
               publisher_email text, note text, lesson_count bigint, segment_count bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if (select mission9_private.my_role()) is distinct from 'owner' then
    raise exception 'Owner access required' using errcode = '42501';
  end if;
  return query
  select v.version, v.id, v.published_at, v.published_by,
    (select lower(i.identity_data->>'email') from auth.identities i
      where i.user_id = v.published_by and i.provider = 'google' limit 1),
    v.note,
    (select count(*) from jsonb_array_elements(coalesce(v.payload->'units', '[]'::jsonb)) u
       cross join lateral jsonb_array_elements(coalesce(u.value->'lessons', '[]'::jsonb)) l),
    (select count(*) from jsonb_array_elements(coalesce(v.payload->'units', '[]'::jsonb)) u
       cross join lateral jsonb_array_elements(coalesce(u.value->'lessons', '[]'::jsonb)) l
       cross join lateral jsonb_array_elements(coalesce(l.value->'clips', '[]'::jsonb)) c)
  from public.curriculum_versions v
  where v.subject = p_subject
  order by v.version desc;
end $$;
revoke all on function public.curriculum_history(text) from public, anon;
grant execute on function public.curriculum_history(text) to authenticated;

-- Row-level security. Writes happen only through the functions above (no insert/update grants).
-- Drafts and history are owner-only; the active published curriculum is readable by every
-- approved account (owner and students); signed-out and unapproved accounts get nothing.
alter table public.curriculum_drafts enable row level security;
revoke all on public.curriculum_drafts from public, anon, authenticated;
grant select on public.curriculum_drafts to authenticated;
drop policy if exists curriculum_drafts_select on public.curriculum_drafts;
create policy curriculum_drafts_select on public.curriculum_drafts
  for select to authenticated
  using ((select mission9_private.my_role()) = 'owner');

alter table public.curriculum_published enable row level security;
revoke all on public.curriculum_published from public, anon, authenticated;
grant select on public.curriculum_published to authenticated;
drop policy if exists curriculum_published_select on public.curriculum_published;
create policy curriculum_published_select on public.curriculum_published
  for select to authenticated
  using ((select mission9_private.my_role()) is not null);

alter table public.curriculum_versions enable row level security;
revoke all on public.curriculum_versions from public, anon, authenticated;
grant select on public.curriculum_versions to authenticated;
drop policy if exists curriculum_versions_select on public.curriculum_versions;
create policy curriculum_versions_select on public.curriculum_versions
  for select to authenticated
  using ((select mission9_private.my_role()) = 'owner');
