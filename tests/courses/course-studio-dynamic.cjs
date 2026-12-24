/* Course Studio dynamic curriculum checks: run with node tests/courses/course-studio-dynamic.cjs
   Covers the shared draft helpers in js/creator/console.js (add/delete/move lesson, stable IDs,
   dependent-reference detection, clean full-course export) against synthetic fixtures and all
   seven published subjects, plus the Studio sidebar CSS and creator-only wiring contract.
   DOM-level chapter/subject switching behaviour is covered by the static checks below and the
   manual browser checklist in the PR; the helpers themselves are pure and tested directly. */
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');
const { readCourse, validateFile } = require('../../tools/courses/validate.cjs');

const ROOT = path.resolve(__dirname, '../..');

/* ---------- Load the pure Studio draft helpers ---------- */
const consoleSrc = fs.readFileSync(path.join(ROOT, 'js/creator/console.js'), 'utf8');
const cut = consoleSrc.indexOf('\nfunction mountCourseStudio(');
assert.ok(cut > 0, 'mountCourseStudio anchor not found in js/creator/console.js');
const sandbox = { console };
vm.createContext(sandbox);
vm.runInContext(consoleSrc.slice(0, cut), sandbox);
const H = sandbox;
for (const fn of ['studioSyncCourse', 'studioFindLesson', 'studioNextLessonId', 'studioAddLesson',
  'studioDeleteLesson', 'studioMoveLesson', 'studioDependents', 'studioDraftIssues',
  'studioApplyLessonMetadata', 'studioApplyLessonVideo', 'studioCleanExportDef']) {
  assert.strictEqual(typeof H[fn], 'function', `helper ${fn} is not defined`);
}

const L = (id, title, pyq, clips) => ({ id, title, pyq, clips: clips || [], notice: 'Video resource pending.', topics: [{ id: id + '-t1', title, objective: '' }] });
function makeCourse(id, units, extra = {}) {
  const k = { id, subject: id.toUpperCase(), title: id + ' course', units: units.map((ls, i) => ({ number: i + 1, title: `Chapter ${i + 1}`, lessons: ls })), ...extra };
  return H.studioSyncCourse(k);
}
const byId = (k, id) => k.lessons.find(l => l.id === id);
const norm = x => JSON.parse(JSON.stringify(x)); // vm-realm arrays fail deepStrictEqual prototype checks


/* ---------- BS-shaped fixture: add to existing + empty chapter, edit, delete, no ID reuse ---------- */
let bs = makeCourse('bs', [
  [L('bs-l01', 'Nature & Purpose', 1), L('bs-l02', 'Strategy & Management', 2), L('bs-l03', 'Vision & Mission', 3), L('bs-l04', 'SWOT Analysis', 4)],
  []
]);
const used = new Set(bs.lessons.map(l => l.id)); // persistent per-subject tombstone set, as in the Studio draft

const added = H.studioAddLesson(bs, 1, used, new Set());
assert.strictEqual(added.id, 'bs-l05', 'new ID continues the subject sequence');
assert.strictEqual(bs.units[0].lessons.at(-1).id, 'bs-l05', 'added at the end of the chosen chapter');
assert.strictEqual(added.pyq, 5, 'new lesson gets the next unused PYQ number');
assert.ok(added.topics[0] && added.topics[0].id, 'new lesson has an editable topic');

H.studioApplyLessonMetadata(bs, 'bs-l05', 'Merged unit overview', 'Explain the unit map');
assert.strictEqual(byId(bs, 'bs-l05').title, 'Merged unit overview');
assert.strictEqual(byId(bs, 'bs-l05').topics[0].objective, 'Explain the unit map');
const vid = H.studioApplyLessonVideo(bs, 'bs-l05', 'dQw4w9WgXcQ', [
  { title: 'Intro', startSec: 0, endSec: 60 }, { title: 'Deep dive', startSec: 60, endSec: 180 }
], 'Merged unit overview');
assert.deepStrictEqual(norm(byId(bs, 'bs-l05').clips.map(c => c.id)), ['bs-l05-0', 'bs-l05-1'], 'segments follow the <lesson>-<i> convention');
assert.ok(bs.media[vid.assetId], 'video registers a media asset');
assert.ok(bs.sources.some(s => s.id === vid.sourceId && s.ref === 'dQw4w9WgXcQ'), 'video registers its source');
assert.strictEqual(byId(bs, 'bs-l05').notice, undefined, 'notice-only placeholder is dropped once clips exist');

