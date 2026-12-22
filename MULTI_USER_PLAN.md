# Mission 9+ — multi-user transition audit and launch plan

> Kept as history. Roles, the student site and access management now exist, so some statements below are out of date. For current setup, follow [supabase/README.md](supabase/README.md).

Date: 23 December 2026  
Scope: CSBS Semester V only; no expansion to other degrees or semesters.  
Baseline: saved Mission9_CN_Guided_Course_Updated_Website.zip, 22 December. The newer local project was not available in the execution workspace; use a new folder and merge rather than overwrite any local changes. This candidate has not been deployed.

## 1. Audit and corrective work

| Original implementation | Impact on another student | Work completed in candidate |
|---|---|---|
| Static name in js/app.js home hero and index.html avatar label | Every student sees the original owner's identity | Dynamic authenticated profile, Google avatar/initials, editable name/college/SGPA target and private photo |
| css/base.css references assets/portrait.jpg | Publicly bundled personal image | Removed link and asset; original portrait can be privately uploaded in My profile |
| data/subjects/DB.js includes two completed chapters, resume at 3008s and original owner's activity | New students inaccurately inherit progress | Shared course data retained; personal defaults removed |
| js/app.js uses one mission9.v1 key for all progress | Same browser shares records, different devices don't sync | Central state now loads from private authenticated workspace, never imports legacy local data implicitly |
| All existing routes available without account | UI exposes personal view, no access boundary | Login gate, Google OAuth, cohort-approved emails; fail closed if not configured |
| Snapshot saves with no cloud consistency | Multiple devices could overwrite progress | Revision-checked writes, serialized save queue, conflict/error status, retry and explicit backup |
| Fixed DSA side-track was visible to all | Optional owner preference treated as syllabus | DSA opt-in for each profile; CSBS academic planner remains shared |
| Personal name in CN integrated textbook cover and resource audit | Downloaded study materials identify owner | Redacted name/college from the PDF cover and removed name from markdown audit |
| Shared course PDFs served directly as static assets | UI login does not restrict offline/direct asset links | Flagged for pre-launch rights review; do not publicly host unauthorized materials |

Other existing academic content: planner dates, subjects, practice, CN guided lessons/mastery/mock/revision, resource registry and connectors preserved. The app previously used one nested state object; guided CN records remain under subjects.CN.courseV2. A user can override resources or edit their own plan without modifying the shared registry.

## 2. Architecture decision (pilot)

Keep the current plain HTML/CSS/JS frontend. Supabase Auth (Google OAuth/PKCE) verifies identity. The PostgreSQL backend is the access boundary.

- mission9_members: administrator-maintained normalized email list; authenticated users may read only their own membership. Google OAuth authenticates identity; allowlisting establishes pilot cohort access. It does not independently verify enrollment.
- mission9_workspaces: one UUID-keyed JSON snapshot per account, revision counter, owned by auth.users. RLS requires the authenticated UID and matching membership for reads, inserts and writes. There are no anonymous grants. Only state and revision can be updated by students. No privileged credential is placed in the frontend.
- Shared curriculum remains versioned in data/ and assets/. This is faster and less risky than immediately normalizing all historical progress into tables. Later, normalize lessons, study sessions and assessment attempts as usage/analytics needs grow.
- No student-to-student profile directory, leaderboard, payments, teacher dashboard or administrator UI. The creator is an ordinary user of their own workspace plus a separate privileged Supabase project administrator for cohort management.
- Cloud progress isn't kept in browser localStorage. Supabase retains the auth session in its normal browser store. Keep shared-computer sessions signed out; a trusted device/browser is still required. Full progress backups are private; profile is explicitly excluded. Google avatar is external unless an uploaded image is used.
- A concurrent modification from another device shows a conflict; it does not silently discard remote changes. User exports local changes, reloads and reconciles manually. Offline editing is not guaranteed to survive closing the tab.

## 3. Deployment sequence

### Day 1 — preserve and reconcile
1. In the currently running original version, download the full backup from Settings and export the DBMS subject JSON, which contains inherited DBMS seed data. Do not send any private backup to classmates.
2. Keep the original project and photo; use a separate folder for this candidate. If there have been local edits after the saved baseline, diff and reapply account changes to the current source.
3. Confirm pilot membership criteria and collect consenting students' Google account addresses privately. Initial cohort: owner + one or two testers.
4. Review rights for third-party notes, transcript, syllabus attachments, embedded images and videos. The original material files are provided in this private handoff for continuity, not a grant of redistribution rights. For deployment, link to the authorized original or move files you are permitted to distribute into authenticated storage. Verify every resource link after that decision. Static JS/HTML and any assets hosted statically are downloadable even when the app UI is gated.

