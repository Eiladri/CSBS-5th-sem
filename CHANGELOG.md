# Changelog

All notable changes to Mission 9+ are documented here.

## [Unreleased]

### Added

- Course engine: guided courses for any subject from one data file, with shared pages and one player
- `/api/video`, which streams any registered video and keeps unpublished ones for the owner
- DBMS draft course, visible only to the owner on their own computer. It is not published
- Course checker, spreadsheet importer and course templates
- Video check in the Creator console
- Optional setting `MEDIA_REGISTRY_JSON` for videos other than CN

### Changed

- Computer Networks runs on the course engine. Lessons, addresses and saved progress are the same
- Daily plan, revision, weak areas, results and Continue learning work for every published course
- The local server lets the browser jump inside a long video
- The video service runs in Tokyo, next to the database

### Fixed

- Long lectures stalled before starting, because each segment downloaded the index of the whole file. The server now sends only the lesson
- A slow connection was reported as a stall while video was still arriving

### Removed

- The CN-only pages, player and data files, now replaced
- `cn-drive-playback/`, an accidental copy of older files

### Planned

- Google sign-in keys and the first classmates
- Announcements and exam dates edited from the Creator console
- Lessons for subjects that only have a topic list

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
