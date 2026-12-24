# Course file format (schema 1)

A course file calls `defineCourse({...})` once. Start from `templates/course/video-only.js` (smallest) or `full-course.js` (everything). Course files are public, so never put a private link in one.

**Bold** fields are required. All times are seconds. IDs use small letters, numbers and single hyphens.

## Course

| Field | Meaning |
|---|---|
| **schema** | `1` |
| **id** | Short prefix, such as `db` |
| **subject** | Subject code from the registry, such as `DB` |
| **version** | `1.0.0` style. Raise it when content changes |
| **title**, **source** | Course name, and who it is by |
| code, target | Shown in the heading |
| educators | `{id, name}` |
| sources | Original lectures: `{id, kind, ref, educator, title}`. For `kind: "youtube"`, `ref` is the 11-character video ID. Never embedded; kept as a record of where material came from |
| media | Playable videos by asset name: `{title, source, duration, local, url}` |
| video | Asset used by segments that do not name one |
| resources | Books and notes by name: `{title, label, file or url, pages}` |
| library, revisionSheet | Links on the Resources and Revision pages |
| syllabus | `{source, url, note, items: [{unit, title, lessons: [ids]}]}`. An empty `lessons` list is shown as a gap. `aligned: true` means the topics in the course are themselves the full official list |
| sessions | One lesson ID per session of this subject in `data/schedule.js`, in order. `null` when the course does not teach it |
| pyqClips | `{questionId: segmentId}` for questions in `data/pyq.js` |
| **units** | See below |
| questions, mocks | See below |
| bankNote, mocksNote, recordsNote, searchHint, coverageNotes | Optional text on those pages |

`media.*.local` is a file name in `assets/videos/` used only on the owner's computer. `media.*.url` is a direct public address; use it only for video you may publish openly, and add its site to `media-src` in the content rules of `index.html`.

## Unit

| Field | Meaning |
|---|---|
| **id**, **title** | |
| resources | Links |
| lessons | May be empty. The unit is then shown as "Not taught in this course" |
| test | `{id: "test-1", title, minutes, pass, questions: [{q, a, marks}]}` |

## Lesson

| Field | Meaning |
|---|---|
| **id**, **title** | The page is `#subjects/<subject>/<id>` |
| minutes | Only if the total should differ from the video length |
| intro, notice | Text above the material |
| pyq | The lesson number used by this subject in `data/pyq.js`. Default: its position |
| resources | Links |
| clips | Segments, see below |
| topics | `{id, title, objective, clips, resources, coverage, video, notes, quiz: {q, options, correct, why}}`. `correct` counts from 0 |
| practice | `{prompt, solution}` |

A lesson needs at least a segment, a resource or a notice.

## Segment

| Field | Meaning |
|---|---|
| **id** | `<lesson id>-0`, `-1` and so on |
| asset | Which video. Default: the course's `video` |
| **start**, **end** | Where to play **inside the file** |
| sourceStart, sourceEnd | The same part in the **original lecture**, when different |
| title, thumb | Optional |

A full lecture: `{start: 120, end: 720}`. The same part cut into its own file: `{asset: "db-clip-01", start: 0, end: 600, sourceStart: 120, sourceEnd: 720}`.

## Links

`{to: "book", page: 5}` for a named resource, `{file, label}` for a download, `{url, label}` for a website.

## Questions and mocks

- Question: `{id, unit, kind, marks, q, a}`. `kind: "related"` marks a real past question and needs `source`, `year` and `ref`. Your own questions are `Expected` or `Numerical`.
- Mock: `{id, title, minutes, pass, groups: [{title, choose, marks, questions: [{id, q, a}]}]}`.
- Practice prompts with a solution, and recall questions, join the question bank by themselves.

## Course Studio drafts (dynamic curriculum authoring)

The owner-only Course Studio (Creator Console) edits a **draft clone** of the built course;
the published course object and saved student progress are never mutated in the browser.
Everything below applies identically to all seven subjects — there is no per-subject engine.

- **Add lesson block** (in any chapter, including an empty one) creates a normal lesson in the
  same schema and editor: title, learning objective (first topic), optional notice, and — except
  for CN, whose private-stream playback stays protected — YouTube URL + segments. The new lesson
  ID continues the subject sequence (`<course>-lNN`) and is recorded in a per-subject used-ID set
  kept for the whole Studio session, so a deleted ID is **never reused**.
- **Delete lesson** asks for confirmation first (cancel changes nothing). It removes only the
  lesson and its owned content (segments, topics, practice) from the draft. Shared media,
  published notes, PYQ rows, assessment questions and student progress records are never deleted;
  references that pointed at the lesson (questions by `lessonId`, syllabus items, session plan,
  `pyqClips`, PYQ bank mappings) are listed before deletion and reported again by validation so
  the creator can resolve them in the data files.
- **Reorder** (↑/↓ within a chapter) changes array order only. Lesson IDs, segment IDs and
  explicit `pyq` numbers never change, so saved progress for unchanged lessons stays valid;
  previous/next navigation follows the new order.
- **`pyq` numbering:** a lesson without `pyq` takes its 1-based position across the whole course
  (both `buildCourse` and the validator default this way). Because the Studio draft is a clone of
  the *built* course, every lesson already carries its number; exporting keeps the number explicit
  whenever a reorder moved the lesson away from the position it would default to, so PYQ mappings
  stay stable. Deleting a lesson leaves a gap in the numbers — that is valid, and any PYQ rows
  still pointing at the gap are named by Studio validation.
- **Draft persistence:** switching chapters or subjects keeps each subject's draft (including
  unvalidated edits) in memory for the session. Nothing is published from the browser.
- **Export full course JSON** writes the complete curriculum as a course definition (derived
  fields such as flattened lessons/tests, unit numbers and derived `minutes` are stripped;
  YouTube asset/source IDs are lowercased slugs while the case-sensitive video ID stays in
  `ref`). Import it with `node tools/courses/import.cjs <file> --dry-run`, review the written
  draft under `drafts/courses/`, then publish through the existing registry/deploy workflow.
  Per-lesson JSON, CSV and batch exports are unchanged. Exporting never publishes.

No migration is needed for existing data: published course files are untouched by this feature,
and any exported definition validates with `tools/courses/validate.cjs`.

## Remote publishing (Supabase)

The same definition format is stored per subject in Supabase when the owner publishes from
Course Studio (`curriculum_published`, with drafts and version history alongside). Students
load the published definition instead of the bundled file once one exists; the bundled file is
the fallback. See `docs/CURRICULUM_PUBLISHING.md`.
