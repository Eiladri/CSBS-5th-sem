> **CN update (22 Dec 2026):** See [CN_COURSE_README.md](CN_COURSE_README.md) for the new guided course, install/backup steps and QA. The earlier learning-path notes below are historical.

# Learning Path update (v1.1)

This is an additive update to the original modular Mission 9+ workspace, not a replacement of your study data. Back up your current progress in Settings first. Overlay the files from the patch archive into the **same** project folder (allow replacement), or extract the complete archive and restore your backup. Keep the same browser origin and profile to retain localStorage. No new storage key or version is required.

## What changed
- All seven theory subject pages now render the same Learning Path component. CN has a curated 45-task sequence across five syllabus units plus final exam preparation; DBMS uses its existing chapter tracker (including the two reported completed chapters). Other subjects show their existing planned topics until an ordered resource map is supplied. No progress is inferred.
- For the current Computer Networks course and player, see CN_COURSE_README.md.
- CN primary resource is now the KnowledgeGATE semester one-shot. The chapter start and stop boundaries are shown; the video links start at the chapter start but YouTube does not enforce a stop. Supplemental reading/video links are the previously agreed resources; exact intra-chapter timestamps and complete syllabus coverage are not independently verified. Related-branch papers are clearly labelled as such and do not inflate exact CSBS PYQ readiness.
- Practice bank keeps the exercises, notes and resource links for each topic. The planner and its dashboard metrics have been removed. Legacy backup fields are still readable.
- Lecture steps use the original lecture checkbox map; other tasks save under `pathProgress`. The next unfinished step is computed from the full ordered path. Subject tiles show curated path task totals in addition to lecture coverage. Primary resource overrides you explicitly saved in the old app remain intact; CN's curated path itself uses its own direct KnowledgeGATE links. If you intentionally chose another CN primary resource, use the existing subject update dialog to reconcile it or use the ordered path directly.

## New files and updates
`js/learning-path.js` and `css/learning-path.css` implement the shared feature. `data/subjects/CN.js` holds ordered task data. Each unit has a stable `id`, `title`, and `tasks` array. Each task has a stable `id`, `kind` (`primary`, `video`, `reading`, `practice`, `revision`, `paper`, `planned`), `title`, `topics`, `url` (blank for offline tasks), and `sessions` (original planner session IDs); optional `minutes`, `start`, `end`, and `chapter` (existing lecture ID). Never reuse an ID for a different task. When adding a new curated path use matching `chapters` metadata with its `chapter` IDs. Arrays in a subject patch replace existing arrays; maps merge.

Example of a future subject patch (illustration only, not confirmed progress):

```json
{"subject":"CN","patch":{"lecture":{"ch1":true},"pathProgress":{"cn-u1-components":true}}}
```

Apply it only after these activities are actually finished. Export subject JSON to see the full current path and IDs. The `learningPath` array can also be supplied through the existing Apply subject update dialog, so future syllabus maps do not require UI changes.

## v1.1 testing
All JavaScript passed Node syntax checks. Inlined headless Chromium testing with mocked localStorage passed: data validation, all CN task-to-session IDs, 45 tasks, accurate calculated duration, DBMS seed and next chapter, CN checkbox updates and smart resume, patch merge, preservation of subject isolation, mapped planner navigation, DSA/labs/resources rendering, and mobile width at 390px. Real browser storage across restarts and external resource playback were not tested; no live deployment performed.

---

# Mission 9+ | CSBS Semester 05

The workspace includes the DSA week, lab checklists, connectors, portrait, IST date and exam timeline. Open index.html directly. No build tools are required.

## Start and migrate
1. In the **old** website, open Settings → Download backup. Keep the JSON safe.
2. Extract this entire folder. Open `index.html` in a modern browser (or run VS Code Live Server from this folder). For a consistent storage origin, keep using the same path and browser profile. Alternatively, run `python -m http.server 8000` in the extracted folder and visit `http://localhost:8000/`.
3. In the new site, open Settings → Restore and choose your old backup. The old backup does not need a `subjects` field. The new bundled DBMS progress will still appear unless an explicit subject override is present.
4. Open Subjects → DBMS. The first two video chapters are recorded as covered. This is 2/10 chapters, **not** 20% of the official syllabus or exam readiness. 50:08 is the next chapter boundary, not a measured watch position.

Progress is stored in localStorage (`mission9.v1`). A different browser, device, filename, server origin, or private browsing session may not share progress. Export backups periodically. No remote sync, authentication or hosting has been configured. Keep the folder and backups private.

