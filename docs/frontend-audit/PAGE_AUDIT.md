# Page-by-page audit — CSBS-5th Sem

> Baseline `9160c50` == current `origin/main` at finalization (PR #21 merge `64ad3b7` is its first parent; post-baseline production diff is empty — see `FRONTEND_AUDIT.md` §1.1).
> Vertical estimates marked *(CSS-derived)* are computed from the stylesheets at the stated width;
> everything else is counted from the templates. Per-page fixes roll up into `FE-xx` IDs in
> `FRONTEND_AUDIT.md` and phases in `IMPLEMENTATION_ROADMAP.md` — IDs are cross-referenced, not duplicated.
>
> Shared chrome on every signed-in page (counted once here, not repeated per page):
> sidebar (232px expanded / 70px collapsed / drawer ≤900px, `css/brand.css:34-270`), header row
> (clock + owner connector dock), `#account-bar` (sync status + My profile + Sign out —
> Sign out also exists on the auth gate, `index.html:61,85`), and a "← Back" button injected by
> `js/app.js:80` on every non-home page. Owner connector dock (`#tools`, `index.html:83`;
> `renderTools()` `js/connectors.js:1-5`): Drive/ChatGPT/Claude/Sigma 12/YouTube external tiles +
> Backup. Owner-only in the strong sense — `account.isOwner` is `role==='owner' && !kept`
> (`js/account.js:273`), so the dock also disappears in owner student-preview; students get an
> empty `#tools`. Effective styling is the `#tools`-scoped generation (`css/workspace.css:3-19`:
> row tiles → column at ≤1190px → full-width second header row at ≤960px); the older
> `css/base.css:761-769` generation is superseded inside `#tools` (FE-14). Backup duplicates
> the Settings backup card (`js/app.js:60`); the five app tiles duplicate nothing in the
> sidebar (they are external destinations) but consume header width on every owner page.
> CSS-derived height at ≤960px ≈ 59px second row (22px icon + label + paddings).

---

## 1. Login / account screens

**Routes/states:** `#auth-gate` (`index.html:56-63`, shown signed-out), account bar + profile
dialog (`js/account.js:162-177` `editProfile`), student preview bar (`index.html:87`),
Settings page (owner nav only, §17).

- **Objective / first action:** sign in. The gate shows brand (stacked wordmark + "Computer Science
  & Business Systems"), `#auth-message` status ("Connecting to your workspace…"), and hidden
  Login/Sign out/Retry buttons unhidden by state (`js/account.js:10-17`). First action is unambiguous.
- **Hierarchy / vertical:** centred card, minimal — the most compact screen in the app. No defect
  beyond P3: brand lockup renders the `CSBS / 5TH SEM` text treatment at 2.1rem/0.95rem
  (`css/brand.css:13-17`) plus a separate subtitle line — large but this is a login splash; leave.
- **Redundancy:** Sign out exists in three places depending on state (gate button, account bar,
  and — via profile dialog — photo controls). Harmless because states are exclusive.
- **Mobile / a11y:** `aria-live="polite"` on the gate; buttons are real `<button>`s; profile dialog
  is the shared native `<dialog>` via `ask()` (`js/app.js:113`) — focus goes to first focusable
  (Cancel) which is acceptable but not ideal for a form dialog (P3, R-08). Photo input accepts
  PNG/JPEG/WebP ≤300 KB with a Google-avatar fallback (`js/account.js:165`) — good empty-state design.
- **Loading/empty/error:** connecting → login / retry / invitation-gate messages are all handled
  (`gate()` with login/logout/retry flags); offline sync text exists in the account bar
  (`offlineText`, `js/account.js:118`). **Verdict: keep as-is; only FE-24-adjacent polish.**

## 2. Owner Overview (`home`, owner) — `js/overview.js:34-56`

- **Objective:** "what's next for my exam prep" + launch points. **First action currently:**
  exam countdown/banner, not Continue. `workspace-focus` (Continue card + 3 tool buttons) is third.
- **Duplication (FE-07):** `examBanner()` inside the banner (`js/exams.js:28`) **and**
  `examStrip()` six cards immediately below (line 43). `workspace-tools` = Study library / Practice
  bank / Practicals — all three also in the sidebar. Subject tiles (8 incl. DSA) repeat the
  Subjects directory tiles.
- **Vertical (CSS-derived):** banner padding 26px + 104px avatar/124px countdown ring
  (`workspace.css:24-27`, `motion.css:36`) ≈ 176px block; exam strip caption+cards ≈ 110px;
  focus row ≈ 180px; subjects ≈ 2 rows. On a 768px-tall laptop the Continue card sits at ~290px —
  visible, but `My subjects` needs scroll; acceptable *if* duplication is removed, not before.
- **Owner header dock (shared chrome, above):** on desktop it adds a 5-tile external-apps pill +
  Backup to the header row; at ≤960px it becomes a full-width second row above the banner, so the
  owner's first viewport starts ~59px lower than a student's. Retain the shortcuts' utility, but
  the approved redesign (`DESIGN_APPROVAL.md` §3) moves them to a compact owner utility row/sidebar
  footer so they stop taxing every page's first viewport.
- **Nesting:** banner is custom (not `.glass`) — good; tiles are `.glass.hv` buttons (FE-13).
- **Progressive disclosure:** DSA tile is mixed into "My subjects" with no visual grouping —
  owner-only personal module inside the academic list (P3 grouping suggestion in roadmap Phase 5).
- **Verdict: FE-07 (P1).** Single exam surface; Continue first; tools only when sidebar hidden.

## 3. Student dashboard (`home`, student) — `js/student/pages.js:11-45`

- **Objective:** start today's study. **First action:** when `currentStudy()` exists, Continue card;
  else "Start with this" card (`pages.js:24-28`) — correct instinct, wrong position: it sits
  *below* the greeting banner (avatar + name + exam banner, lines 30–36) and the exam strip is
  repeated *below* the focus area (line 39) so the page reads banner → stats → plan → exams → subjects.
- **Duplication:** stat tiles (Coverage %, Daily pace, Revision due, Next test) recompute numbers
  that reappear on My progress and subject overviews (FE-08); each stat tile is a whole `<button>`
  card — four competing "primary-sized" click targets above the fold besides Continue.
- **Empty state:** if no plan, "You are up to date" → Practice button (`pages.js:27`) — good.
- **Mobile:** `student-focus` stacks; stat row is a 4-tile grid → 2×2 on phones
  (`css/student.css` media queries) consuming ~180px before subjects. Subjects grid 2-col at ≤860px.
- **Verdict: FE-07 (P1)** — merge exam banner into one line, demote stats to a single meta row,
  keep plan card (it is genuinely useful and unique to this page).

## 4. Exam routine (`exams`) — `js/exams.js:65-72`

- **Objective:** all six paper dates + calendar export. Reached from owner nav and (students) the
  home strip's "Full routine →" (`exams.js:41`); students are allowed (`STUDENT_LINKED`,
  `app.js:23`) but have no nav item — discoverability relies on the home strip (P2 note).
- **Layout:** `routine-top` (title + ↓ Add to calendar CTA) → optional PYQ-revise button →
  `.exam-table.glass` with six `.paper-row` buttons (date | tag+name | paper | gap | status | →) →
  footnotes + original-routine PNG link + practical-dates line. This is one of the most compact
  pages: six rows, no nesting beyond the table card. Gap column ("No gap"/"2 day gap") is
  information a routine table earns. **Keep.**
- **Duplication:** the same six dates also live in the home strip and in every subject shell
  (`subjectExam`) — acceptable as wayfinding, wasteful only when combined as in FE-06/FE-07.
- **A11y:** rows are `<button>`s containing spans (valid), `aria-label` on strip cards includes
  date+status (`exams.js:40`) — good. Table is divs, not `<table>` (P3).

## 5. Subjects directory (`subjects`, no code) — `js/subjects.js:62`

- **Objective:** pick a subject. Tiles (7 theory) each show: tag + credits, name, big %,
  "Lecture coverage · n/N" label, progress bar, and a third line ("Guided course · n/m lessons"
  or "Learning path · … tasks") (`subjects.js:62`). Three progress statements per tile for one number.
- **First action:** tile click — clear. **Vertical:** `subject-catalog` auto-fit grid
  (`layout.css:48`, min 220px) — 2 rows desktop, 1-col→2-col mobile (≤660px forces 2-col,
  `layout.css:110-111`, tiles stay readable at 360px? 2×~165px columns with 15px titles — tight but
  tested by the overflow suite).
- **Redundancy:** percent + label + bar + third line ≈ 4 encodings of progress. The third line is
  the only one that names the unit (lessons vs tasks) — keep that, drop the separate big-%/label pair
  into one line ("42% · 12/28 lessons").
- **Verdict: FE-08 companion (P1→P2 via R-04 ProgressSummary).** Tiles are `<button>`s with
  `<div>/<h3>` children (FE-13).

## 6. Subject overview (`subjects/:code[/overview]`) — shell + course/legacy

Shell for **all** subjects: FE-06 chrome stack (back row → heading → exam strip → tabs → PYQ strip).
Course subjects (all 7 today, §2.3 of FRONTEND_AUDIT) then render `courseOverview()`
(`render.js:27-32`): **Up-next glass card → KPI glass cards (2–4) → curriculum glass** (chapter
`<details>` all closed in compact mode, each with its own % and bar). Legacy (no-course) subjects —
currently unreachable while all course files load, but the fallback if a course file breaks
(`defineCourse` catches and logs, `registry.js:22-28`) — render `subjectNext` + 4 metric cards +
Continue/next-actions grids (`subjects.js:72`).

- **Objective:** resume + see the whole subject. Up-next card is the right first content; KPIs are
  the problem: progress % duplicates the Up-next card's context and the per-chapter %s below;
  "Mastery tests 0/6" cards for untouched courses are four empty boxes telling a beginner nothing
  actionable. **Recommendation:** Up-next card, then curriculum; KPIs collapse to one meta line
  ("3/28 lessons · 2 tests passed") or move to Progress tab (§15) where they already reappear.
- **Topic-only subjects (ML/BS/ERP/CO):** overview shows 2 KPI cards, then a curriculum of
  lessons with no video/tests — the student cannot tell from this page that "lessons" here are
  topic placeholders until they open one and hit FE-03's pending player. The directory tile's
  `courseStatus` label (`js/student/plan.js:13-18`: "Guided course"/"Topic list") is more honest
  than the overview. **Recommendation (presentation only):** topic-only courses get a
  "No videos yet — topics & exercises" framing line and topic-list styling (the legacy tracker's
  visual language), driven by `k.lessons.every(l=>!l.clips.length)` — no data change.
- **CN special case:** `data/subjects/CN.js` (19 KB ordered learning path) is **shadowed** by the
  published CN course; path UI is unreachable for CN except fragments (`librarySessionLinks`).
  Duplicated chapter metadata (CN chapters exist in both files with independent `seconds`) is a
  drift risk, not a display defect — inventory/disposition note + R-10.
- **Mobile:** shell costs are FE-06; curriculum `<details>` is good progressive disclosure
  (keep), but `layoutPage` then re-grids closed chapters into `chapter-cards` and the open one's
  lessons into `lesson-cards` (`layout.js:83-88`) — bordered cards inside the glass curriculum
  inside the shell: 3 levels (FE-14 companion). Rows with divider style would halve the ink.

## 7. Chapter & lesson navigation (`subjects/:code/chapters`, `…/:lessonId`)

- **Chapters list:** `courseChapters()` compact mode shows every unit collapsed with
  "n/m lessons · X min" + % (`render.js:36-47`); extras row per unit appends PYQ/test/resource
  buttons inline after the lesson rows. Non-compact (Chapters tab) auto-opens the unit containing
  "next" (`render.js:44`) — good. `layoutPage` paginates lesson rows at 6/page (`js/layout.js:88`)
  and folds trackers — pagination controls multiply (one per section) and hidden lessons are
  invisible to find-in-page (FE-16). **Recommendation:** one "Expand all / Collapse" + scrollable
  region instead of per-section JS pagination (Phase 6, R-07); keep `<details>` semantics.
- **Lesson header (legacy):** lessons-steps pill nav (Learn/Practise/Recall as numbered buttons,
  `render.js:190`) → header glass (kicker `CHAPTER n · i/N · MIN EST.`, H2, objectives `<details>`,
  resource buttons) → video glass → practice glass → recall glass → finish glass with
  Prev/Curriculum/Next row. **Five glass sections for one lesson**, each with its own heading
  ("1. Learn from the sources", "2. Exam practice", "3. Closed-book recall" — numbering *and*
  step-nav duplicate the structure). Objectives are hidden in a `<details>` inside the header while
  `lessonIntro()` prints generic guidance ("Watch each segment, then explain it in your own words…")
  in the video section — the specific content is collapsed, the generic advice is expanded.
  Invert: objectives visible as a compact list, generic intro deleted (it is the same sentence on
  every lesson; the steps nav already teaches the workflow).
- **Lesson header (DB four-tab):** header glass (title only), video glass containing player +
  tabs + panels, finish glass. Tighter. Its problem is FE-05 (list escapes panel) and FE-01 path 3.
- **Lesson navigation clarity:** "Previous / Curriculum / Next lesson" (+ assessments fallback)
  appears only at the very bottom (after all sections) in both paths; a student who finishes the
  video must scroll past practice/recall/finish prose to move on. The player end-card (FE-10) plus
  a slim footer nav directly under the player section fixes this without removing the bottom row.
- **Keyboard:** legacy step switching preserves the player via in-place `hidden` toggling
  (`showLessonStep`, `render.js:475`) — genuinely good pattern, keep semantics, fix tab a11y (FE-12).

## 8. Lesson player variants (all states)

| Variant | Where | Idle state today | Verdict |
|---|---|---|---|
| Legacy, no thumb | SE (42), ML/BS/ERP/CO (0 clips) | `k.source` blurb (FE-01.1) | P1 fix via shared cover |
| Legacy, thumb | CN (34) | JPEG poster + pill play, alt=lesson title (FE-01.2) | Keep artwork; add title/duration/state meta below deck; alt→segment |
| Four-tab | DB (38) | Duration+range, no title, thumb ignored (FE-01.3) | Same shared cover |
| Zero-clip | 110 lessons | Full pending deck (FE-03) | Compact row, no deck |
| Playing HTML5 | CN private stream, local files | Custom chrome (segment/lesson/chapter chevrons, seek, speed, volume, fullscreen) — functional, dense | Keep engine; end-card + labels (FE-10); targets (FE-18) |
| Playing YouTube | SE/DB | Second custom chrome, auto-advance | Keep engine; unify shell (R-02) |
| Error/retry | both | `.course-cover` message + Retry button (`player.js:327`); YT adds Open-on-YouTube (`player.js:619`) | Good; keep |
| Ended | both | Toggle→Replay, status text, checkpoint flash | Replace with end-card (FE-10) |

- **Before playback:** cover must communicate title/duration/state (FE-01) — spec in
  `SVG_THUMBNAIL_SPEC.md`. The deck kicker `CSBS · LESSON PLAYER` (`render.js:80`) should go
  (the heading above already says which lesson this is).
- **During playback:** proportions preserved for HTML5 (`object-fit:contain`, `course.css:54`) and
  YT (16:9 frame) — the defect is container height (FE-09), not cropping. Controls auto-hide after
  2s (`setupVideoOverlay`, `player.js:28-66`) with :focus-visible exception — good; the panel is
  `position:static` for YT (`player.js:492`) vs overlay for HTML5 — visual inconsistency between
  engines a student switching SE→CN will notice (P2, R-02 shell unification).
- **Keyboard shortcuts** are documented only in one line under the legacy player
  (`.course-keys`, `render.js:84`) which does not render in the DB path at all — same help, both
  paths, as a compact line under the deck (or behind the existing panel). Space/F/arrows work
  globally while a player is mounted (`player.js:4-25`) with proper guards.
- **Tab switching preserves playback** in both paths (step-toggle / panel-toggle) — **keep this
  property explicitly in every refactor acceptance criterion.** `render()`-triggered stops
  (FE-16) are the exception to close: marking written-practice complete on a legacy lesson
  currently re-renders and stops the video (`render.js:342` → `lessonPatch` … `written.onchange`
  calls `render()`), which the roadmap fixes by targeted updates.

## 9. Study library (`library[/:code]`, subject Resources panel) — `js/study-library.js`

- **Global library:** head + filter glass (Subject/Search/Type, `study-library.js:21`) + summary
  line + per-subject `.glass.library-group` sections, each with its own card grid. Unfiltered
  "all" view wraps every grid in `<details>` "Browse N resources" (`mountStudyLibrary`,
  lines 34–41) — the app's best progressive-disclosure pattern; keep.
- **Duplication:** the same materials surface as (a) global library cards, (b) subject Resources
  panel (`renderSubjectLibrary`, line 20: featured textbook + mini-grids, with the chapter grid
  folded by `layoutPage` into "Browse chapter files"), (c) inline `libraryRefLinks` inside lists
  (tasks, trackers, bank cards), (d) published-notes minis. Surfacing is by design; the *cost* is
  that the subject Resources tab stacks (b) on top of `courseResources()` syllabus matrix
  (`render.js` `courseResources`) — two full sections before any lesson link. Recommendation:
  subject Resources tab = library panel collapsed to featured book + counts, syllabus matrix as
  the primary content (Phase 5).
- **Card anatomy:** each card repeats "N A4 pages · ⌈N/2⌉ duplex sheets · edition" + provenance
  paragraph + Read/Download buttons + topics `<details>` (`study-library.js:31`). Duplex-sheet
  arithmetic is print-shop trivia on every card (P3: move to the featured-book block only).
- **States:** empty subject message, no-match message, counts line (`aria-live` summary) — good.
- **Mobile:** filters stack (`study-library.css` ≤690px → 1-col); card grid 2-col forced
  (`layout.css:141`) keeps titles wrapping; acceptable.

## 10. Notes & PDF preview (subject Notes tab, viewer, Notes Manager)

- **Subject Notes tab** appears only when published notes exist (`getSubjectPages`,
  `js/subjects.js:111-117`) — invisible otherwise, so students cannot discover that notes *can*
  exist for a subject, and the DB lesson page (which has Practice/PYQs tabs) has no Notes tab at
  all. The notes-manager test even asserts "lesson-level Notes tab is removed" — a deliberate
  product choice; flagged as **Recommendation**: when a subject has notes, surface a compact
  "Notes" row inside the lesson's Overview/supporting area linking to the subject tab anchor
  (no new tab, no data change). P2.
- **Cards:** PDF badge + title + description + chapter/size meta + Read/Download (`js/notes.js:501-511`)
  — clean, single-level cards (`.notes-card`, `css/notes.css`), chapter-grouped with `<hr>`
  separators. Keep.
- **Viewer:** FE-11 (focus). Otherwise strong: loading/error/retry states, fullscreen, download,
  "Open in new tab" appears after signed URL (`notes.js:462-482`), fallback bar explains inline
  failures (Safari PDF quirks anticipated). Iframe has `title` — good.
- **Notes Manager (owner, `console/notes`):** subject picker + counts, dropzone (keyboard-operable,
  `tabindex=0` + Enter/Space, `notes.js:610,939`), queue with per-file validation errors, progress
  bar, Upload&Publish / Save-as-Draft / Clear, then Published and Draft lists — model progressive
  disclosure, but four stacked `.glass` sections for a task that is mostly "drop → publish".
  Inline styles ×16 (FE-15). Fix focus/return (FE-11) and de-inline (Phase 7); do not redesign flow.

## 11. Practicals (`labs` + subject practical sections) — `js/app.js:54-57`

- **Objective:** per-lab demonstration checklists (SQL/CL/SL, 10–11 items each) + reserve list.
- **Duplication:** the same `st.lab` checkboxes render on the Labs page (3 lab cards, each with
  count+bar) *and* inside subject Progress/practicals sections (`js/courses/render.js` practical
  block; `js/subjects.js` `practicals()`) — shared state (good), duplicated presentation (acceptable
  as wayfinding, but each copy is a full checklist: ~11 rows × 3 labs). `layoutPage` folds the
  page's checklists into `<details>` after render (`js/layout.js:58-62,95-98`) — the fold exists
  because the unfolded version is too tall; render it folded from the template instead (R-07).
- Students reach Labs only via subject pages/home tile (`STUDENT_LINKED`) — intent is fine
  (practicals are supporting), but discoverability on the student home is a single tile among
  subjects with label "3 labs" hardcoded (`pages.js:44`) — deriving from `LABS` would auto-stay-correct (P3).

## 12. Practice bank (`bank`, `bank/general`, `bank/:code`) — `js/app.js:58`, `js/pyq.js:52`

- **General Practice** (schedule tasks): integrity note glass → filter row (subject select, search,
  ↓ Practice sheet) → task cards each with tag, topic, practice text, and two `<details>`
  (Study materials; Notes textarea) — cards-in-pageCards pagination at 9 (`layout.js:55`).
  The textarea-inside-details-inside-card is 3 levels deep; notes textarea is the only inline
  free-text on a browse page (P2: move to a "revise later" bookmark — but that is a behaviour
  change; flag for owner, Phase 6 option).
- **PYQ Bank:** see §13. `practiceTabs()` (`pyq.js:10-15`) heads both variants and adds one button
  per published course with tests/mocks ("DB tests & mocks") — a third navigation level (sidebar →
  practice tabs → subject assessments) for the same destinations the sidebar already lists.
  **Verdict: FE-08.** Keep routes; relabel/hierarchy-fix in Phase 5.

## 13. PYQs (`bank/:code[/:mode]`, lesson PYQs) — `js/pyq.js:78-161`

- **Browse:** header (subject select + Timed practice) → 4 stat cards (Total/Solved/To revise/Saved
  with icons) → tools (5 tab-actions + search + Unit + Marks selects) → two-pane body: 4-per-page
  list (title, Unit · ID, status glyph) + detail card (topic kicker, question, priority/marks line,
  sources `<details>`, Study-topic button, Play-segment button if mapped, rating row, prev/next).
- **Vertical/horizontal:** stats row is pure reporting (the same counts appear in subject PYQ strip
  and progress table) — demote to one meta line (FE-08). The list+detail split is the right
  pattern for desktop; on mobile it stacks (list paging preserved) — verify in Phase 0 that the
  detail card's `Study topic` (`.pq-study`, full-width) is the visual primary on phones.
- **Competing primaries in detail:** "Study topic →" (plain button) vs "Practice question →"
  (`.cta`) vs rating buttons — the filled CTA is *write answer*, the outlined is *go study*;
  beginners will misread which is primary. One `.cta` per card rule (DESIGN_SYSTEM §4) fixes.
- **Timed practice (`pqTest`, `pyq.js:135-160`):** choose-card (Quick 10m/Unit 30m/Full 3h with
  mark schemes spelled out) → one-question-at-a-time with number pad, countdown, self-score select
  after submit. Sound structure; the deadline-survives-reload behaviour is documented in code and
  kept. Overlaps course mocks/assessments as a *third* exam engine — unify question-card chrome
  only (R-05), never scoring/state IDs.
- **Lesson PYQs (DB tab):** compact list (`renderLessonPyqs`, `render.js:146-151`) — title+meta per
  question, unpaged (a lesson can map many). Cap with the same fold pattern as elsewhere (Phase 6).

## 14. Assessments & mocks (`subjects/:code/assessments`, `…/:testId`, `…/:mockId`)

Three engines (R-05 inventories all): (a) **quiz tests** (DB, 6) — one-question flow, navigator
chips, %-stats result (`courseTest` quiz kind, `render.js:228-254`); (b) **descriptive tests**
(CN 5 + legacy) — all questions on one form, per-question textarea + marking-guide `<details>` +
self-awarded marks (`render.js:228-254`, descriptive branch); (c) **mocks** (DB 3, CN 3) — choose-N groups, timer,
self-marking after submit (`render.js:256-269`); plus PYQ timed test (§13) as (d).
- **Hierarchy:** test list cards are compact and honest (last score vs target). The quiz result
  screen is the best "feedback" surface in the app (score/accuracy/correct/wrong/unanswered tiles);
  the descriptive result is a single inline line after the submit button — inconsistent (P2).
- **Risk note:** any unification must preserve `tests[t.key].score/pass`, mock `final`, and PYQ
  `exam` state shapes exactly (backup validation in `js/account.js:201-212` depends on them).
- **Empty states:** `noTests` glass card (`render.js:255`) for subjects without tests — fine.

## 15. Revision (`revision`, subject tab, PYQ revision) — see FE-08

- **Global page** (`renderRevision`, `pages.js:47-63`): Due now (rows with Open + Reviewed `.cta`)
  → Weak areas → Coming up (capped 8 + "And N more later" — honest truncation, keep). Rows are
  single-level (tag avatar square + title + buttons) — the model other lists should follow.
- **Subject tab:** course version lists *every* 1/3/7 checkpoint for every finished lesson
  (`courseRevision`, `render.js:270-288`) — correct data, exhausting presentation (a finished
  28-lesson course = 84 rows). Recommendation: default to Due + next-7-days, fold the rest
  (progressive disclosure, no state change). Legacy version is per-chapter Day1/3/7 checkboxes.
- **Verdict:** global page = keep as the one canonical queue; subject/PYQ revision become
  filtered entry points into it (Phase 5, presentation only).

## 16. My progress (`progress`, subject Progress tab) — `js/student/pages.js:65-80`

- **Global:** explanation line ("Completion shows what you have covered. Mastery shows…") → div-based
  role=table (Subject | Completion % + bar | Mastery % + bar | PYQs confident n/N) → Results glass
  list → Study-days glass with backup download. The completion-vs-mastery distinction is *taught*
  here — keep the sentence, it is the one explanatory paragraph that earns its space.
- **Subject tab:** `courseRecords()` = metrics cards again (FE-08) + per-chapter rows with
  reviews/segments/test score packed into one `.mu` line + practical checklist + owner-only
  study-records/log/export + "Ticked before this course" legacy explainer. Owner records are
  important and student-invisible — the tab is really two pages by role; at minimum the owner
  blocks should fold by default for students' sake there is nothing to fold (they don't render) —
  P3: student's tab is fine, owner's duplicates the global Results list.