const addedEmpty = H.studioAddLesson(bs, 2, used, new Set());
assert.strictEqual(addedEmpty.id, 'bs-l06', 'add works in an empty chapter');
assert.strictEqual(bs.units[1].lessons.length, 1);

const progress = { 'bs-l01': true, 'bs-l02': true, 'bs-l03': false }; // helpers never receive this store
const del = H.studioDeleteLesson(bs, 'bs-l02', []);
assert.strictEqual(del.selectedId, 'bs-l03', 'deleting the active lesson selects the next remaining one');
assert.strictEqual(del.selectedChapter, 1);
assert.strictEqual(del.dependents.length, 0, 'no dependents in the BS-shaped fixture');
assert.ok(!bs.lessons.some(l => l.id === 'bs-l02'), 'lesson removed from the draft');
assert.strictEqual(byId(bs, 'bs-l03').pyq, 3, 'remaining lessons are not renumbered');
assert.strictEqual(byId(bs, 'bs-l01').pyq, 1);
assert.strictEqual(progress['bs-l02'], true, 'historical progress record is untouched by draft operations');

const delOnly = H.studioDeleteLesson(bs, 'bs-l06', []);
assert.strictEqual(delOnly.selectedId, '', 'deleting the only lesson in a chapter selects nothing');
assert.strictEqual(bs.units[1].lessons.length, 0, 'chapter is empty but still accepts new lessons');
const reAdded = H.studioAddLesson(bs, 2, used, new Set());
assert.notStrictEqual(reAdded.id, 'bs-l06', 'a deleted ID is never reused');
assert.strictEqual(reAdded.id, 'bs-l07');

/* Delete the final lesson of the course, then add again. */
for (const id of bs.lessons.map(l => l.id)) H.studioDeleteLesson(bs, id, []);
assert.strictEqual(bs.lessons.length, 0, 'course can be emptied in the draft');
const again = H.studioAddLesson(bs, 1, used, new Set());
assert.strictEqual(bs.lessons.length, 1, 'adding still works after deleting everything');
assert.ok(!['bs-l01', 'bs-l02', 'bs-l03', 'bs-l04', 'bs-l05', 'bs-l06', 'bs-l07'].includes(again.id), 'ID sequence keeps advancing, never renumbers');

/* ---------- Reorder: IDs and PYQ numbers unchanged, boundaries guarded ---------- */
let ord = makeCourse('bs', [[L('bs-l01', 'A', 1), L('bs-l02', 'B', 2), L('bs-l03', 'C', 3)]]);
assert.strictEqual(H.studioMoveLesson(ord, 'bs-l02', -1), true);
assert.deepStrictEqual(norm(ord.units[0].lessons.map(l => l.id)), ['bs-l02', 'bs-l01', 'bs-l03'], 'move swaps within the chapter only');
assert.strictEqual(byId(ord, 'bs-l02').pyq, 2, 'PYQ number unchanged by reorder');
assert.strictEqual(H.studioMoveLesson(ord, 'bs-l02', -1), false, 'cannot move above the first lesson');
assert.strictEqual(H.studioMoveLesson(ord, 'bs-l03', 1), false, 'cannot move below the last lesson');
assert.strictEqual(H.studioFindLesson(ord, 'bs-l0x'), null, 'unknown lesson resolves to null');

