/* Universal Course Engine unit & integration test suite. */
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '../..');
process.chdir(root);

const { validateCourse, validateRegistry } = require(path.join(root, 'js/courses/validation.js'));
const COURSE_SCHEMA = require(path.join(root, 'data/courses/schema.js'));
const COURSE_REGISTRY = require(path.join(root, 'data/courses/registry.js'));
const cnCourse = require(path.join(root, 'data/courses/cn.js'));
const dbCourse = require(path.join(root, 'data/courses/db.js'));
const cnPractice = require(path.join(root, 'data/practice/cn.js'));
const cnAssessments = require(path.join(root, 'data/assessments/cn.js'));
const { parseCsv, csvRowsToCourse } = require(path.join(root, 'scripts/course-manifest.cjs'));

let passed = 0;
function ok(name, fn) {
  fn();
  passed++;
  console.log('  ok  ' + name);
}

// 1. Registry & schema validation
ok('CN and DB courses pass schema validation (with CN thumbnails verified)', () => {
  const covers = fs.readdirSync('assets/videos/covers').map(f => `assets/videos/covers/${f}`);
  const cnRes = validateCourse(cnCourse, { knownThumbnails: covers });
  assert.equal(cnRes.valid, true, JSON.stringify(cnRes.errors));
  const dbRes = validateCourse(dbCourse);
  assert.equal(dbRes.valid, true, JSON.stringify(dbRes.errors));
  const regRes = validateRegistry(COURSE_REGISTRY, { CN: cnCourse, DB: dbCourse });
  assert.equal(regRes.valid, true, JSON.stringify(regRes.errors));
});

ok('Invalid schemas are rejected with exact record and field details', () => {
  const bad = {
    schemaVersion: 2,
    courseId: 'bad id!',
    version: '',
    title: '',
    status: 'invalid-status',
    sources: [{ id: 's1', title: 'S1' }, { id: 's1', title: 'Dup' }],
    units: [{ id: 'u1', number: 1, title: 'U1' }],
    lessons: [{
      id: 'l1',
      unitId: 'missing-unit',
      title: 'L1',
      clips: [{ id: 'c1', sourceId: 'unknown', assetId: 'bad-asset', start: 500, end: 200, thumbnail: '../etc/passwd' }],
      topics: [{ id: 't1', title: 'T1' }, { id: 't1', title: 'Dup topic' }]
    }]
  };
  const res = validateCourse(bad, { knownAssets: ['good-asset'] });
  assert.equal(res.valid, false);
  const fields = res.errors.map(e => e.field);
  assert.ok(fields.includes('schemaVersion'));
  assert.ok(fields.includes('courseId'));
  assert.ok(fields.includes('status'));
  assert.ok(fields.includes('unitId'));
  assert.ok(fields.includes('sourceId'));
  assert.ok(fields.includes('assetId'));
  assert.ok(fields.includes('end'));
  assert.ok(fields.includes('thumbnail'));
  assert.ok(res.errors.some(e => e.message.includes('Duplicate source id')));
  assert.ok(res.errors.some(e => e.message.includes('Duplicate topic id')));
});

ok('Timestamp normalizer distinguishes full-length MP4 vs pre-extracted clip', () => {
  const full = COURSE_SCHEMA.normalizeClip({ id: 'a', start: 140, end: 1316 });
  assert.equal(full.extracted, false);
  assert.equal(full.sourceStart, 140);
  assert.equal(full.sourceEnd, 1316);
  assert.equal(full.start, 140);
  assert.equal(full.end, 1316);

  const extracted = COURSE_SCHEMA.normalizeClip({ id: 'b', mode: 'extracted-clip', sourceStart: 140, sourceEnd: 1316 });
  assert.equal(extracted.extracted, true);
  assert.equal(extracted.sourceStart, 140);
  assert.equal(extracted.sourceEnd, 1316);
  assert.equal(extracted.start, 0);
  assert.equal(extracted.end, 1176);
});

