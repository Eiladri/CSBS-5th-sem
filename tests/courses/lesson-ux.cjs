/* Targeted regression tests for Phases 1-9 UX consolidation (FE-01..FE-26). */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '../..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

// 1. Mobile drawer close control, backdrop & auto-close (FE-04, FE-24)
const html = read('index.html');
assert.ok(html.includes('id="mobile-nav-close"'), 'Mobile drawer must include visible close button');
assert.ok(html.includes('id="sidebar-backdrop"'), 'Mobile drawer must include backdrop scrim');
assert.ok(html.includes('js/courses/cover.js'), 'index.html must load js/courses/cover.js');
const appSrc = read('js/app.js');
assert.ok(appSrc.includes('closeMobileDrawer(false)'), 'Navigation must close mobile drawer');
assert.ok(appSrc.includes('role="progressbar"'), 'bar() must emit progressbar ARIA role');
assert.ok(appSrc.includes('const title = k ? k.title'), 'Resources tiles must use k.title, not k.source (FE-23)');

// 2. Lesson workspace: single-seg dedup, zero-clip pending row, ARIA tabs, no k.source leak (FE-01/02/03/05/12)
const renderSrc = read('js/courses/render.js');
assert.ok(renderSrc.includes('course-pending-row'), 'Zero-clip lessons must render compact pending row (FE-03)');
assert.ok(renderSrc.includes('if(clips.length<=1)return \'\''), 'Single-segment lessons must skip redundant list (FE-02)');
assert.ok(!renderSrc.includes('${k.source?esc(k.source)'), 'Idle cover must not leak k.source (FE-01)');
assert.ok(renderSrc.includes('aria-controls="ltab-panel-overview"'), 'Lesson tabs must have aria-controls (FE-12)');
assert.ok(renderSrc.includes('aria-labelledby="ltab-overview"'), 'Lesson panels must have aria-labelledby (FE-12)');
assert.ok(renderSrc.includes("e.key==='ArrowRight'"), 'Lesson tabs must support arrow-key navigation (FE-12)');

// 3. Layout must not yank tabbed segment list out of tab panel (FE-05)
const layoutSrc = read('js/layout.js');
assert.ok(layoutSrc.includes("!clips.closest('[data-ltab-panel]')"), 'layout.js must keep tabbed segment list in-panel');

// 4. CSS stability: no forced 355px mobile player box (FE-09), 11px .k floor (FE-17), scrollable subject tabs (FE-06)
const courseCss = read('css/course.css');
assert.ok(!courseCss.includes('clamp(355px,84vw,490px)'), 'Forced tall phone player height must be removed (FE-09)');
const baseCss = read('css/base.css');
assert.ok(baseCss.includes('font: 600 11px ui-monospace'), '.k label floor must be 11px (FE-17)');
assert.ok(baseCss.includes('--accent: #ffb08a'), 'Semantic --accent token must be declared in base.css');
const subjCss = read('css/subjects.css');
assert.ok(subjCss.includes('overflow-x:auto'), 'Subject tabs must be horizontally scrollable on mobile (FE-06)');

// 5. Reduced motion scroll guard (FE-24) & ambient pause on video
assert.ok(read('js/learning-path.js').includes('prefers-reduced-motion'), 'jumpPath must respect reduced motion');
assert.ok(read('css/motion.css').includes('body:has(#course-player video)'), 'Ambient must pause for HTML5 video');

// 6. Notes PDF viewer focus trap & return focus (FE-11)
const notesSrc = read('js/notes.js');
assert.ok(notesSrc.includes('previousFocus') && notesSrc.includes("e.key === 'Tab'"), 'PDF viewer must trap focus and restore it');

// 7. Connector hygiene (FE-15)
const connSrc = read('js/connectors.js');
assert.ok(connSrc.includes('width="21" height="21" decoding="async"'), 'Connector logos must declare dimensions');
assert.ok(!connSrc.includes('fallback:'), 'Dead identical-path connector fallback must be removed');

// 8. Studio deep-link from readiness row (FE-22)
const consoleSrc = read('js/creator/console.js');
assert.ok(consoleSrc.includes('console/studio/${c}'), 'Readiness Edit buttons must deep-link to subject in Studio');

// 9. PR #24 invariants: default collapsed sidebar, no Study Library in primary nav, Practice & Tests hub, capability-based pyqExam, Recommended next, curriculum sidebar, balanced Progress panels
assert.ok(appSrc.includes("localStorage.getItem(KEY)!=='0'"), 'Desktop sidebar must default to collapsed');
assert.ok(!appSrc.match(/OWNER_PAGES\s*=.*'library'/), 'Standalone Study library must be removed from OWNER_PAGES');
assert.ok(!appSrc.match(/STUDENT_PAGES\s*=.*'library'/), 'Standalone Study library must be removed from STUDENT_PAGES');
assert.ok(appSrc.includes("OWNER_LINKED = ['library']") && appSrc.includes("'library']"), 'Library route compatibility must be preserved');
assert.ok(appSrc.includes('practiceHub()'), '#bank must route to consolidated practiceHub()');
const pyqSrc = read('js/pyq.js');
assert.ok(pyqSrc.includes('hasAssess||hasIntegrated'), 'pyqExam must use capability-based eligibility (no misleading BS PYQ CTA)');
assert.ok(!pyqSrc.includes('General Practice'), 'Standalone General Practice button must be removed from practiceTabs');
const pagesSrc = read('js/student/pages.js');
assert.ok(pagesSrc.includes('Recommended next') && pagesSrc.includes('studentRecommendations'), 'Student Overview must render Recommended next');
assert.ok(pagesSrc.includes('if(out.length>=3)break'), 'Recommended next must cap at 3');
assert.ok(!read('js/overview.js').includes('Recommended next'), 'Creator Overview must NOT introduce Recommended next');
assert.ok(renderSrc.includes('renderLessonCurriculum') && renderSrc.includes('lesson-ws-grid'), 'Lesson workspace must include persistent curriculum sidebar');
assert.ok(read('css/student.css').includes('align-items:stretch'), 'Progress foot Study Days & Results panels must share equal height');

console.log('PASS: Frontend UX consolidation & PR #24 checks (FE-01..FE-26 + PR #24 invariants)');
