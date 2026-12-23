# Mission 9+ — Course Engine Audit

> Baseline branch: `main` at commit `221e9a0c5ad831ea29c9907ea04165b87f2c73ad`
> Working branch: `feature/universal-course-engine`
> Audit date: 2026-12-23

## 1. Existing Architecture

Mission 9+ is a zero-build, static HTML5/CSS3/Vanilla JavaScript application deployed on Vercel with Node.js serverless functions (`api/`) and Supabase (PostgreSQL + Row Level Security + Google OAuth).

### Script Loading & Runtime Model
- `index.html` loads classic `<script>` tags sequentially into a shared global scope.
- Styling uses dark-glass CSS variables defined in `css/base.css` (`--bg`, `--ink`, `--mu`, `--m`, `--e`, `--line`, `--ez`), with subject-specific accent colors defined in `data/schedule.js` (`S`).
- Two workspace experiences share the same codebase:
  - **Owner / Creator Workspace** (`OWNER_PAGES`, `OWNER_ACTIONS`, `js/creator/console.js`).
  - **Student Workspace** (`STUDENT_PAGES`, `js/student/pages.js`, `js/student/plan.js`).
- Authorization is enforced in Supabase RLS (`supabase/migrations/20261222214826_mission9_roles.sql`) via `mission9_members`, `mission9_workspaces`, `mission9_private.my_role()`, and `public.mission9_roster()`.
- State persists as a single JSONB workspace row per user (`mission9_workspaces.state`, 1 MiB limit, client soft limit 900,000 bytes) with optimistic revision locking (`revision`) and 1.5 s debounced writes via `account.queue()`.

### Authoritative Content Counts (Baseline)
Verified programmatically from `data/cn-course.js`, `data/cn-practice.js`, `data/cn-mocks.js`, and `data/subjects/*.js`:

| Subject | Code | Credits | Accent | Exam Date | Chapters | Guided Lessons | Video Clips | Syllabus Topics |
|---|---|---|---|---|---:|---:|---:|---:|
| Computer Networks | `CN` | 4 | `#94c0e8` | 2027-01-11 | 5 | 21 (2 reading-only: `cn-l05`, `cn-l17`) | 34 | 50 |
| Database Management Systems | `DB` | 3 | `#d7b5ff` | 2027-01-13 | 10 | 0 (learning path: 0) | 0 | — |
| Software Engineering | `SE` | 3 | `#f2b67b` | 2027-01-09 | 0 | 0 | 0 | — |
| Machine Learning | `ML` | 2 | `#f4a6b8` | 2027-01-08 | 0 | 0 | 0 | — |
| Business Strategy | `BS` | 3 | `#8ed4b4` | 2027-01-07 | 0 | 0 | 0 | — |
| E-Commerce & ERP | `ERP` | 3 | `#e6d07b` | 2027-01-14 | 0 | 0 | 0 | — |
| Constitution of India | `CO` | 0 | `#a5b2c3` | Undated | 0 | 0 | 0 | — |

Additional CN authoritative data verified:
- Total estimated CN lesson time: **870 minutes** (14.5 hours).
- CN lesson thumbnails in `assets/videos/covers/`: **34 JPEG files**, 0 missing (`cn-lXX-N.jpg`).
- CN mastery tests: **5 unit tests** × 4 questions each (20 marks per test, pass threshold 17/20).
- CN related PYQs (`CN_COURSE.related`): **18 items**.
- CN extra practice (`CN_EXTRA`): **25 items** (numerical + expected).
- CN full-length mocks (`CN_MOCKS`): **3 papers** (`cn-mock-1`, `cn-mock-2`, `cn-mock-3`), 70 marks each, 180 minutes.
- CN study library (`data/study-library/registry.js`): **8 PDF resources** (all other subjects have 0).
- CN clip timestamp range: min start `121`, max end `37800`. All clips satisfy `end > start`.

## 2. Dependency Map (CN-Specific Coupling)

Every CN-specific dependency discovered across the repository:

