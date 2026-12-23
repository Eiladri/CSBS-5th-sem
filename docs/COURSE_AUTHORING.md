# Adding a course

Ten steps. You need Node.js and a text editor or Excel. Example: Machine Learning, `ML`.

1. **Check you may use the video.** You need the right to host it for your classmates. Otherwise link to it on the subject page and stop here.
2. **List the parts.** Write down each part's start and end time, title and topics. Watch the start of each part; do not guess.
3. **Fill in the spreadsheet.** Copy `templates/course/manifest.csv` and replace the example rows. In Excel, save as **CSV UTF-8**.
4. **Convert it.** Drag the file onto `tools/courses/Import course.cmd`, or run `node tools/courses/import.cjs my-course.csv`. This makes `drafts/courses/ML.js`. Mistakes are reported by row and column.
5. **Register the draft.** In `data/courses/registry.js`, change the ML line to `{subject:'ML',status:'draft',file:'drafts/courses/ML.js'},`
6. **Look at it.** Put the video in `assets/videos/` and add `"local": "ml.mp4"` to its entry under `media`. Double-click `Start Mission 9.cmd`, sign in, then Creator console > Open draft. Nothing you do in a draft is saved.
7. **Add what the spreadsheet cannot hold**, if you have it: tests, recall questions, mocks, the official syllabus list. Copy the parts from `templates/course/full-course.js`.
8. **Set up the video** for students: [MEDIA_SETUP.md](MEDIA_SETUP.md). Mark it `published` for step 10.
9. **Publish.** Move the file to `data/courses/ML.js`. Set the registry line to `{subject:'ML',status:'published',file:'data/courses/ML.js'},` and add `<script src="data/courses/ML.js"></script>` below the CN line in `index.html`.
10. **Check and deploy.** Run `node tools/courses/validate.cjs`. It must say "Courses are valid." Push, then open Creator console > **Check videos** on the live site.

## Spreadsheet columns

One row per segment. A lesson without video gets one row with no `asset_id`.

| Column | Meaning |
|---|---|
| course_id, subject, course_title | First row only is enough. `ml`, `ML`, name |
| unit_number, unit_title | Units are 1, 2, 3 without gaps |
| lesson_id, lesson_title | Leave the ID empty to get one. Copy it back into the sheet before publishing |
| segment_number, segment_title | Counted for you when empty |
| topics | Separate with `\|` |
| asset_id | Video name, such as `ml-lecture` |
| source_type, source_ref, source_title, educator | `youtube`, link or ID, name, teacher |
| source_start, source_end | Time in the original lecture: `95`, `1:35` or `00:01:35` |
| playback_start, playback_end | Time in your file. Empty means the same as the source times. A cut-out clip starts at `0` |
| thumbnail | Path in `assets/` |
| resource_title, resource_url, resource_page | Notes for the lesson |
| practice_prompt, practice_answer | Written question |
| notice | Message for a reading-only lesson |
| publication_status | `draft`. Anything else is ignored: importing never publishes |

## After publishing

- Never rename or reuse a lesson, segment, topic, test or question ID. Saved progress is stored under it.
- Adding, removing and reordering lessons is safe.
- To hide a course, set `archived` and remove its script line. Everyone's progress is kept.
- Do not call a question a past question unless its paper can be opened. Do not call a course full coverage unless every official topic is taught.
