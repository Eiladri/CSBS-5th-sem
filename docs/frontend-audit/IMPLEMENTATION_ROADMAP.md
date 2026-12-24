# Implementation roadmap — frontend consolidation (audit follow-up)

> Sequence for *future* implementation PRs after owner approval. Phase 1 (this audit) changed no
> production files. Each phase = one (or a few) independently revertible PRs; no phase depends on
> a later one; risk increases deliberately so cheap wins land first. Findings `FE-xx` and
> components `R-xx` reference `FRONTEND_AUDIT.md` / `COMPONENT_REFACTOR_PLAN.md`.
> **Baseline (finalized 2026-12-24):** `origin/main` == `9160c50…` (PR #21 merge `64ad3b7` is
> already its first parent; post-baseline production diff is empty). Visual direction must be
> approved from `DESIGN_APPROVAL.md` before any phase below starts production edits.

## Ground rules for all implementation phases

- Work on branches off `main`; PR #7 (Universal Course Engine) must be reviewed/merged or
  explicitly rebased first — it touches `render.js`/`player.js` and would conflict heavily
  (owner decision at approval time).
- No new dependencies, no framework, no bundler (per Phase-1 brief). All refactors keep the
  global-namespace + `index.html` script-order architecture.
- Every PR: existing Node suites green (`tools/courses/validate.cjs`, `tests/courses/{validate,
  curriculum,se-integrated,dbms-integrated,youtube-provider,creator-console,mp4,video-api}.cjs`,
  `tests/{account-unit,cn-drive,notes-manager}.cjs`); browser suite where noted
  (`tests/courses/course-browser.cjs`, needs Playwright+Chromium per its header).
- Rollback unit = one PR (`git revert`); no phase mixes behaviour changes with pure moves.

## Phase 0 — Browser baseline (prerequisite, docs+tests only)

**Scope:** capture the visual baseline this audit could not (no browser in sandbox), including
the exact reference screenshots named in `DESIGN_APPROVAL.md` mockup prompts — owner home with
connector dock at 1190/960/690px widths, Creator Console Overview with PR #21 Development
section, and SE/DB/CN lesson idle states. No mockup generation from text-only descriptions.
**Files:** new `docs/frontend-audit/baseline/*` (screenshots, gitignored or committed small),
extend `tests/courses/course-browser.cjs` viewport list (line 210) with 1920×1080, 1024×768,
360×800 + sidebar expanded/collapsed captures; add a measurements script emitting the
VISUAL_BASELINE table (scrollHeight, overflow, primary-action offsetTop).
**Depends on:** local machine with Playwright/Chromium (header instructions in the test file;
sandbox download was blocked by network policy — do not retry in sandbox).
**Risk:** none to production. **Gate:** baseline report merged; FE-03/04/09 severity re-confirmed
visually (esp. phone player height and drawer behaviour) before Phase 1 priorities lock.

## Phase 1 — Drawer & navigation a11y fixes (FE-04, FE-13 groundwork, FE-24-part)

**Scope:** mobile drawer closes on navigation + visible close control + toggle above drawer
(`app.js:171-172`, `brand.css:240-253`, `index.html:65`); `data-go` delegation accepts anchors;
focus returns to toggle on close. No visual redesign.
**Files:** `js/app.js`, `css/brand.css`, `index.html` (close button), `js/layout.js` (no — keep small).
**Tests:** browser suite mobile scenario + manual: navigate from drawer on 390px, Escape closes,
focus outline visible. **Rollback:** revert PR (3 files).
**Acceptance:** FE-04 criteria; no horizontal overflow at 390/360 (existing assertion).

## Phase 2 — Universal SVG covers + meta row (FE-01; spec in SVG_THUMBNAIL_SPEC.md)

**Scope:** `segmentCover()` generator (new `js/courses/cover.js`, added to `index.html` script
list before `render.js`), wire into both idle paths (legacy behind `clip.thumb` precedence,
DB path), educator/range meta row replacing `.course-keys` position, `loading=lazy`+dims on CN
poster `<img>`. Studio cover-preview strip. **Zero data changes.**
**Files:** `js/courses/cover.js` (new), `js/courses/render.js`, `js/courses/media.js` (educator
resolver export — currently inline formula, extract verbatim), `js/creator/console.js` (preview),
`index.html` (script tag), `tests/courses/cover-unit.cjs` (new, §10 of spec).
**Depends on:** Phase 0 screenshots for before/after. **Risk: medium** (idle-state only; playback
code untouched). **Rollback:** revert PR; generator file deletion is safe (no persisted output).
**Acceptance:** spec §10 test plan; SE screenshot shows segment title/duration/state, no
`k.source` string in player DOM.

