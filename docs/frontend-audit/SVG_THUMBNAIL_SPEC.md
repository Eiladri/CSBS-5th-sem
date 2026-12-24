# Universal segment cover (SVG thumbnail) specification

> Proposal for the idle lesson player. **Audit phase — nothing here is implemented.**
> Implements the fix for FRONTEND_AUDIT FE-01 and the adaptive-workspace brief (§5–6):
> every playable segment gets a cover; approved CN artwork wins; playback is untouched.
> Finalization note (2026-12-24): baseline re-verified — `origin/main` is still `9160c50`
> (PR #21 merge `64ad3b7` already its parent). PR #21 touched only the Console Overview
> Development section + styles + its test, so **no input, precedence rule or Studio
> contract in this spec changes**; the only citation shifts are Studio line numbers
> (segment editing now `console.js:228-258`, preview player `console.js:310`).

## 1. Principle

The idle cover answers three questions in order: **What is this segment?** (title) ·
**How long?** (duration) · **What happens if I press play?** (Start / Resume · at 03:20 / Replay).
Everything else — educator, chapter, source timestamps — is secondary metadata *below* the player,
never inside the cover. Course-level strings (`k.source`) never appear in a cover (FE-01).

One generator for all seven subjects. No per-subject engines, no external images, no network.

## 2. Inputs — only existing metadata (resolved today by the engine)

| Cover field | Source (exact) | Fallback if missing |
|---|---|---|
| Segment title (primary) | `clip.title` (SE 42/42, DB 38/38) | `lesson.title` + segment range (CN today: lesson title + `clockTime(start)–clockTime(end)`) |
| Segment # | array index+1 (display only — **never** used as identity) | — |
| Duration | `clockTime(clip.end - clip.start)` when both finite (all 114 clips) | `k.media[asset].duration` if verified, else omit; `fullVideo` clips show their real end-start (SE full-videos carry concrete `end`, e.g. `se-l03-0` 0–872) |
| State verb | `latestClip()`/`clipPosition()` resume offset + `courseState().playback[clip.id].watched` (existing resume machinery) | `Start` |
| Subject + code | `k.subject`, `k.code` (e.g. `ESC-CSBS501`) | subject name from `S[c][0]` |
| Chapter | `lesson.unit` (derived in `buildCourse`, `js/courses/registry.js:13`) + unit title `k.units[unit-1].title` | omit chapter name |
| Subject colour | `S[k.subject][2]` (`data/schedule.js:2`): CN `#94c0e8` DB `#d7b5ff` SE `#f2b67b` BS `#8ed4b4` ERP `#e6d07b` ML `#f4a6b8` CO `#a5b2c3` | `#FFAE88` |
| Motif key | subject code (template table §4); optional future `clip.cover.motif` override (§8) | `generic` |
| Educator (secondary line only) | `k.media[clip.asset\|\|k.video].source → k.sources[].educator → k.educators[].name` (chain already in `js/courses/media.js:32`) | omit line entirely |
| Source range (secondary) | `clip.sourceStart ?? clip.start` … `clip.sourceEnd ?? +length` (existing display logic, `render.js:75`) | omit |
| Approved artwork | `clip.thumb` — **precedence 1** (CN 34 JPEGs unchanged) | generated SVG |

Explicitly **not** inputs: `k.source` (course blurb — banned, FE-01), `k.title` long forms,
media `title` (full-lecture names like "Complete DBMS in one shot | Course for Beginners" are
40–70 chars of noise for a segment cover; the educator *name* is the useful part).

## 3. Output contract

```
segmentCover(k, lesson, clip, index, state) → string (inline <svg>…)
  state = { verb: 'start'|'resume'|'replay', atLabel?: '03:20' }
```

Rendered inside the existing `.course-cover` (keeps `showPlayingLesson` selectors and player
mount hooks intact):

```html
<div class="course-cover course-generated" data-clip-id="se-l01-0">
  <svg … role="img" aria-labelledby="cov-t-se-l01-0 cov-d-se-l01-0" viewBox="0 0 800 450"
       preserveAspectRatio="xMidYMid slice">
    <title id="cov-t-se-l01-0">1.1 Software and software engineering fundamentals</title>
    <desc id="cov-d-se-l01-0">Software Engineering segment 1, 27 minutes 56 seconds</desc>
    …wash + motif + wrapped <text>…
  </svg>
  <button class="cta cover-play" data-course-clip="0" aria-label="Start segment 1: 1.1 Software and software engineering fundamentals, 27 minutes">▶</button>
</div>
<div class="course-cover-meta-row">… educator · source range (below deck, §6) …</div>
```

Layout of the artwork (viewBox 800×450, scales to any player width; text is SVG `<text>` so it
stays crisp and print-safe):

- Background: vertical wash `#0d1219 → subject-colour-at-14%` (JS-mixed hex — no CSS `color-mix()`
  inside SVG for older Safari safety), plus a 3px subject-colour top rule.
- Motif: right-of-centre, ~38% of width, stroke-only line art in subject colour at 55–80% opacity,
  behind text at 12% as an oversized ghost copy (two layered groups, §4).
- Kicker line (15px, letterspaced, `--mu`-equivalent `#9aa7b8`): `SOFTWARE ENGINEERING · CHAPTER 2`
  (subject display name from `S`, uppercased; chapter from `lesson.unit`).
- Title (36px/600 Inter, `#f1f5f9`, max 3 wrapped lines, §5) left-aligned starting x=56, baseline
  block centred vertically.
- Bottom-left inside artwork: duration chip text `27:56` in tabular mono 17px `--mu` — **also**
  present as real text in the meta row (§6) for AT/small screens; artwork text is decorative-duplicate
  risk managed via the button's `aria-label` (primary AT path) — see §7.
- Play button is **HTML, not SVG** (real `<button>`, 64px circle as today, `course.css:48`),
  centred-left over the motif or centred in the box (Phase-2 screenshots decide; spec default:
  bottom-left pill with verb text `▶ Start · 27:56` ≥44px tall, matching the CN poster's existing
  bottom-left pill position `course.css:94` so muscle memory transfers).

The cover box keeps the player's 16:9 box (no layout shift on Play: cover → video same rect).
Per brief §6 the idle cover *may* break rigid ratio — we deliberately don't: stable geometry while
loading beats ratio freedom here, and during playback the video keeps native proportions inside
that box via `object-fit:contain` (unchanged).

## 4. Motif templates (one table, seven drawings)

Each template is a JS function returning 6–12 primitive elements (`<path>`, `<circle>`,
`<rect>`, `<line>`), stroke=currentColor-ish subject tint passed in, no fills except dots,
no external refs, no gradients beyond the shared wash. Drawn once at 800×450 coordinates.

| Key | Subject | Motif (primitives) | Keyword hooks for future `clip.cover.motif` |
|---|---|---|---|
| `se` | Software Engineering | 3 flowchart nodes (rounded rects) with arrows snaking down-right; one node carries a check/unit-test tick | `uml` (class boxes + association lines), `test` (target circles + check) |
| `db` | DBMS | database cylinder (stacked ellipses) left, table grid (3 cols × rows) right, small key circle+stem | `er` (entity boxes + diamond relation), `index` (B-tree fan) |
| `cn` | Computer Networks | 4 nodes (circles) in a ring, packet dots on connecting arcs, one broadcast wedge | `osi` (7 stacked slabs), `tcp` (handshake arrows) — **fallback only; CN thumbs take precedence** |
| `ml` | Machine Learning | scatter of 9 dots two clusters, S-curve decision boundary, small 3-node tree top-right | `tree`, `nn` (3-layer node web) |
| `bs` | Business Strategy | 2×2 quadrant grid with rising arrow; 3 ascending bars | `swot`, `porter` (five-force-ish pentagon of nodes) |
| `erp` | E-Commerce & ERP | cart outline (trapezoid+2 wheels) flowing into 3 workflow blocks with arrows | `workflow`, `chain` (supply links) |
| `co` | Constitution of India | document (rounded rect + text lines + seal circle), flanked by 2 pillar lines | `scale` (balance), `pillar` |
| `generic` | any/missing | subject monogram (first letters, e.g. "SE") in a ring + orbiting dots | — (default for unknown codes) |

Title-keyword auto-motif (e.g. DB title contains "B-tree" → `index`) is **phase-2 optional**:
deterministic keyword table, unit-tested, only *within* the subject's template family. Ship
subject-level motifs first; keyword variants only if screenshots show they earn their keep.

## 5. Title wrapping & typography in SVG

SVG `<text>` does not wrap — the generator wraps in JS:

1. Normalise: trim, collapse whitespace, strip control chars; keep `&` (escaped at emit, §7).
2. Greedy wrap by estimated advance width: `charWidth ≈ 0.52 × fontSize` average for Inter 600
   (conservative factor measured against longest real titles), line budget = 800 − 56 (left pad) −
   250 (motif zone) ≈ 494px → at 36px ≈ 26 chars/line… titles like DB's
   *"Data abstraction (3 levels), schema, instance & 1/2/3-tier DBMS architectures"* (79 chars)
   need 3 lines at 26–30 chars — budget allows 3 lines × ~30 chars with font auto-step
   36→32→28px if line 3 would overflow. Algorithm tries sizes [36, 33, 30, 27] and takes the
   largest where wrap ≤3 lines and max line ≤budget; final overflow → ellipsis on line 3
   (never clip mid-glyph silently).
3. Emit `<tspan x="56" dy="…">` per line; escape each line (§7).
4. `<title>`/`<desc>` carry the **full unwrapped** title + duration words (AT + print).

Unit tests must include: the DB 79-char title, the longest SE title (find max at build time —
test computes it from data, not a copied string), a 140-char synthetic, titles with `& < > " '`,
empty/whitespace title (fallback §2), and CJK/emoji titles (width estimator must not crash;
ellipsis path).

## 6. Secondary metadata row (outside the cover)

Directly under `.course-deck`, one compact line (13px `.mu`, wraps gracefully):

```
KnowledgeGATE by Sanchit Sir · Source 00:03:04 – 00:33:00
        └ educator (if resolvable)        └ only when sourceStart/sourceEnd differ from playback range
```

This replaces today's `.course-keys` line placement — keys help moves to the same row's right
side on wide screens (`Space play · ←/→ 10s · F fullscreen`, hidden ≤660px where irrelevant).
When educator is unresolvable (CN private stream has 1 educator; ML/BS/ERP/CO have none — but
they also have no clips), the row shows just the keyboard hints. **Never** `k.source`.

## 7. Accessibility, escaping, CSP, performance

- **Escaping:** all interpolated text through the global `esc()` (`js/app.js:2`); colour validated
  against `/^#[0-9a-f]{6}$/i` else default peach (Studio-edited data must not inject); clip IDs
  validated by existing schema (`/^[a-z0-9]+(-[a-z0-9]+)*$/`, `tools/courses/validate.cjs`) before
  use in `id=` attributes; output contains no `<script>`, `<foreignObject>`, `<image>`, `href`,
  or event attributes — generator emits from template constants only.
- **AT:** artwork `role="img"` labelled by title+desc (above); the *action* path is the HTML
  button whose `aria-label` = `"{Start|Resume at mm:ss} segment {n}: {title}, {duration words}"`.
  On touch/keyboard the button is the first focusable in the player region (focus moves there:
  it already receives play via delegated click; lesson page heading order keeps it after H2).
- **CSP:** inline `<svg>` in HTML needs no `img-src` change; if a future poster use needs
  `data:image/svg+xml,…`, existing `img-src 'self' data:` (`index.html:5`) already allows it —
  but do **not** set it as `<video poster>` in v1 (poster is fetched, not inline; omit poster for
  YouTube segments, keep CN JPEG poster behaviour for HTML5 clips with `clip.thumb`).
- **Size/perf:** generated string ≈1.5–3 KB, rendered once for the selected segment; segment list
  rows use a 28px motif **chip** (same generator, `mini:true` → motif glyph only, no text) —
  never 42 full covers on a page. No network, no fonts beyond page Inter (SVG inherits page fonts
  when inline — another reason to prefer inline over `<img>` data-URI).
- **CLS:** cover occupies the exact player box; Play replaces it in-place. Zero shift.

## 8. Course Studio compatibility & future authoring

- v1 needs **zero schema change**: generator derives everything from current fields. Studio edits
  to title/start/end flow into covers on next render automatically; the Studio preview box gains a
  "Cover" strip showing `segmentCover()` for the lesson's segments (read-only) in the same PR —
  authors see exactly what students see.
- Optional future field (not v1): `clip.cover = { motif?: 'uml'|'test'|…, hue?: '#hex' }` —
  validated in `tools/courses/validate.cjs` + `docs/COURSE_SCHEMA.md` when introduced; generator
  ignores unknown keys today so old files stay valid either way.
- Export/import round-trip: covers are derived, never exported — exports stay identical
  (guarded by `tests/courses/validate.cjs` + studio export tests).

## 9. Precedence & lifecycle rules

1. `clip.thumb` (approved asset, exists on disk — CN) → current poster branch, **unchanged file/app behaviour**;
   only the meta row (§6) and accessible label are added around it.
2. Else generated SVG cover.
3. Thumb load error → existing fallback removes poster (`render.js:350-355`) → then generated cover
   must appear (new listener: on poster error, swap in generated cover instead of leaving bare box).
4. Playing: engine mounts as today; CN HTML5 `video.poster = clip.thumb` unchanged (`player.js:110,275`).
5. Segment switch (list click / auto-advance): idle cover only re-renders when playback is closed
   (`closeCourseClip`) — during continuous playback the *next* segment's cover is never shown
   (engines auto-play; FE-10 end-card surfaces between segments when engine pauses at boundary —
   YouTube boundary handler already pauses before advancing, `player.js:577-586`).

## 10. Test plan (gate for the implementing PR)

- **Unit (Node, no browser):** wrapper algorithm cases §5; escaping (`<script>` title → inert text);
  invalid colour → default; missing title/duration/educator fallbacks; CN thumb precedence selector;
  determinism (same input → identical string — snapshot hash per subject fixture lesson).
- **Browser (preview harness, mock accounts):** SE lesson (legacy path), DB lesson (four-tab),
  CN lesson (poster path), each at 1366×768 / 390×844 screenshots; assert no `k.source` text in
  `#course-player`; assert Play starts correct segment/state (existing `course-browser.cjs` flows);
  keyboard-only start; screen-reader label spot-check via accessibility tree dump.
- **Regression suites:** `course-browser.cjs`, `se-integrated.cjs`, `dbms-integrated.cjs`,
  `validate.cjs`, `youtube-provider.cjs` must pass unchanged.
