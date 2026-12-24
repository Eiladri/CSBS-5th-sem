# Design approval package — proposed page layouts (for sign-off, no code yet)

> **Status: FOR APPROVAL. No production frontend changes are authorized by this document.**
> Baseline: `main` @ `9160c50fd0d59390abd09f444315d616f11985b5` == current `origin/main`
> (PR #21 merge `64ad3b7` already included as first parent; post-baseline production diff empty).
> Findings: `FRONTEND_AUDIT.md` (FE-01…FE-26). Tokens/rules: `DESIGN_SYSTEM.md`. Order of work:
> `IMPLEMENTATION_ROADMAP.md`. Covers: `SVG_THUMBNAIL_SPEC.md`.

## 1. How to approve, screenshot protocol, and global rules

**Decision needed per section:** Approve / Approve with changes / Reject. Production work starts
only for sections marked Approve (roadmap Phase 0 captures screenshots first, mockups second,
implementation third).

**Screenshot protocol (read before using any prompt).** The repo today contains no website
screenshots (only brand assets in `assets/brand/`, connector logos, CN covers, exam-routine PNG).
Every prompt below therefore names the *actual current-site screenshot files to attach* — captured
from the real site by the existing harness (`tests/courses/course-browser.cjs` +
`tests/preview.cjs` mock accounts; procedure in `VISUAL_BASELINE.md` §2), at desktop and phone
widths. **Do not run a prompt from text alone**: attach the named captures (plus, where stated,
the existing brand files `assets/brand/og-image.png`, `wordmark-horizontal.svg`,
`wordmark-stacked.svg`) so the mockup edits the real layout/content instead of inventing a site.
The one pre-existing screenshot is the SE lesson image supplied with the original audit brief
(attach that file for §9–§11; it is not stored in the repo).

**Global layout rules for every mockup**
- Preserve identity: near-black canvas `#07090d`, dark glass sections, peach `#FFAE88/#ffb08a`
  primary actions/focus, CSBS wordmark, existing subject colours (CN blue, DB violet, SE amber,
  BS green, ERP gold, ML pink, CO grey) as accents only, Inter type. No new brand, no light theme.
- **Content-driven sizing only.** Card, tile and idle-cover heights follow their content; no
  rigid equal-height grids, no forced geometric ratios for cards or idle covers. Exception:
  *during playback* the video keeps its native proportions (no crop/distort) — idle covers may
  sit in a flexible box.
- Beginner-first: plain labels ("Continue", "Start", "Resume at 03:20", "Next segment"), exactly
  one filled peach primary per region, large touch targets, nothing essential below 11px.
- Depth ≤2: glass section → divider rows. No card-inside-card-inside-glass.
- Preserve routes, academic text/data, segment/lesson IDs, progress semantics. Mockups may
  relabel chrome ("Assessments") only where marked as an owner naming decision.
- Scroll estimates are CSS-derived/targets from `FRONTEND_AUDIT.md`/`VISUAL_BASELINE.md`;
  Phase-0 captures verify them before implementation.

**Global chrome decision (applies to §3, §26):** sidebar 232px stays; the owner connector dock
(#tools: Drive/ChatGPT/Claude/Sigma/YouTube + Backup) leaves the every-page header and becomes a
compact owner utility group in the sidebar footer (icon+label rows, collapses with sidebar).
Students and owner student-preview never see it (current gating already correct,
`js/account.js:273`). GitHub/Vercel shortcuts stay in Creator Console (§26), not the header.

---

## 2. Login / account gate & profile

- **Current:** centred brand card; status line; Login/Sign out/Retry by state; account bar after sign-in.
- **Problems:** essentially none (most compact screen). Profile dialog focuses Cancel first.
- **Proposed desktop/mobile (same):** retain card; dialog focuses first field, returns focus to invoker.
- **Hierarchy:** brand → status → single primary button. **Retain:** all copy/states/photo fallback.
  **Consolidate:** none. **Relocate/hide:** none.
- **Scroll:** ~0 savings (already minimal). **FE:** §7-adjacent polish only.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/390x844/login-gate.png and baseline/1366x768/account-bar-owner.png, plus assets/brand/wordmark-stacked.svg. Redesign only focus order/hierarchy of this dark-glass CSBS login card; keep every word, button and brand element from the references, keep the peach primary action, change nothing else. Content-sized card, no forced proportions.`

## 3. Owner home (`home`, owner) + connector dock placement

- **Current:** header (clock + 5-app connector dock + Backup) → greeting/exam banner → 6-card exam
  strip → Continue/tools row → 8 subject/DSA tiles. Dock becomes a full-width second header row ≤960px.
- **Problems (FE-07, FE-14):** exams shown twice; Continue is third; tools duplicate sidebar;
  dock taxes every page's first viewport (~59px at ≤960px, CSS-derived).
- **Proposed desktop:** sidebar (dock = footer utility group) → **Continue card first** (lesson,
  Start/Resume peach button) → one-line exam meta ("Next exam: DBMS · 12 Jan · 14 days · Full routine →")
  → subjects as compact content-height rows (tag, name, one progress line, chevron); DSA as its own
  owner row below subjects, visually grouped apart.
- **Proposed mobile:** Continue full-width first; exam one-liner chip; subject rows 1-col; dock
  lives in drawer footer (owner only).
- **Hierarchy:** Continue (primary) → exam meta → subjects. **Retain:** banner identity (slimmed to
  Continue header), exam data, subject colours, Backup action. **Consolidate:** banner + exam strip
  into one exam line; workspace-tools into sidebar (delete duplication). **Relocate:** dock →
  sidebar footer; DSA tile → separate owner group. **Hide:** second exam surface entirely.
- **Scroll saving:** ~110px exam duplication + ~59px header dock row (mobile) removed before
  subjects ≈ 170px (~20% of a phone viewport; CSS-derived target).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/owner-home-dock.png and baseline/390x844/owner-home-dock.png, plus assets/brand/og-image.png for brand colour/type. Redesign this dark-glass owner home: Continue-learning card becomes the first and only peach-primary block; merge the two exam surfaces into one slim meta line; subjects become quiet divider rows with subject-colour tags and a single progress line each; move the five external-app icons + Backup into a small sidebar-footer group labelled Owner tools; DSA separated under its own heading. Keep all names, dates, counts and lesson titles from the screenshots verbatim. Let rows/cards size to content — no equal-height grid, no rigid ratios.`

## 4. Student dashboard (`home`, student)

- **Current:** greeting banner with exam CTA → 4 stat tiles → today-plan/Continue → exam strip
  again → subjects.
- **Problems (FE-07/08):** primary action buried under banner+stats; exams twice; stats repeat
  Progress page numbers as four competing button-tiles.
- **Proposed desktop:** greeting as one slim line (avatar, name, next-exam chip) → **Today/Continue
  card first** (resume or "Start with this") → one-line progress meta (coverage · pace · revision due)
  → subjects rows as §3. **Mobile:** same order stacked; meta wraps to two lines max.
- **Retain:** plan intelligence (unique value), honest "up to date" empty state. **Consolidate:**
  banner+strip exams → chip; 4 stat tiles → meta line. **Hide:** stats detail lives on My progress.
- **Scroll saving:** banner slimming + single exam surface ≈ 200–260px before subjects (CSS-derived).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/student-home.png and baseline/390x844/student-home.png, plus assets/brand/og-image.png. Redesign this student dashboard in the existing dark peach/glass identity: slim greeting line with one next-exam chip, then a prominent Today/Continue card with a single peach Start/Resume button, then a quiet one-line progress summary, then subject rows with existing subject colours/codes/percentages copied verbatim from the reference. No stat-tile grid, no duplicated exam cards. Content-driven heights only; friendly plain wording for beginners.`

## 5. Exam routine (`exams`)

- **Current:** title + Add-to-calendar → 6 paper rows (date/tag/name/paper/gap/status) → footnotes.
- **Problems:** minor — newcomer discoverability for students (no nav item; reached via home).
- **Proposed desktop/mobile:** retain table exactly; add a student-visible "Exam routine" link in
  the home exam chip (§3/§4 destination). **Retain:** everything incl. gap column, PNG link.
  **Consolidate/relocate/hide:** none. **Scroll:** 0 — this page is the compactness model.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/exams.png and baseline/390x844/exams.png. Keep this exam-routine page's structure, wording and all six dates verbatim; only polish row spacing/typography within the existing dark-glass/peach system so it matches the redesigned dashboards. Do not add cards, heroes or new sections; let the table size to its content.`

## 6. Subjects directory (`subjects`, no subject chosen)

- **Current:** 7 large tiles × (tag+credits, name, big %, "Lecture coverage" label, bar, third line).
- **Problems (FE-08):** four encodings of one progress number; "Guided course vs learning path"
  wording inconsistent with topic-only reality.
- **Proposed desktop:** content-height rows or asymmetric tiles: tag+code, name, then **one** meta
  line "42% · 12/28 lessons · 2 tests passed" (lesson-derived) or "Topic list · 36 topics" for
  topic-only subjects; thin bar optional. **Mobile:** 1-col rows at ≤480px (2-col only if titles
  fit — decide from capture, no forced columns).
- **Retain:** subject colours/names/credits. **Consolidate:** %/label/bar/third-line → one line +
  bar. **Hide:** credits/tests detail to subject overview.
- **Scroll saving:** ~25–35% tile height reduction (CSS-derived, verify Phase 0).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/subjects-directory.png and baseline/390x844/subjects-directory.png. Redesign subject tiles in the current dark-glass identity with existing subject colours: each subject shows code tag, full name, and ONE progress meta line (percent · lessons done/total · tests passed, or Topic list wording where the reference shows no videos). Remove duplicated percent/label/bar stacks. Keep every subject name/code/number from the reference verbatim. Cards/rows size to content; do not force equal heights or a rigid grid.`

## 7. Subject shell & overview (`subjects/:code`, course + topic-only)

- **Current:** back row → H2/tags → exam strip → 7–8 tabs (3-row grid on phones) → PYQ glass strip
  → Up-next card → KPI glass cards → curriculum glass (details → cards → rows).
- **Problems (FE-06/08):** ~250px desktop / ~350px phone of chrome before content (CSS-derived);
  KPIs repeat tile/overview numbers; topic-only courses look like video courses until a lesson.
- **Proposed desktop:** slim header (back link inline, H2 + code + coverage meta, exam chip at
  right) → **one horizontally scrollable tab row** (Overview/Chapters/Resources/Progress/… with
  counts as badges) → Up-next card → curriculum rows (chapter = divider `<details>` row, lessons =
  text rows with state). Topic-only variant: framing line "Topics & exercises — no videos yet"
  and topic-list styling. **Mobile:** header wraps to two lines; tabs scroll horizontally (never
  3-row grid); PYQ count becomes the PYQs tab badge, strip deleted.
- **Hierarchy:** resume → curriculum. **Retain:** exam date fact (as chip), tab destinations,
  chapter/lesson data, completion states. **Consolidate:** exam strip + PYQ strip into chips;
  KPI cards into §6 meta line. **Relocate:** objectives detail out of hiding (obj. list in lesson).
  **Hide:** per-chapter detail behind existing `<details>`; KPI detail to Progress tab.
- **Scroll saving:** ≈200px phone / ≈120px desktop before Up-next (CSS-derived target).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/subject-overview-SE.png, baseline/390x844/subject-overview-SE.png, and baseline/1366x768/subject-overview-ML.png (topic-only). Redesign the subject shell in the existing dark-glass/peach identity: compact header with back link, subject name/code, one coverage meta line and a small next-exam chip; a single scrollable tab row including a PYQs badge; then an Up-next card and a clean curriculum list (chapter headings as rows, lesson rows with title/duration/state). Keep all titles, counts and dates from the references verbatim. For the topic-only reference use honest Topics & exercises wording. Content-driven heights; no nested cards; no forced aspect ratios.`

## 8. Chapters & curriculum list (`subjects/:code/chapters`)

- **Current:** unit `<details>` (auto-open current in tab view) → lesson rows → JS pagination
  (6/page) + folded sections via post-render DOM moves.
- **Problems (FE-16):** per-section pagination chrome; hidden lessons invisible to find-in-page.
- **Proposed desktop:** one curriculum section: chapter rows (title, n/m, %, chevron) expanding to
  lesson divider-rows; single "Expand all / Collapse all" text buttons; no JS pagination (long
  lists scroll naturally with the page). **Mobile:** same, full-width rows, 44px targets.
- **Retain:** `<details>` semantics, auto-open-current-unit, extra links (PYQ/tests/resources).
  **Hide:** extras stay inside expanded unit. **Scroll:** removes ~44px pagination row per section.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/subject-chapters.png and baseline/390x844/subject-chapters.png. Redesign into one clean curriculum list in the existing visual identity: chapter rows with title, lesson count and percent; expanded chapter shows simple text lesson rows with duration/state; one Expand all / Collapse all control. Keep all chapter/lesson titles verbatim from the reference. No pagination bars, no cards inside cards; heights follow content.`

## 9. Lesson workspace — single-segment lessons (55 lessons)

- **Current:** header glass (objectives collapsed) → 16:9 deck (course blurb or bare duration) →
  segment list with duplicate Play (legacy) → steps/tabs → finish glass.
- **Problems (FE-01/02/06):** wrong/missing segment identity in idle player; duplicate Play;
  objectives hidden while generic advice shows; finish nav buried at page bottom.
- **Proposed desktop:** compact header (kicker, H2, visible objectives as short list) → player
  with generated cover (segment title big, duration, Start/Resume/Replay pill; CN keeps its JPEG
  artwork) → **no segment list** → slim finish row directly under player (Mark complete · Prev ·
  Curriculum · Next) → support tabs (§12). Educator/source line as small text under player.
- **Proposed mobile:** identical order, single column; cover pill ≥48px; finish row wraps.
- **Hierarchy:** title/objectives → watch → next action. **Retain:** CN covers, both players,
  resume offsets, keyboard shortcuts. **Consolidate:** deck+list+duplicate Play into one cover.
  **Relocate:** educator/source + keys to one meta line under player. **Hide:** generic intro
  sentence (steps already teach workflow).
- **Scroll saving:** segment-list row + duplicate controls ≈ 60–90px; objectives visible without
  expanding details (CSS-derived).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): the SE lesson screenshot supplied with the original audit brief AND baseline/1366x768/lesson-single-SE.png, baseline/390x844/lesson-single-SE.png, baseline/1366x768/lesson-single-CN.png (jpeg cover). Redesign ONLY the idle/pre-playback state of this lesson player in the existing dark-glass/peach identity: show the segment title as the cover headline, its duration, and one pill button reading Start / Resume at mm:ss / Replay as applicable; keep CN artwork where the reference has it. Below the player add one small muted line for educator/source range and a Next-lesson row. No segment list for single-segment lessons, no course-description text inside the player, no text copied from anywhere except the reference titles/durations. Idle cover height must follow content (no rigid ratio enforced); playback area itself keeps native video proportions.`

## 10. Lesson workspace — multi-segment lessons (DB/SE/CN sets)

- **Current:** legacy: cover + 1-row-per-segment list (title/range/duration/state). DB: segment
  list rendered inside tab panel then DOM-moved beside player by `layout.js` (leaks onto other tabs).
- **Problems (FE-02/05):** list placement differs by subject; DB list visible on Practice/PYQs tabs.
- **Proposed desktop:** player flexible-width left; **compact playlist aside** (segment rows:
  number/title/duration/state icon; active highlighted; scrollable region for >6) rendered in
  place — never moved by post-processing. **Mobile:** playlist below player as compact rows or
  expandable "Segments (n)" disclosure; active segment auto-shown.
- **Retain:** all segment metadata/states, click-to-play, auto-advance. **Consolidate:** two list
  implementations → one component. **Hide:** >6 segments scroll inside playlist.
- **Scroll saving:** desktop 0 (aside) but tab-leak fix removes a full list (~200px+) from
  Practice/PYQs views; mobile saves duplication vs current stacked deck+list.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/lesson-multi-DB.png, baseline/390x844/lesson-multi-DB.png and baseline/1366x768/lesson-multi-SE.png. Redesign the pre-playback lesson workspace in the existing identity: flexible player area with generated segment cover (title/duration/Start pill) beside a compact playlist of the exact segment titles/durations/states from the reference; on the phone reference place the same playlist compactly below the player. Keep CN-style artwork precedence where shown. No rigid player/cover ratio in the mockup — the box follows content and available width; during playback video keeps native proportions.`

## 11. Lesson workspace — zero-clip & topic-only lessons (110 lessons)

- **Current:** full 16:9 deck saying "Video resource pending" (355px tall on phones, CSS-derived).
- **Problems (FE-03):** a fake player where no video exists; ~165px wasted on phones.
- **Proposed desktop/mobile:** compact pending **row** inside the lesson section: muted icon,
  "No video yet for this topic", lesson title/meta, and text links "Open notes" / "Go to practice"
  (only when those exist). No deck, no Play button, no 16:9 box.
- **Retain:** lesson objectives/content below. **Delete/hide:** deck entirely for 0 clips.
- **Scroll saving:** ≈165px phone (355px deck → ~90–120px section incl. links; CSS-derived).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/390x844/lesson-zero-ML.png and baseline/1366x768/lesson-zero-ML.png. Replace the large empty video box in this lesson mockup with a compact single row in the existing dark-glass identity: small muted icon, short No video yet text using the reference lesson title, and quiet text links to notes/practice. Keep the rest of the lesson layout from the reference. No player frame, no play button, no forced aspect ratio; height follows the one row of content.`

## 12. Lesson support tabs & legacy steps (Overview / Notes / Practice / PYQs; Learn/Practise/Recall)

- **Current:** two systems — DB tabs (Overview/Practice/PYQs, list leaks across tabs) and legacy
  numbered steps (Learn/Practise/Recall) with matching headings.
- **Problems (FE-05/12):** inconsistent IA per subject; tabs lack full keyboard/ARIA pattern.
- **Proposed desktop/mobile:** one tab bar under the player for every subject: Overview
  (objectives + resources), Notes (only when subject has published notes — otherwise a compact
  "Notes for this subject →" link row in Overview, no dead tab), Practice (written practice +
  recall quiz/MCQ), PYQs (lesson questions). Legacy step URLs (`…/write`, `…/recall`) land on
  Practice. Tab switching never unmounts/stops the player.
- **Retain:** all practice/PYQ content and scoring. **Consolidate:** steps→tabs. **Hide:** empty
  Notes/PYQs tabs per lesson (show link instead). **Scroll:** neutral; clarity gain is primary.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/lesson-tabs-DB.png and baseline/1366x768/lesson-steps-SE.png. Redesign both into ONE consistent lesson support area in the existing identity: a single tab row labelled Overview / Practice / PYQs (plus Notes only when the reference subject has notes), with the currently selected panel's real content copied from the reference. Keep the player visible above the tabs in the mockup. Plain beginner labels, one peach selected-tab indicator, content-sized panels, no nested cards.`

## 13. Study library — global (`library`) 

- **Current:** filter glass (Subject/Search/Type) → per-subject glass groups, each a card grid;
  unfiltered view folds groups in `<details> "Browse N resources"`.
- **Problems:** duplex-sheet arithmetic on every card; filter block tall on phones.
- **Proposed desktop:** compact filter row (search grows, two selects, result count line) →
  subject groups keep `<details>` fold with counts; cards keep title/provenance/Read/Download,
  drop per-card duplex line (keep on featured textbook only). **Mobile:** filters wrap 1-col;
  groups folded by default when unfiltered (existing behaviour retained).
- **Retain:** fold pattern (best in app), empty/no-match states, counts. **Hide:** topics `<details>`
  stay folded. **Scroll:** ~30–50px/card from removed duplex line (CSS-derived).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/library-global.png and baseline/390x844/library-global.png. Tighten this library page in the existing identity: one compact filter row, subject groups with Browse-count disclosures, resource cards showing title, provenance, size and Read/Download actions copied from the reference; remove repeated print/duplex trivia from ordinary cards. Keep folded groups folded. Content-sized cards, no equal-height grid.`

## 14. Subject Resources tab (`subjects/:code/resources`)

- **Current:** library panel (featured book + subject grids) stacked over syllabus-coverage matrix.
- **Problems:** two full sections before any lesson link; matrix repeats Chapters titles.
- **Proposed:** syllabus matrix primary (unit rows folded by default, expand to topics); library
  panel collapsed to featured textbook + counts with "Browse materials" disclosure. Same on mobile.
- **Retain:** matrix facts, library links. **Hide:** full grids behind disclosure.
- **Scroll saving:** ~40–60% of tab height before matrix actions (target, verify Phase 0).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/subject-resources-DB.png and baseline/390x844/subject-resources-DB.png. Reorder this subject Resources view in the existing identity: syllabus-coverage rows first (folded by unit), then a compact materials block with the featured textbook and a Browse materials disclosure. Keep all titles/counts verbatim from the reference; remove the duplicate full listing. Content-driven heights, divider rows instead of nested cards.`

## 15. Notes tab & PDF viewer (`subjects/:code/notes`, viewer overlay)

- **Current:** clean note cards; custom overlay viewer (loading/error/fallback/fullscreen/download)
  with no focus trap/return (FE-11).
- **Proposed desktop:** cards unchanged (single-level is correct). Viewer: keep header actions +
  fallback bar; add proper dialog semantics (initial focus to Close, trap, return focus on close,
  Esc). **Mobile:** viewer full-screen sheet; fallback bar wraps; 44px actions.
- **Retain:** signed-URL flow, all states/copy. **Hide:** "Open in new tab" appears only when URL ready (already).
- **Scroll:** viewer internal only; page unchanged.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/notes-tab-CN.png, baseline/390x844/pdf-viewer-CN.png and baseline/1366x768/pdf-viewer-CN.png. Keep the note cards and viewer structure/wording from the references in the existing identity; polish only the viewer header (title left, Download/Fullscreen/Close icon actions right with labels), spacing and focus indication. No new panels or content; PDF area height follows the available screen, page image itself never cropped in the mockup.`

## 16. Notes Manager (owner, `console/notes`)

- **Current:** subject picker → dropzone → queue → Publish/Draft/Clear → Published list → Draft list (4 stacked glasses, 16 inline styles).
- **Problems (FE-15):** vertical ceremony for drop→publish; lists far below fold.
- **Proposed desktop:** two-column: left = dropzone + queue + actions (Publish primary); right =
  Published/Draft lists as compact rows with counts. **Mobile:** dropzone+queue first, actions
  sticky within section, lists below folded by counts.
- **Retain:** validation/progress/draft-publish flow and guard copy. **Consolidate:** 4 sections → 2.
- **Scroll saving:** lists reachable without passing ~2 sections (target ≈300px, verify Phase 0).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/notes-manager.png and baseline/390x844/notes-manager.png. Compress this owner Notes Manager in the existing identity into two columns on desktop (upload queue left, Published/Draft compact row lists right) and one stacked column on mobile, keeping the dropzone, file rows, validation messages and Publish/Draft/Clear actions with the same wording from the reference. One peach primary only. Content-sized sections, no nested cards.`

## 17. Practicals (`labs` + subject practical blocks)

- **Current:** 3 lab cards with full checklists (+ reserve list), duplicated inside subject pages;
  page-level JS folds checklists after render.
- **Proposed:** lab sections rendered folded from the template: header row (lab name, n/m, bar,
  chevron) expanding to checkbox rows; reserve list folded at bottom. Subject-page copy becomes a
  link row "Practical checklist · n/m →" instead of a second full checklist. Mobile: rows full-width.
- **Retain:** shared `st.lab` state/copy. **Consolidate:** presentation copies → one full + links.
- **Scroll saving:** ~11 rows × up to 3 labs folded ≈ 300–500px on labs page (CSS-derived).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/labs.png and baseline/390x844/labs.png. Redesign each lab as a single collapsible section header (lab name, completion count/bar, chevron) with the existing checklist items as simple checkbox rows when expanded; keep all lab/item wording verbatim. No per-item cards. Heights follow expanded content only.`

## 18. Practice bank — general (`bank`, schedule tasks)

- **Current:** integrity note → filters → task cards each with materials `<details>` + notes
  textarea `<details>`, JS-paginated 9/page.
- **Problems:** 3-deep nesting (card → details → textarea); pagination hides tasks.
- **Proposed desktop:** task **rows** inside one section (tag, topic, practice text, actions:
  Materials disclosure, Notes disclosure); filters one row; no pagination (scroll, with section
  count line). **Mobile:** rows stack; disclosures full-width. (Replacing textarea with
  "revise later" bookmark is an owner behaviour decision — not in this mockup.)
- **Retain:** all task text/links/notes state. **Scroll:** pagination row removed per section.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/practice-bank.png and baseline/390x844/practice-bank.png. Convert task cards to simple divider rows in the existing identity: subject tag + topic + practice instruction verbatim from the reference, with quiet Materials and Notes disclosure links per row. Keep filter row and integrity note wording. No pagination bars, no cards inside cards; row heights follow text.`

## 19. PYQ bank & timed practice (`bank/:code`, `bank/general` PYQ mode)

- **Current:** header → 4 stat cards → tools (5 tabs + search + Unit + Marks) → list/detail panes;
  detail has two competing primaries (Study topic vs Practice question `.cta`). Timed mode:
  choose → one-question + pad + countdown → self-score.
- **Problems (FE-08):** stats repeat elsewhere; two primaries mislead beginners.
- **Proposed desktop:** stats → one meta line (Total · Solved · To revise · Saved); tools one row;
  master list left, detail right with **one** peach primary ("Practice question") and Study topic
  as secondary button. **Mobile:** list first; opening a question shows detail full-screen with
  back link; primary stays peach. Timed attempt unchanged structurally (chrome only).
- **Retain:** filters, rating, question-ID/unit/marks facts, timer behaviour. **Hide:** sources
  stay in `<details>`. **Scroll:** stats row (~90px) → meta line (~24px).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/pyq-bank-DB.png, baseline/390x844/pyq-bank-DB.png and baseline/1366x768/pyq-timed-DB.png. Redesign the PYQ bank in the existing identity: compact meta line instead of stat cards, one filter row, question list + detail panes on desktop (single-column list-then-detail on mobile) using the exact question titles/IDs/marks from the reference; exactly one filled peach primary in the detail pane. Timed screen keeps question, number pad and countdown from the reference. Content-sized panels, no rigid ratios.`

## 20. Assessments & mocks (`subjects/:code/assessments`, test/mock attempt & result)

- **Current:** 3–4 engines (lesson quiz, DB quiz-test, descriptive CN/legacy, mocks, PYQ timed)
  with different chrome; descriptive result is one inline line vs quiz's stats tiles.
- **Problems:** inconsistent feedback; unification must never touch scoring/state (R-05 constraint).
- **Proposed:** shared chrome only — list rows (title, target, last score) → attempt header
  (title, progress/navigator, timer where applicable) → result strip (Score/Accuracy/Correct/
  Wrong/Unanswered model from DB quiz) for *all* engines. Desktop/mobile same order; navigator
  chips wrap on mobile. **Retain:** every engine's flow, keys, timing, "awaiting review" badges.
- **Scroll:** result strip replaces scattered lines; attempt pages unchanged in length.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/assessments-DB.png, baseline/1366x768/assessment-quiz-DB.png, baseline/1366x768/assessment-descriptive-CN.png and baseline/390x844/assessment-quiz-DB.png. Create one consistent assessment chrome in the existing identity across these references: clean list rows, attempt header with question navigator, and a uniform result strip (score/accuracy/correct/wrong/unanswered) — copying each title/question/score wording from its reference. Do not invent questions or scores. Content-driven layout; mobile navigator wraps beneath the header.`

## 21. Revision (`revision` + subject tab)

- **Current:** global queue: Due now rows → Weak areas → Coming up (capped). Subject tab lists
  every 1/3/7 checkpoint forever (84 rows for a finished course).
- **Proposed:** global page retained as canonical (Due now primary rows with Open/Reviewed).
  Subject tab defaults to Due + next 7 days, remainder behind "Show all checkpoints" disclosure.
  Desktop/mobile identical order; rows ≥44px.
- **Retain:** checkpoint logic/copy. **Hide:** future checkpoints. **Scroll:** subject tab saves
  most of the list (target: only due/week visible).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/revision.png and baseline/390x844/revision.png. Keep this revision queue's row design and wording verbatim in the existing identity; only ensure Due now is the clear first section with one peach-reviewed action per row, Weak areas are quiet chips, and Coming up stays capped/folded. No new sections or statistics; heights follow rows.`

## 22. My progress (`progress` + subject Progress tab)

- **Current:** explainer line → div role=table (Completion/Mastery bars, PYQs) → Results list →
  Study-days/backup glass. Subject tab repeats metric cards + owner records.
- **Proposed desktop:** real table (Subject | Completion % + bar | Mastery % + bar | PYQs) with
  the completion-vs-mastery explainer kept; Results as rows; backup download in one utility row.
- **Proposed mobile:** stacked labelled rows (existing data-label pattern), bars full-width.
- **Retain:** explainer sentence, all numbers. **Consolidate:** subject-tab metrics → same table
  filtered to one subject; owner study-records folded for owner only. **Scroll:** ~1 section saved
  on subject tab.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/progress.png and baseline/390x844/progress.png. Redesign My progress in the existing identity as a clean real table on desktop (subject, completion percent+bar, mastery percent+bar, PYQs confident) keeping every number and the explanatory line from the reference, and as stacked labelled rows on mobile. Results below as simple rows. No metric-card grids. Content-sized rows only.`

## 23. Resources — owner global (`resources`)

- **Current:** note + 7 tiles headed by the long course `source` string + SQL bonus tile.
- **Problems (FE-23):** heading is a 120-char blurb; subject name demoted to subheading.
- **Proposed:** tiles/list rows headed by course title (`k.title`), subject tag, one-line meta
  (lessons/tests), Open course action. SQL bonus tile retained last. Mobile 1-col.
- **Scroll:** heading wrap removal ≈ 40–80px over the grid (CSS-derived).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/resources-owner.png and baseline/390x844/resources-owner.png. Fix only the tile headings in this mockup within the existing identity: subject tag + short course title as heading, one muted meta line, Open course action; keep the SQL bonus tile. Copy subject names/counts from the reference; do not reuse the long source-blurb text as a heading. Content-height tiles, no forced equal heights.`

## 24. DSA workspace (owner, `dsa`, `dsa/:day`)

- **Current:** progress glass → 3 resource cards → date strip → day card (5 steps, links, problems).
- **Proposed:** progress meta line; resources as one row of link chips; date strip retained
  (`aria-current`); day steps as divider rows. Mobile: chips wrap, steps stack (already).
- **Retain:** all DSA content/dates. **Consolidate:** 3 cards → chips. **Scroll:** ~80px (cards→chips).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/dsa.png and baseline/390x844/dsa-day.png. Lighten this owner DSA page in the existing identity: slim progress line, resource links as one chip row, retained date strip, and the day's steps as clean divider rows with the reference's titles/links/problem names verbatim. No new cards or heroes; heights follow content.`

## 25. Settings & backups (owner `settings`; student profile)

- **Current:** 3 glass cards (Backup / Restore / Storage+Reset); Reset is an ordinary button;
  header dock also has Backup. Students: no Settings page (backup only via My progress).
- **Proposed:** Backup primary (peach) + Restore adjacent, one section; Storage explanation +
  destructive Reset visually separated with danger styling in its own row (owner). Student
  account area gains "Download my copy" (owner decision, §1 rule). Mobile stacks, Reset last.
- **Retain:** file format/name behaviour, confirmations. **Scroll:** neutral; safety gain primary.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/settings-owner.png and baseline/390x844/settings-owner.png. Restyle only action hierarchy in the existing identity: Download backup as the single peach primary, Restore beside it, storage explanation as muted text, and Reset all data as a clearly separated red-outline destructive button in its own row. Keep all wording verbatim from the reference. Content-sized cards, no rigid layout.`

## 26. Creator Console Overview (`console/overview`) incl. PR #21 Development

- **Current:** tabs → 5 KPI tiles → Quick actions (5 buttons) → **Development** (GitHub/Vercel
  cards, PR #21) → Subject readiness rows (Edit loses subject context).
- **Problems (FE-22/25):** KPIs + Quick actions + Development all precede the actionable
  readiness list; Development cards are good (real anchors, focus ring, ≤660px stack, tested)
  but misplaced and inline-styled; Vercel slug hardcoded.
- **Proposed desktop:** tabs → **Subject readiness first** (rows: tag, title, chapters/lessons-with-
  video meta, Edit deep-linking `console/studio/<CODE>`) → one meta line replacing KPI tiles →
  Quick actions reduced to primary "Open Course Studio" + "Preview as student" → **Development
  last** as two compact link tiles preserving PR #21 cards/URLs/labels.
- **Proposed mobile:** readiness rows stack first; KPIs meta wraps; Development tiles stack last
  (existing ≤660px behaviour, just repositioned).
- **Hierarchy:** fix-a-subject → utilities → dev links. **Retain:** Development cards' content,
  URLs (`github.com/Eiladri/CSBS-5th-sem`, Vercel deployments), owner guard + test.
  **Consolidate:** KPIs→meta; Quick actions→2. **Relocate:** Development below readiness.
  **Hide:** nothing removed. **Scroll:** readiness reachable ~150px sooner desktop, ~215–235px
  sooner mobile (CSS-derived; total page length unchanged by moving).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/owner-console-overview-dev.png and baseline/390x844/owner-console-overview-dev.png, plus assets/brand/og-image.png. Reorder this Creator Console Overview in the existing dark-glass/peach identity: Subject readiness rows first (subject tag/title, chapters and lessons-with-video counts copied verbatim, Edit button per row), then a slim one-line summary instead of KPI tiles, two quiet quick actions, and the GitHub Repository / Vercel Deployments cards last with their Open repository / View deployments labels intact. Keep every number and URL label from the reference. Content-driven heights; mobile stacks in the same order with Development cards full-width last.`

## 27. Creator Console — Students (`console/students`)

- **Current:** invite form + roster | single Student-preview card in wide column; Preview repeated ×3 overall.
- **Proposed desktop:** invite form on top of left column (roster below); preview card becomes a
  slim utility row under the roster (single canonical entry; Overview button removed in §26).
  **Mobile:** invite → roster → preview row stacked.
- **Retain:** trust copy on removal, async states/Retry. **Scroll:** preview no longer strands a
  half-empty column (~1 card height on desktop).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/console-students.png and baseline/390x844/console-students.png. Rebalance this page in the existing identity: classmate invite form and roster (emails/states copied from the reference) in the main column, student-preview reduced to one slim utility row beneath it with its explanatory sentence verbatim. Keep Approve/Remove actions and wording. No extra panels; heights follow content.`

## 28. Course Studio (`console/studio`)

- **Current:** curriculum-tree aside → editor (crumb/dirty, workflow disclosure, CN guard, YT URL,
  segment rows title/start/end, bulk paste, Validate/Preview/Export×3/Batch, output, raw YT preview).
- **Problems:** 25 inline styles; 5 equal export actions for a 3-step flow; fourth YT player;
  segment rows dense on mobile.
- **Proposed desktop:** tree aside retained (search + Ready/Pending); editor: crumb+dirty →
  workflow disclosure (shortened) → YT URL + segment rows (title/duration editable, computed end
  shown) with **generated-cover strip** for the lesson's segments (read-only, §SVG spec) →
  actions: Validate (primary) · Preview · Export JSON primary, CSV/Batch under "Export options"
  disclosure → output. Preview reuses lesson YT shell. **Mobile:** tree becomes subject select +
  search + horizontally-safe chapter list above editor; segment rows 2-col fields.
- **Retain:** dirty guard, CN guard, validate gating, batch accumulation, all export formats.
  **Hide:** CSV/Batch, bulk paste (existing disclosure). **Scroll:** editor actions reachable
  without passing preview/output blocks (target ≈150–250px, verify Phase 0).
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/course-studio.png and baseline/390x844/course-studio.png. Redesign Course Studio in the existing identity preserving every control label from the reference: curriculum tree left (subject select, search, chapter/lesson rows with Ready/Pending), editor right with lesson title, YouTube URL, segment rows (title/start/end), a read-only strip of generated segment covers derived from those same segment titles, Validate as the single peach primary, Preview and Export JSON secondary, CSV/Batch folded under Export options. Keep CN guard and workflow wording. Mobile: tree collapses to select+search above the editor. Content-sized panels; cover strip heights follow titles, no rigid ratios.`

## 29. Diagnostics (`console/diagnostics`)

- **Current:** Curriculum & provider status rows (≈ readiness duplicate) → media check panel (serial checks).
- **Proposed:** keep provider/check content as the single diagnostics surface: summary line first
  ("N assets · M problems"), provider rows compact, Check videos primary; Overview readiness rows
  link here instead of repeating (FE-22). Mobile stacks; results list scrolls in place.
- **Retain:** check behaviour/wording. **Scroll:** summary-first saves scanning, not height.
- **Nano Banana prompt:** `Reference (attach actual current-site screenshots): baseline/1366x768/console-diagnostics.png and baseline/390x844/console-diagnostics.png. Restyle Diagnostics in the existing identity: one-line summary, compact curriculum/provider rows (copy subjects/providers verbatim), Check videos peach primary, and a results area below. No duplicated readiness table from Overview. Content-sized rows; mobile stacks identically.`

---

## Approval checklist (return with sign-off)

- [ ] Global chrome: connector dock → sidebar footer (§1/§3). Vercel slug → named constant (§26).
- [ ] §3–§4 dashboards + §7 shell: single exam surface, Continue first, tabs one row.
- [ ] §9–§11 lesson: generated covers (CN JPEGs preserved), no list for single-segment,
      pending row for zero-clip, finish row under player. Idle covers content-sized; playback native.
- [ ] §19–§20: one meta line + one primary in PYQ detail; assessment chrome unified (scoring untouched).
- [ ] §26: readiness first, Development last (PR #21 cards/URLs retained). §28: cover strip + export hierarchy.
- [ ] Naming decisions: Practice/PYQ/Assessments labels; student "Download my copy" (§25).
- [ ] Phase 0 captures (§1 protocol) attached before any Nano Banana generation.
