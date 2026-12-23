# Mission 9+ — Course Authoring Guide

Adding a new subject course (like `SE`, `ML`, `BS`, `ERP`, or publishing `DB`) does **not** require writing a new renderer, video player, navigation system, progress tracker, CSS file, or streaming API.

Follow these 10 steps:

## 1. Select a Verified Lecture
Pick a primary lecture (and optional supplementary sources). Record the exact URL, educator name, and title. Never fabricate timestamps, PYQs, or syllabus coverage claims.

## 2. Prepare a Timestamp Manifest
Open `data/courses/templates/course-manifest-template.csv` in Excel or Google Sheets. Fill one row per video segment using these columns:

```text
course_id, course_title, unit_id, unit_number, unit_title,
lesson_id, lesson_order, lesson_title, learning_objective,
topic_ids, topic_names, segment_id, segment_order, segment_title,
source_id, source_title, source_start, source_end,
playback_start, playback_end, asset_id, thumbnail, required,
publication_status
```

- For a **full-length MP4**, set `playback_start = source_start` and `playback_end = source_end`.
- For **pre-extracted clips**, set `playback_start = 0` and `playback_end = clip_duration_seconds`. Keep `source_start`/`source_end` for academic reference.
- Export as UTF-8 CSV.

## 3. Convert CSV (or Copy a Template)
Generate a validated JS course module from CSV:

```bash
node scripts/course-manifest.cjs --csv path/to/se-manifest.csv --out data/courses/se.js
```

Or copy a template manually from `data/courses/templates/course-template.js` (`COMPLETE_COURSE_TEMPLATE` or `VIDEO_ONLY_COURSE_TEMPLATE`) and `data/courses/templates/lesson-template.js`.

## 4. Register Media Files
Never commit Google Drive file IDs or credentials into client JS files. Register each logical `asset_id` (e.g. `se-l01-1`) in one of two server-side places (see [MEDIA_SETUP.md](MEDIA_SETUP.md)):
- Vercel env var `MEDIA_ASSETS_JSON` (quickest, zero DB migration), OR
- Supabase table `public.mission9_media_assets` (with `SUPABASE_SERVICE_ROLE_KEY` in Vercel).

## 5. Add Lesson Thumbnails
Place 16:9 JPEG thumbnails in `assets/videos/covers/`, named to match `clip.thumbnail` (e.g., `assets/videos/covers/se-l01-1.jpg`).

## 6. Add Optional Resources, Practice & Assessments
A **video-only course** works immediately with empty `resources`, `practice`, and `assessments`.
To enrich a course later, add:
- PDFs under `assets/study-materials/<subject>/` and link them in `course.resources`
- Practice questions in `data/practice/<subject>.js`
- Mastery tests and mock exams in `data/assessments/<subject>.js`

## 7. Register & Load the Course
1. Update the subject entry in `data/courses/registry.js` (keep `status: 'draft'` while authoring).
2. Add `<script src="data/courses/<subject>.js"></script>` in `index.html` right after `data/courses/db.js`.

## 8. Validate Before Previewing
```bash
node scripts/course-manifest.cjs --validate data/courses/se.js --check-thumbnails
node tests/courses/engine.cjs
```
Fix every reported `[record] field: message` error before committing.

## 9. Preview as Owner
1. Start preview (`node tests/preview.cjs`) or open your deployed site signed in as Owner.
2. Open Creator Console → click **Preview draft** for your subject (or navigate to `#subjects/SE/preview`).
3. Ordinary students cannot see draft courses or draft media assets.

## 10. Publish & Verify Deployment
1. Change `status` from `'draft'` to `'published'` in both `data/courses/registry.js` and `data/courses/<subject>.js` (and mark media assets `status: 'published'`).
2. Commit and push to GitHub, review the PR, merge to `main`, and verify on Vercel.
3. Open **Student preview** in Creator Console to confirm students see the published course with clean 0% initial progress and no creator-only controls.
