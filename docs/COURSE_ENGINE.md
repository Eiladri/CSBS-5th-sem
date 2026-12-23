# Mission 9+ — Universal Course Engine Architecture

The Universal Course Engine replaces the subject-specific Computer Networks implementation with a reusable, data-driven architecture built with HTML5, CSS3, and Vanilla JavaScript (zero build step, zero new frameworks).

## High-Level Architecture

```mermaid
flowchart TD
    Registry["data/courses/registry.js"] --> Runtime["js/courses/registry.js"]
    Schema["data/courses/schema.js"] --> Validator["js/courses/validation.js"]
    CN["data/courses/cn.js + practice/ + assessments/"] --> Runtime
    DB["data/courses/db.js (draft POC)"] --> Runtime
    Runtime --> Engine["js/courses/engine.js"]
    Engine --> Renderer["js/courses/renderer.js"]
    Engine --> Nav["js/courses/navigation.js"]
    Engine --> Progress["js/courses/progress.js"]
    Engine --> Player["js/courses/player.js"]
    Engine --> Practice["js/courses/practice.js"]
    Engine --> Assess["js/courses/assessments.js"]
    Engine --> Revision["js/courses/revision.js"]
    Engine --> Resources["js/courses/resources.js"]
    Compat["js/courses/compatibility.js"] --> Engine
    Player --> API["/api/video?asset=<assetId>"]
    API --> MediaReg["api/_media-registry.js"]
    MediaReg --> Drive["Google Drive API (HTTP 206 stream)"]
    MediaReg --> SupaTable["Supabase mission9_media_assets"]
    Progress --> Workspace["Supabase mission9_workspaces (RLS)"]
```

## Module Responsibilities

| Module | Purpose |
|---|---|
| `data/courses/schema.js` | Schema v1 constants, valid publication states, media modes, defaults, and `normalizeClip()` timestamp separation. |
| `data/courses/registry.js` | Centralized registry for all 7 Semester V subjects (`DB`, `CN`, `SE`, `ML`, `BS`, `ERP`, `CO`). |
| `js/courses/validation.js` | Schema and referential integrity validator (runs in browser and Node.js). |
| `js/courses/registry.js` | Runtime lookup, publication filtering (`published` for students; `draft` preview for owners), dynamic counts and stats. |
| `js/courses/progress.js` | Independent per-subject progress under `st.subjects[courseId].courseV2` with 5 separate metrics: video, lesson, syllabus, assessment, and revision. |
| `js/courses/navigation.js` | Route parsing/building (`#subjects/<ID>/<focus>/<step>`), in-lesson step switches, and video-aware adjacent segment/lesson/chapter resolvers. |
| `js/courses/player.js` | Subject-independent custom video player supporting full-MP4 timestamp segments, pre-extracted clips, authorized Google Drive streams, owner-local playback, direct URLs, HLS hook, cancellation, prefetch, and performance metrics. |
| `js/courses/practice.js` | Reusable filterable question bank renderer with classification, unit, and search filters. |
| `js/courses/assessments.js` | Reusable chapter mastery test and timed full-length mock examination engine. |
| `js/courses/revision.js` | Reusable Day 1 / 3 / 7 active-recall revision schedule and weak-area detector. |
| `js/courses/resources.js` | Reusable source library, PDF page deep-links, and syllabus coverage matrix. |
| `js/courses/renderer.js` | Reusable dashboard, curriculum, lesson, and chapter-progress renderers. Gracefully hides empty sections. |
| `js/courses/engine.js` | Lifecycle orchestrator and integration hooks for `subjects.js`, `plan.js`, `pages.js`, `continue.js`, `console.js`, and `exams.js`. |
| `js/courses/compatibility.js` | Preserves legacy `CN_*` and `cn*` global interfaces on top of the universal engine. |
| `css/course.css` | Generalized dark-glass course and player stylesheet with `.course-*` and legacy `.cn-*` class parity. |

## Rendering Lifecycle

1. User navigates to `#subjects/<ID>` or a deep link `#subjects/<ID>/<focus>/<step>`.
2. `js/subjects.js` checks `CourseRegistry.hasPublishedCourse(id)` (or owner-only draft preview for `status === 'draft'`).
3. `CourseEngine.renderCourse(id, focus)` resolves the active tab/lesson/test/mock via `CourseNavigation.resolveFocus()`, hides tabs with no data (for video-only courses), and renders inside the shared `subjectShell`.
4. `CourseEngine.mountCourse(id, focus)` binds lesson completion, quiz, practice, bookmark, notes, assessment timer, and player events.
5. Navigating away invokes `CoursePlayer.close()` and `CourseAssessments.clearTimer()`, cancelling obsolete async requests, clearing timers, disposing listeners, and resetting the `<video>` element.
6. In-lesson step transitions (`learn` → `write` → `recall`) toggle visibility in place via `CourseNavigation.applyLessonStep()` so active DOM/fullscreen playback is never unnecessarily destroyed.

## Two Course Modes

- **Full Integrated Course** (e.g., `CN`): lessons, video clips, objectives, textbook PDF references, written exam practice, closed-book recall quizzes, practice bank, mastery tests, timed mocks, and Day 1/3/7 revision.
- **Video-Only Course** (e.g., `DB` draft POC): chapters, lessons, video segments, optional learning objectives, lesson completion checkbox, and resume playback — with empty Practice and Assessments tabs hidden automatically and zero fabricated quizzes or scores.
