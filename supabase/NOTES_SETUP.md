# Universal Notes Manager — Supabase Setup Guide

> **Important:** This migration has **not** been executed against the live Supabase project automatically. Apply it once via the Supabase Dashboard SQL Editor (or Supabase CLI) before uploading PDFs.

No environment variable changes are required. The browser uses the existing `window.MISSION9_CONFIG` (`url` and `publishableKey`) in `js/account-config.js`. Never add a service-role key to the repository or frontend.

---

## 1. Run the SQL migration

1. Open your Supabase project (**CSBS - 5th sem**) → **SQL Editor**.
2. Create a new query and paste the entire contents of:
   `supabase/migrations/20261224000000_subject_notes.sql`
3. Click **Run**.

This creates:
- Table `public.subject_notes` with subject validation (`DB`, `CN`, `SE`, `ML`, `BS`, `ERP`, `CO`), UUID path validation, PDF MIME check, 50 MiB size check, and timestamps.
- Trigger `touch_subject_notes` to automatically maintain `updated_at` and `published_at`.
- Indexes for fast subject/status/order and chapter queries.
- Strict Row Level Security (RLS) policies reusing `mission9_private.my_role()`.
- Private Storage bucket `subject-notes` (PDF only, 50 MiB limit, `public = false`).
- Storage RLS policies on `storage.objects` ensuring draft/orphaned files cannot be accessed by students even if they know the exact path.

---

## 2. Verify Storage bucket configuration (Dashboard check)

Go to **Storage → Buckets → `subject-notes`** and confirm:
- **Public bucket:** OFF (Private)
- **File size limit:** `52428800` bytes (50 MiB; adjust in both the bucket and SQL check constraint if your Supabase plan supports larger files)
- **Allowed MIME types:** `application/pdf`

If your Supabase plan has a lower global upload limit, set the bucket's limit accordingly.

---

## 3. Verification queries

Run these in the **SQL Editor** after applying the migration:

```sql
-- 1. Table exists with RLS enabled
select relname, relrowsecurity
from pg_class c
join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname = 'subject_notes';

-- 2. Bucket is private and PDF-only
select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'subject-notes';

-- 3. Table policies
select policyname, cmd, roles
from pg_policies
where schemaname = 'public' and tablename = 'subject_notes'
order by policyname;

-- 4. Storage policies
select policyname, cmd, roles
from pg_policies
where schemaname = 'storage' and tablename = 'objects'
  and policyname like 'subject_notes_storage_%'
order by policyname;
```

Expected:
- `subject_notes` has `relrowsecurity = true`.
- `subject-notes` bucket has `public = false` and `allowed_mime_types = {application/pdf}`.
- 4 table policies (`select`, `insert`, `update`, `delete`) and 4 storage policies (`select`, `insert`, `update`, `delete`).

---

## 4. Access matrix

| Role | List/read draft notes | List/read published notes | View/download published PDF | View/download draft PDF | Upload / Edit / Replace / Publish / Delete |
|---|---|---|---|---|---|
| Signed-out (`anon`) | No | No | No | No | No |
| Unapproved Google account | No | No | No | No | No |
| Approved student | No | Yes | Yes (short-lived signed URL) | No | No |
| Owner (`mission9_members.role = 'owner'`) | Yes | Yes | Yes | Yes | Yes |

Signed URLs expire after **5 minutes (300 seconds)**. Unpublishing or deleting a document immediately blocks any new signed URLs from being issued.

---

## 5. Safe rollback instructions

Only run this if you need to remove the Notes Manager schema entirely:

```sql
-- 1. Remove Storage policies (does not delete existing uploaded files)
drop policy if exists subject_notes_storage_select on storage.objects;
drop policy if exists subject_notes_storage_insert on storage.objects;
drop policy if exists subject_notes_storage_update on storage.objects;
drop policy if exists subject_notes_storage_delete on storage.objects;

-- 2. Remove table trigger and table (destructive: deletes note metadata rows)
drop trigger if exists touch_subject_notes on public.subject_notes;
drop function if exists mission9_private.subject_notes_before_write();
drop table if exists public.subject_notes;

-- 3. Optional: remove the bucket only after emptying it in the Storage Dashboard
-- delete from storage.buckets where id = 'subject-notes';
```

Existing tables (`mission9_members`, `mission9_workspaces`), authentication, student progress, and course data are completely unaffected.
