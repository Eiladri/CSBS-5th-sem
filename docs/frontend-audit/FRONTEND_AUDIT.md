# Frontend audit — CSBS-5th Sem (consolidated findings)

> **Status:** audit-only. No production application file was modified for this report.
> **Baseline:** `main` @ `9160c50fd0d59390abd09f444315d616f11985b5` — "Merge pull request #20
> (Software Engineering integrated course)". Re-verified at finalization on 2026-12-24:
> `git fetch origin main` + `git rev-parse origin/main` still return `9160c50…`, so the
> post-baseline production diff is **empty**. PR #21's merge commit
> `64ad3b7c6de5ca5624637fc964894710834e372f` is already the first parent of `9160c50`; its
> change set (`8c9e951..cf3ab3c`: `css/student.css`, `js/creator/console.js`,
> `tests/courses/creator-console.cjs`) was re-audited line-by-line for this finalization (§1.1).
> **Branch note:** this audit was produced on the session branch `arena/4f53ab78-csbs-5th-sem`.
> The requested `audit/frontend-ux-consolidation` name could not be created/used in this session —
> the working branch name is fixed by the platform. Open the implementation PRs from this branch,
> or rename at push time outside the session; nothing in the findings depends on the branch name.
> **Companion documents:** `FILE_INVENTORY.md` · `PAGE_AUDIT.md` · `DESIGN_SYSTEM.md` ·
> `COMPONENT_REFACTOR_PLAN.md` · `SVG_THUMBNAIL_SPEC.md` · `IMPLEMENTATION_ROADMAP.md` · `VISUAL_BASELINE.md` ·
> `DESIGN_APPROVAL.md` (approval package; no implementation until approved)

---

## 1. Method and evidence limits (read first)

What was actually done:

- Fetched `origin/main`, recorded the SHA above, listed all PRs (`gh pr list --state all`).
  **Only open PR is #7** ("Universal Course Engine…", opened 2026-12-23, head `a509d67…` per the PR
  object; the remote branch tip read back as `011361b…` — the owner should re-check which is current).
  All other PRs (#1–#6, #8–#21) are merged. PR #7 is **excluded from the baseline** and was not merged
  or modified, per instructions.
- Recursive inventory: `git ls-files` → **204 tracked files**, every one classified in `FILE_INVENTORY.md`.
- Read in full: `index.html`, all 14 CSS files, all of `js/**` (24 files incl. `js/courses/player.js`
  719 lines, `js/courses/render.js` 477, `js/notes.js` 1,048), `data/courses/registry.js`,
  `data/subjects/*`, `serve_course.py`. Course data was parsed with a Node `defineCourse()` stub and
  every lesson/clip/test counted programmatically (§2.3). No academic wording was changed.
- Ran the Node test suites that need no browser (§7). All pass except suites needing an uninstalled
  optional dependency or a browser binary (honest failures listed there, not hidden).
- Searched the codebase for selectors, breakpoints, `aria-*`, inline styles, dead code and duplicated
  render paths (counts quoted below are reproducible greps, dated 2026-12-24).

**What could NOT be done in this sandbox — and is therefore not claimed:**

- **No screenshots were captured.** There is no Chromium/Chrome/Firefox binary in the sandbox, and
  downloading one is blocked: Playwright's browser CDN (`cdn.playwright.dev`) is outside the allowed
  egress hosts and the install failed with `ECONNRESET` (recorded in `VISUAL_BASELINE.md`).
  The production site returns only the signed-out auth gate to an unauthenticated fetch, and no
  real student/owner credentials were available or used. Where this report gives a pixel figure it
  is either (a) computed from the CSS box model at a stated viewport and labelled **CSS-derived**,
  or (b) a static count (DOM templates, bytes, breakpoints). `VISUAL_BASELINE.md` gives the exact
  existing harness (`tests/courses/course-browser.cjs` + `tests/preview.cjs` mock accounts) and a
  manual checklist to capture the real baselines before Phase 0 of the roadmap. **No screenshot in
  this audit is fabricated, and no physical-device testing is claimed.**
- CSS cascade *winners* are only asserted where specificity + load order make the outcome unambiguous
  from the stylesheet text. Where two same-specificity rules in different media queries compete
  (notably `.workspace-banner`), the report says "verify winner in browser" instead of guessing.

Severity key (per brief §14): **P0** broken/inaccessible/critical-responsive · **P1** major usability,
redundant presentation, poor hierarchy, wasted space · **P2** inconsistency/complexity · **P3** polish.
Type key: **Confirmed** = proven by code path or computed box · **Suspected** = code path exists but
needs a browser/device to confirm impact · **Recommendation** = design judgement.

### 1.1 Finalization reconciliation — PR #21 and the connector dock (2026-12-24)

`9160c50` already contains PR #21: merge `64ad3b7` (first parent) ← feature commit `cf3ab3c`,
both branched from `8c9e951`. The incremental change set is only three files (+50/−1):

- `js/creator/console.js:39-60` — new Creator Console **Development** section (GitHub Repository +
  Vercel Deployments anchor cards) between Quick actions and Subject readiness.
- `css/student.css:51-61` — `.console-dev-*` grid/cards, `≤660px` one-column stack,
  `prefers-reduced-motion` transition block, peach `:focus-visible`.
- `tests/courses/creator-console.cjs:39-52` — asserts both URLs/labels for owner and the
  owner-only guard (re-run at finalization: **PASS**, with `account-unit.cjs` and both
  course validators).

The pre-existing owner header **connector dock** (`#tools`, `index.html:83`; `renderTools()`,
`js/connectors.js:1-5`) was also re-audited at HEAD because it shares the owner-chrome surface:
owner-only via `account.isOwner` = `role==='owner' && !kept` (`js/account.js:273`), so it is
hidden for students *and* during owner student-preview (`preview()` re-calls `renderTools()`,
`js/account.js:235`); `clear()` empties it on sign-out (`js/account.js:62`). Its effective
styles are the `#tools`-scoped generation in `css/workspace.css:3-19`, not the superseded
`css/base.css:761-769` generation (FE-14/FE-15). No post-`9160c50` production change exists to
revert or overwrite; all citations below remain against `9160c50` == current `origin/main`.

---

## 2. Baseline architecture (what exists today)

### 2.1 Entry and loading (`index.html`, 137 lines)

- 14 stylesheets loaded in `<head>` in this order (lines 21–34): `base, brand, subjects,
  learning-path, study-library, course, layout, workspace, motion, exams, pyq, account, student, notes`.
  Order matters: `layout.css` uses `#main .glass` (ID specificity) to override `base.css` everywhere
  inside `#main`; `motion.css` (9th) redefines `workspace.css` (8th) banner/exam rules;
  `exams.css` (10th) then re-redefines some of the same selectors. See FE-14.
- **44 `<script src>` tags** (lines 87–135), none `defer`/`async`, all parser-blocking at end of body:
  15 data files first (`data/schedule.js`, `data/dsa.js`, all `data/subjects/*`, study-library
  registry, all 7 `data/courses/*`), then the engines, then `data/pyq.js` (184 KB) **near the end**,
  then the Supabase CDN build, `js/account-config.js`, `js/account.js`, `js/connectors.js`, `js/start.js`.
  Total local CSS+JS+data referenced by the page: **979,822 bytes uncompressed** (measured per file;
  `data/pyq.js` 184,341 B alone), parsed by *every* visitor including a signed-out one staring at the
  auth gate (`index.html:56-63`). There is no code-splitting, tree-shaking or lazy route loading —
  the SPA is one global namespace of `const`/`function` declarations (FE-19).
- CSP is strict and relevant to proposals: `default-src 'self'`, YouTube + jsDelivr scripts allowed,
  `img-src 'self' data: https://*.googleusercontent.com`, `frame-src` YouTube/Supabase/`blob:` (`index.html:5`).
  The proposed inline-SVG covers need no CSP change (see `SVG_THUMBNAIL_SPEC.md` §7).
- Layout shell: fixed ambient SVG background (`index.html:38-55`), auth gate section, `<aside id="app-sidebar">`
  (brand mark + injected `#nav` + footer), `.wrap` with header (mobile toggle `index.html:81`, clock, `#tools`),
  `#account-bar` (sync status + My profile + Sign out, `index.html:85`), preview bar, `<main id="main">`,
  one native `<dialog id="dlg">`, `#toast`. All pages are rendered by replacing `main.innerHTML`
  (`js/app.js:80`) and then **post-processed in the DOM** by `layoutPage()` (`js/layout.js:53`) — there is
  no component tree; templates are string concatenation, layout is partly decided after the fact.

### 2.2 Routing and roles (`js/app.js`)

- Hash routes (`route.split('/')`): `home, exams, dsa, subjects[/:code[/:focus]], library[/:code],
  labs, bank[/:code[/:mode]], revision, progress, resources, settings, console[/:tab]`.
- Owner nav has 12 items (lines 20), student nav 6 (`js/app.js:21`), plus student-reachable linked
  routes `exams`/`labs` (`STUDENT_LINKED`, line 23). `render()` (line 63) rebuilds nav + page from
  scratch on nearly every state change and calls `closeCourseClip()` first (line 67) — so **any full
  `render()` stops video**, with two deliberate in-place exceptions: lesson Learn/Practise/Recall step
  switches (`showLessonStep`, `js/courses/render.js:465+`) and the DB lesson tabs. Checkbox handlers
  elsewhere call `render()` and then restore focus by query (lines 122–126) — a tell-tale sign of the
  remount cost (FE-16).
- State lives in one global `st` object synced to Supabase (`js/account.js`, 274 lines); course
  progress in `st.subjects[c].courseV2` with six maps (`lessons, tests, revision, bank, mocks, playback`,
  `js/courses/registry.js` `COURSE_RECORDS`). Draft courses are localhost-owner-only in-memory maps.

### 2.3 Course data census (parsed, not eyeballed)

`data/courses/registry.js` marks **all 7 subjects `published`** — including ML/BS/ERP/CO, whose
"courses" contain lessons and topics but **zero clips, zero tests, zero mocks**. That single fact
drives several findings (every ML/BS/ERP/CO lesson renders the full lesson-player shell).

| Subject | Units | Lessons | Clips | 1-clip lessons | 0-clip lessons | Clips w/ `thumb` | Clips w/ `title` | Questions (`lessonId`) | Tests | Mocks |
|---|---|---|---|---|---|---|---|---|---|---|
| SE (`data/courses/SE.js:10`) | 7 | 34 | 42 | 27 | 0 | 0 | 42 | 0 (0) | 0 | 0 |
| DB (`data/courses/DB.js`) | 6 | 28 | 38 | 21 | 0 | 0 | 38 | 98 (98) | 6 | 3 |
| CN (`data/courses/CN.js`) | 5 | 21 | 34 | 7 | 2 | 34 | 0 | 43 (0) | 5 | 3 |
| ML | 7 | 30 | 0 | 0 | 30 | 0 | 0 | 0 | 0 | 0 |
| BS | 7 | 21 | 0 | 0 | 21 | 0 | 0 | 0 | 0 | 0 |
| ERP | 10 | 37 | 0 | 0 | 37 | 0 | 0 | 0 | 0 | 0 |
| CO | 5 | 20 | 0 | 0 | 20 | 0 | 0 | 0 | 0 | 0 |
| **Total** | **46** | **191** | **114** | **55** | **110** | **34 (CN only)** | **80** | — | 11 | 6 |

- Clip field census (114 clips): `id`+`start`+`end` on all; `asset` 80 (CN uses course-level `k.video`);
  `title` 80 (SE+DB); `thumb` 34 (CN only); `fullVideo:true` 11 (SE). **80 of 114 playable segments
  have no cover image at all** — the exact gap the SVG system in `SVG_THUMBNAIL_SPEC.md` fills.
- Segment IDs are stable and content-addressed by lesson (`se-l01-0`, `db-l01-1`, `cn-l08-2`…),
  which is what saved playback (`clipPosition`, `js/courses/registry.js:113`) keys on. Any cover
  system must key on `clip.id`, never on array index (index-based resume is already guarded by
  `withClip()` in `js/continue.js:170`).
- Educator attribution exists in data but is **not surfaced per segment anywhere today**:
  `clip.asset → k.media[asset].source → k.sources[].educator → k.educators[].name`
  (SE has 16 educators, DB 11, CN 1; `js/courses/media.js:32,101` already resolves exactly this chain
  for playback). The SVG spec's "compact secondary metadata" uses this existing chain — no new data.
- PYQ bank: `data/pyq.js` holds 313 questions (BS 39, CN 86, DB 65, ERP 66, SE 57; **ML and CO have
  no PYQ_DATA entry at all**, so `pyqRows()` returns `[]` for them, `js/pyq.js:3`).
- Study Library registry: 7 subjects, 20 material records; all 8 referenced PDF paths exist on disk
  (existence-checked); the CN PDFs total ~33 MB in-repo and are served as static files
  (`.vercelignore` does not exclude `assets/`), opened in a new tab — presentation is fine, size is a
  hosting note, not a frontend defect (FE-22).

### 2.4 The two lesson-player render paths (the root of FE-01)

`courseLesson()` (`js/courses/render.js:156`) branches on one data property:

```js
const useFourTabs=(k.questions||[]).some(q=>q.lessonId);   // render.js:160
```

- **DBMS only** (98 questions carry `lessonId`) → four-tab path (actually 3 tabs: Overview / Practice
  / PYQs, `render.js:177-186`). Its idle player is built inline at `render.js:172-174` (`playerBlock`).
- **SE, CN, ML, BS, ERP, CO** → legacy Learn/Practise/Recall steps path, whose player is
  `courseSegments()` (`render.js:72-101`).

The two paths were clearly evolved separately: different idle markup, different segment-list markup,
different tab/step semantics, different handling of `thumb` (see FE-01/FE-02). The name
`useFourTabs` is itself stale (it renders three tabs). Unifying these two paths behind one lesson
workspace component is the single highest-leverage refactor in `COMPONENT_REFACTOR_PLAN.md` (R-01).

---

## 3. Findings register

| ID | Pri | Type | Finding | Primary files |
|---|---|---|---|---|
| FE-01 | P1 | Confirmed defect | Idle player shows whole-course `k.source` string as its main content (SE path); DB path shows neither segment title nor thumbnail; CN thumb path shows no title/duration/state at all | `js/courses/render.js:79,82,172-174` |
| FE-02 | P1 | Confirmed defect | 55 single-segment lessons render a one-row "segment list" with a **second Play button** duplicating the player's primary action | `render.js:83-100`, `163-171` |
| FE-03 | P1 | Confirmed defect | 110 zero-clip lessons render a full 16:9 "LESSON PLAYER" deck whose only content is "Video resource pending" | `render.js:175,196`; `css/course.css:78` |
| FE-04 | **P0** | Confirmed defect | Mobile off-canvas sidebar **never closes on navigation** and has no close button; toggle is behind the drawer (z-900) — after tapping a nav item the drawer covers the new page | `js/app.js:171-172`; `index.html:65-79,81`; `css/brand.css:240-253` |
| FE-05 | P1 | Confirmed | `layoutPage()` physically **moves the DB segment list out of its tab panel** into a side-by-side grid, so segments stay visible/inert on Practice & PYQs tabs | `js/layout.js:33-40,102-105` |
| FE-06 | P1 | Confirmed | Subject shell stacks **5 chrome groups before content**: back row (×2 buttons) + heading + exam strip + 7–8 tabs + PYQ glass strip, then the page's own "Up next" glass card | `js/app.js:80`; `js/subjects.js:127-137`; `js/exams.js:46-52`; `js/pyq.js:23-36` |
| FE-07 | P1 | Confirmed | Home pages duplicate exam info (banner countdown **and** strip), subjects (nav + tiles) and tools (owner tools also in sidebar); primary Continue action is not first on student home | `js/overview.js:34-56`; `js/student/pages.js:11-45`; `js/exams.js:28-45` |
| FE-08 | P1 | Confirmed | Four different "practice/bank" surfaces with overlapping names and routes; three different "revision" surfaces; progress counted/shown in at least four places | `js/app.js:44-61`; `js/pyq.js:10-15,52`; `js/student/pages.js:47-80`; `js/courses/render.js:84-…` |
| FE-09 | P1 | Confirmed | Player box is forced tall on phones (`height:clamp(355px,84vw,490px)` ≤740px) — at 390px wide the idle/playing box is ~355px tall for a ~330px-wide 16:9 area (≈197px natural) | `css/course.css:46,78,91-97` |
| FE-10 | P1 | Confirmed | No clear **after-playback** state: replay is only a changed toggle label / status text; "next" is three cryptic chevron groups (Segment/Lesson/Chapter) whose logic differs between the HTML5 and YouTube engines | `js/courses/player.js:230-256,545-565,577-586` |
| FE-11 | P1 | Confirmed | Notes PDF viewer is a custom `role=dialog` overlay with **no focus trap, no initial focus, no focus return**; background page remains tabbable | `js/notes.js:414-482` |
| FE-12 | P2 | Confirmed | Lesson tabs claim `tablist` semantics but have no `aria-controls`/`tabindex`/arrow-key pattern; panels lack `aria-labelledby` | `js/courses/render.js:178-185,378-386` |
| FE-13 | P2 | Confirmed | Tiles that are `<button>`s contain `<div>`/`<h3>`/progress bars (invalid, AT-hostile); navigation is buttons, not links (no open-in-new-tab, no URL preview) | `js/subjects.js:62`; `js/overview.js:52-54`; `js/app.js:121` |
| FE-14 | P2 | Confirmed | CSS is **three generations stacked**: `base.css` alone redefines `body`, `:root`, `.em`, `.cta`, `.hero`, `nav[aria-current]` mid-file; 28 selectors appear in >1 file; `.workspace-banner` in 10 rules across 3 files; connector dock has two generations (`base.css:761-769` superseded by `#tools`-scoped `workspace.css:3-19`); **20+ distinct breakpoint widths** (1050/1090/1130/1180/1190, 860/880/900/960, 660/690…) | `index.html:21-34`; `css/base.css:1-13,500-770`; `css/workspace.css:3-19`; census in §5 |
| FE-15 | P2 | Confirmed | Dead CSS with no markup anywhere: `.hero/.orb/.exam-dates/.daily-layout/.quick-access/.schedule-cards/.subject-home-link/.course-home/.library-availability/.course-online` (+ superseded first copies in `base.css`); dead JS: `renderBrand()`/`CSBS_BRAND` never called, `libraryHomeCard()` never called, connector `fallback` === `logo` on all 5 entries (fallback can never fall back); PR #21 dev section adds inline `style=` at `console.js:39,41` | greps in §5; `js/brand.js:19-36`; `js/study-library.js:17`; `js/connectors.js:1-4` |
| FE-16 | P2 | Confirmed | Full-page `innerHTML` remount + post-hoc DOM surgery (`pageCards/foldItems/groupCards`, `showPlayingLesson`) on almost every interaction: focus/scroll/player must be rescued by hacks; content is hidden by JS pagination after first paint (layout shift, find-in-page misses hidden cards) | `js/app.js:63-105,122-126`; `js/layout.js:3-107`; `js/courses/render.js:106-122` |
| FE-17 | P2 | Confirmed | 10px monospace uppercase `.k` labels carry essential context ("Segment 1 of 3", chapter, dates) at the smallest size in the system; 48× `font-size:12px`, 33× `13px`, 6× `9px`, 3× `8px` across CSS — no type scale | `css/base.css:60-65`; census §5 |
| FE-18 | P2 | Confirmed | Touch targets below platform guidance in the player: toolbar `min-height:36px` (30px ≤500px), clip-nav chevrons **26px** in the container query; generic buttons ≈34px tall | `css/course.css:70-72,84,140-158` |
| FE-19 | P2 | Confirmed | 44 blocking scripts / ~980 KB local payload for every visitor; PYQ data (184 KB), all 7 course files (166 KB DB alone) and the 46 KB Notes Manager ship to students who may never open them; owner-only connector logos add five 128×128 PNGs (84,112 B total) rendered at 21px | `index.html:87-135`; `js/connectors.js:1`; `css/workspace.css:6-7` |
| FE-20 | P2 | Confirmed | CN covers are 1280×720/≈137 KB JPEGs loaded at full size for a ≤228px list preview, with no `loading="lazy"`, no `srcset`, no width/height attrs; but see the saving grace in §6 | `assets/videos/covers/*`; `js/courses/render.js:89`; `css/course.css:58,97` |
| FE-21 | P2 | Suspected | YouTube engine creates/destroys a fresh iframe **per segment** (WebKit-safety code already blanks `src` before destroy — the known iPhone instability workaround); HTML5 engine reuses one `<video>` and is the healthier pattern | `js/courses/player.js:477-490,630-650`; comments `421-455` |
| FE-22 | P3 | Recommendation | Owner-console duplication: Overview "Subject readiness" ≈ Diagnostics "Curriculum & provider status" row-for-row; every readiness row's Edit button goes to the same Studio route (subject context lost); Preview-as-student appears 3×; PR #21 Development section (`console.js:39-60`) sits between Quick actions and readiness, pushing the actionable list down | `js/creator/console.js:17-84` |
| FE-23 | P3 | Confirmed | `k.source` also leaks as a **tile heading** on the Resources page for every published subject | `js/app.js:59` |
| FE-24 | P3 | Suspected | Persisted "sidebar collapsed" (desktop) also hides brand text/footer inside the mobile drawer; `jumpPath()` smooth-scrolls unguarded by `prefers-reduced-motion` | `css/brand.css:200-235,240-270`; `js/learning-path.js:24` |
| FE-25 | P3 | Confirmed | PR #21 Development cards are well-built anchors (real `<a>`, `rel="noopener noreferrer"`, peach `:focus-visible`, ≤660px stack, owner guard + test), but the section is placed mid-overview before Subject readiness, uses inline styles (`console.js:39,41`), duplicates GitHub/Vercel SVG paths inline instead of the icon registry, and hardcodes the Vercel team slug `design-your-life1` (`console.js:51`) | `js/creator/console.js:39-60`; `css/student.css:51-61`; `tests/courses/creator-console.cjs:39-52` |
| FE-26 | P3 | Confirmed (test gap) | Connector-dock visibility has no Node-level regression test: `account-unit.cjs` fakes `renderTools`, and the real assertion (`#tools *` count 0 for students) lives in browser-only `account-smoke.cjs:31`, not runnable in this sandbox. PR #21 dev shortcuts *do* have a Node test (`creator-console.cjs:39-52`) | `js/connectors.js:1-5`; `tests/account-unit.cjs:26`; `tests/account-smoke.cjs:31` |

Positive facts worth preserving (verified, not assumed): text contrast of `--mu #8c98a9` on the page
background computes to ≈6.8:1 (≈6.2:1 on glass) and all seven subject colours exceed 9:1 on `--bg` —
**contrast is not a finding**; `esc()` is applied consistently to user/course strings in templates;
HTML5 playback reuses one media element and saves position by segment ID; `prefers-reduced-motion`
blocks exist (though duplicated); the preview harness (`tests/preview.cjs`) already provides mock
owner/student accounts for screenshot automation once a browser is available.

---

## 4. Detailed findings (P0/P1 — full record)

### FE-01 — Idle player communicates the wrong thing, differently in each of the three paths · P1 · Confirmed defect

- **Affected pages:** every lesson page (`subjects/:code/:lessonId`) before playback. SE/CN/legacy
  subjects via `courseSegments()`; DBMS via the four-tab path; CN additionally when a `thumb` exists.
- **Source:** `js/courses/render.js:72-82` (legacy), `js/courses/render.js:160-175` (DB four-tab),
  `SE` data at `data/courses/SE.js:10` (`"source": "KnowledgeGATE (primary lecture), True Engineer &
  verified topic supplements · guided course"`), `css/course.css:47-57,91-97`.
- **Current behaviour (trace):**
  1. *Legacy, no thumb (SE — all 42 segments; also ML/BS/ERP/CO lessons have no clips to reach here):*
     `idleMeta` (line 79) renders `Segment n of N` · **`<strong>Start/Resume learning</strong>`** ·
     `` `${k.source} · ${duration} (${range})` ``. `k.source` is the **course-level** resource string,
     so the idle cover's largest readable line is a catalogue blurb that is identical on all 34 SE
     lessons. The segment's own title (`clip.title`, present on 100% of SE clips) is never shown.
  2. *Legacy, with thumb (CN — all 34 clips):* line 82 renders only `<img alt="<lesson title>">` + the
     Play/Resume pill (`course.css:94`, absolute bottom-left). No segment title, no duration, no
     start/resume state text (the pill says "Play segment 1"/"Resume · 03:20" — the one path that does
     convey state), and the alt text names the *lesson*, not the segment.
  3. *DB four-tab:* `playerBlock` (lines 172–174) ignores `clip.thumb` entirely (moot today — DB has
     none — but the path would silently drop approved artwork if added), shows `Start learning` +
     `duration (range)`, and again **no segment title** although all 38 DB clips have titles.
  All three paths also print `CSBS · LESSON PLAYER` as a deck kicker (`render.js:80,174` and the
  pending variant at 175/196) — chrome text occupying the first line of the most valuable screen area.
- **Evidence:** the screenshot in the brief (SE lesson, the quoted `k.source` string visible in the
  idle player) matches line 79 exactly; SE takes the legacy path because
  `(k.questions||[]).some(q=>q.lessonId)` is false for SE (0 questions with `lessonId`, §2.3).
- **UX impact:** a first-time student landing on a lesson cannot tell *what this segment teaches*, how
  long it is, or whether pressing play starts fresh or resumes — the three questions an idle cover
  exists to answer. The course blurb also reads as an error (it looks like a debug string left in).
- **Recommended change:** one shared idle-cover renderer for both paths: segment title (primary),
  duration, `Start`/`Resume · at mm:ss`/`Replay` state, subject-coloured SVG cover when no approved
  `thumb` exists (§5 of `SVG_THUMBNAIL_SPEC.md`), educator + source range as one compact secondary
  line **below** the deck. Delete `k.source` from player markup (it remains legitimate course metadata
  on the subject overview). Full spec: `SVG_THUMBNAIL_SPEC.md`.
- **Regression risk:** medium — `showPlayingLesson()` (`render.js:106-122`) does DOM surgery keyed on
  `.course-clips`/`.course-video-section` structure; the cover change must keep `#course-player`,
  `[data-course-clip]` and `.course-cover` hooks, and the CN `thumb` branch + its error fallback
  (`render.js:349-356`) must be preserved verbatim in behaviour.
- **Acceptance:** on SE, DB and CN lessons (fresh, resumed and completed states) the idle cover shows
  segment title + duration + correct verb; the string from `data/courses/SE.js:10` appears nowhere in
  `#course-player`; CN lessons still show their approved JPEG covers; keyboard-only activation works;
  `tests/courses/course-browser.cjs` passes.

### FE-02 — Single-segment lessons duplicate the Play action · P1 · Confirmed

- **Affected pages:** 55 lessons (27 SE, 21 DB, 7 CN) — the *majority* of playable lessons.
- **Source:** legacy list always rendered (`render.js:83-100`); DB list always rendered inside the
  Overview tab (`render.js:163-171,180`); `layoutPage` then groups deck+list side-by-side
  (`js/layout.js:102-105`, `css/layout.css:81`) so on desktop the single segment gets a whole
  ~208px column whose only contents are its title, a progress bar and a second button
  (`Play segment`/`Resume · …`, `clipButton` at `render.js:71`) doing exactly what the cover's
  primary button does — same `data-course-clip` index, same handler (`render.js:410-415`).
- **UX impact:** two competing primary actions for one video; the list column also steals ~19% of
  the content width from the player on single-segment lessons and adds a full card row of vertical
  space on mobile (`css/layout.css:96-99` stacks it below).
- **Recommended:** adaptive workspace (§6 of the brief): list column only when `clips.length > 1`;
  single-segment lessons get a full-width player and one primary action, with state/duration in the
  cover meta instead. `highlightSegment()` (`render.js:101-107`) already tolerates a missing list
  (it iterates `.course-clips button`, which would simply be empty) — verify, don't assume.
- **Regression risk:** low-medium (continue-study bookmark clicks `.course-clips button[item.clip]`,
  `js/continue.js:211-215` — the resume shortcut must fall back to the cover button for 1-clip lessons).
- **Acceptance:** a 1-clip lesson's DOM contains exactly one `[data-course-clip]` control;
  Continue-learning resume still starts the right segment; multi-clip lessons unchanged.

### FE-03 — Zero-clip lessons render a fake player · P1 · Confirmed

- **Source:** `render.js:175` (DB path — unreachable for clips today since DB lessons all have clips,
  but live code) and `render.js:196` (legacy — live for all 110 zero-clip lessons: ML 30, BS 21,
  ERP 37, CO 20, CN 2). Both emit `<div class="course-deck">…LESSON PLAYER…<div class="course-player">
  <div class="course-cover"><h3>title</h3><p>Video resource pending…</p>`.
- **Cost (CSS-derived):** `.course-player` is `aspect-ratio:16/9` (`course.css:13,46`) but at ≤740px the
  deck height is forced to `clamp(355px,84vw,490px)` (`course.css:78`) — on a 390×844 phone the
  "player" is a **355px-tall** empty box (≈490px on a 580px-wide phone) below the lesson header,
  before the student reaches the actual lesson content (topics/objectives render *below* it in the
  legacy path, `render.js:196-199`). On desktop the same box is a 16:9 rectangle the width of the
  content column for a two-line message.
- **Recommended:** compact pending state (single row: icon, "Video not added yet", links to the
  lesson's notes/practice tabs) with **no** `.course-deck`/`.course-player` element at all — which
  also removes a `#course-player` node that several selectors (`player.js:15`, `continue.js:213`)
  currently have to tolerate. Keep the lesson title as the section heading, not inside a player.
- **Regression risk:** low (no playback can start from a zero-clip lesson today; `mountCourse` clip
  wiring is guarded by existence of `[data-course-clip]`).
- **Acceptance:** ML/BS/ERP/CO/CN-2 lessons contain no `.course-deck`; the pending row offers the
  lesson's available notes/practice; page height drops by roughly the player height at every viewport.

### FE-04 — Mobile sidebar cannot be closed after navigation · P0 · Confirmed

- **Source:** drawer styles `css/brand.css:240-270` (`position:fixed; z-index:900;
  transform:translateX(-104%)` → `body.sidebar-mobile-open` shows it); toggle handler
  `js/app.js:171`; Escape-only close `js/app.js:172`; sidebar markup `index.html:65-79` (brand,
  `#nav`, footer — **no close button**); the CSS hides the desktop collapse toggle at ≤900px
  (`brand.css:245`); the mobile toggle button lives in the header (`index.html:81`), i.e. *under*
  the z-900 drawer.
- **Current behaviour:** tap ☰ → drawer opens → tap any nav item → `go()` navigates and re-renders
  the page **but nothing removes `sidebar-mobile-open`** (searched: the class is only ever toggled by
  the ☰ handler and removed by Escape). On a touch device there is no Escape key, and the ☰ that
  could toggle it is covered by the drawer itself. The new page is fully obscured by a 272px drawer
  with no dismiss affordance. (Desktop collapsed-state interaction in FE-24 is secondary.)
- **UX impact:** the primary navigation path on phones strands the user; every student's first
  mobile navigation hits this. This is the audit's only P0.
- **Recommended:** close the drawer inside `go()`/`render()` whenever a route change occurs from a
  nav interaction (and reset `aria-expanded`), *and* add a visible close (×) button inside the
  drawer header for the open state; trap nothing — drawer is non-modal nav, but moving focus to
  `<main>` heading on navigate is the correct companion change. Keep Escape handling.
- **Regression risk:** low — one class removal + one button; must not break desktop collapsed state
  (`body.sidebar-collapsed` is a different class, `js/app.js:163-170`).
- **Acceptance:** at 390×844 (real device or the preview harness): open drawer → tap "Subjects" →
  drawer closed, `aria-expanded=false`, focus on main content, page visible without scrolling.

### FE-05 — Segment list escapes its tab panel · P1 · Confirmed (code-path)

- **Source:** DB lesson renders the segment list *inside* `<div data-ltab-panel="overview">`
  (`render.js:180`), then `layoutPage()` (`js/layout.js:102-105`) calls
  `groupCards([deck, clips], 'video-layout')`, and `groupCards` (lines 33–40) **moves** both nodes
  into a new grid div inserted before the deck. Moving a node removes it from the tab panel:
  switching to Practice/PYQs hides the panel (`render.js:390-394` toggles `hidden` on panels) but
  the segment list — now a sibling grid item beside the player — stays visible on every tab.
- **Verified by:** reading `groupCards` (`append` reparents) — no browser needed to prove the node
  leaves the panel. Visual severity (how confusing it looks) is for the Phase-0 screenshots.
- **Recommended:** the adaptive lesson workspace (`COMPONENT_REFACTOR_PLAN.md` R-01) renders the
  playlist as a sibling of the player *by construction* in the template, owned by the Learn view,
  and `layoutPage()` stops moving player nodes. Interim fix if needed before R-01: in the four-tab
  path, render the segment list outside the tab panels (as a `<details>` "Segments" disclosure on
  narrow widths / side column on wide) — but the interim fix must not entrench the move.
- **Acceptance:** on a DB lesson, Practice and PYQs tabs show no segment list; Overview shows it
  beside/below the player per width; switching tabs never unmounts `#course-player`.

### FE-06 — Subject shell chrome stacks five groups before content · P1 · Confirmed

- **Source:** `js/app.js:80` prepends `.subject-back` (← Back + All subjects) on every subject page;
  `subjectShell()` (`js/subjects.js:127-137`) adds `.subject-heading` (code kicker, H2, credits,
  optional target/action), `subjectExam()` strip (`js/exams.js:46-52`: date · time · paper · countdown
  text · up to two hint buttons), `.subject-tabs` (7 tabs, 8 when Notes published,
  `js/subjects.js:111-117`), and `pyqStrip()` (`js/pyq.js:23-36`, a `.glass` bar with
  "PYQs · n/N confident" + up to two buttons) — five stacked rows, **two of them glass cards**
  (exam hint buttons are inside the strip; pyqStrip is a full glass section), before
  `pages[active]()` emits its own first card (subject overview then adds `subjectNext` "Up next"
  glass + metrics cards, `js/subjects.js:72` / `js/courses/render.js:27-31`).
- **Mobile cost:** at ≤720px `.subject-tabs` becomes a 3-column grid (`css/subjects.css:26`) — 8 tabs
  = 3 rows of pills ≈ 120px of vertical space, above a PYQ strip, above content. The tabs are the
  subject's actual section navigation and should be *one* horizontally scrollable row (the console
  tabs already do this correctly, `css/course.css:104`).
- **Recommended:** fold `subjectExam` into the heading row as compact meta text (date + countdown,
  hint actions become the heading's secondary actions only when ≤2 days out, when they matter);
  demote `pyqStrip` from a glass card to an inline meta line inside the tabs row (or a single
  "PYQs · n/N →" text button); keep exactly one back affordance (the sidebar/All-subjects pill,
  not "← Back" + "All subjects" both). Details in `PAGE_AUDIT.md` §Subject shell.
- **Regression risk:** medium — `refreshExams()` rewrites `[data-paper]`/`[data-exams]` nodes
  (`js/exams.js:90-112`) and `pyqStrip` reads `route.split('/')[2]`; selectors must be preserved or
  updated together.
- **Acceptance:** subject overview's first content card (Up next / Continue) is visible at 768px
  height without scrolling on a 1366×768 laptop viewport; tabs occupy one row at 390px.

### FE-07 — Home pages repeat themselves · P1 · Confirmed

- **Owner home** (`renderOverview`, `js/overview.js:34-56`): workspace banner already contains the
  next-exam countdown (`examBanner`, `js/exams.js:28-33`); directly below, `examStrip()` (lines 43,
  `exams.js:35-45`) repeats all six exam dates as cards. `workspace-tools` (lines 35, 46) repeats
  three sidebar items (Library/Practice/Practicals). `My subjects` tiles (lines 48–55) repeat the
  Subjects directory. Continue card is third, not first.
- **Student home** (`renderStudentHome`, `js/student/pages.js:11-45`): greeting banner *with exam
  banner inside it*, then Continue/Start + stat tiles + plan card, **then** the exam strip again
  (line 39), then subjects. A new student's first screen therefore spends its top on a 58–104px
  avatar (`.workspace-banner .face`, `css/workspace.css:26` / `motion.css:62-64` mobile 54px) and a
  94–124px countdown ring (`css/motion.css:36`) before the "Start with this" card.
- **Recommended:** one exam surface per home (keep the strip; compress the banner to identity +
  single-line "Next exam: DBMS · Mon 13 Jan · 25 days" meta); tools row becomes icon-shortcuts only
  if the sidebar is hidden (mobile), else drop; Continue/Start becomes the first block.
- **Acceptance:** owner and student homes each contain exactly one exam-date surface in the DOM;
  Continue/Start card top is within the first viewport height at 390×844 and 1366×768.

### FE-08 — Practice / revision / progress are each three+ different pages · P1 · Confirmed (IA)

- Practice surfaces: global **bank** route splits into PYQ bank (`bank/:code`, `js/pyq.js:52`) and
  General Practice (schedule tasks, `js/app.js:58`); subject tab **Practice** (`subjects/:c/bank` →
  topic checklist or course question bank, `js/subjects.js:73` / `js/courses/render.js` `courseBank`);
  lesson-level Practice (DB MCQ tab or legacy written-practice step). Four surfaces, two names
  ("Practice bank" vs "Practice & tests" in the student nav vs "Practice" tab), overlapping content.
- Revision surfaces: global Revision queue (`js/student/pages.js:47`, 1/3/7-day plan engine in
  `js/student/plan.js:48-66`), subject Revision tab (course schedule `courseRevision()` or legacy
  checkboxes), PYQ Revision mode + `bank/:c/revision` (`js/pyq.js:65-77`). Three state stores
  (`courseState.revision`, `subjectData().revision`, PYQ `rating`) for one learner concept.
- Progress surfaces: global My progress table (`js/student/pages.js:65`), subject Progress tab
  (`courseRecords()` re-renders `courseMetrics()` — the same cards as the subject overview),
  per-subject metric tiles in the directory, and Continue-card details. `courseMetrics` is emitted
  by both `courseOverview()` and `courseRecords()` (`render.js:27-31,65`).
- **Recommended:** do not merge data or delete routes in the redesign; consolidate *presentation*:
  one labelled "Practice" destination per context with the others one tap away
  (`COMPONENT_REFACTOR_PLAN.md` R-06), revision presented as one queue with subject filter
  (the global page already is this — make subject/PYQ revision deep-links into it), and a single
  ProgressSummary view-model rendered once per page (R-04). Renaming is a content decision for the
  owner — flagged, not unilaterally proposed as text changes.
- **Acceptance:** every route still resolves; each surface's primary heading names its scope
  ("PYQ bank — CN", "Practice — schedule tasks"); no page repeats the same metric card twice.

### FE-09 — Phone player height is forced, not proportional · P1 · Confirmed (CSS-derived)

- `css/course.css:13` sets `.course-player{aspect-ratio:16/9;max-height:520px}`;
  line 46 overrides inside `.course-deck` to `aspect-ratio:16/9;max-height:none`;
  line 78 at ≤740px sets `.course-deck .course-player{height:clamp(355px,84vw,490px)}` — with an
  explicit `height`, the aspect ratio is effectively overridden (height wins in the width×height
  resolution when both are specified; width comes from the container).
- **CSS-derived measurement at 390×844:** content width ≈ 390 − page padding (`.wrap` clamp 14px,
  `base.css:190`) − section glass padding (12px mobile, `layout.css:108`) ×2 ≈ 338px. Natural 16:9
  height ≈ 190px. Forced height = clamp(355px, 84vw=328px, 490px) = **355px** — 165px (87%) taller
  than natural, an empty band of ~46% of the box, *before* the segment list, tabs and lesson
  content below. At 360px wide: same 355px floor. At 768px (0.84×768=645→490px cap): box is
  490px tall for a ~700px-wide 16:9 area (≈394px natural) — still ~100px of dead space.
- During playback the HTML5 `<video>` is `object-fit:contain` inside `.course-local{aspect-ratio:16/9}`
  (`course.css:53-54`) — proportions are preserved (good, brief §6), but the *container* being taller
  than 16:9 reintroduces letterboxing around the 16:9 video. YouTube path hardcodes
  `aspect-ratio:16/9` inline (`player.js:488`) inside the same fixed-height parent — same mismatch.
- The ≤740px rule exists (from the iPhone-stability work) presumably to give controls room; the fix
  is to size controls for the box, not enlarge the box: `height:auto` from aspect-ratio at all
  widths, toolbar wraps to two rows inside `course.css:79-87` rules already present.
- **Regression risk:** medium — this interacts with the Safari fixes (PR #19); change behind the
  Phase-0 screenshots and test iOS Safari specifically (checklist in `VISUAL_BASELINE.md`).
- **Acceptance:** at 390 and 360 CSS px wide, `.course-player` computed height ≈ width×9/16 (±4px)
  for idle, HTML5 and YouTube states; no control overflows the box at 360px.

### FE-10 — "What next?" after a segment ends is undiscoverable · P1 · Confirmed

- HTML5 engine: on finish, toggle becomes "Replay" (`player.js:213-218`), a checkpoint banner may
  flash (`showCheckpoint`), and navigation is three chevron groups labelled only
  `Segment n/N · Lesson n/N · Ch n/N` (`player.js:88-96`, CSS `course.css:134-158` — labels shrink to
  10px and chevrons to 26px under 515px container width). A beginner cannot guess that "Lesson 4/34 ›"
  is "next lesson".
- YouTube engine: separate implementation with its own nav (`player.js:545-575`), auto-advances to
  the next segment on boundary (`577-586`), status text "Segment complete." + toggle "Replay".
  The two engines' *destination logic also differs*: HTML5 `destination()` skips reading-only
  lessons and only targets chapters containing clips (`player.js:230-256`); YouTube `navTarget()`
  lands on clipIndex 0 of the next lesson even if it has no clips (→ pending cover). Consistency
  risk flagged as **Suspected** (needs the mock-harness browser run to confirm the dead-end).
- **Recommended:** post-playback end-card *inside the player box* (not a transient banner):
  segment title, ✓ Completed, buttons **Replay · Next segment** (if any) **· Next lesson**,
  replacing the chevron groups during the ended state only; keep chevrons as the compact during-play
  navigation but label them with titles via existing `title` attributes (already set for HTML5,
  `player.js:249`). Unify `destination`/`navTarget` semantics in the refactor (R-02) — preserve
  each engine's boundary/autoplay behaviour exactly.
- **Acceptance:** ending any segment (both engines, mock harness) shows labelled Replay/Next
  actions; Next Lesson never lands on a zero-clip dead-end (skips or explains); keyboard reachability
  of the end-card actions without hunting.

### FE-11 — PDF viewer modal does not manage focus · P1 · Confirmed

- `openViewer()` (`js/notes.js:414-482`) appends a `div.notes-viewer[role=dialog][aria-modal=true]`
  to `<body>`; it never calls `.focus()` on the viewer or its Back button, contains no trap, and
  `closeViewer()` (lines 402–412) removes the node and the Escape handler but **never returns focus**
  to the "Read PDF" button that opened it. Keyboard/Switch users can Tab out of the viewer into the
  page behind it (the underlying DOM is untouched and still focusable).
- Contrast with the app's own native-dialog pattern: `ask()` (`js/app.js:113`) uses `<dialog>`
  `showModal()`, which traps and restores correctly. The viewer exists because PDFs need a
  full-screen non-dialog surface (fullscreen API targeting the div, line 468) — understandable, but
  focus management must be done manually.
- **Recommended:** on open, focus the Back button; Tab cycles within the viewer bar + iframe
  (accept iframe focus as terminal); on close (Back/Escape/fullscreen-exit paths), return focus to
  the invoking `[data-note-read]`/`[data-lib-note-read]` element. Keep Escape/fullscreen logic.
- **Acceptance:** keyboard-only: open PDF → focus lands in viewer → Tab never reaches background →
  Escape → focus back on the exact Read button. Screen-reader: dialog announced with note title.

---

## 5. CSS / design-token findings (FE-14, FE-15, FE-17, FE-18 detail)

**Load order is the spec.** `index.html:21-34`: base → brand → subjects → learning-path →
study-library → course → layout → workspace → motion → exams → pyq → account → student → notes.
Any same-specificity conflict is won by the later file; ID-scoped rules in `layout.css`
(`#main .glass`, line 2) beat unw scoped rules in *every* file regardless of order.

Confirmed duplications (specificity/order make the winner unambiguous):

| Selector | Defined in | Effective result today |
|---|---|---|
| `.glass` padding/radius | `base.css:85-89` (20px/20px) vs `layout.css:2` `#main .glass` (16px/16px) vs `layout.css:108` mobile (12px) | Inside `#main`: 16px (12px ≤660px). The 20px base rule only survives outside `#main` (dialogs are unpadded by this rule, viewer is custom). Two-value system for one component. |
| `body` background | `base.css:24-30` (green/blue gradients, `fixed`) vs `base.css:512-515` (peach/blue/magenta, `fixed`) vs `motion.css:95` (`scroll !important` ≤900px/coarse) | Second `base.css` block wins on desktop; mobile rule wins ≤900px. First block's gradients are dead. |
| `:root` tokens | `base.css:2-12` (`--m:#9ef0b8`, `--e:#34d399`, …) then a second `:root{--face:none;--b:#ffb08a}` (`base.css:~505`) then `brand.css:2-8` (`--brand-peach:#FFAE88`…) | Three token blocks, **two different peaches** (`--b #ffb08a` vs `--brand-peach #FFAE88`), green `--m/--e` still used for focus/progress/success while `.cta` was redefined peach (`base.css:~540` `.cta{background:var(--b)}` overriding the green `.cta` at `base.css:249`). Accent semantics (peach=action vs green=success) exist in practice but are not declared anywhere. |
| `.em` (avatar) | `base.css:108-118` (42px, radius 14px, green gradient) vs `base.css:~520` (48px, radius 50%, `background:var(--face)`) vs `account.css`/`brand.css` img rules | Second block wins; first block dead except `color`/`font-weight`. |
| `.hero`, `.orb`, `.face` sizes | `base.css` (three generations incl. dead `.hero/.orb` — no markup uses them, FE-15) + `layout.css:44-47` `#main .hero…` | `.hero` rules are entirely dead (no element with class `hero` in any JS/HTML template). |
| `.workspace-banner` | `workspace.css:24-27` (flex, padding 26×30) → `motion.css:29,44-50,54-72` (padding-block 18; grid redefinitions at ≤1030/≤860/≤580) → `exams.css` (`[data-exams=banner]`, ≤580px rules) | **Winner at each width needs browser verification** (multiple same-specificity rules in different media queries across three files). This is the report's canonical example of why Phase 0 screenshots precede CSS surgery. |
| Connector dock (`#tools`) | `base.css:761-769` (48px icons, column tiles, `#1b1b1d`, ≤690px 44px/10px rules) → `workspace.css:3-8` (`#tools`-scoped: row tiles 12px, 22px icon, 21px img, 42px Backup) → `workspace.css:11-19` (≤1190px column tiles; ≤960px dock = full-width second header row) | Inside `#tools` the ID-scoped workspace generation wins on specificity+order at every width; most of `base.css:762-769` is dead for the header dock (it would only apply to a hypothetical non-`#tools` dock). Two generations, one live — FE-14/15. |
| Creator Console Development (PR #21) | `console.js:39-60` markup + `student.css:51-61` (`.console-dev-*`, 2-col → 1-col ≤660px) | No competing generation; clean single implementation. Costs are placement/inline-style/hardcoded slug, not cascade (FE-25). |
| `.course-player` height | `course.css:13` (aspect+max-height 520) → `course.css:46` (deck override: aspect, no max) → `course.css:78` (≤740px fixed clamp) → `course.css:91` (`:has(.course-poster){height:auto}`) → inline `aspect-ratio` on YT wrap (`player.js:488`) | Four competing height strategies; FE-09. |
| `prefers-reduced-motion` | `base.css` ×2 identical `*{animation:none!important;transition:none!important}` blocks, plus partial blocks in `brand.css`, `course.css:68`, `motion.css:85-89`, `layout.css:175`, `student.css` | Works, but is copy-pasted 7 times with different coverage — consolidate to one global block + component exceptions. |

**Breakpoint census** (`grep -rho "@media…" css/*.css`): max-width values used —
420, 460, 480, 500, 515(container), 520, 560, 580, 600, 660, 690, 720, 740, 800, 860, 880, 900,
960, 1030, 1050, 1090, 1130, 1180, 1190 + min-width 861/1051. Clusters 1050–1190 (5 values for
"sidebar/laptop"), 860–900 (3 for "tablet"), 660/690 (2 for "phone"), 580/600 — every layout
transition was tuned locally instead of from a scale. `DESIGN_SYSTEM.md` §6 proposes 4 breakpoints
+ the player container query.

**Radius census (sample):** `.glass` 20→16px, cards 12/14px, buttons 11px, inputs 10px, tags 7px,
tiles 12px, pills 999px (lesson tabs, badges), deck 14px, player 12px, dialog 18px, banner 22→16px.
At least 9 distinct radii for 4 component levels. **Spacing:** no tokens; literal values
4/5/6/7/8/9/10/12/14/16/18/20/22/24/26/30/34/50px all appear (e.g. `.wrap` bottom padding 50px,
`.glass` 20px, card-set gap 12px, section margins 14/16/18/24px). **Type:** no scale (FE-17 census).

**Dead CSS (FE-15), verified by searching all JS/HTML templates for the class token:**
`.hero`, `.orb` (only `.days-orbit` exists, a different class), `.exam-dates` (+`summary` rules in
`workspace.css`/`motion.css` — the markup was replaced by `.exam-next`), `.daily-layout`,
`.quick-access`, `.schedule-cards`, `.subject-home-link`, `.course-home`, `.library-availability`,
`.course-online`, `.auth-logo`, `.ic` (icon-button class; only substring hits like "account-config"),
superseded first-generation blocks in `base.css` (above), `.path-kind-*` are **not** dead (built
dynamically as `'path-kind-'+t.kind`, `js/learning-path.js:21`) — included here to show the check was
done carefully. Estimated dead weight: the `.hero/.orb` generations alone are ~90 lines of
`base.css` + ~15 of `layout.css`; full removal list with line ranges is in `IMPLEMENTATION_ROADMAP.md` Phase 7.

**Inline styles:** `style="` appears 60× across `js/**` templates (worst: `js/creator/console.js` 25× — including PR #21's two at lines 39/41 —
`js/notes.js` 16×; the Course Studio is substantially styled inline, `console.js:86-126`).
They defeat the token system and the mobile media queries (inline `width:100%` etc. cannot be
overridden without `!important`). FE-15/Phase 7 moves Studio + Manager rows into `course.css`/`notes.css`.

---

## 6. Motion, performance and player-lifecycle audit (brief §10)

**What is already good (keep):** HTML5 engine reuses one `<video>` element across segments of a
lesson and even across lessons via careful DOM preservation (`showPlayingLesson`, `render.js:106`);
save-on-`pagehide`/`visibilitychange` (`player.js:76-77`); stall watchdogs with user-visible status;
YouTube dispose blanks the iframe `src` before `destroy()` specifically for WebKit/GPU release
(`player.js:630-650`, comments explain the iPhone history); ambient animation is paused when an
iframe player is mounted (`motion.css:113-118`) and disabled entirely at ≤900px/coarse pointers
with backdrop-filter removed (`motion.css:95-110`) — the PR #19 Safari hardening is real and should
not be regressed by the compactness work. Idle covers do not mount an iframe (lazy on Play) — keep.

**Findings:**
- **Backdrop-filter scope (P2, Suspected→likely):** desktop `.glass`/`aside` use
  `blur(22px) saturate(140%)` (`base.css:81-82`) on *dozens* of simultaneously-painted cards over an
  animated fixed background (3 infinite ambient animations + 2 dash-traces, `motion.css:3-22,90-118`
  of `index.html`). The mobile kill-switch doesn't cover a desktop-class iPad in landscape with a
  fine pointer, nor desktop Safari with a playing HTML5 `<video>` (the pause rule matches `iframe`
  only). Recommend: solid-ish glass (alpha ≥.92) as the default — the blur is invisible over a
  near-black background anyway — keeping blur only for the sidebar/dialog. This also removes the
  main compositing cost behind the YouTube iframe.
- **Pointer-glow listener (P2):** every `pointermove` schedules a rAF that writes `--x/--y` CSS vars
  on the hovered card (`js/app.js:134-145`), driving the `::after` radial in `motion.css:58-83`.
  It is passive + rAF-throttled (fine engineering), but it exists purely for decoration on
  `.glass/.subject-item/.course-clip/…` — the same elements students must scan quickly. Recommend
  restricting to interactive tiles (`.hv`, `.workspace-tools button`) or removing; measurement in
  Phase 0 (long-task check while moving the pointer over a lesson page).
- **Remount churn (FE-16):** `render()` → `innerHTML` rebuild discards/recreates every card,
  re-runs `layoutPage()` moves, re-attaches delegated handlers are fine (document-level), but
  per-page `root.onclick/onchange/oninput` in `mountCourse` (`render.js:326+`) are reassigned onto
  the new `.course-page` node each time — correct but wasteful; and every checkbox tick anywhere
  re-renders the whole page (focus-restore hacks at `js/app.js:126`, `js/subjects.js:39`). The
  refactor target is *targeted* updates (progress bar + counts) for tick handlers; full render
  remains acceptable for navigation.
- **Payload (FE-19):** see §2.1. Cheapest wins first: `defer` is **not** drop-in (scripts depend on
  execution order + globals, and `account.start()` runs from `js/start.js` last — deferring all
  preserves order, but the Supabase CDN script must stay before `js/account.js`). Safer sequencing
  in the roadmap: (1) lazy-load `data/pyq.js` on first bank/PYQ route, (2) lazy-load
  `js/notes.js` manager half on console visit (student notes half is needed for subject tabs —
  split is a refactor, R-09), (3) `loading="lazy"` + `decoding="async"` on cover/list `<img>`s
  (FE-20), (4) only then script-order surgery with the browser suite as gate.
- **Duplicate players:** exactly one `#course-player` can be mounted in a lesson (both engines write
  into it); Course Studio preview is a second, separate YouTube player but on a different page —
  no simultaneous-iframe bug found. `warmNext()` HEAD-preloads the next asset
  (`js/courses/media.js:57-63`) and `warmUpcoming()` preloads the next CN thumb (`player.js:411`) —
  both respect `saveData()`; keep.
- **Listener cleanup:** document-level listeners are registered once (app, PYQ, player keyboard,
  continue tracking) — no per-render leak found there. Per-play listeners live on elements that are
  discarded with the player box; timers are cleared in `dispose()` (`player.js:194` HTML5,
  `630-650` YT). One exception to verify in browser: `setupVideoOverlay` adds `box` listeners whose
  cleanup only clears the reveal timer (`player.js:28-66`) — harmless because `box` is discarded,
  but the refactor (R-02) should not keep elements alive across segments if it changes reuse.

**iPhone Safari specifics (from code, not device claims):** `100dvh` used for sidebar; `playsinline`
set on videos (`player.js:85`) and `playerVars.playsinline` for YT (`player.js:636`); fullscreen
calls wrapped in try/catch with status text; the known instability mitigations (blank-src dispose,
ambient pause, backdrop off) are all present. Remaining risks are FE-09 (forced tall box → more
compositing area than needed) and FE-21 (iframe churn per segment). Both are addressed by sizing
the box correctly and, longer-term, reusing one YT iframe across segments of the same source video
(R-02) — explicitly flagged *high regression risk, separate PR, device-tested*.

---

- **Fullscreen on iPhone Safari (verified):** iOS Safari (all WebKit browsers on iPhone) has no
  `Element.requestFullscreen()` — only `video.webkitEnterFullscreen()` enters *native* fullscreen
  (WebKit bug 206854, still open). Our player calls `box.requestFullscreen()` at
  (`js/courses/player.js:404`, `:634`) — on iPhone it throws into the catch and shows
  "Fullscreen is not available in this browser." The custom controls never appear fullscreen on
  iPhone by design; `webkitEnterFullscreen()` gives iOS's own controls instead. YouTube embeds
  have their own fullscreen path. **Recommendation:** feature-detect — try container API, fall
  back to `video.webkitEnterFullscreen?.()` (HTML5 engine), hide the custom Fullscreen button or
  retitle it on iPhone. [lagerland.app](https://lagerland.app/journal/fullscreen-web-video-on-iphone/) [1](https://lagerland.app/journal/fullscreen-web-video-on-iphone/)

## 7. Accessibility audit summary (detail in PAGE_AUDIT.md per page)

Strengths: semantic landmarks exist (`aside/nav/main/header`, `aria-label="Main"`), nav current page
uses `aria-current`, progress `<progress>` elements carry labels (`render.js:91`), player groups use
`role="group" aria-label="Lesson video" aria-keyshortcuts`, keyboard shortcuts (Space/F/arrows) are
implemented with focus guards (`player.js:4-25`), icon-only controls mostly have `aria-label`s
(81 `aria-label` occurrences), images that are decorative use `alt=""` (4×), informative cover img
has alt (lesson title — wrong granularity, FE-01 path 2), contrast passes (§3 footer), reduced-motion
rules exist.

Gaps (all confirmed in code): FE-11 viewer focus; FE-12 tab pattern; FE-18 touch targets (26–36px in
player chrome vs 44px platform guidance; WCAG 2.5.8 AA minimum is 24px — the 26px chevrons pass AA
barely but fail comfort); `.bar` progress visuals are plain `<div>`s with no `role=progressbar`
(`js/app.js:11` `bar()`) — mitigated by adjacent text percentages in most places, absent in a few
(subject tiles show `%` text, OK; readiness rows in console show counts, OK); heading order starts
with sidebar `<h3>` (`index.html:71`) before any `<h1>` (home banner) — P3; `<button>` tiles with
block children (FE-13); `.k` 10px essential labels (FE-17); `smooth` scroll unguarded (FE-24);
`.course-local:focus{outline:none}` (`course.css:62`) removes the programmatic-focus indicator
(`player.js:111` focuses the box on play — a visible focus ring there would help keyboard users most;
P3, test in browser before changing, it may be intentional to avoid a ring around the video).

**Tests run for this audit** (Node, no browser): `tools/courses/validate.cjs` ✓,
`tests/courses/validate.cjs` ✓ (7), `curriculum.cjs` ✓, `se-integrated.cjs` ✓, `dbms-integrated.cjs` ✓,
`youtube-provider.cjs` ✓, `creator-console.cjs` ✓, `account-unit.cjs` ✓, `mp4.cjs` ✓ (8),
`video-api.cjs` ✓ (14), `cn-drive.cjs` ✓, `notes-manager.cjs` ✓ (14), `preview.cjs` starts ✓.
Finalization re-run (2026-12-24, same HEAD): `creator-console.cjs` ✓ (now incl. PR #21 dev-shortcut + owner-guard assertions, lines 39–52), `account-unit.cjs` ✓, `tools/courses/validate.cjs` ✓, `tests/courses/validate.cjs` ✓ (7). Not run: `course-browser.cjs`, `account-smoke.cjs` (need Playwright browser — blocked, §1);
`tests/permissions/rls.cjs` (needs `@electric-sql/pglite`, not installed — install instruction is in
its header; not a code failure). Existing suites assert *behaviour*, not layout: `course-browser.cjs`
does check horizontal overflow at 4 viewports (lines 210–217) and takes optional screenshots
(`console.png`, `db-overview.png`, `db-lesson.png`, per-viewport `390-subjects-CN-…` etc.) — the
visual-regression gap is that nothing *compares* those screenshots or measures scroll height /
primary-action position. Phase 0 adds that measurement script (no new framework).

---

## 8. What "good" looks like — target shape (summary; detail in DESIGN_SYSTEM.md)

1. **Lesson page:** title + clipboard meta in one compact header row; player (adaptive: cover →
   video at native proportions) with the segment playlist *beside* it only when >1 segment and
   width allows, below as a scrollable strip otherwise; zero-clip = compact pending row; supporting
   content (Overview/Notes/Practice/PYQs) as one tab bar that never unmounts the player.
2. **Every page:** one primary action visible in the first viewport; one surface per fact (exam
   dates once, progress % once per page); glass = page sections, rows = items inside them
   (no bordered card inside a bordered card inside a glass card).
3. **Mobile:** drawer closes on navigate (FE-04), tabs are one scrollable row, player is truly 16:9,
   targets ≥40px for student-facing primaries.
4. **Identity preserved:** dark glass, peach `#FFAE88/#ffb08a` actions, subject colours as accents
   only, CSBS branding as-is. The redesign removes *repetition*, not brand.

Implementation order, files, risks and rollback for every item above are in
`IMPLEMENTATION_ROADMAP.md`. Nothing in this audit authorises changing academic content, IDs,
timestamps, progress semantics, auth, RLS, media mappings or either playback engine's behaviour —
all proposals are presentation-layer (`render.js` templates, `layout.js` post-processing, CSS,
and small shared-component extractions), each independently revertible.
