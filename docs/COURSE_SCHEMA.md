# Mission 9+ — Universal Course Schema (v1)

The Universal Course Schema models any academic subject as a versioned, validated hierarchy:

```text
Course
  ├── Sources (video / audio / reading / external / hls)
  ├── Resources (textbook / notes / chapter-pdf / syllabus / paper / transcript / audit / link)
  ├── Units / Chapters
  │     └── Lessons
  │           ├── Topics (optional, with recall quiz & PDF refs)
  │           ├── Clips (optional, full-length or extracted)
  │           ├── Practice prompt & model solution (optional)
  │           └── Lesson resources (optional)
  ├── Practice bank (data/practice/<id>.js, optional)
  └── Assessments (unitTests + mocks in data/assessments/<id>.js, optional)
```

## Top-Level Course Fields

| Field | Type | Required | Description |
|---|---|---|---|
| `schemaVersion` | integer | Yes | Must be `1`. |
| `courseId` | string | Yes | Unique subject/course ID matching `COURSE_REGISTRY` key (e.g. `"CN"`, `"DB"`). |
| `version` | string | Yes | Content semver string (e.g. `"2.0.0"`). Separate from user progress. |
| `title` | string | Yes | Display title of the course. |
| `shortTitle` | string | No | Short display label (e.g. `"DBMS"`). |
| `paperCode` | string | No | Official university paper code (e.g. `"PCC-CSBS501"`). |
| `description` | string | No | Short factual course summary. |
| `accent` | string | No | Subject accent color hex matching Mission 9+ theme. |
| `status` | string | Yes | One of `"draft"`, `"published"`, `"archived"`, `"coming-soon"`. |
| `completionMode` | string | No | `"quiz-and-practice"`, `"video-only"`, `"manual"`, or `"reading-only"`. |
| `passThresholdRatio` | number | No | Unit test pass ratio (default `0.85`). |
| `mockTargetRatio` | number | No | Mock exam target ratio (default `60/70`). |
| `assetBase` | string | No | Relative base folder for subject PDFs/materials. |
| `posterBase` | string | No | Relative base folder for segment thumbnails. |
| `defaultAssetId` | string | No | Default logical media asset ID passed to `/api/video?asset=...`. |
| `localVideoPath` | string | No | Optional owner-only local dev MP4 path on `localhost`/`127.0.0.1`. |
| `sessionLessonMap` | number[] | No | Maps planner session index to lesson number. |
| `sources` | array | Yes | Media and external reference sources. |
| `units` | array | Yes | Non-empty ordered list of chapters/units. |
| `resources` | array | No | Course-level PDFs, notes, syllabus links, and papers. |
| `lessons` | array | Yes | Non-empty ordered list of lessons. |

## Clip Timestamp Contract (Critical)

Every clip separates **academic reference timestamps** from **player seek timestamps**:

| Mode | `extracted` | `sourceStart` | `sourceEnd` | `start` (seek) | `end` (seek) |
|---|---|---|---|---|---|
| Full-length MP4 | `false` | Original lecture start (s) | Original lecture end (s) | Same as `sourceStart` | Same as `sourceEnd` |
| Pre-extracted clip | `true` | Original lecture start (s) | Original lecture end (s) | `0` | Extracted clip duration (s) |

Never seek to an original full-lecture timestamp inside a pre-extracted clip. Use `COURSE_SCHEMA.normalizeClip()` or `scripts/course-manifest.cjs` to enforce this rule.

## Unit Fields

```json
{
  "id": "db-u01",
  "number": 1,
  "title": "Basics",
  "description": "Data and information; file systems vs DBMS",
  "order": 1
}
```

## Lesson Fields

```json
{
  "id": "db-l01",
  "unitId": "db-u01",
  "order": 1,
  "title": "Basics",
  "objective": "Understand fundamental database concepts.",
  "estimatedMinutes": 20,
  "status": "draft",
  "completionMode": "video-only",
  "topics": [],
  "clips": [
    {
      "id": "db-l01-1",
      "title": "Basics",
      "sourceId": "db-primary",
      "assetId": "db-primary",
      "mode": "extracted-clip",
      "extracted": true,
      "sourceStart": 140,
      "sourceEnd": 1316,
      "start": 0,
      "end": 1176,
      "thumbnail": "assets/videos/covers/db-l01-1.jpg",
      "required": true
    }
  ],
  "resources": []
}
```

## Topic Fields (Optional)

- `id`: unique within course
- `title` (or legacy `name`)
- `objective`, `anchor`, `notes`, `book`, `rating` (`"C"`, `"P"`, `"M"`)
- `required`: boolean (default `true`)
- `quiz`: `{ q, options: string[], correct: number, why: string }`

## Validation

Run the offline validator anytime:

```bash
node scripts/course-manifest.cjs --validate data/courses/<id>.js
node scripts/course-manifest.cjs --validate data/courses/cn.js --check-thumbnails
```

The validator checks schema version, unique IDs, publication statuses, unit/source/resource references, timestamp ordering (`end > start`), safe paths/URLs, missing thumbnails (with `--check-thumbnails`), and quiz bounds.