- **A11y:** role=table divs without `<table>` semantics get partial AT support; real `<table>`
  with `<th>` is the Phase-7/10 fix (R-04 renders it). Bars lack progressbar roles (see §7).

## 17. Resources (`resources` owner page; subject Resources tab) — `js/app.js:59`

- **Global (owner-only nav):** note glass + 7 tiles + SQL bonus tile. Tile heading is
  `courseOf(c).source` → the FE-01 string as an H3 (FE-23), subheading is the subject name,
  action is Open-course (course subjects) or Open-resource. Since all 7 are "published courses",
  external-resource buttons never show here. **Recommendation:** heading = course title
  (`k.title`), source string demoted to the tile's meta line or dropped (it is on the subject
  overview already).
- **Subject tab:** library panel (§9) + syllabus-coverage matrix / topics-by-chapter
  (`courseResources`) — syllabus matrix rows repeat topic titles+objectives that the Chapters tab
  shows; acceptable as a coverage view, but it is a *third* full listing of the same lessons
  (Chapters / Resources-matrix / Progress rows). Keep matrix, fold topics per unit by default.

## 18. DSA workspace (`dsa[/:day]`, owner-only) — `js/app.js:47-53`

- Weekly progress glass (bar + n/35) → 3 resource cards → date strip (Dec 14–20 buttons) → full
  day card (5 steps × detail + links + LeetCode problem chips + revision-notes details).
  Compact-day card (used on owner home? no — `dsaCard(i,false)` is currently only reachable
  via `V.dsa` full view; the compact variant appears superseded) — steps are the content; the
  strip's selected state `aria-current="date"` is a nice touch.
