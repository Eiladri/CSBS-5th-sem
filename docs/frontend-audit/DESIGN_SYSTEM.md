# Design system — consolidated proposal (CSBS-5th Sem)

> Audit-phase proposal only; no CSS was changed. Every rule below either (a) names the existing
> token/component it consolidates, or (b) is marked **new**. Preserve: dark glass identity,
> peach accent (`#FFAE88`/`#ffb08a`), subject colours, CSBS wordmark assets, Inter.
> Source of truth for today's values: `css/base.css:2-12,500-515`, `css/brand.css:1-8`,
> `data/schedule.js:2` (subject colours `S`), `index.html:20-34` (load order).

## 1. Colour tokens — declare the semantics that already exist

Today three token blocks compete (`base.css` ×2 + `brand.css`), with two peaches and
green-vs-peach actions resolved by accident of order (FRONTEND_AUDIT FE-14). Consolidate into
**one** `:root` in `base.css` (first file), all other files *consume*:

| Token | Value | Role (declared) | Replaces |
|---|---|---|---|
| `--bg` | `#07090d` | page canvas | existing |
| `--surface` | `rgba(17,22,30,.92)` | glass sections (solid-ish; see §8) | `.glass` alpha .58 + blur |
| `--surface-2` | `rgba(255,255,255,.03)` | inset rows / inner blocks | scattered `#ffffff03/04` |
| `--line` | `rgba(255,255,255,.09)` | allhairline borders | existing |
| `--ink` | `#f1f5f9` | primary text (≈16.5:1 on glass) | existing |
| `--mu` | `#8c98a9` | secondary text (≈6.2:1 on glass — passes AA; do not lighten) | existing |
| `--accent` | `#ffb08a` (alias `--brand-peach:#FFAE88` kept for brand assets) | **primary action, focus ring, current nav, CTA** | `--b`, `--brand-peach` (pick one spelling in components; brand SVGs keep their hex) |
| `--accent-grad` | `linear-gradient(90deg,#FFAE88,#F49265,#E55A38)` | brand wordmark only | existing `--brand-grad` |
| `--ok` | `#34d399` / text `#9ef0b8` on dark | **success only** (correct answers, completed, saved) | today `--m/--e` double as action colour |
| `--warn` | `#f2b67b` | attention (due soon, partly-confident) — text only, never fills | ad-hoc |
| `--bad` | `#e5534b` | destructive + incorrect | ad-hoc (`#f2b67b` feedback.bad today is warn-coloured — align) |
| `--subject-<CODE>` | from `S[c][2]` at runtime (`--subject` inline var already used) | tags, bars, cover motifs, tile wash **only** | existing per-component inline `--c/--subject` |

Subject palette (unchanged, `data/schedule.js:2`): CN `#94c0e8`, DB `#d7b5ff`, SE `#f2b67b`,
BS `#8ed4b4`, ERP `#e6d07b`, ML `#f4a6b8`, CO `#a5b2c3`. All ≥9:1 on `--bg` (computed) — safe for
text-sized use; keep them out of body copy (tags/labels/bars/covers only).

**Focus token (new discipline, existing style):** 2px solid `--accent`, offset 2px, on
`:focus-visible` globally (today green `--m` in `base.css:164` and `course.css:67`, peach only on
dev-cards in `student.css:54`). One colour, everywhere, including inside the player panel.
Never `outline:none` without a replacement (exception to review: `.course-local:focus`, FE §7 P3).

## 2. Typography — a scale, with a floor

Today: `h1 clamp(32,4.5vw,54)`, `h2 30px`, `h3 18px` (`base.css:36-52`) then at least five
competing overrides (subject H2 clamp 23–32 `layout.css:9`, banner H1 clamp 30–46 `workspace.css:28`,
course header clamp 20–28 `course.css:42`, …) and 48× 12px / 33× 13px / 6× 9px / 3× 8px literals.

| Level | Size / line | Weight | Use | Today |
|---|---|---|---|---|
| Display (home banner H1 only) | clamp(26px, 3vw, 34px) / 1.1 | 750 | greeting / "Exam workspace" | shrinks 54→34 max |
| Page title H2 | 24px / 1.15 | 700 | subject, library, routine titles | 30px → 24 |
| Section title H3 | 17px / 1.25 | 650 | glass section headings | 18/17 — keep ≈ |
| Card/row title | 15px / 1.3 | 600 | lesson rows, notes cards, PYQ titles | many 14–16 → unify 15 |
| Body | 14px / 1.55 | 400 | paragraphs, options | existing |
| Secondary `.mu` | 13px / 1.45 | 400 | meta lines (dates, ranges) | today inherits 14 — set explicitly |
| Label `.k` | **11px** (floor) / 1.3, uppercase, ls .08em, `--mu` | 600 mono→Inter? keep mono | kickers only ("Chapter 2", "Segment 1 of 3") | 10px mono → 11px floor |

