# Database

Supabase (PostgreSQL) backs Mission 9+ V1.0. Credentials stay in `js/config.js` (gitignored) and Vercel env vars.

## Project

- Ref: `hxeincmtsrjehztwbqjm`
- Region: `ap-northeast-1`
- Postgres: 17
- Status: ACTIVE_HEALTHY

## Tables (public schema)

### `owner_allowlist`
- `email` (text, PK)
- `created_at` (timestamptz)
- Populated by the owner via SQL dashboard before first sign-in. Emails never appear in the repository.

### `profiles`
- `id` (uuid, PK, FK to auth.users)
- `email`, `display_name`, `role` (owner|student, default student)
- `created_at`, `updated_at`
- Auto-created by trigger `on_auth_user_created` on `auth.users` insert. Role promoted to owner if email is in `owner_allowlist`.

### `user_progress`
- `user_id` (uuid, PK, FK to auth.users)
- `data` (jsonb, default `{}`) — whole app state (mission9.v1)
- `updated_at`

## Row Level Security

- `profiles`: users read/update their own row; owners read all.
- `user_progress`: users read/insert/update their own row; owners read all.
- `owner_allowlist`: owners only.

## Migration

- `supabase/migrations/0001_init.sql` contains the full schema.

## Future tables (P1/P2)

subjects, lessons, lesson_progress, assessment_attempts, revision_queue, bookmarks, announcements, activity_events. Added incrementally after the pilot.