## Phase 3 — Lesson workspace unification (FE-02/03/05/10/12; R-01/R-02)

Split into three PRs to bound risk:
- **3a hooks:** engines gain unified `onEnded` + titled nav labels + one `destination()`
  semantics table; end-card markup added by shell after finish (`player.js` only).
- **3b shell:** HTML5/YouTube chrome markup unified (class contract), Studio preview reuses shell.
- **3c workspace:** single `courseLesson` template (R-01) incl. PendingRow for zero-clip,
  SegmentList in-place (no `layoutPage` move), tabs with full ARIA, finish row under player,
  legacy step routes mapped to tabs. Delete `showPlayingLesson` surgery after node-preservation
  proof (autoplay next-lesson keeps playing element).
**Files:** `js/courses/render.js`, `js/courses/player.js`, `js/layout.js` (videoLayout removal),
`css/course.css`, `css/layout.css`. **Depends on:** Phase 2 (covers), Phase 0 (mobile heights).
**Tests:** full browser suite incl. autoplay-advance, resume, tab-preservation (switch tabs
mid-play → still playing, same `currentTime` ±2s), step-route bookmarks (`…/write`, `…/recall`),
zero-clip lesson render, single-segment no list. Plus manual iOS Safari checklist (VISUAL_BASELINE §6).
**Risk: high.** **Rollback:** 3c reverts independently of 3a/3b.

## Phase 4 — CSS consolidation I: shells (FE-06/07/14/15 partial)

**Scope:** merge home surfaces per PAGE_AUDIT §2–3 (single exam line; Continue first; tools
demoted); subject shell de-stacking: exam strip → one-line meta under heading, PYQ strip →
tab-badge/meta, tabs to single scrollable row (DESIGN_SYSTEM §5a). Token unification:
one `:root` (DESIGN_SYSTEM §1), focus colour, `.glass` blur reduction (Phase-0 perf measure
decides scope).
**Files:** `js/overview.js`, `js/student/pages.js`, `js/exams.js`, `js/subjects.js`,
`js/app.js` (back row), `css/{base,brand,workspace,motion,layout}.css`, `index.html` (bg SVG
media attr if kept).
**Depends on:** Phase 0 baseline. **Tests:** browser suite overflow loop + screenshots diff
review at 6 viewports. **Risk: medium-high visual** (every page chrome). **Rollback:** per-file
reverts possible if PRs are split home/shell/tokens.

## Phase 5 — IA consolidation (FE-07/08/22/23/25; R-04/R-06)

**Scope:** ProgressSummary view-model + ProgressMetaLine/ProgressTable (`<table>`); dashboards/
subject overviews use meta-line (KPI cards deleted); practice/revision/progress routes keep URLs
but present one canonical surface each (PAGE_AUDIT §12/15/16) — **no route additions/removals
without owner sign-off**; Resources tile heading fix (FE-23); Console Overview readiness rows
deep-link to Studio subject (FE-22) and PR #21 Development section moves below readiness or
collapses to a utility row (FE-25, URLs/cards unchanged, `creator-console.cjs` stays green);
Preview-as-student single entry point retained (sidebar?).
Owner naming decisions needed: Practice vs PYQ labels, "Assessments" umbrella name — component
work is naming-agnostic, labels set at merge time.
**Files:** new `js/student/progress-view.js` (or extend `plan.js`), `js/app.js`, `js/pyq.js`,
`js/courses/render.js` (metrics), `js/creator/console.js`, `js/student/pages.js`.
**Tests:** golden-value unit tests for ProgressSummary vs current calculators; account suites.
**Risk: medium** (state shapes untouched; presentation only). **Rollback:** per-PR.

## Phase 6 — Collections & components (FE-16/17/18; R-03/R-07)

**Scope:** Row/Section/Tile primitives (`.row-item` L1 dividers, kill card-in-card);
render-time Collection/Fold replacing `layoutPage` moves/pagination where feasible
(bookmark-index contract per R-07 verified first); player target sizes ≥40px hit areas;
typography scale (DESIGN_SYSTEM §2) + `.k` 11px floor; practice textarea option (owner call).
**Files:** `js/layout.js`, `js/courses/render.js`, `js/notes.js`, `js/subjects.js`,
`css/{base,course,layout,notes,subjects,student}.css`.
**Depends on:** Phase 3 (lesson templates settled), Phase 4 (tokens settled).
**Tests:** browser suite + bookmark-restore flows (`continue.js` pages/open) scripted.
**Risk: medium-high** (DOM-order-sensitive restore). **Rollback:** collections PR reverts alone;
CSS-only parts revert per file.

## Phase 7 — CSS consolidation II: generations & dead code (FE-14/15)