| File | Pattern / Coupling | Purpose |
|---|---|---|
| `index.html` | `css/cn-course.css`, `data/cn-*.js`, `js/cn-course.js`, `js/local-video.js` | Loads CN-only CSS, data, renderer, and player |
| `js/app.js` | `c === 'CN'`, `cnLink`, `closeCourseClip()`, `clearInterval(cnTimer)`, `mountCNCourse(focus)` | Links, resource card, render teardown, mount hook, lesson step routing (`cnLessonStep`, `cnApplyStep`) |
| `js/subjects.js` | `c !== 'CN'`, `c === 'CN'`, `cnProgress()`, `renderCNCourse(focus)`, `PCC-CSBS501`, `Target 65+/70`, `.cn-course`, `.cn-content` | Dispatches CN to bespoke renderer; hardcodes header code/target and CSS classes |
| `js/cn-course.js` | `CN_UNITS`, `CN_BASE`, `CN_COURSE`, `CN_EXTRA`, `CN_MOCKS`, `cnState`, `cnSave`, `cnDone`, `cnProgress`, `cnNext`, `cnPath`, `cnLink`, `cnPdf`, `cnTime`, `cnDate`, `latestClip`, `renderCNCourse`, `mountCNCourse`, `cnFilters`, `cnTimer`, `#cn-player`, `50` topics, `21` lessons, `5` tests | Entire guided course renderer, state helpers, quiz/test/mock/revision/bank/resources UI |
| `js/local-video.js` | `#cn-player`, `.cn-*`, `CN_COURSE`, `CN_UNITS`, `cnState()`, `cnSave()`, `clipPosition()`, `clipPoster()`, `assets/videos/cn.mp4`, `/api/cn`, `Computer Networks lecture` | Custom video player tightly bound to CN globals, single local file, and `/api/cn` |
| `js/continue.js` | `id === 'CN'`, `CN_COURSE`, `CN_MOCKS`, `CN_UNITS`, `cnFilters`, `latestClip`, `clipPoster`, `clipPosition`, `cnTime`, `cnPath`, `.cn-clips button`, `#cn-player` | Continue Learning card, bookmark description, and video resume |
| `js/account.js` | `/api/cn`, `courseV2` restricted to `code !== 'CN'`, `validatedBackup` | Video cookie mint/delete and backup validation blocking `courseV2` for non-CN subjects |
| `js/student/plan.js` | `c === 'CN'`, `CN_COURSE`, `CN_UNITS`, `CN_MOCKS`, `cnState()`, `cnDone()`, `cnPath()` | `courseStatus`, `studyTasks`, `completion`, `mastery`, `revisionQueue`, `weakAreas` |
| `js/student/pages.js` | `CN_UNITS`, `CN_MOCKS`, `cnState()`, `cnPath()`, `c === 'CN'` review handler | Student home "Next test" tile, revision checkbox save, progress table results |
| `js/creator/console.js` | `c === 'CN' ? 'lesson' : ...` | Course readiness label in Creator console |
| `js/learning-path.js` | `if (s.c === 'CN') return cnSession(s)` | Session-to-lesson link |
| `js/study-library.js` | `if (s.c === 'CN') return ... cnLink('resources', ...)` | Session resource link |
| `js/exams.js` | `e.id === 'CN'`, `cnPdf(...)`, `cnLink('mocks', ...)` | Exam-day rapid revision and mock links |
| `js/pyq.js` | `CN_COURSE`, `cnPath`, `cnTime`, `pqClip`, `subjects/CN/assessments` | Lesson/clip deep-links from PYQ bank and `practiceTabs` |
| `js/layout.js` | `.cn-course-list`, `.cn-lesson-row`, `#cn-test-form`, `#cn-mock-form`, `.cn-question-card`, `.cn-deck`, `.cn-clips` | Layout grouping & pagination hooks |
| `api/cn.js` | `CN_DRIVE_FILE_ID`, `__Secure-m9cn`, `Path=/api/cn` | Single-file authenticated Google Drive streaming endpoint |
| `css/cn-course.css` | `.cn-*` selectors | Course, player, quiz, bank, filter, and mobile responsive styling |
| `css/student.css` | `#main .cn-player`, `.cn-online` | Embedded player frame styling |