/* ---------- DB/CN-shaped fixture: dependent references detected, shared data preserved ---------- */
let db = makeCourse('db', [[
  L('db-l01', 'DB One', 1, [{ id: 'db-l01-0', title: 'S', asset: 'rk1', start: 0, end: 60 }]),
  L('db-l02', 'DB Two', 2, [{ id: 'db-l02-0', title: 'S', asset: 'rk1', start: 0, end: 60 }])
]], {
  media: { rk1: { title: 'Lecture', provider: 'youtube' } },
  questions: [{ id: 'DB-Q1', lessonId: 'db-l02' }],
  syllabus: { items: [{ title: 'DBMS Intro', lessons: ['db-l01', 'db-l02'] }] },
  sessions: ['db-l02', null, 'db-l01'],
  pyqClips: { 'DB-P1': 'db-l02-0' }
});
const pyqRows = [{ id: 'DB-P1', lesson: 2 }, { id: 'DB-P2', lesson: 2 }];
const deps = H.studioDependents(db, byId(db, 'db-l02'), pyqRows);
assert.ok(deps.some(d => d.includes('DB-Q1')), 'MCQ link reported');
assert.ok(deps.some(d => d.includes('DBMS Intro')), 'syllabus link reported');
assert.ok(deps.some(d => d.includes('DB-P1')), 'PYQ clip link reported');
assert.ok(deps.some(d => d.includes('DB-P2')), 'PYQ bank mapping reported');
H.studioDeleteLesson(db, 'db-l02', pyqRows);
assert.strictEqual(db.questions.length, 1, 'assessment questions are not deleted with the lesson');
assert.strictEqual(db.syllabus.items[0].lessons.length, 2, 'syllabus definitions are preserved for the creator to resolve');
assert.ok(db.media.rk1, 'shared media asset is never deleted');
const issues = H.studioDraftIssues(db, pyqRows).join('\n');
assert.ok(issues.includes('DB-Q1'), 'orphaned question is surfaced by validation');
assert.ok(issues.includes('db-l02-0'), 'orphaned PYQ segment is surfaced by validation');
assert.ok(issues.includes('missing lesson number 2'), 'orphaned PYQ mapping is surfaced by validation');
assert.strictEqual(byId(db, 'db-l01').pyq, 1, 'unchanged lesson keeps its PYQ number after a neighbour is deleted');

/* ---------- All seven subjects: shared add/delete/move path + clean export validates ---------- */
function builtLike(def) {
  const k = JSON.parse(JSON.stringify(def));
  let gi = 0;
  k.units.forEach((u, ui) => {
    u.number = ui + 1;
    (u.lessons || []).forEach(l => {
      l.unit = ui + 1;
      l.quiz = (l.topics || []).filter(t => t.quiz);
      const secs = (l.clips || []).reduce((s, c) => s + ((c.end ?? 0) - (c.start || 0)), 0);
      l.minutes = l.minutes ?? (secs ? Math.ceil(secs / 60) : null);
      if (l.pyq === undefined) l.pyq = gi + 1;
      gi++;
    });
    if (u.test) { u.test.unit = ui + 1; u.test.total = 99; }
  });
  k.lessons = k.units.flatMap(u => u.lessons);
  k.tests = k.units.filter(u => u.test).map(u => u.test);
  return k;
}
let bsExported = null;
for (const code of ['BS', 'SE', 'DB', 'CN', 'ML', 'ERP', 'CO']) {
  const def0 = readCourse(fs.readFileSync(path.join(ROOT, 'data/courses', code + '.js'), 'utf8'), code + '.js');
  const k = builtLike(def0);
  const origIds = new Set(k.lessons.map(l => l.id));
  const usedIds = new Set(origIds);
  const before = k.lessons.length;

  const nl = H.studioAddLesson(k, 1, usedIds, new Set());
  assert.ok(nl && !origIds.has(nl.id), `${code}: new lesson ID is unique`);
  assert.strictEqual(k.lessons.length, before + 1, `${code}: lesson count grows`);
  H.studioApplyLessonMetadata(k, nl.id, `${code} Studio-added lesson`, 'Describe the outcome');
  if (code !== 'CN') {
    H.studioApplyLessonVideo(k, nl.id, 'dQw4w9WgXcQ', [{ title: 'Overview', startSec: 0, endSec: 120 }], `${code} Studio-added lesson`);
  }

  assert.strictEqual(H.studioMoveLesson(k, nl.id, -1), true, `${code}: reorder works`);
  const afterMove = H.studioFindLesson(k, nl.id);
  assert.strictEqual(afterMove.index, k.units[0].lessons.length - 2, `${code}: lesson appended last, then moved up exactly one place`);
  assert.deepStrictEqual(new Set(k.lessons.map(l => l.id)), new Set([...origIds, nl.id]), `${code}: reorder changes no lesson IDs`);

  const tmpDel = H.studioAddLesson(k, 1, usedIds, new Set());
  H.studioDeleteLesson(k, tmpDel.id, []);
  assert.ok(!k.lessons.some(l => l.id === tmpDel.id), `${code}: delete removes the lesson`);
  assert.deepStrictEqual(new Set(k.lessons.map(l => l.id)), new Set([...origIds, nl.id]), `${code}: delete removes no other lesson`);
  const reAdd = H.studioAddLesson(k, 1, usedIds, new Set());
  assert.notStrictEqual(reAdd.id, tmpDel.id, `${code}: deleted ID is not reused`);

  const exported = H.studioCleanExportDef(k);
  assert.ok(!('lessons' in exported) && !('tests' in exported), `${code}: derived fields stripped from export`);
  assert.ok(exported.units.every(u => !('number' in u)), `${code}: unit numbers stripped from export`);
  const expIds = exported.units.flatMap(u => u.lessons).map(l => l.id);
  assert.strictEqual(new Set(expIds).size, expIds.length, `${code}: exported IDs unique`);
  for (const id of origIds) assert.ok(expIds.includes(id), `${code}: original ID ${id} preserved in export`);
  assert.ok(expIds.includes(nl.id) && expIds.includes(reAdd.id), `${code}: added lessons present in export`);
  const tmpJs = path.join(os.tmpdir(), `studio-export-${code}.js`);
  fs.writeFileSync(tmpJs, 'defineCourse(' + JSON.stringify(exported) + ');');
  const errs = validateFile(tmpJs).filter(x => x.level === 'error');
  assert.deepStrictEqual(errs, [], `${code}: exported curriculum must validate clean\n${JSON.stringify(errs, null, 1)}`);
  fs.rmSync(tmpJs, { force: true });
  if (code === 'BS') bsExported = exported;
}