- **Vertical:** resource grid 3 cards for what are 3 links (P3: one row of link chips).
  Dates are hard-coded December 2026 (`data/dsa.js`) — outside frontend scope, noted only.
- Owner-only nav item; students cannot reach DSA at all (`allowed()`), continue-bookmark for DSA
  exists (`continue.js:9-14`) but only owner state can produce it. Consistent.

## 19. Settings (`settings`, owner nav; profile for students) — `js/app.js:60`

- Three glass cards: Backup (↓ mission9-backup.json), Restore (file input; confirm dialog in
  `account.restore`), Storage (status explanation + Reset all data). Reset is a destructive
  `.btn` (not danger-styled) next to explanatory text — **P2: style destructive actions distinctly**
  (DESIGN_SYSTEM §4) and keep them visually separated from Backup/Restore. Students have no
  Settings page; their backup/restore is unreachable from the UI (owner-only restore is enforced
  in `account.js` — intentional per test name "owner-only restore"; the *finding* is only that
  the student account-bar offers no "Download my copy" even though My progress page does,
  `pages.js:79` — inconsistent affordance, P3).
- Filename still says `mission9-backup.json` everywhere (also `mus`… downloads) — legacy naming
  visible in file pickers (P3, owner decision; changing export names can break user habits/backups
  expectations — validate on restore accepts any file content regardless of name, so it is safe).