### Day 2 — infrastructure
1. Create a fresh Supabase project under your control. Run supabase/migrations/20261222214826_mission9_roles.sql in its SQL editor (one time only).
2. Enable only intended sign-in provider(s), initially Google. Configure Google OAuth credentials and callback in Supabase per official guide: https://supabase.com/docs/guides/auth/social-sign-in/auth-google
3. Configure Google Cloud OAuth client/consent screen, callback URL provided by Supabase, and test users if consent screen is in testing mode. Do not expose the OAuth client secret or service role key.
4. Add your approved Google email to mission9_members, then testers' own emails. Add/remove membership only from privileged SQL Editor; never from a client-side "admin" toggle.
5. Set js/account-config.js with the public Supabase project HTTPS URL and publishable or legacy anon key only. Default code expects the usual *.supabase.co endpoint; update the Content-Security-Policy connect-src explicitly for a custom domain. SDK is pinned to the version documented in the source; before public launch verify dependency integrity, preferably pin/serve an audited local copy and restrict script-src accordingly.
6. Serve on http://localhost:8000 for local testing. Add the exact redirect URL to Supabase Auth allowed redirect URLs. Production should be HTTPS. Choose static hosting only after the source/content rights checks. Avoid deploying private backups, tests, SQL setup docs and the old personal archive. Do not include original portrait or unreviewed documents in a public repo. Host security headers (CSP, frame-ancestors, nosniff, HSTS as appropriate) should be configured and tested.

### Day 3 — migrate and validate
1. Use owner's actual Google account. Setup profile and add chosen personal picture. Enable the optional DSA track if wanted.
2. Restore full owner backup privately, then import exported DBMS subject JSON if the old seed was not present in full backup. Confirm progress and notes against original before discarding anything.
3. Use a second approved account and an unapproved account. Run the release test matrix below. Release only when both actual RLS and security tests pass.
4. Deploy a pilot privately, invite approved testers, capture feedback with consent, monitor sync errors and adjust. No other semesters or paid features until after the pilot.

## 4. Release acceptance criteria

| Test | Expected result | Status |
|---|---|---|
| Unconfigured environment | Setup gate; no unlocked workspace | Code implemented, browser run blocked |
| Signed-out visitor / unapproved Google login | No data rendered; no direct authenticated row access for unapproved users | Mocked frontend pass; live DB pending |
| Owner profile and second student profile | Correct individual name/college/avatar/target | Mocked state pass; real browser OAuth + photo pending |
| Fresh second student | No copied lectures, notes, hours, quiz results or seed activity | Mocked pass |
| Switch back to first account | Owner returns to own previous records; previous DOM cleared | Mocked pass |
| Export/import a legacy backup | Restore only own progress, never overwrite current profile | Mocked pass |
| Two tabs update same revision | Conflict shown; no silent overwrite | Mocked pass |
| Network error while saving | "Not synced", retry or backup, unsaved close warning | Mocked pass |
| Cross-account RLS read, insert, write | A cannot read/update B or insert B's UUID; anon and outsider forbidden | Schema written; must prove on actual deployed database |
| Revoke membership, refresh stale sessions | Subsequent reads/writes denied even with valid auth token | Must test real database |
| Google redirect/logout + browser restart | Auth works in separate browser profiles; no cross-account records | Pending live credentials and browser |
| Mobile, keyboard, screen reader, uploads and resource links | Usable, recoverable, no overflow or inaccessible required controls | Pending actual browser/human QA |
| Public distribution | Right to redistribute each asset established or authorized links substituted | Blocked until rights review |

For actual RLS tests, sign into two distinct approved Google accounts in separate browser profiles. Obtain each account's UID from its own verified session. With account A's normal client (never service-role), query mission9_workspaces without a filter: only A's row may return. Query/update the known B UUID: no row must be readable or changed. Try inserting with B's UUID: denied. Verify B's row unchanged. Repeat in reverse. Anonymous client must have no access. Repeat with a signed-in nonmember and after removing an existing membership. Restore test membership if desired. Check actual owned-row persistence across reload and devices. Run browser smoke test after configuring an actual browser: install playwright in a private test environment and point CHROMIUM to its executable. tests/account-unit.cjs uses actual app/account scripts with mocked DOM and API, and passed. JavaScript syntax checks passed. The Playwright test was prepared but could not launch because the environment's Chromium executable was missing; no full UI/accessibility measurement or actual Supabase RLS execution has been performed.

## 5. What the first pilot should NOT include

- Public open registration without enrollment verification or invite approval.
- Publishing the old personal version, legacy browser data or private profile image.
- Pretending the static resource URLs are protected by the login screen.
- Manual user impersonation or admin access to private student notes.
- Automatic adaptation of the existing fixed academic schedule to different preparation levels: this remains a future enhancement, after the shared calendar and individual's preferences have been confirmed.
- Automatically claiming a 9+ SGPA or 65+ marks based on completed lessons.

## 6. Next stage after pilot

Refine catch-up and missed-day planning, finish the remaining subject learning content, normalize state into relational progress/assessment tables if analytics require it, add secure admin content publishing (separate server-controlled roles), add account deletion/export workflows and privacy notice, and establish a clear syllabus/course-content update lifecycle. Focus on student learning, not additional dashboard widgets.

References: Supabase Google OAuth https://supabase.com/docs/guides/auth/social-sign-in/auth-google ; OAuth method https://supabase.com/docs/reference/javascript/auth-signinwithoauth ; RLS https://supabase.com/docs/guides/database/postgres/row-level-security ; SDK https://supabase.com/docs/reference/javascript/installing .
