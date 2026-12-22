# Changelog

All notable changes to Mission 9+ are documented here.

## [Unreleased]

### Planned

- Google authentication configuration
- Role-based workspace separation
- Student onboarding
- Cloud progress synchronization
- Database access policies
- Classroom pilot deployment

## [0.2.0] - 2026-12-23

### Added

- Supabase integration: `profiles`, `user_progress`, `owner_allowlist` tables with RLS and auth trigger.
- Frontend auth scaffold: `js/services/supabase-client.js`, `js/services/auth.js`, `js/services/progress-sync.js`, `js/auth/ui.js`.
- `js/config.example.js` template; `js/config.js` gitignored.
- Google OAuth sign-in button in header.
- Documentation: `docs/DATABASE.md`, `docs/AUTHENTICATION.md`.

### Fixed

- cnRevision crash: guarded invalid dates in revision scheduling.

## [0.1.0] - 2026-12-23

### Added

- Initial academic preparation workspace
- Semester V subject definitions
- Guided Computer Networks course
- Study library
- Practice and assessment modules
- Multi-user pilot foundation
- Project documentation