## 20. Creator Console Overview (`console/overview`) — `js/creator/console.js:17-65`

- Head + 5 tabs + KPI row (5 glass tiles: Subjects/Chapters/Lessons ready/Pending videos/Approved
  students-with-async-count) → Quick actions glass (5 buttons incl. Preview-as-student again) →
  Development glass (PR #21, `console.js:39-60`: GitHub Repository + Vercel Deployments anchor
  cards) → Subject readiness glass (7 rows: tag, title, "n chapters · x/y lessons with video",
  Edit → `console/studio`).
- **Development section (FE-25, PR #21 re-audit):** the cards themselves are the best-built tiles
  in the console — real `<a>`s with `target="_blank" rel="noopener noreferrer"`, descriptive
  `aria-label`s incl. "(opens in a new tab)", 38px icon wells, peach `:focus-visible`
  (`student.css:54`), 2-col → 1-col at ≤660px (`student.css:60`), reduced-motion transition
  block (`student.css:61`), and owner-only rendering is structural (`renderConsole` returns `''`
  when `!account.isOwner`, `console.js:5`) with a passing Node test
  (`creator-console.cjs:39-52`). Three costs: (1) placement — it sits *before* Subject readiness,
  so the actionable list starts ~150px lower on desktop and ~215–235px lower on phones
  (CSS-derived: heading+line+two stacked cards); (2) two inline `style=`s (`console.js:39,41`)
  against the new CSS classes; (3) Vercel URL hardcodes team slug `design-your-life1`
  (`console.js:51`) and both brand SVGs are inline paths (registry candidates, R-08).
  **Approved direction (`DESIGN_APPROVAL.md` §26):** keep cards + URLs, move the section below
  Subject readiness (or collapse to a one-line utility row under the tabs), de-inline styles.
- **Duplication (FE-22):** readiness rows ≈ Diagnostics rows (§24); Quick actions duplicate the
  tabs directly beneath them. Every Edit goes to Studio's default subject — the row knows the
  subject but doesn't pass it. **Fix in Phase 5:** deep-link `console/studio/<CODE>` + Studio
  reads it (back-compatible).
- **First action:** for an owner arriving to fix a video, "Open Course Studio" buried in Quick
  actions under KPIs is third; readiness rows are the actionable list — promote rows, demote KPIs
  to one meta line (same R-04 pattern as dashboards).

## 21. Student management (`console/students`) — `js/creator/console.js:67-74,127-170`

- Two-column: Invite form (email + Approve) + roster list (email, last-saved/signed-in state,
  Remove with confirm dialog) | Student preview card. Async states handled (`live()` guards,
  retry button). Remove-copy explains progress retention — good trust copy, keep verbatim.
- **Layout:** right column is a single card in a wide column (empty space beside roster on desktop);
  preview card duplicates Quick Actions/overview preview button (FE-22). Roster rows are flat
  (`.member-row`) — consistent with review-rows elsewhere; keep pattern, unify class (R-03).
- No pagination: a class-scale roster (~30–60) is fine unpaged; note as assumption.

## 22. Course Studio (`console/studio`) — `js/creator/console.js:86-329`

- Two-panel shell: curriculum tree aside (subject select, search, per-chapter `<details>` of
  lesson buttons with Ready/Pending) → editor (crumb+dirty, publishing-workflow `<details>`,
  CN guard notice, YouTube URL, segment rows [title/start/end/duration/move/remove], bulk-paste
  `<details>`, Validate/Preview/Export JSON/CSV/Batch buttons, live output, YT preview box).
- **Strengths to preserve:** dirty-state warning on lesson switch, CN YouTube-edit guard protecting
  private-stream progress, validate→enable-exports gating, batch accumulation. The workflow copy
  inside the disclosure is documentation-as-help — keep, maybe shorten.
- **Costs:** 25 inline `style=` (FE-15) — the shell collapses at ≤860px (`course.css:104-107`) but
  segment rows are inline-grid 6-col → 2-col at ≤720 (also inline-era CSS in `course.css:118`);
  tree `max-height:66vh` scroll region is correct. Export buttons: 5 same-weight actions for a
  3-step workflow (Validate → Preview → Export) — promote Validate+Export JSON, fold CSV/Batch
  under an "Export options" disclosure (P2, Phase 6). Preview player is a *fourth* YT player
  implementation (raw `new YT.Player` at `console.js:310`, preview mount `console.js:120`) — reuse the lesson YT mount in R-02.
- **SVG-cover tie-in:** Studio edits `title/start/end` per segment (`console.js:228-258`) — exactly
  the fields the cover generator consumes; Phase 2 adds a cover preview strip here *derived from
  the same segment objects*, no new persisted fields (`SVG_THUMBNAIL_SPEC.md` §8).

## 23. Notes Manager (`console/notes`) — see §10 (Manager half)

Same page cluster as §10; console-tab mounting via `subjectNotes.mountManager()`
(`console.js:168`). Owner-only enforced in both render and mount (defense in depth — keep).

## 24. Diagnostics (`console/diagnostics`) — `js/creator/console.js:75-85` + `js/courses/media.js:125-139`

- Curriculum & provider status rows (near-duplicate of Overview readiness, FE-22) → Video check
  panel ("Check videos" runs sequential per-asset HEAD/access checks with timing notes,
  `mediaPanel()/checkMedia()`). The check list can be long (one row per media asset across loaded
  courses) and runs serially — for an owner diagnostic this is acceptable; add a summary line
  result ("6 assets · 1 problem: …") at top when done (P3, behaviour addition — owner call).
- **Merge recommendation:** Diagnostics keeps *provider/check* content; Overview readiness rows
  link here instead of repeating provider data. One readiness surface, one diagnostics surface.

## 25. Cross-page patterns (apply everywhere)

1. **One `.cta` per view region.** Violations: PYQ detail (Study vs Practice, §13), quick-actions
   rows, finish-lesson footers next to Prev/Next. DESIGN_SYSTEM §4.
2. **Glass is a section, not a wrapper for wrappers.** Depth tally per page (shell glass → inner
   bordered cards → rows) reaches 3 on curriculum/library/lesson pages. Target depth 2: glass
   section → divider rows (R-03).
3. **Pagination by JS-hiding** (`pageCards`, 6/page default, 3 ≤660px in `layout.js:9`) appears on
   bank, subjects sections, labs, library — each instance adds a controls row (~44px) and hides
   content from find-in-page/AT-browse. Prefer fold/scroll regions; where paging remains, one
   control row per *page*, not per section.
4. **Empty states exist and are honest** (no notes/tests/questions yet messages) — keep the pattern
   when compacting pending-player (FE-03) and topic-only framing (§6); never replace an empty
   state with a disabled-looking fake control.
5. **Loading affordances** are text-based ("Loading…", spinners are CSS only in player status) —
   adequate; do not add skeleton systems in the compactness phases.
6. **Dates/times:** exam countdowns refresh per-minute by rewriting banner/strip DOM
   (`exams.js:90-112`) with a focus-preservation attempt — after FE-07 merges the surfaces this
   touches one node; keep the "never remount lesson/timer/form" invariant (comment at `exams.js:89`).