## 3. Hardcoded Assumptions Found

1. **Chapter count = 5** (`CN_UNITS`, `/^test-[1-5]$/`, `passed+'/5'`, `CN_UNITS.length * 20`).
2. **Lesson count = 21** (`'21 guided lessons'`).
3. **Syllabus topic count = 50** (`covered/50*100`, `covered+'/50 syllabus topics'`).
4. **Mastery pass threshold = 17/20** and **mock target = 60/70** hardcoded across `cn-course.js`, `plan.js`, `pages.js`.
5. **Single full-length video file** (`assets/videos/cn.mp4`, `/api/cn`, `CN_DRIVE_FILE_ID`).
6. **Playback offsets assume full-lecture timestamps** (`clip.start` / `clip.end` used directly as both display reference and `<video>.currentTime` seek target). Pre-extracted clips need separate `sourceStart`/`sourceEnd` (reference) vs `start: 0`/`end: duration` (playback).
7. **Backup validation** (`js/account.js:189`) rejects `courseV2` for any subject other than `'CN'`.
8. **Cookie scope** (`api/cn.js`) binds video session auth to `__Secure-m9cn` scoped to `Path=/api/cn`.
9. **CN-specific asset base** (`CN_BASE = 'assets/study-materials/cn/'`) and poster naming (`assets/videos/covers/<lessonId>-<index+1>.jpg`).
10. **Exam rapid revision link** assumes CN PDF textbook page 25 exists.

## 4. Redundant / Duplicate Directory Audit: `cn-drive-playback/`

Found directory `cn-drive-playback/` introduced in commit `967483f` ("Add files via upload").

Comparison against repository root:

| File | Diff vs Root |
|---|---|
| `cn-drive-playback/package.json` | Identical to `package.json` |
| `cn-drive-playback/js/account.js` | Identical to `js/account.js` |
| `cn-drive-playback/api/cn.js` | Outdated (buffers full 3 MB chunk with `arrayBuffer()` instead of streaming via `pipeline(Readable.fromWeb(...))` from commit `221e9a0`) |
| `cn-drive-playback/js/local-video.js` | Outdated (missing buffering indicator, stall timeout, media error code reporting, and removed slow preliminary `HEAD` probe from commit `221e9a0`) |
| `cn-drive-playback/tests/cn-drive.cjs` | Outdated |

Reference check across `index.html`, `api/`, `js/`, `css/`, `data/`, `tests/`, `.vercelignore`, `serve_course.py`, `package.json`: **0 references**.

**Risk**: Leaving `cn-drive-playback/api/cn.js` in place risks Vercel treating it as an extra outdated serverless endpoint.
**Action**: Remove `cn-drive-playback/` cleanly in a dedicated commit once we complete refactoring (recoverable from baseline commit `221e9a0` / `967483f`).

## 5. Compatibility & Security Requirements

- **User Progress Preservation**: Existing `st.subjects.CN.courseV2` shape (`lessons`, `tests`, `revision`, `bank`, `mocks`, `playback`) MUST continue to load, save, export, and restore identically.
- **Backup Compatibility**: `validatedBackup` must continue accepting legacy v1 CN backups and now also accept `courseV2` for any valid registered theory subject.
- **URL Compatibility**: All existing routes (`#subjects/CN`, `#subjects/CN/cn-l03`, `#subjects/CN/cn-l03/write`, `#subjects/CN/cn-l03/recall`, `#subjects/CN/test-1`, `#subjects/CN/cn-mock-1`, `#subjects/CN/mocks`, `#subjects/CN/bank`, `#subjects/CN/revision`, `#subjects/CN/resources`, `#subjects/CN/progress`) must remain functional, alongside new `#subjects/<COURSE_ID>/...` routes.
- **Authorization Boundaries**:
  - Only approved members can access protected video endpoints (`/api/video` and legacy `/api/cn`).
  - Only owners can access owner-only pages/actions or preview `draft` courses.
  - Clients submit logical asset IDs (`?asset=cn-full`), never raw Google Drive file IDs, URLs, or file paths.
  - Server-side `mission9_media_assets` table (if migrated) revokes direct browser access to `provider_file_id`.
  - No `GOOGLE_SERVICE_ACCOUNT_JSON` or privileged keys ever reach browser code.
