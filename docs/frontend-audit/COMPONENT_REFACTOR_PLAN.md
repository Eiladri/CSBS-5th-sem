# Component refactor plan — overlapping implementations and shared components

> Audit-phase plan only. Ordering and risk gating are in `IMPLEMENTATION_ROADMAP.md`;
> finding IDs (FE-xx) are in `FRONTEND_AUDIT.md`. Rules for every refactor below:
> preserve routes, state shapes, IDs and engine behaviour; move presentation only;
> each R-item ships as its own independently revertible PR.

## Inventory of overlap (evidence)

| # | Overlap | Implementations today (files) |
|---|---|---|
| 1 | Lesson idle cover ×3 | legacy no-thumb `idleMeta` (`render.js:79`), legacy thumb (`render.js:82`), DB `playerBlock` (`render.js:172`) |
| 2 | Segment list ×2 | legacy `.course-clips` rows (`render.js:83-100`), DB `segList` (`render.js:163-171`, then moved by `layout.js`) |
| 3 | Player chrome ×2 (+1 studio) | HTML5 (`player.js:78-459`), YouTube (`player.js:477-719`), Studio preview (`new YT.Player`, `console.js:310`) |
| 4 | Question/option/feedback ×5 | lesson recall quiz, DB quiz-test, descriptive test, mock, PYQ timed test (+ lesson MCQ practice = 6) |
| 5 | Progress computation ×7 | `courseProgress`, `lectureStat`, `completion`, `mastery`, `pathStat`, `pyqMetric`, `measured` (see R-04) |
| 6 | "Next/continue" ×6 | `subjectNext`, `continueCard`, `todaySessions`/`planRow`, learning-path `path-next`, exam hints, unit "Up next" tags |
| 7 | Tabs ×5 patterns | subject tabs, console tabs, practice tabs, lesson tablists, lesson steps, PYQ tab-actions |
| 8 | Row/card markup ×8 | `.subject-item`, `.course-lesson-row`, `.review-row`, `.ready-row`, `.member-row`, `.library-mini`, `.notes-card`, `.pq-item` |
| 9 | Icon sets ×3 + inline | `navIcon`, `workspaceIcon`, `pqIcon`, raw inline SVGs (index, studio, PR #21 dev cards `console.js:44,48,52,56`); connector brand PNGs are a separate owner-only system (`js/connectors.js`) |
| 10 | Dialogs ×3 | native `ask()` dialog, notes viewer overlay, checkpoint toasts |
| 11 | Formatters ×5 | `clockTime`, `timeLabel`, `pathTime`, `shortClock`, `examState` formatting; `esc` vs `escHtml` |
| 12 | Library surfacing ×5 | `renderSubjectLibrary`, `libraryRefLinks`, `libraryTaskLinks`, `libraryChapterLink`, `librarySessionLinks` + notes mini-cards |

---

## R-01 — Unified lesson workspace (fixes FE-01/02/03/05, enables FE-10)

**Replace:** both branches of `courseLesson()` (`js/courses/render.js:156-201`) and the
`layoutPage` video-layout move (`js/layout.js:102-105`) with one template:

```
LessonWorkspace(k, lesson, state) →
  header row (kicker · H2 · meta)                      [objectives rendered, not collapsed]
  player region:
     clips.length==0 → PendingRow (icon · msg · Notes/Practice links)   [no .course-deck]
     clips.length>=1 → CoverPlayer (shared idle cover, §SVG spec)
                         └ on play → existing engine mounts into #course-player (unchanged)
     clips.length>1  → SegmentList (aside on wide, strip below on narrow) [rendered in place]
  support tabs (Overview · Notes* · Practice · PYQs)    [*Notes only if subject has published]
  finish row (Mark complete + Prev/Curriculum/Next directly under player region)
```

- Legacy Learn/Practise/Recall *steps* become the Practice tab content (written practice) and a
  Recall section inside Practice — content identical, chrome unified. **URL compatibility:**
  `…/learn|write|recall` routes keep working: `courseLessonStep`/`showLessonStep` mapping
  (`render.js:465+`) translates step→tab on render; bookmarks (`continue.js` clip/task restore)
  must land on the same tab. This is the riskiest compat point — covered by a dedicated test
  list in the roadmap (Phase 3).
- `showPlayingLesson()` DOM surgery (`render.js:106-122`) is deleted once templates are
  single-sourced; cross-lesson auto-advance then re-renders the workspace *around* a preserved
  `#course-player` node (the surgery's one essential trick: keep the playing element attached
  during autoplay/fullscreen — preserve by moving the node, not recreating it).
- SegmentList component props: `segments[{id,title,duration,state,thumb?}]`, `activeIndex`,
  callbacks via existing `data-course-clip` attributes (delegation unchanged). States:
  `completed` (watched), `current` (resume offset>0), `next`. Single-segment: component returns
  `null` (FE-02). Long lists (>6): enclosed scroll region `max-height` + `tabindex=0` with
  `aria-label="Segments"`, active item scrolled into view on change.
- **Acceptance:** FE-01/02/03/05 acceptance criteria; tab switch + step-route bookmarks tests;
  CN thumb precedence; DB tabs contain no orphan segment list (FE-05 regression test in browser suite).

## R-02 — Player shell unification (engines untouched)

Keep `playCourseClip` (HTML5) and `playYouTubeClip` internals — boundary timers, save logic,
Safari dispose hacks — byte-for-byte where possible. Unify only the *shell contract* both emit:
`.course-local > (.stage, .course-panel)` with identical class hooks for
toggle/back10/fwd10/replay/speed/fullscreen/status, identical `clip-navigation` markup with
**titled** buttons (`aria-label="Next segment: <title>"`, visible "Next" text in end-card),
and one `destination()` semantics table shared by both engines (HTML5's skip-reading-only rule
becomes canonical; YT `navTarget` adopts it — behaviour change is *bug-fix-shaped*: never land on
zero-clip lesson, FE-10). Studio preview mounts through the same YT shell in a `muted-preview`
mode (no progress save). End-card (Replay/Next segment/Next lesson) rendered by the shell on the
engine's existing `finished` callback — engines gain one `onEnded` hook each, nothing else.

**Risk: high** (autoplay policies, fullscreen element must stay attached, dispose ordering).
Ship alone, behind the full `course-browser.cjs` suite + manual iOS Safari pass (checklist in
VISUAL_BASELINE). Rollback = revert shell commit; engines revert independently if the hook-only
change is staged first (roadmap Phase 3 splits 3a hook, 3b shell).

## R-03 — Row & section primitives

Extract from existing best examples, no visual redesign:
`Section(title, desc?, body)` ← `section()` (`subjects.js:57`) + `head()` (`app.js:33`);
`Row({tag?, title, meta, action})` ← review-row/ready-row/member-row/lesson-row markup with
L1 divider styling (DESIGN_SYSTEM §3); `Tile` ← subject/library/notes cards (L2). PR #21's
`.console-dev-card` is the existing *good* tile pattern to generalize: a real `<a>` with icon
well, title, one-line description and CTA text (`console.js:43-58`, `student.css:51-61`) —
no block-children-in-button problem (FE-13). Owner header dock becomes a small `OwnerDock`
component here too: single-generation CSS (`workspace.css` rules only), rendered by
`renderTools()` with the same owner/preview gating (`js/connectors.js:3`, `js/account.js:273`).
Migrate per page in Phase 5/6 PRs; CSS classes `.subject-item/.course-lesson-row/.review-row/
.ready-row/.member-row` collapse into `.row-item` (+ modifiers), keeping old class names as
aliases during migration then deleting (Phase 7). This kills most of the 3-deep nesting (FE-06 companion).

## R-04 — One progress view-model (fixes FE-08 repetition)

All seven computations named in the inventory table stay as *calculators* (their semantics differ
honestly: syllabus-coverage vs lesson-completion vs evidence-of-mastery — `docs/COURSE_ENGINE.md`
"Five separate measures" is correct content). Unify the *presentation*:
`ProgressSummary(k|c)` returns `{coverage:{pct,label}, mastery:{pct,label}, pyq:{done,total}, revision:{due}}`
and two renderers: `ProgressMetaLine` (one-line, used on overviews/tiles) and `ProgressTable`
(real `<table>`, My progress + subject Progress). `courseMetrics`/`subjectMetrics`/`metricCard`
deleted after migration. Tiles stop showing pct+label+bar+third-line (PAGE_AUDIT §5).
**Acceptance:** every % on site traces to the same calculator as today (golden-value unit tests
against current outputs for a seeded state — mock accounts in preview harness provide fixtures).

## R-05 — Question components (assessment unification, presentation only)

Shared: `QuestionCard({id, stem, options|textarea, state})`, `OptionRow`, `FeedbackLine`
(good/bad/muted variants — today feedback green is `--m` and bad is `#f2b67b` warn, align to
`--ok/--bad`), `QuestionNavigator` (DB quiz chips `quiz-nav` is the model), `ResultStrip`
(DB quiz stats model). Adapters per engine preserve: storage keys (`answers`, `mcqAnswers`, mock
`selected/marks`, PYQ `exam.answers/scores`), scoring timing (immediate vs on-submit), and the
"awaiting review · not scored" badge semantics for unverified MCQs (`render.js:135-151`).
Ship per-engine (lesson MCQ → DB quiz → descriptive → mock → PYQ timed) across separate PRs.
**Risk: high** (state loss = student data loss perception) — each adapter PR carries the
existing suites (`dbms-integrated`, `notes-manager` non-regression, `course-browser`) plus
manual state-preservation checks (submit → reload → resume).

## R-06 — Navigation & tabs unification

One `TabBar` renderer with `variant: 'nav'|'tabs'|'steps'` implementing DESIGN_SYSTEM §5 semantics;
instances: subject tabs, console tabs, practice tabs, lesson tablists, lesson steps, PYQ browse tabs.
`data-go` delegation (`app.js:121`) gains anchor support (FE-13) in the same phase — nav becomes
real links. Practice/revision IA relabelling (FE-08) is a *naming* decision for the owner;
the component work is naming-agnostic.

## R-07 — Collections: render-time folding/paging (replaces layoutPage surgery)

`pageCards/foldItems/groupCards` (`layout.js:3-107`) encode layout that belongs in templates.
Replacement components: `Collection({items, pageSize?, foldAfter?})` rendering its controls
up-front (no post-render move, no FOUC), `Fold` = styled `<details>` (pattern exists: labs fold,
library "Browse N"). Preserve `collectionPages`/`pathExpanded`/`open` state keys so Continue
restore (`continue.js` pages/open arrays) keeps working — the *indices* contract is the risk:
restore walks `.card-pages select` and `details` in DOM order (`continue.js:198-205`); R-07 must
emit the same order or version the bookmark shape (roadmap flags this explicitly).

## R-08 — Small shared utilities (do first, zero risk)

- `js/utils/format.js` (folder exists, currently `.gitkeep`): `clockTime` (move from
  `js/courses/registry.js:104`, keep global name), `timeLabel`, `pathTime`, duration/range
  formatters — one implementation each, call-site aliases during migration.
- `esc` single source: delete `escHtml` (`js/notes.js` local copy), import global `esc`
  (identical char map — verify: notes version also escapes quotes identically; test strings).
- `js/utils/icons.js`: merged icon registry (R-03 companions) including `github`, `vercel`,
  `external-link` moved verbatim from PR #21's inline SVGs (`console.js:44,48,52,56`);
  `bar()` gains progressbar roles (DESIGN_SYSTEM §4) in the same PR. Add a Node-level
  `renderTools()` visibility test (owner/student/preview) to close FE-26 — today only the
  browser-only `account-smoke.cjs:31` asserts student `#tools` emptiness.
- Brand: delete `js/brand.js` **or** wire `renderBrand()` into `index.html` — owner choice,
  one-line diff either way; audit recommends deleting the dead copy (index markup is the live one).
- Dialog focus helper: `focusFirst(dialog)` + return-focus bookkeeping shared by `ask()` and the
  notes viewer (FE-11).

## R-09 — Loading splits (payload, FE-19)

Order-safe splits respecting the global-namespace architecture: (1) `data/pyq.js` → dynamic
`<script>` on first `bank/*` or PYQ-strip need (strip must degrade to hidden until loaded —
`pyqStrip` already returns `''` when `!rows.length`… verify pill flicker acceptable);
(2) Notes Manager UI half (`renderManager/mountManager` rest of `notes.js`) lazy on
`console/notes` first visit; student half stays eager (subject tabs need `hasPublished`).
Each split is one PR gated by the account/notes suites. **Not** attempted: bundler/defer surgery
(no new dependencies per brief; revisit only if Phase-0 measurements demand it).

## R-10 — Data-presentation hygiene (no content edits)

- Resources tile heading: `k.title` not `k.source` (FE-23, one line, `app.js:59`).
- CN shadowed learning-path (`data/subjects/CN.js` vs `data/courses/CN.js`): add a header comment
  in both files naming the canonical source (CN course canonical since publication; subject file
  retained for fallback path) — documentation-only change, owner to confirm canonical choice.
- Subject tiles/directory third-line: derive from ProgressSummary (R-04), delete hand-rolled lines.
- Connector `fallback` field: delete (FE-15) or point at text initials (owner choice — deletion
  recommended; broken logo icon is already handled by `alt=""` + label text). Add
  `width`/`height`/`decoding` to the five logo `<img>`s; keep URLs/labels/gating byte-identical.
- PR #21 Development section (FE-25): de-inline `console.js:39,41` into `.console-dev-*`/`student.css`;
  move the Vercel URL behind a named constant with the slug in one place (rendered href unchanged,
  `creator-console.cjs:45` assertion stays green); placement change (below readiness) is a
  Phase-5 presentation PR, not part of this hygiene item.

## Explicit non-goals

No framework adoption, no state-management rewrite, no route redesign, no engine replacement,
no schema/state-shape changes, no academic-content edits. `js/services/` and `js/utils/`
(empty `.gitkeep` placeholders) are the sanctioned homes for R-08 extractions — using them
keeps the diff inside existing conventions.