/* ---------- Full-course JSON round-trip through the existing importer (dry run) ---------- */
const tmpJson = path.join(os.tmpdir(), 'bs-course-studio-export.json');
fs.writeFileSync(tmpJson, JSON.stringify(bsExported, null, 2));
const importerOut = execFileSync(process.execPath, [path.join(ROOT, 'tools/courses/import.cjs'), tmpJson, '--dry-run'], { encoding: 'utf8' });
assert.ok(importerOut.includes('Dry run valid'), 'importer accepts the full-course export');
fs.rmSync(tmpJson, { force: true });

/* ---------- Static contract: layout hotfix, tree controls, creator-only gate ---------- */
const css = fs.readFileSync(path.join(ROOT, 'css/course.css'), 'utf8');
const baseCss = fs.readFileSync(path.join(ROOT, 'css/base.css'), 'utf8');
assert.match(baseCss, /aside \{\s*width: 232px/, 'root-cause guard: base.css still styles the app sidebar aside (hotfix must scope around it, not change it)');
assert.match(css, /\.studio-shell\{[^}]*grid-template-columns:minmax\(340px,380px\)\s+minmax\(0,1fr\)[^}]*gap:16px[^}]*align-items:start/, 'desktop grid: 340–380px panel, fluid editor, 16px gap, top-aligned');
assert.match(css, /\.studio-shell>\*\{[^}]*min-width:0[^}]*width:100%[^}]*max-width:none[^}]*box-sizing:border-box/, 'both panels fill their grid columns (no dead space beside the curriculum panel)');
assert.match(css, /\.studio-shell>aside\{[^}]*height:auto[^}]*position:static[^}]*display:block/, 'curriculum aside is neutralised from the global 232px/100vh/sticky/flex app-sidebar rule');
assert.match(css, /\.studio-shell aside input,\.studio-shell aside select\{width:100%/, 'subject selector and lesson search are full-width');
assert.match(css, /\.studio-tree\{[^}]*overflow-y:auto/, 'curriculum tree scrolls independently');
assert.match(css, /overflow-x:hidden/, 'no horizontal overflow in the tree');
assert.match(css, /overflow-wrap:anywhere/, 'long chapter/lesson titles wrap');
assert.match(css, /@media\(max-width:1100px\)\{[^}]*\.studio-shell\{grid-template-columns:minmax\(260px,300px\)/, 'mid-width screens narrow the panel instead of stacking prematurely');
assert.match(css, /@media\(max-width:860px\)\{[^}]*\.studio-shell\{grid-template-columns:minmax\(0,1fr\)\}/, 'small screens stack curriculum above editor');
assert.match(css, /\.studio-lesson-btn\[aria-current="true"\]/, 'selected-lesson highlight preserved');
assert.match(css, /\.studio-lesson-menu\{[^}]*position:fixed/, 'contextual lesson menu is fixed-positioned so the scrolling tree cannot clip it');
assert.match(css, /\.studio-meta input,\.studio-meta textarea\{[^}]*width:100%/, 'title/objective fields use the full editor width');
assert.match(css, /\.studio-seg-row input\{[^}]*width:100%/, 'segment inputs fill their sized tracks');
assert.match(css, /\.console-tabs\{[^}]*overflow:visible/, 'console tab labels can never be clipped by a scrollport');
assert.ok(!css.includes('.console-tabs{flex-wrap:nowrap;overflow-x:auto'), 'tab row no longer uses a nowrap scroll strip that visually clips the last tab');

assert.strictEqual((consoleSrc.match(/function mountCourseStudio/g) || []).length, 1, 'single shared Course Studio mount (no parallel engine)');
assert.match(consoleSrc, /if\(!root\|\|!account\.isOwner\)return/, 'Studio is owner-gated before anything renders');
assert.match(consoleSrc, /data-add-lesson/, 'contextual add-lesson control is rendered');
assert.match(consoleSrc, /data-lesson-menu/, 'compact three-dot lesson menu trigger is rendered');
assert.match(consoleSrc, /id="cs-lesson-menu"/, 'shared contextual menu element exists');
assert.match(consoleSrc, /data-menu-action="up"/, 'menu offers Move up');
assert.match(consoleSrc, /data-menu-action="down"/, 'menu offers Move down');
assert.match(consoleSrc, /data-menu-action="delete"/, 'menu offers Delete lesson');
assert.ok(!/data-move-lesson|data-delete-lesson/.test(consoleSrc), 'permanent per-lesson buttons are gone (title keeps the row width)');
assert.match(consoleSrc, /function moveLessonUI/, 'reorder handler preserved behind the menu');
assert.match(consoleSrc, /function deleteLessonUI/, 'delete handler (with confirmation) preserved behind the menu');
assert.match(consoleSrc, /toggleLessonMenu/, 'menu toggle wiring exists');
assert.match(consoleSrc, /closeLessonMenu\(\)/, 'menu closes on re-render and dismissal paths');
assert.match(consoleSrc, /class="studio-actions"/, 'validate/preview/export controls are grouped in one action area');
assert.match(consoleSrc, /id="cs-lesson-title-input"/, 'title editing is part of the editor');
assert.match(consoleSrc, /id="cs-export-full"/, 'full-course JSON export exists');
assert.match(consoleSrc, /studioAddLesson\(k,ch,state\.usedIds/, 'add uses the persistent per-subject used-ID set');
assert.match(consoleSrc, /const drafts=new Map\(\)/, 'per-subject drafts are retained across subject switches');
assert.match(consoleSrc, /captureBuffer\(\)/, 'unsaved editor state is captured before lesson/subject switches');
assert.match(consoleSrc, /CN uses private-stream HTML5 playback/, 'CN private-stream guard text preserved');
assert.ok(!/loadedCourses\.set|loadedCourses\.delete/.test(consoleSrc), 'Studio never replaces the published course objects');

console.log('PASS: Course Studio dynamic curriculum (add/delete/reorder, stable IDs, dependents, export/import round-trip, all 7 subjects, sidebar + creator-only contract)');
