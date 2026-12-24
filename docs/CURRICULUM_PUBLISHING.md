# Universal curriculum publishing

Course Studio can save, validate, preview and **publish** curriculum changes for every subject
(DB, CN, SE, ML, BS, ERP, CO) directly from the website. Published versions are stored in
Supabase and reach students on their next refresh or navigation — no JSON export, GitHub commit
or Vercel redeploy is needed for those edits. The bundled `data/courses/*.js` files remain the
baseline and stay live until the owner publishes a remote version for a subject.

## Architecture

Three tables (migration `20261224200000_universal_curriculum_publishing.sql`), all keyed by
subject independently:

| Table | Contents | Who can read |
|---|---|---|
| `curriculum_drafts` | One editable draft payload per subject, with an optimistic `revision` counter | Owner only |
| `curriculum_published` | The active published payload + version pointer per subject | Every approved account (students read this and nothing else) |
| `curriculum_versions` | Append-only snapshots of every publication | Owner only |

Writes happen **only** through SECURITY DEFINER RPCs that re-check ownership with
`mission9_private.my_role()` (the same role function used by workspaces and notes):

- `curriculum_save_draft(subject, payload, expected_revision)` — creates revision 1 or replaces
  the draft only when `expected_revision` matches; otherwise fails with SQLSTATE `40001`.
- `curriculum_publish(subject, expected_revision, note)` — in one transaction: locks the draft,
  re-checks the revision, re-validates, appends a new `curriculum_versions` row and moves the
  `curriculum_published` pointer. Any failure leaves the live version untouched.
- `curriculum_rollback(subject, version_id, note)` — republishes an old snapshot as a **new**
  version; history is never deleted or rewritten.
- `curriculum_history(subject)` — owner-only version list with lesson/segment counts.

All three RPCs run `mission9_private.validate_curriculum()`, which enforces server-side:
supported subject, `schema: 1`, payload subject/id matching the subject, unique well-formed
lesson/topic/segment IDs, required titles, numeric segment bounds (`end > start`; `fullVideo`
clips may omit `end`), clip assets that exist in `media`, lessons that have something to study
(segment, resource or notice — the Studio writes a notice placeholder for unfinished lessons, so
pending media does not block publishing the rest), unique `pyq` numbers, and references from
questions, syllabus items, session plans and `pyqClips` pointing at lessons/segments that exist.
The browser additionally runs the full Studio validator (including YouTube URL/segment checks)
before enabling Publish; a syntactically valid URL does not guarantee the video is playable or
embeddable — that remains the owner's preview responsibility.

## Owner workflow (Course Studio)

1. Edit lessons/segments as before. The status line shows *Unsaved changes*.
2. **Validate** — must pass for the whole draft.
3. **Save Draft** — persists to Supabase (revision-guarded; conflicts offer *Reload saved draft*).
   Drafts survive sessions and devices, per subject.
4. **Publish Changes** — enabled only when the current content is exactly what validated and was
   saved (publishing auto-saves first if needed). A summary (lessons/segments added, modified,
   removed; the new version number; progress effects) is shown for confirmation.
5. **Version History** lists every published version with date, publisher and counts; *Restore*
   republishes an older version as a new one.

JSON/CSV/batch exports still work exactly as before and are now a backup/portability path only —
exporting never publishes anything.

## Student synchronization

`js/courses/remote.js` loads after the course engine and, once the account is ready:

1. Applies any last-known-good payload cached in `localStorage`.
2. Fetches published **versions only** (`subject, version, …`) — payloads download solely for
   subjects whose version changed.
3. Re-checks versions on tab focus, reconnect (`online`), back/forward and in-app navigation
   (the SPA uses `pushState`, so link clicks recheck too), every 30 s while the tab stays open,
   and on every logout→login transition in the same tab — throttled to one check per 30 s — so
   updates arrive without re-login. Applying a cached payload also re-renders the page (the
   app's first paint can race ahead of the cache apply); only a lesson the student is actively
   watching is left untouched until the next navigation.

The swapped course replaces the bundled one in `loadedCourses` immediately, but the visible page
is refreshed only when the student is not inside a lesson — an actively playing lesson is never
rebuilt mid-watch; the new curriculum appears at the next navigation. Network failures keep the
cached/bundled curriculum. Students have no read path to drafts or history (RLS + grants), and
no write path at all: every mutating RPC rejects non-owners with SQLSTATE `42501`.

## Progress preservation

Progress lives in each account's private workspace keyed by stable IDs, and publishing never
writes to workspaces. Consequences by construction:

- Unchanged lessons/segments keep completions, scores, revision schedules and resume points.
- New lessons start incomplete; denominators/percentages derive from the active curriculum.
- Removed lessons leave the active curriculum; their historical records remain stored.
- Reordering changes nothing (records are keyed by ID, not position).
- Retimed segments keep their resume point via the engine's existing source-time remapping.
  Segments whose **video asset** was replaced have their stale resume record dropped on sync
  (playback restarts at the segment start) instead of transferring a timestamp across videos.

## Applying / re-applying the migration

On the live project this migration was applied on 24 December 2026 (the three tables are
intentionally empty until the first publish). On a fresh project, run the files in
`supabase/migrations/` in filename order in the SQL Editor (or `supabase db push`), then insert
the owner row as described in `supabase/README.md`. The migration is idempotent
(`create table if not exists`, `create or replace function`, `drop policy if exists`).

To remove the feature completely (bundled courses keep working):

```sql
drop function if exists public.curriculum_save_draft(text, jsonb, bigint);
drop function if exists public.curriculum_publish(text, bigint, text);
drop function if exists public.curriculum_rollback(text, uuid, text);
drop function if exists public.curriculum_history(text);
drop function if exists mission9_private.validate_curriculum(text, jsonb);
drop table if exists public.curriculum_published;
drop table if exists public.curriculum_versions;
drop table if exists public.curriculum_drafts;
```

Also remove the `js/courses/remote.js` script tag from `index.html` and the publishing controls
from Course Studio (or revert the feature commit).

## Verification status

Covered by automated tests: PGlite permission/RPC suites (`tests/permissions/curriculum.cjs`,
`rls.cjs`) against the real migrations, and Node suites for diff/sync/pruning logic plus all
pre-existing course regressions. Not covered: an authenticated browser click-through against the
live project (no browser/credentials in the test environment) — the first real publish from
Course Studio is the remaining manual check.
