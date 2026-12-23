# Mission 9+ — Migration & Compatibility Guide

## What Changed

Computer Networks (`CN`) has been migrated losslessly from the bespoke `data/cn-*.js` + `js/cn-course.js` + `js/local-video.js` implementation to the Universal Course Engine:

- `data/courses/cn.js` — 5 units, 21 lessons (including reading-only `cn-l05` & `cn-l17`), 50 syllabus topics, 34 clips with verified thumbnails.
- `data/practice/cn.js` — 18 related PYQs + 25 expected/numerical items.
- `data/assessments/cn.js` — 5 unit mastery tests (20 marks each) + 3 full-length mocks (70 marks each).
- Verified byte-for-field parity against baseline commit `221e9a0` (0 dropped items, 0 modified timestamps or answers).

## User Progress Preservation

Existing progress in Supabase `mission9_workspaces.state.subjects.CN.courseV2` keeps the exact same structure:

```text
lessons, tests, revision, bank, mocks, playback
```

New optional keys (`watched`, `bookmarks`, `notes`, `contentVersion`, `lastLesson`, `lastAccessed`, `updatedAt`) are added non-destructively and omitted when empty to stay well under Supabase's 1 MiB JSONB limit.

When a course updates:
- Unchanged lesson IDs and completed dates are preserved.
- Unchanged clip ranges keep their saved resume timestamps.
- If a clip's `start`/`end` range changes (e.g., switching from full-length lecture to extracted clip), `CourseProgress.getClipPosition()` safely resets that clip's playback cursor to its new `start` without touching completion records or unrelated subjects.

## Backup Compatibility

`validatedBackup()` in `js/account.js` continues accepting all legacy v1 CN backups and now accepts `courseV2` records for any valid subject in `THEORY`.

## Legacy Files & Cleanup

- `cn-drive-playback/` (unreferenced duplicate directory from commit `967483f`, strictly older than root `api/cn.js` and `js/local-video.js`) was removed safely after audit verification. All files remain recoverable from commit `221e9a0`.
- Legacy `data/cn-course.js`, `data/cn-practice.js`, `data/cn-mocks.js`, `js/cn-course.js`, `js/local-video.js`, and `css/cn-course.css` remain untouched on disk temporarily for reference/rollback, while `index.html` now loads exclusively the Universal Course Engine.
- `api/cn.js` remains as a thin compatibility wrapper around `api/video.js`.

## Database Migration

Apply `supabase/migrations/20261223000000_mission9_media_registry.sql` in the Supabase SQL Editor when you are ready to store media asset mappings in PostgreSQL. It is idempotent (`if not exists`, `drop policy if exists`) and does **not** alter `mission9_members` or `mission9_workspaces`.

## Rollback Procedure

To roll back the entire Universal Course Engine:
1. Revert the merge / PR on `main` (or redeploy baseline commit `221e9a0`).
2. User workspaces remain 100% compatible because all core CN `courseV2` keys are preserved unchanged.
3. Optional: keep `mission9_courses` and `mission9_media_assets` tables — they do not interfere with baseline code.