**Scope:** delete dead tokens/classes/js identified in audit (`.hero/.orb/...`,
`renderBrand` or wire it — owner choice, `libraryHomeCard`, connector fallback + superseded
`base.css` dock generation, PR #21 dev-section inline styles), collapse
28 duplicated selectors, breakpoint unification to §6 table (per-file PRs: motion, exams/pyq,
notes/student incl. `.console-dev-*`, layout/course, workspace/base dock), de-inline `style=` (console 25, notes 16) into classes,
`glass` surface token rollout, ambient pause condition extension (`body:has(video)`),
hover-glow restriction pending Phase-0 measurement.
**Files:** all CSS (one PR per file), `js/brand.js`, `js/connectors.js`, `js/creator/console.js`,
`js/notes.js`, `index.html`.
**Tests:** per-file: browser overflow loop (gcc), screenshots diff; full suite at phase end.
**Risk: medium** (cascade-order surprises — verify effective styles in browser per brief).
**Rollback:** per-file PRs.

## Phase 8 — Performance loading splits (FE-19/20/21; R-09)

**Scope:** lazy `data/pyq.js` on first need; Notes Manager UI lazy on `console/notes`;
CN cover `srcset`/ resized derivatives *only if* Phase-2/0 data shows need (generator SVG covers
make this moot for non-CN; CN posters keep JPEGs — a 640w derivative set is an asset PR, owner
approval since it adds files); iframe reuse investigation for YouTube segment changes
(measure blank-flash; only if 3b shell makes it safe).
**Files:** `index.html`, `js/pyq.js`, `js/notes.js`, `js/courses/render.js`, `assets/videos/covers/*` (optional).
**Depends on:** Phase 3. **Tests:** account/notes suites; browser suite request-log assertions
(`/api/video` counts unchanged). **Risk: medium** (load-order races). **Rollback:** per-split PR.

## Phase 9 — Accessibility completion (FE-11/12/13/17/18 remainder; R-08)

**Scope:** notes-viewer focus trap + return focus (generic helper from R-08);
tablist keyboard pattern if not landed in 3c; tiles→anchors completion (FE-13);
progressbar roles (in R-08 PR); `aria-current` audits for nav tabs; player toolbar labels;
contrast re-check after token work (automated: compute ratios in test from CSS vars);
reduced-motion JS guards at the two `scrollIntoView` sites.
**Files:** `js/notes.js`, `js/app.js` (`ask`), `js/layout.js` (bar), `js/courses/*`, CSS focus rules.
**Tests:** keyboard walkthrough script (browser suite additions: Tab order assertions),
axe-style checks if tooling already present (none today — manual checklist in VISUAL_BASELINE).
**Risk: low-medium.** **Rollback:** per-PR.

## Phase 10 — Assessment chrome unification (R-05; FE-08 companion)

**Scope:** shared QuestionCard/OptionRow/FeedbackLine/ResultStrip adopted engine-by-engine
(lesson MCQ → DB quiz → descriptive → mock → PYQ timed), each preserving storage keys/scoring
timing exactly. Descriptive result gets the ResultStrip treatment.
**Files:** `js/courses/render.js`, `js/pyq.js`, `css/{course,pyq,base}.css`.
**Depends on:** Phase 5 (ProgressSummary — results feed it), Phase 6 (primitives available).
**Tests:** per-engine suites (dbms-integrated, course-browser quiz/mock flows manual +
scripted), state-preservation checks (submit→reload→resume each engine).
**Risk: high.** **Rollback:** per-engine PRs are independent; never batch engines.

## Sequencing diagram

```
Phase 0 ──► Phase 1 ──► Phase 2 ──► Phase 3 ──► Phase 6 ──► Phase 10
                │           │          │            ▲
                └───────────┴────► Phase 4 ──► Phase 5 ────┘
Phases 7/8/9: slot after their dependencies (7 after 4; 8 after 3; 9 anytime after 1)
```

## Decisions needed from owner before implementation

1. PR #7 disposition (merge/rebase/abandon) — affects Phase 3 conflict surface.
2. Practice/PYQ/Assessments naming (Phase 5 labels) and whether student Settings gains
   download-my-copy (PAGE_AUDIT §19).
3. Brand: delete `js/brand.js` vs wire `renderBrand()` (Phase 7).
4. Lesson Notes surfacing: compact row linking to subject Notes tab (PAGE_AUDIT §10) — yes/no.
5. CN canonical data source comment (R-10) and whether CN 640w cover derivatives are wanted (§Phase 8).
6. Whether `/` when signed-in should land on Continue-first home (FE-07) — default assumed yes.
7. Owner dock placement (DESIGN_APPROVAL §3): sidebar-footer utility group (recommended) vs
   compact header row; and Vercel slug as named constant vs keep inline (FE-25) — either way the
   rendered URLs must not change.