ok('CSV manifest converts Excel/Sheets rows into a valid extracted-clip course', () => {
  const csv = fs.readFileSync('data/courses/templates/course-manifest-template.csv', 'utf8');
  const rows = parseCsv(csv);
  const built = csvRowsToCourse(rows);
  const res = validateCourse(built);
  assert.equal(res.valid, true, JSON.stringify(res.errors));
  assert.equal(built.courseId, 'DB');
  assert.equal(built.lessons[0].clips[0].extracted, true);
  assert.equal(built.lessons[0].clips[0].start, 0);
  assert.equal(built.lessons[0].clips[0].end, 1176);
  assert.equal(built.lessons[0].clips[0].sourceStart, 140);
  assert.equal(built.lessons[0].clips[0].sourceEnd, 1316);
});

// 2. Full browser-context runtime checks (registry, visibility, navigation, progress, rendering)
const ctx = vm.createContext({
  console, URL, Intl, TextEncoder, Date, Math, Object, Array, Set, Map, JSON, Number, String, Boolean, RegExp, Error,
  setTimeout, clearTimeout, setInterval, clearInterval,
  performance: { now: () => 0 },
  location: { hostname: 'csbs-5th-sem.vercel.app', protocol: 'https:', hash: '' },
  history: { state: null, replaceState() {}, pushState() {} },
  document: { querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {} },
  window: { addEventListener() {} },
  matchMedia: () => ({ matches: false }),
  account: { isOwner: false, ready: true, queue() {} },
  st: { done: {}, notes: {}, lab: {}, extra: {}, hours: {}, edits: {}, subjects: {}, learning: {}, pyq: {}, days: {}, profile: {} },
  esc: v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
  safeUrl: x => { try { const u = new URL(x); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } },
  bar: p => `<div class="bar"><i style="width:${p}%"></i></div>`,
  save: () => {},
  markStudyDay: () => {},
  subjectBookmark: () => null,
  studyDescription: () => null,
  subjectExam: () => '',
  pyqStrip: () => '',
  pyqRows: () => [],
  pyqButton: () => '',
  renderSubjectLibrary: () => '',
  all: () => [],
  route: 'subjects/CN'
});
ctx.globalThis = ctx;

for (const f of [
  'data/schedule.js',
  'data/subjects/index.js',
  'data/subjects/DB.js',
  'data/subjects/CN.js',
  'data/courses/schema.js',
  'data/courses/registry.js',
  'js/courses/validation.js',
  'js/courses/registry.js',
  'data/courses/cn.js',
  'data/practice/cn.js',
  'data/assessments/cn.js',
  'data/courses/db.js',
  'js/courses/progress.js',
  'js/courses/navigation.js',
  'js/courses/practice.js',
  'js/courses/assessments.js',
  'js/courses/revision.js',
  'js/courses/resources.js',
  'js/courses/renderer.js',
  'js/courses/player.js',
  'js/courses/engine.js',
  'js/courses/compatibility.js'
]) {
  vm.runInContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f });
}

// Stub minimal subjectShell / subjectNext / section / subjectData helpers
vm.runInContext(`
  function subjectData(c) { return { ...(SUBJECTS[c]||{}), ...(st.subjects[c]||{}), notes: '', activity: [] }; }
  function updateSubject(c, patch) { st.subjects[c] = { ...(st.subjects[c]||{}), ...patch }; }
  function section(t, d, b) { return '<section><h3>' + t + '</h3>' + b + '</section>'; }
  function subjectNext(c, target, title, detail) { return '<section class="next">' + title + '</section>'; }
  const subjectPages = [['overview','Overview'],['chapters','Chapters'],['bank','Practice'],['assessments','Assessments'],['revision','Revision'],['resources','Resources'],['progress','Progress']];
  function subjectShell(c, page, pages, action, opts) {
    const hide = new Set(opts?.hideTabs||[]);
    const active = subjectPages.filter(([id])=>!hide.has(id)).some(([id])=>id===page) ? page : 'overview';
    return '<div class="course-shell" data-course-id="'+c+'">' + pages[active]() + '</div>';
  }
`, ctx);