## Folder map
```
index.html                 shared app shell
css/base.css               original dark visual system
css/subjects.css           shared subject UI
js/app.js                  routing, storage, backup and practice bank
js/overview.js             course shortcuts and exam workspace
js/subjects.js             universal subject view, metrics and update actions
js/connectors.js           connector dock
js/start.js                startup
data/schedule.js           original subject catalog, schedule and labs
data/dsa.js                original DSA workflow and resources
data/subjects/index.js     seven-subject registry
data/subjects/DB.js        DBMS seed and video chapters
data/subjects/CN.js        Computer Networks ordered path
data/subjects/SE.js        Software Engineering seed
data/subjects/ML.js        Machine Learning seed
data/subjects/BS.js        Business Strategy seed
data/subjects/ERP.js       E-Commerce & ERP seed
data/subjects/CO.js        Constitution of India seed
assets/                    portrait and connector images
updates/                   example JSON progress patch and instructions
```

## Daily use
- Use Subjects → selected subject → Update study progress to edit resource title, link, resume seconds, next action and notes. Use the lecture, mastery, practice and revision checkboxes independently. Log study sessions from the Activity section.
- Add questions as **practice** unless you have verified the actual MAKAUT paper, year and source. The original practice bank is preserved, but it is not an authenticated PYQ database. The exact-code subject PYQ lists intentionally start empty. Related-branch CN papers are linked in the learning path separately.
- Other subject pages use scheduled topics as their initial checklist, not verified lecture chapter lists. Replace them with confirmed resource-specific chapters as needed.
- Each subject shows its own learning progress.
- DBMS, CN and SE share their practical checklists with the Practicals page. No practical status is assumed from lectures.
- Revision checkpoints are independent manual 1/3/7-day checks; the page does not yet calculate individual calendar due dates.

## Apply a conversational update
Ask ChatGPT or Codex to generate a subject patch using the schema below. Open the relevant subject → Subject data → Apply subject update, paste the JSON, and confirm. No code editing or complete website rebuild is needed. Only the named subject is affected.

```json
{"subject":"DB","patch":{"lecture":{"ch3":true},"resume":5908,"next":"Start Chapter 4: Normalization"}}
```

This example is **hypothetical**; Chapter 3 is not recorded as completed in the delivered workspace. Do not apply until you have actually completed it.

Patch fields: `primary` (title/url), `supplementary` (resource array), `chapters` (array of id/title/topics/seconds), `lecture`, `mastery`, `practice`, `revision`, `solved` (boolean maps), `resume` (seconds or null), `next`, `notes`, `activity` (date/note array), `questions` (id/text/type/year/source array). Boolean maps merge; supplied arrays replace the current arrays. Export the current subject JSON before replacing arrays, and preserve its existing items. If changing a chapter-based resource, provide matching chapters with new unique IDs, to avoid reusing earlier progress. The user must confirm new progress, never infer it from the schedule. For plan/mastery IDs, use the original `d<day>-<session>` keys. A source URL plus year is required to add a question as a user-verified PYQ, but the app does not independently authenticate papers.

Source seed files can also be edited in a code editor. Local overrides take precedence; use the browser patch workflow for ongoing updates. Resetting local data returns to the bundled seed, which includes the first two DBMS chapters. Keep the existing subject and session IDs stable.

DBMS chapter source: https://www.youtube.com/watch?v=YRnjGeQbsHQ (published chapter breakdown; video matched to the user's description). Exact timestamps checked on 15 Dec 2026. The chapter tracker is not an official MAKAUT syllabus audit.

## Validation and limits
All JavaScript files passed Node syntax checking. An inlined Chromium test using the actual app code and a mocked localStorage API checked the DBMS seed, subject switching, progress updates and isolation, parent summary, JSON patch and existing planner/DSA/lab rendering. Direct `file://` and HTTP navigation were blocked by the testing environment, so opening the extracted site and persistence across real browser restarts still need a local smoke test. No external link audit or private hosting was performed in this refactor.

## Study Library (15 December 2026)

Open **Study library** in the existing sidebar, or the Study Library section of any theory subject. The global page and subject hubs share `data/study-library/registry.js`; no administrator interface is introduced. CN includes the original 36-page compiled PDF and all five individual chapter PDFs for selective printing. Exact CSBS PYQs are not authenticated; related-branch questions are identified in the notes. Read/print opens the browser PDF reader; download is a fallback where inline viewing is unsupported.

For future assistant-led updates, add or replace only the corresponding subject's material records and PDF assets. Stable resource IDs, local PDF page numbers, actual task IDs (`taskLinks`) and lecture chapter IDs (`chapterLinks`) keep navigation unambiguous. The shared renderer automatically lists materials in both the global library and individual subject. Map tasks explicitly, including cross-chapter topics. Resource availability never alters `mission9.v1` or marks a task complete. All other subjects remain empty until their actual study materials are prepared. Existing subject progress controls remain intact, but no library management controls are added.

Run with `python -m http.server 8000` from the project root or open `index.html` directly. To preserve browser progress, replace files in the same existing folder and continue using the same browser and origin/URL; otherwise back up and restore progress through Settings. Static hosting works only if the full `assets/study-materials` directory is deployed alongside the website. Browser PDF printing behavior depends on the device and installed viewer.
