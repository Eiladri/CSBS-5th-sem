# Visual baseline — what exists, what is blocked, and how to capture it

> **Status: BLOCKED in the audit sandbox — no screenshots were captured and none are fabricated.**
> This document records (a) what a browser would need, (b) the exact reproduction procedure for a
> machine with a browser, (c) CSS-derived measurements used meanwhile (labelled as such), and
> (d) the manual device checklist for properties automation cannot verify. It replaces the brief's
> "screenshot at six viewports" deliverable with an executable plan, per the brief's own instruction
> for authenticated pages under unavailable auth.
> **Finalization (2026-12-24):** baseline re-verified — `origin/main` is still `9160c50`
> (PR #21 merge `64ad3b7` already its parent; post-baseline production diff empty), so every
> CSS-derived figure below still describes current `main`. The repo contains **no website
> screenshots today** (only brand assets, connector logos, CN covers and the exam-routine PNG),
> which is why `DESIGN_APPROVAL.md` prompts name Phase-0 captures to attach rather than
> pretending files exist.

## 1. Why blocked (evidence)

- No Chromium/Chrome/Firefox in the sandbox (`which` checks returned nothing).
- Playwright browser download failed: `npx playwright-core install chromium` → `ECONNRESET`
  to `cdn.playwright.dev:443` (outbound allowlist covers github/npm/pypi only).
- Production fetch returned only the unauthenticated gate text — no page behind auth is remotely
  inspectable.

## 2. Reproduction procedure (machine with browser, ~10 min)

```bash
# from repo root — per the header of tests/courses/course-browser.cjs
npm install --no-save playwright && npx playwright install chromium
node tests/courses/course-browser.cjs docs/frontend-audit/baseline   # captures + overflow checks
```

- The preview harness (`tests/preview.cjs`) serves sample accounts
  (`preview.owner` / `preview.asha` / `preview.rohan`) via `tests/mock-supabase.js` — **no real
  credentials needed**, and it publishes a fixture SE course
  (`{publish:{SE:'tests/fixtures/SE.js'}}`, `course-browser.cjs:14`).
- For CN/DB lesson screenshots the harness serves the real course files; ensure the run uses
  `tests/fixtures` videos (generated during test setup — see suite header).
- To capture the *production* course set (real SE/DB/CN), run the same suite shape against
  `serve_course.py` (loopback Range server, port 8765) after signing in with a preview account
  — or simply rely on the harness, whose DOM/CSS is production-identical.

## 3. Capture matrix to produce (Phase 0 of IMPLEMENTATION_ROADMAP)

| Viewport | Sidebar | Pages (owner + student) |
|---|---|---|
| 1920×1080 | expanded / collapsed | home, subjects, subject overview, lesson (idle+playing), library, exams, pyq bank, progress, console overview/studio/notes/diagnostics (owner) |
| 1366×768 | expanded / collapsed | same set (primary laptop) |
| 1024×768 | expanded | same set (tablet landscape) |
| 768×1024 | drawer-capable | home, subject, lesson, pyq, progress, library |
| 390×844 | drawer | login, home, subjects, subject overview, lesson idle/playing/ended, exams, pyq (list+detail), notes viewer, settings |
| 360×800 | drawer | home, subject, lesson idle, exams |

Measurements per page/viewport (record in a table appended to this file at Phase 0):
`scrollHeight`, horizontal overflow px (must be 0 — suite asserts ≤0 already, `course-browser.cjs:210-217`
for the four existing viewports), offsetTop of first `.cta`/Play, player box height idle vs playing.
Owner-only extras at finalization: connector-dock height/rows at 1190/960/690px widths on `home`
(`workspace.css:11-19`), and offsetTop of Subject readiness on `console/overview` with/without the
PR #21 Development section above it (`console.js:39-64`; grid stacks at ≤660px, `student.css:60`).
Existing suite viewport list to extend: line 210 (`1440×900, 1366×768, 768×1024, 390×844`) —
add `1920×1080, 1024×768, 360×800` and collapsed-sidebar contexts (toggle class via evaluate).

## 4. CSS-derived measurements used in this audit (verify at Phase 0)

| Claim (finding) | Derivation | Value |
|---|---|---|
| Phone pending-player height (FE-03/FE-09) | `course.css:78` forces `height:clamp(355px,84vw,490px)` at ≤740px; content width at 390px viewport ≈ 390 − page padding (2×14) − glass padding (2×12) ≈ 338px → natural 16:9 ≈ 190px | **355px rendered vs ≈190px natural (+87%)** — CSS-derived, no browser needed; arithmetic is deterministic given the stylesheet |
| Subject shell pre-content height (FE-06) | back-row (`.btn` ≈34px + margins) + H2/tags (≈40px) + exam strip (caption ~18 + cards ~64 + gaps) + tabs (3-row grid ≤720px ≈ 3×38 + gaps ≈130) + PYQ strip (≈64) ≈ 350px before lesson content at phone widths; ≈250px desktop (tabs 1 row) | *(CSS-derived estimates)* |
| Dashboard Continue offset (PAGE_AUDIT §3) | banner ≈170–190px + exam strip ≈110px before plan card on student home | *(CSS-derived)* |
| Payload (FE-19) | byte census of `index.html`-referenced local css+js+data | 979,822B, 44 scripts (counted, not estimated) |
| CN cover oversizing (FE-20) | JPEG probe: all 34 are 1280×720 ≈137KB avg; largest lesson preview ≈ (1360−sidebar−gaps)/2 ≈ 550px wide desktop, ≈338px phone | 2.3–3.8× linear oversize — *(dimension-probed; rendered size CSS-derived)* |
| Owner connector dock second row (FE-14) | `workspace.css:14-19` at ≤960px: dock spans full grid width on header row 2; tile = 22px icon + ~13px label + 6px vertical paddings, dock padding 4px | ≈59px added above page content on every owner page at ≤960px *(CSS-derived)* |
| Console Development section offset (FE-25) | `console.js:39-60` + `student.css:51-60`: section heading/description + two 38px-icon cards (2-col desktop, stacked ≤660px) inserted before Subject readiness | ≈150px desktop / ≈215–235px phone before readiness rows *(CSS-derived)* |

## 5. Pages NOT visually verified (require browser/real auth)

All authenticated pages: owner/student homes, subjects + overviews, all lesson variants, library,
notes viewer, practicals, practice/PYQ, assessments/mocks, revision, progress, DSA, settings, and
all five Creator Console tabs. **Nothing in FRONTEND_AUDIT/PAGE_AUDIT asserts pixel-level layout for
these** — findings rest on templates + CSS + counted DOM, and acceptance criteria in the roadmap
require Phase-0 screenshots before priorities lock.

## 6. Manual device checklist (cannot be automated; do not claim without doing)

- [ ] **iPhone Safari (real device):** HTML5 lesson (CN) — play starts inline (`playsinline`
  present); custom pause/seek/speed respond to taps; **Fullscreen button** — expected today:
  "Fullscreen is not available in this browser." (container API absent on iPhone; only
  `video.webkitEnterFullscreen()` works, with iOS native controls — FRONTEND_AUDIT §6).
  After fix: verify fallback enters native fullscreen and exit returns to inline playback position.
- [ ] iPhone Safari: YouTube lesson (SE/DB) — embed loads, pause via tap, in-video fullscreen works.
- [ ] iPhone Safari: notes PDF viewer — inline PDF renders or fallback bar appears; fullscreen
  button behaviour (iOS has no element fullscreen either).
- [ ] Android Chrome: drawer navigation, player controls, PDF viewer.
- [ ] Desktop Safari (macOS): container fullscreen for HTML5 + YT; `backdrop-filter` rendering.
- [ ] Keyboard-only (desktop): drawer toggle → nav → lesson → Play (button reachable & labelled);
  tabs arrow-key behaviour (post-FE-12); notes viewer Esc closes & focus returns.
- [ ] Screen reader spot-check (VoiceOver/NVDA): idle cover announces segment title+duration+state;
  progress bars announce values; exam countdown changes don't spam (aria-live check).
- [ ] Slow-3G/throttled: auth gate → home time-to-Continue; PYQ strip appears after lazy load
  (Phase 8) without layout jump; CN cover poster doesn't block Play.

## 7. Screenshot naming (for Phase-0 commits)

`baseline/<vp>/<role>-<route>.png`, e.g. `baseline/390x844/student-subjects-SE-cn-l03-idle.png`,
`baseline/1366x768/owner-home-dock.png`, `baseline/390x844/owner-console-overview-dev.png` — the
last two are the `DESIGN_APPROVAL.md` reference captures for the owner-dock and Console pages.
Keep each PNG ≤300KB (Playwright default is fine at these sizes) or store as CI artifacts
instead of git — owner choice at Phase 0; do not commit >20MB of baselines.