- **Existing Tests**: `tests/account-unit.cjs`, `tests/cn-drive.cjs`, `tests/account-smoke.cjs`, `tests/permissions/rls.cjs` must continue passing.

## 6. Proposed Universal Course Engine Architecture

```text
data/
  courses/
    schema.js            # Schema v1 constants, statuses, defaults, normalizers
    registry.js          # Centralized COURSE_REGISTRY for DB, CN, SE, ML, BS, ERP, CO
    cn.js                # Canonical CN course (universal schema v1, lossless migration)
    db.js                # Draft DBMS POC course (verified DB.js chapters only)
    templates/
      course-template.js
      lesson-template.js
      course-manifest-template.csv
  practice/cn.js         # CN related PYQs + numerical/expected practice items
  assessments/cn.js      # CN 5 unit mastery tests + 3 full mocks

js/courses/
  validation.js          # Schema & referential integrity validator (browser + Node)
  registry.js            # Registry lookup, publication filtering, dynamic stats
  progress.js            # Per-subject courseV2 progress + independent metrics
  navigation.js          # Route parsing/building, step transitions, prev/next resolvers
  player.js              # Subject-independent custom video player + source abstraction + telemetry
  practice.js            # Reusable filterable question bank renderer
  assessments.js         # Reusable mastery test & timed mock exam renderer
  revision.js            # Reusable Day 1/3/7 schedule & weak areas renderer
  resources.js           # Reusable source library & syllabus coverage matrix renderer
  renderer.js            # Reusable dashboard, curriculum, and lesson renderer
  engine.js              # Top-level lifecycle, mount, plan/student/exam integration helpers
  compatibility.js       # Legacy CN_* / cn* global adapters backed by the universal engine

css/course.css           # Generalized dark-glass course & player styles (.course-* + .cn-*)
api/_media-registry.js   # Server-side protected logical asset -> provider file ID mapping
api/video.js             # Generic authenticated multi-asset HTTP 206 streaming endpoint
api/cn.js                # Thin compatibility wrapper delegating to api/video.js (asset=cn-full)
scripts/course-manifest.cjs  # Offline CSV/JSON -> validated course manifest CLI (Node)
supabase/migrations/20261223000000_mission9_media_registry.sql
```

## 7. Migration & Regression Risks

| Risk | Mitigation |
|---|---|
| Subtle difference in CN lesson/topic/clip/quiz/mock data during migration | Run automated lossless parity check comparing migrated CN data field-by-field against `git show main:data/cn-course.js`, `data/cn-practice.js`, `data/cn-mocks.js` |
| Seeking to `sourceStart` inside pre-extracted clips | Strictly separate `sourceStart`/`sourceEnd` (reference) from `start`/`end` (playback); test both full-lecture and extracted-clip modes |
| Stale async callbacks or audio overlap when switching lessons/courses | Use monotonic `sessionToken`, `AbortController`, explicit timer/listener cleanup, and `video.removeAttribute('src'); video.load()` |
| Breaking `tests/account-unit.cjs` or `tests/mock-supabase.js` | Preserve global CN compatibility aliases via `js/courses/compatibility.js` and ensure `tests/account-unit.cjs` loads both legacy and universal suites |
| Slow Google Drive startup | Keep single-request streaming (`pipeline`), omit redundant `HEAD` probes, preload metadata only for active lesson, gate prefetch by `saveData`/connection speed, add `Server-Timing` and client telemetry |
| Accidentally exposing draft media or Drive IDs | Enforce asset-level status check in `api/video.js`; never expose `provider_file_id` to client JS or unprivileged SQL grants |
