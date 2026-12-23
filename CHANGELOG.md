# Changelog

All notable changes to Mission 9+ are documented here.

## [Unreleased]

### Added

- Universal Course Engine (`js/courses/`, `data/courses/`, `css/course.css`) supporting both full integrated courses and video-only courses
- Centralized course registry (`data/courses/registry.js`) for all 7 Semester V subjects with `draft`, `published`, `archived`, and `coming-soon` statuses
- Schema v1 definition (`data/courses/schema.js`) and validator (`js/courses/validation.js`)
- Reusable authoring templates (`data/courses/templates/`) and zero-dependency CSV/JSON manifest CLI (`scripts/course-manifest.cjs`)
- Generic authenticated multi-asset HTTP 206 streaming endpoint (`api/video.js`) with protected server-side registry (`api/_media-registry.js`), `Server-Timing` headers, and idempotent media registry migration (`supabase/migrations/20261223000000_mission9_media_registry.sql`)
- Subject-independent custom video player (`js/courses/player.js`) supporting full-length MP4 segments, pre-extracted clips, Google Drive streaming, owner-local playback, conservative prefetching, request cancellation, and performance telemetry
- Draft DBMS proof-of-concept (`data/courses/db.js`, owner preview only) built strictly from verified chapter timestamps in `data/subjects/DB.js`
- Comprehensive course engine, video API, and RLS tests (`tests/courses/`, `tests/permissions/rls.cjs`)
- Full documentation suite under `docs/`

### Changed

- Migrated Computer Networks losslessly to `data/courses/cn.js`, `data/practice/cn.js`, and `data/assessments/cn.js` with full parity and `js/courses/compatibility.js` preserving legacy globals
- Generalized Continue Learning, study plan, revision queue, progress table, exams hints, PYQ links, and backup validation across all registered subjects
- Converted `api/cn.js` into a thin compatibility wrapper delegating to `api/video.js`

### Removed

- Removed stale, unreferenced duplicate directory `cn-drive-playback/` (superseded by root `api/`, `js/`, and `tests/`)

### Planned

- Google sign-in keys and the first classmates
- Announcements and exam dates edited from the Creator console
- Authoring and publishing complete courses for remaining Semester V subjects

## [0.2.0] - 2026-12-23

### Added

- Student site: overview, subjects, study library, practice and tests, revision, my progress
- Daily sessions chosen from exam dates and remaining work, with no backlog for late starters
- Revision queue at 1, 3 and 7 days, and a list of weak areas
- Creator console: approve and remove classmates, preview the student site, course readiness
- Owner and student roles enforced by the database
- Exam routine, previous-year questions, resume learning and the newer layout from the `develop` branch

### Changed

- Progress saves to a private account instead of the browser
- Classmates watch lesson clips on YouTube; the creator keeps the local video player

### Removed

- The study planner page and its session editor, as in the `develop` branch

## [0.1.0] - 2026-12-23

### Added

- Initial academic preparation workspace
- Semester V subject definitions
- Guided Computer Networks course
- Study library
- Practice and assessment modules
- Multi-user pilot foundation
- Project documentation