ok('Student sees published CN but NOT draft DB; owner sees both', () => {
  ctx.account.isOwner = false;
  assert.equal(vm.runInContext('CourseRegistry.isCourseAccessible("CN")', ctx), true);
  assert.equal(vm.runInContext('CourseRegistry.isCourseAccessible("DB")', ctx), false);
  assert.equal(vm.runInContext('CourseEngine.renderCourse("DB")', ctx), null);

  ctx.account.isOwner = true;
  assert.equal(vm.runInContext('CourseRegistry.isCourseAccessible("DB")', ctx), true);
  const dbHtml = vm.runInContext('CourseEngine.renderCourse("DB", "overview")', ctx);
  assert.ok(dbHtml && dbHtml.includes('Draft preview (owner only)'));
  assert.ok(dbHtml.includes('data-course-id="DB"'));
});

ok('Dynamic CN counts match authoritative repository (5 units, 21 lessons, 50 topics, 34 clips)', () => {
  const stats = vm.runInContext('CourseRegistry.getCourseStats(CourseRegistry.getCourse("CN"))', ctx);
  assert.equal(stats.units, 5);
  assert.equal(stats.lessons, 21);
  assert.equal(stats.readingOnlyLessons, 2);
  assert.equal(stats.topics, 50);
  assert.equal(stats.clips, 34);
  assert.equal(stats.estimatedMinutes, 870);
  assert.equal(stats.unitTests, 5);
  assert.equal(stats.mocks, 3);
});

ok('Adjacent video navigation handles segments, lessons, chapters and skips reading-only lessons', () => {
  const res1 = vm.runInContext(`(() => {
    const c = CourseRegistry.getCourse('CN');
    const l4 = CourseRegistry.getLessonById(c, 'cn-l04');
    return CourseNavigation.resolveAdjacentVideo(c, l4, l4.clips.length - 1, 'Segment', 1);
  })()`, ctx);
  assert.equal(res1.lesson.id, 'cn-l06'); // skips reading-only cn-l05!
  assert.deepEqual(Array.from(res1.readingSkipped), [5]);

  const res2 = vm.runInContext(`(() => {
    const c = CourseRegistry.getCourse('CN');
    const l1 = CourseRegistry.getLessonById(c, 'cn-l01');
    return CourseNavigation.resolveAdjacentVideo(c, l1, 0, 'Chapter', 1);
  })()`, ctx);
  assert.equal(res2.lesson.unit, 2);
  assert.equal(res2.clipIndex, 0);
});

ok('Player resolves local dev, Drive streaming, and extracted clips accurately', () => {
  ctx.account.isOwner = true;
  ctx.location.hostname = 'localhost';
  const localSrc = vm.runInContext(`(() => {
    const c = CourseRegistry.getCourse('CN');
    const l = CourseRegistry.getLessonById(c, 'cn-l01');
    return CoursePlayer.resolveSource(c, l, l.clips[0]);
  })()`, ctx);
  assert.equal(localSrc.kind, 'local-dev');
  assert.equal(localSrc.url, 'assets/videos/cn.mp4');

  ctx.account.isOwner = false;
  ctx.location.hostname = 'csbs-5th-sem.vercel.app';
  const driveSrc = vm.runInContext(`(() => {
    const c = CourseRegistry.getCourse('CN');
    const l = CourseRegistry.getLessonById(c, 'cn-l01');
    return CoursePlayer.resolveSource(c, l, l.clips[0]);
  })()`, ctx);
  assert.equal(driveSrc.kind, 'drive-stream');
  assert.equal(driveSrc.url, '/api/video?asset=cn-full');
  assert.equal(driveSrc.requiresAuth, true);
});

