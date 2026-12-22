# Mission 9+ — CSBS Semester V · multi-user pilot

**Status:** Implementation candidate based on the December 22 guided-CN release. Not yet connected to a live Supabase project. Do not overwrite a newer local checkout; compare/merge changes first. Do not publish until the access-control tests and resource-rights checks in MULTI_USER_PLAN.md pass.

The original planner, seven theory subjects, three practicals, DSA, integrated CN course, resources and visual styles are retained.
- Name, college, photo and SGPA target come from each authenticated profile. Google avatar by default; optional custom photo in My profile.
- All accounts start with blank progress; the original private DBMS seed is not distributed.
- Account-scoped progress is synced through Supabase with RLS, an approved email list and optimistic revision checks.
- No personal study state is read from localStorage. Legacy backup migration is explicit. Authentication uses Supabase's normal session store.
- Existing backup/restore remains; the progress backup excludes profile fields.
- Login fails closed without server configuration; there is no passwordless mock login in the deployed code.

## Setup
Read MULTI_USER_PLAN.md before deploying. In a fresh Supabase project run supabase/001_multiuser.sql; approve student Google emails in mission9_members using the SQL editor. Configure Google OAuth and allowed application redirect URLs. Fill only the public URL and publishable (or legacy anon) key in js/account-config.js. Never share a service role key, OAuth client secret or legacy backup publicly.

Run `python -m http.server 8000` inside this folder and visit http://localhost:8000 after Supabase and Google redirect configuration. Production must use HTTPS. An unconfigured build displays a setup-required gate.

## Restore existing owner progress
1. On your current local version, before replacing anything, export Settings > Download backup AND Subjects > DBMS > Export subject JSON. Keep both private. The DBMS export includes any original built-in progress that the full backup may omit.
2. Confirm you have the correct Google account, configure and sign in to the new edition, then Settings > Restore your own full backup.
3. In DBMS, paste your own saved DBMS subject JSON using Apply subject update if needed to recover the old seed. Verify the count, resume point, activity and all personal records before sharing.
4. Keep the legacy project and backup until restored data has been checked on a second device.
5. Upload the original portrait, if desired, using My profile (up to 300 KB PNG/JPEG/WebP); do not put it in the public assets folder.

## Source layout
- `js/account.js`: authentication gate, profile, private progress sync, restore and account transitions.
- `js/account-config.js`: blank public configuration; must be completed in the deploy copy.
- `supabase/001_multiuser.sql`: tables, grants and RLS.
- `js/app.js`: existing UI with account-aware state access.
- `data/subjects/DB.js`: shared DBMS curriculum, no private defaults.
- `tests/account-smoke.cjs`: mocked API browser smoke test; does not prove real backend security.

See MULTI_USER_PLAN.md for deployment and acceptance criteria. Shared PDFs, raw notes, transcript and curriculum require a separate permission/license review before public hosting. The static file host does not restrict direct asset URLs merely because the workspace UI requires login.
