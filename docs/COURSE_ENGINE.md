# Course engine

One set of pages, one player and one video endpoint serve every guided course. A course is one data file.

```
data/courses/registry.js   which subjects have a course, and who may see it
data/courses/CN.js  ──┐
drafts/courses/DB.js ─┤ defineCourse({...})
                      ▼
js/courses/registry.js     builds the course: order, numbers, totals; reads and saves progress
        │
        ├─► js/courses/render.js   course pages ─► js/courses/player.js   the one video player
        │                                                  │
        │                                          js/courses/media.js     picks the source
        ▼                                                  │  local file · direct address · private stream
home, subjects, plan, revision,                            ▼
results, questions, continue                    /api/video?asset=cn-lecture
                                                           │ session → membership → role → asset status
                                                           ▼
                                                 MEDIA_REGISTRY_JSON → Google Drive
```

## Who sees what

| Status | Students | Owner |
|---|---|---|
| `published` | See the course | Sees the course |
| `draft` | See the subject's ordinary page | Can open it on their own computer from the Creator console |
| `archived` | See the ordinary page. Progress is kept | Same |
| `coming-soon` | See the ordinary page | Same |

Hiding a course in the browser is not what protects it. Draft files are not deployed, and the server refuses unpublished videos to students with the same "not available" answer it gives for a video that does not exist.

## Rules the code follows

- `courseOf('DB')` returns a course only when it is published. `courseView('DB')` also returns a draft the owner opened. No other file should ask about a subject by name.
- A section without data is not drawn. A lesson can be video only, reading only, or both.
- Counts, minutes and percentages are calculated. They are never typed in.
- A course file that fails to load is reported in the browser console, and its subject keeps the ordinary page.

## Five separate measures

| Measure | Changes when |
|---|---|
| Segments played | a segment reaches its end |
| Lessons complete | the student marks the lesson, after any practice and recall it contains |
| Syllabus covered | all lessons listed for an official topic are complete. Topics nobody teaches stay uncovered |
| Mastery | a chapter test is scored |
| Revision | a 1, 3 or 7 day review is ticked |

Watching a video changes only the first.

## Saved progress

`st.subjects[subject].courseV2` holds six maps: `lessons`, `tests`, `revision`, `bank`, `mocks` and `playback`. Keys are IDs from the course file, so adding or reordering lessons is safe and **renaming a published ID loses the progress under it**. `playback` also stores the time in the original lecture (`src`), so a place survives replacing a full lecture with extracted clips.

## Player

Changing segment keeps the same video element. If the next segment is in the same file it seeks. If it is in another file, the old one is paused and unloaded first. Leaving the page cancels requests, timers and listeners. To add a new kind of source such as HLS, add a case to `mediaSource()` in `js/courses/media.js`.

## Speed

- Access is confirmed when the pointer reaches Play, and reused for a minute.
- In the last 20 seconds of a segment, the next file is asked for its size, which wakes the server. No video is downloaded ahead.
- Both are skipped when the browser asks to save data.
- The Creator console shows start times and stalls for this tab, and checks every video.

## Tests

```bash
node tools/courses/validate.cjs          # course data and site settings
node tests/courses/validate.cjs          # validator, importer, templates, published IDs
node tests/courses/video-api.cjs         # the video endpoint, with stand-ins for Google and Supabase
node tests/courses/course-browser.cjs    # real browser, real endpoint code, generated videos
```

The browser test needs `npm install --no-save playwright && npx playwright install chromium`.