Rules: (1) nothing student-facing below 11px (the 8–10px exam-countdown numerals inside the ring
are decorative-with-text-duplicate, exempt); (2) `.k` is for *group labels*, never for the only
copy of essential state — segment state/duration get 13px secondary text (§SVG spec); (3) tabular
nums stay on for clocks/timers (already global). Font loading unchanged (Inter 400–700 via Google
Fonts, `index.html:20`); SVG covers use Inter with system fallback (§SVG spec §5).

## 3. Spacing & density — 4pt scale, three card levels

Adopt spacing tokens `--sp1:4px … --sp8:32px` (4/8/12/16/20/24/32) and migrate literals in
Phase 7. Density levels (the anti-nesting rule):

| Level | Component | Padding | Border | Radius | Examples to convert |
|---|---|---|---|---|---|
| L0 section | `.glass` page section | 16px (12px ≤660px — keep today's mobile value) | 1px `--line`, `--surface` | 16px | subject sections, lesson sections, library groups |
| L1 row | item inside L0 | 10–12px vertical | **divider (`border-top`) only — no box** | 0 (12px only if the whole row is one link/button) | lesson rows, subject items, PYQ rows, revision rows (already the best pattern, `pages.js:47`) |
| L2 tile | standalone clickable card in a grid | 14–16px | 1px `--line` | 12px | subject tiles, library cards, notes cards |

Hard rule: **L0 → L1 rows → (no L2 inside L0).** Today's 3-deep stacks (curriculum glass →
chapter card → lesson card, `layout.css:52-53,63-71`) become glass → chapter rows (L1, `<details>`)
→ lesson rows (L1). Gaps: L0 stack gap 12px; L1 rows hairline-divided (gap 0); grid gap 12px
(8px ≤660px — both already today's modal values, now declared). Page gutter: `.wrap` padding
`18px clamp(14px,3vw,36px) 50px` → bottom 32px token; max content width 1360px keep.

## 4. Buttons, links, chips, status

| Element | Spec (height = touch target) | Notes |
|---|---|---|
| `.cta` primary | min-height 40px, padding 9px 18px, radius 10px, `--accent` bg, `#3a1408` text, 600 | **One per view region.** Today margin-top:14px leaks from `base.css:249` into tiles — remove, spacing comes from layout gap |
| secondary `button`/`.btn` | min-height 36px (40px on coarse pointers), padding 8px 14px, radius 10px, `--surface-2` + line border | unifies `.btn` anchors and `<button>` |
| compact (toolbars only) | min-height 32px visual but **hit area ≥40px** via padding on touch | player toolbar, pq-tools — replaces the 26–30px minima (FE-18) |
| destructive | secondary shape + `--bad` text/border; in its own row | Settings Reset (PAGE_AUDIT §19) |
| text/nav button | no box, `--mu`→`--ink`, underline offset on hover | back buttons, "All subjects →" |
| tag (subject) | existing `.tag`: 11px mono, subject colour border+text on `--surface-2` | keep; never colour-only status (always with text label) |
| status pill (new, consolidates `.badge-review`, notes pills, path-kind, exam states) | 11px, 2–22px padding 2px 8px, radius 999, icon+text | variants: ok/warn/bad/muted/subject; `path-kind-*` colours in `learning-path.css` fold into muted+subject |
| progress `.bar` | 5px, radius 999, track `rgba(255,255,255,.08)`, fill subject/`--ok` | add `role=progressbar aria-valuenow/min/max aria-label` at the `bar()` helper (`app.js:11`) — one-line change, app-wide |

Links vs buttons: navigation = `<a href="#route">` styled as buttons (restores URL preview,
open-in-new-tab, back-button semantics the hash router already supports via `popstate`).
Tiles that contain headings/bars must not be `<button>`s (FE-13): tile = `<a>` card (block) with
the heading inside — valid HTML, same click behaviour through the existing delegated handler
adapted to `data-go` on anchors.

## 5. Forms, tabs, tables, empty/loading/error states

- **Inputs:** height 38px (36 text-search in dense bars), radius 10px, `--bg` inset surface
  (today `#0b0f15`), 1px `--line`, focus = accent ring. Labels 12px `--mu` above control (library
  filters already do this; bank/course filters should match). Checkboxes: keep 19px native +
  accent-color, but the *label row* is the hit target (min-height 36px) — `label.ck` today is
  block-flow with 7px padding (`base.css:407`) ≈ 33px; bump to 40px in lists.
- **Tabs — two patterns, named correctly:**
  (a) *Nav tabs* (subject tabs, console tabs, practice tabs): links/buttons with `aria-current`,
  one horizontally-scrollable row always (console tabs at `course.css:104` are the model; subject
  tabs' 3-col grid at ≤720px is retired). (b) *True tablists* (lesson Overview/Practice/PYQs):
  full ARIA practice — `role=tablist/tab/tabpanel`, `aria-controls`/`aria-labelledby`, roving
  `tabindex`, ←/→/Home/End keys (FE-12). Lesson *steps* (Learn/Practise/Recall) are nav tabs
  pattern (a) with `aria-current="step"` (already correct) — do not restyle them as tablists.
- **Tables:** My progress becomes a real `<table>` (R-04); exam routine may stay row-buttons
  (they navigate) — if converted, keep whole-row link semantics.
- **Empty state (one pattern):** icon/badge + 15px title + 13px `.mu` one-liner + optional single
  action. Instances to unify: pending-video row (new, FE-03), notes empty (`notes.js:540-570`,
  already close), no-tests, no-questions, library empty (today splits between dashed-border box and
  plain text — `study-library.css` vs `layout.css:135` conflict, pick the text-in-section form).
- **Loading:** inline text status (existing) — no spinners framework; player retains its status line.
- **Error:** message + Retry in-place (viewer/player already do this) — pattern to copy for any new
  async surface (library refresh, roster).

## 6. Responsive breakpoints — retire 20, keep 4 + 1 container

| New | Replaces | Layout change at boundary |
|---|---|---|
| ≤1240px | 1050/1090/1130/1180/1190 | sidebar still 232px; home focus grid stacks; banner compacts; owner connector tiles go column (today's 1190px dock rule folds in here) |
| ≤900px | 860/880/900/960 | sidebar → drawer; video-layout stacks; workspace grids 2-col; owner dock must leave the header second row (today's ≤960px full-width dock row folds in here — see §7 placement decision) |
| ≤660px | 580/600/660/690 | phones: 2-col catalogs→1-col where titles truncate (Phase-0 check), glass padding 12px, `.k` stays 11px |
| ≤480px | 420/460/500/520 | small phones: filter grids 1-col, player toolbar compact-hit-area |
| container ≤515px (player only, keep) | `course.css:140` | player chrome condenses — this one is *correctly* container-scoped today; keep and extend its token use |

Migration is mechanical per file in Phase 7 with the browser overflow suite
(`course-browser.cjs:210-217` scenarios widened to the six brief viewports) as the gate — values
change by ≤30px at boundaries, so visual diff review is required (roadmap rollback per breakpoint cluster).

## 7. Icons & imagery

One inline-SVG icon set, 18px viewBox 24, stroke 1.8 currentColor, `aria-hidden`: merge
`navIcon` (`app.js:145`), `workspaceIcon` (`overview.js:1`), `pqIcon` (`pyq.js:48`) into a single
registry (`js/utils/icons.js`, R-08) keyed by name, **including PR #21's inline GitHub/Vercel/
external-link paths** (`console.js:44,48,52,56` — move, don't redraw). Connector PNGs stay
(brand logos, owner dock only): they are 128×128 sources rendered at 21px
(`css/workspace.css:6-7`), so add real `width`/`height` attributes, `decoding="async"`
(`loading="lazy"` is wrong for above-the-fold header logos), and delete the identical-path
`fallback` (FE-15/FE-26). Placement decision for approval (DESIGN_APPROVAL §3): keep one
generation only (`workspace.css` rules), retire `base.css:761-769`, and take the dock out of
the ≤900px header flow (sidebar-footer owner utility group) so it stops costing every owner
page a second header row. Brand: either call `renderBrand()` or delete `js/brand.js` — today
both exist and only the hardcoded `index.html` version renders (FE-15). Photography/
illustration: none new; covers are SVG-generated (spec) or existing CN JPEGs.

## 8. Motion & surfaces (performance-linked)

- Durations: micro 120–160ms, panel/hover 200ms, page-enter 250ms (today's `.enter` is .5s,
  `base.css:340` — halved). Easing token `--ez` keep.
- Ambient background: keep the drift layers, but **pause by default on coarse pointers** (today:
  ≤900px OR coarse already via `(max-width:900px),(pointer:coarse)`, `motion.css:95` — correct,
  extend the same condition to `body:has(video)` not only `iframe`, FRONTEND_AUDIT §6).
- Glass: default to `--surface` alpha .92 **without** `backdrop-filter` (blur over near-black is
  invisible and is the main Safari compositing cost); blur retained only on sidebar + dialog backdrop.
- Hover glow (`::after` radial + pointermove vars): restrict to interactive tiles or remove
  (measure first, Phase 0) — it must never apply to text containers (today `.glass` included).
  Hover-lift transforms (`.console-dev-card:hover{transform:translateY(-1px)}`, `student.css:53`)
  must also be cancelled under `prefers-reduced-motion`, not merely de-transitioned
  (`student.css:61` today only removes the transition).
- Reduced motion: one global block (`animation/transition: none`, smooth-scroll disabled in JS via
  matchMedia check at the two `scrollIntoView` sites) + keep the ambient-specific exceptions.

## 9. What deliberately does NOT change

Subject colours, peach brand, dark canvas, Inter, 232px sidebar concept, hash routing, global-state
architecture, both playback engines' internals (Phase 3 touches shells only), all data/state IDs,
and every string of academic content. This system is a *consolidation of what the site already
does at its best* (review rows, console tabs, library details-folds, viewer error states) —
extrapolated consistently, not a rebrand.