ok('Progress for CN and DB stay independent with 5 separate metrics', () => {
  vm.runInContext(`
    st.subjects = {
      CN: { courseV2: { lessons: { 'cn-l01': { completed: true, completedDate: '2026-12-20' } }, tests: { 1: { score: 18 } }, revision: { 'cn-l01-1': true }, bank: {}, mocks: {}, playback: {} } },
      DB: { courseV2: { lessons: { 'db-l01': { completed: true, completedDate: '2026-12-21' } }, tests: {}, revision: {}, bank: {}, mocks: {}, playback: {} } }
    };
  `, ctx);
  const cnProg = vm.runInContext('CourseProgress.getCourseProgress(CourseRegistry.getCourse("CN"))', ctx);
  const dbProg = vm.runInContext('CourseProgress.getCourseProgress(CourseRegistry.getCourse("DB"))', ctx);
  const cnAssess = vm.runInContext('CourseProgress.getAssessmentStats(CourseRegistry.getCourse("CN"))', ctx);
  const cnVideo = vm.runInContext('CourseProgress.getVideoStats(CourseRegistry.getCourse("CN"))', ctx);
  const cnRev = vm.runInContext('CourseProgress.getRevisionStats(CourseRegistry.getCourse("CN"))', ctx);

  assert.equal(cnProg.done, 1);
  assert.equal(cnProg.total, 21);
  assert.equal(dbProg.done, 1);
  assert.equal(dbProg.total, 10);
  assert.equal(cnAssess.testsPassed, 1);
  assert.equal(cnVideo.done, 0); // completing a lesson does NOT fabricate video completion!
  assert.equal(cnRev.done, 1);
  assert.equal(cnRev.total, 3);

  // Changing clip bounds invalidates incompatible saved position safely
  vm.runInContext(`CourseProgress.saveClipPosition('CN', 'cn-l01', 0, { id: 'cn-l01-1', start: 121, end: 569 }, 300, false)`, ctx);
  assert.equal(vm.runInContext(`CourseProgress.getClipPosition('CN', 'cn-l01', 0, { id: 'cn-l01-1', start: 121, end: 569 })`, ctx), 300);
  assert.equal(vm.runInContext(`CourseProgress.getClipPosition('CN', 'cn-l01', 0, { id: 'cn-l01-1', start: 0, end: 448 })`, ctx), 0);
});

ok('Lesson renderer handles video-only course without fake quizzes or practice', () => {
  ctx.account.isOwner = true;
  ctx.route = 'subjects/DB/db-l02';
  const html = vm.runInContext('CourseEngine.renderCourse("DB", "db-l02")', ctx);
  assert.ok(html.includes('ER Model'));
  assert.ok(html.includes('id="course-player"'));
  assert.ok(!html.includes('Closed-book recall'));
  assert.ok(!html.includes('Exam practice'));
  assert.ok(html.includes('Mark complete'));
});

ok('CN legacy compatibility globals remain functional on top of universal engine', () => {
  assert.equal(vm.runInContext('CN_UNITS.length', ctx), 5);
  assert.equal(vm.runInContext('CN_COURSE.lessons.length', ctx), 21);
  assert.equal(vm.runInContext('CN_MOCKS.length', ctx), 3);
  assert.equal(vm.runInContext('CN_EXTRA.length', ctx), 25);
  assert.equal(vm.runInContext('cnProgress().done', ctx), 1);
  assert.equal(vm.runInContext('cnPath("cn-l03")', ctx), 'subjects/CN/cn-l03');
  assert.deepEqual(JSON.parse(vm.runInContext('JSON.stringify(cnLessonStep("subjects/CN/cn-l03/write"))', ctx)), { id: 'cn-l03', step: 'write' });
});

console.log(`PASS: ${passed} universal course engine checks`);
