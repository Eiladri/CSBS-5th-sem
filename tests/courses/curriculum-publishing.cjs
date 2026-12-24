/* Universal curriculum publishing (frontend pure logic): run with node tests/courses/curriculum-publishing.cjs
   Covers studioPublishDiff (publication summary), remote sync helpers (payload validity, asset-change
   detection for safe resume pruning) and the static wiring contract. Database/RPC behaviour is covered
   by tests/permissions/curriculum.cjs against a real Postgres (PGlite). */
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '../..');
const norm = x => JSON.parse(JSON.stringify(x));

/* ---------- Load Studio draft helpers from js/creator/console.js ---------- */
const consoleSrc = fs.readFileSync(path.join(ROOT, 'js/creator/console.js'), 'utf8');
const cut = consoleSrc.indexOf('\nfunction mountCourseStudio(');
assert.ok(cut > 0, 'mountCourseStudio anchor not found');
const s1 = { console };
vm.createContext(s1);
vm.runInContext(consoleSrc.slice(0, cut), s1);
const H = s1;
for (const fn of ['studioSyncCourse', 'studioCleanExportDef', 'studioPublishDiff']) {
  assert.strictEqual(typeof H[fn], 'function', fn + ' missing');
}

const L = (id, title, clips = []) => ({ id, title, clips, topics: [{ id: id + '-t1', title, objective: '' }] });
const C = (id, asset, start, end) => ({ id, title: id, asset, start, end });
function built(id, units, extra = {}) {
  const k = { id, subject: id.toUpperCase(), title: id, units: units.map((ls, i) => ({ title: 'Ch ' + (i + 1), lessons: ls })), ...extra };
  return H.studioSyncCourse(k);
}
const media = { v1: { title: 'V1', provider: 'youtube' }, v2: { title: 'V2', provider: 'youtube' } };
const oldK = built('bs', [[
  L('bs-l01', 'Intro', [C('bs-l01-0', 'v1', 0, 60), C('bs-l01-1', 'v1', 60, 180)]),
  L('bs-l02', 'Deep dive', [C('bs-l02-0', 'v1', 0, 90)])
]], { media, sources: [] });

/* Identical curricula: empty diff. Derived-field noise (quiz/minutes/unit) must not register. */
{
  const d = H.studioPublishDiff(oldK, H.studioSyncCourse(H.studioCloneCourse(oldK)));
  assert.deepEqual(norm([d.lessonsAdded, d.lessonsRemoved, d.lessonsModified, d.segmentsAdded, d.segmentsRemoved, d.segmentsModified]),
    [[], [], [], [], [], []], 'identical curricula produce an empty diff');
}
/* Add / remove / retitle / retime / asset-swap are classified by stable ID. */
{
  const next = built('bs', [[
    L('bs-l01', 'Intro (renamed)', [C('bs-l01-0', 'v2', 0, 60), C('bs-l01-1', 'v1', 70, 200)]),
    L('bs-l03', 'Brand new', [C('bs-l03-0', 'v1', 0, 30)])
  ]], { media, sources: [] });
  const d = H.studioPublishDiff(oldK, next);
  assert.deepEqual(norm(d.lessonsAdded), ['bs-l03']);
  assert.deepEqual(norm(d.lessonsRemoved), ['bs-l02']);
  assert.deepEqual(norm(d.lessonsModified), ['bs-l01']);
  assert.deepEqual(norm(d.segmentsAdded), ['bs-l03-0']);
  assert.deepEqual(norm(d.segmentsRemoved), ['bs-l02-0']);
  assert.deepEqual(norm(d.segmentsModified).sort(), ['bs-l01-0', 'bs-l01-1']);
  assert.equal(d.lessonTitles['bs-l03'], 'Brand new');
}
/* Acceptance scenario shape: one segment added inside an existing lesson. */
{
  const next = H.studioSyncCourse(H.studioCloneCourse(oldK));
  next.lessons.find(l => l.id === 'bs-l02').clips.push(C('bs-l02-1', 'v1', 90, 150));
  const d = H.studioPublishDiff(oldK, next);
  assert.deepEqual(norm(d.lessonsAdded), []);
  assert.deepEqual(norm(d.segmentsAdded), ['bs-l02-1']);
  assert.deepEqual(norm(d.lessonsModified), ['bs-l02'], 'the hosting lesson counts as modified');
}
/* Reorder only: no adds/removes/modifications (IDs are stable, order is presentation). */
{
  const next = H.studioSyncCourse(H.studioCloneCourse(oldK));
  next.units[0].lessons.reverse();
  H.studioSyncCourse(next); // moveLessonUI re-syncs after splicing, exactly like this
  const d = H.studioPublishDiff(oldK, next);
  assert.deepEqual(norm([d.lessonsAdded, d.lessonsRemoved, d.lessonsModified, d.segmentsAdded, d.segmentsRemoved, d.segmentsModified]),
    [[], [], [], [], [], []], 'reorder alone creates no diff entries');
  assert.deepEqual(norm(next.lessons.map(l => l.id)), ['bs-l02', 'bs-l01']);
}

/* ---------- Load remote sync helpers from js/courses/remote.js ---------- */
const store = new Map();
const saved = [];
const s2 = {
  console,
  localStorage: { getItem: k => (store.has(k) ? store.get(k) : null), setItem: (k, v) => store.set(k, v) },
  location: { hash: '#home' },
  loadedCourses: new Map(),
  defineCourse: def => { s2.loadedCourses.set(def.subject, def) },
  courseState: () => ({ playback: { 'bs-l01-0': { at: 50, start: 0, end: 60 }, 'bs-l01-1': { at: 9, start: 60, end: 180 } }, lessons: {} }),
  courseSave: (subject, patch) => saved.push({ subject, patch }),
  account: { ready: true, previewing: false, client: null }
};
vm.createContext(s2);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js/courses/remote.js'), 'utf8'), s2);
const R = s2;
for (const fn of ['remotePayloadValid', 'remoteChangedAssetClips', 'remotePrunePlayback', 'remoteApply']) {
  assert.strictEqual(typeof R[fn], 'function', fn + ' missing');
}

assert.equal(R.remotePayloadValid({ schema: 1, subject: 'BS', units: [{ lessons: [{ id: 'x' }] }] }, 'BS'), true);
assert.equal(R.remotePayloadValid({ schema: 2, subject: 'BS', units: [{ lessons: [{}] }] }, 'BS'), false, 'wrong schema rejected');
assert.equal(R.remotePayloadValid({ schema: 1, subject: 'DB', units: [{ lessons: [{}] }] }, 'BS'), false, 'subject mismatch rejected');
assert.equal(R.remotePayloadValid({ schema: 1, subject: 'BS', units: [{ lessons: [] }] }, 'BS'), false, 'lesson-less payload rejected');
assert.equal(R.remotePayloadValid(null, 'BS'), false);

const defA = { video: 'v1', units: [{ lessons: [{ id: 'bs-l01', clips: [{ id: 'bs-l01-0', start: 0, end: 60 }, { id: 'bs-l01-1', asset: 'v1', start: 60, end: 180 }] }] }] };
const defB = { video: 'v1', units: [{ lessons: [{ id: 'bs-l01', clips: [{ id: 'bs-l01-0', start: 10, end: 70 }, { id: 'bs-l01-1', asset: 'v2', start: 60, end: 180 }, { id: 'bs-l01-2', asset: 'v9', start: 0, end: 5 }] }] }] };
assert.deepEqual(norm(R.remoteChangedAssetClips(defA, defB)), ['bs-l01-1'],
  'only the asset-replaced segment is flagged; retiming and additions are not');
const defC = { video: 'v2', units: [{ lessons: [{ id: 'bs-l01', clips: [{ id: 'bs-l01-0', start: 0, end: 60 }] }] }] };
assert.deepEqual(norm(R.remoteChangedAssetClips(defA, defC)), ['bs-l01-0'], 'course-default video change counts as asset change');
assert.deepEqual(norm(R.remoteChangedAssetClips(null, defB)), [], 'no previous def, no pruning candidates');

saved.length = 0;
R.remotePrunePlayback('BS', defA, defB);
assert.equal(saved.length, 1, 'playback pruning saves exactly once');
assert.ok(!('bs-l01-1' in saved[0].patch.playback), 'resume point on replaced video is dropped');
assert.ok('bs-l01-0' in saved[0].patch.playback, 'resume point on retimed (same-video) segment is kept for engine remapping');

/* remoteApply swaps the engine course, caches last-known-good, records the version. */
s2.loadedCourses.clear(); store.clear(); saved.length = 0;
const payload = { schema: 1, id: 'bs', subject: 'BS', title: 'BS', units: [{ title: 'Ch 1', lessons: [{ id: 'bs-l01', title: 'Intro', clips: [{ id: 'bs-l01-0', asset: 'v2', start: 0, end: 60 }] }] }] };
R.remoteApply('BS', payload, 7);
assert.equal(s2.loadedCourses.get('BS').subject, 'BS', 'engine course replaced');
assert.equal(JSON.parse(store.get('remoteCurriculum:v1:BS')).version, 7, 'payload cached as last-known-good');
vm.runInContext('globalThis.__remoteCurricula = remoteCurricula', s2); // const bindings are not sandbox properties
assert.equal(s2.__remoteCurricula.versions.BS, 7, 'applied version is tracked for cheap revalidation');

/* If the engine rejects a payload, remoteApply must report failure and record nothing —
   otherwise the version is stranded as "seen" and the subject never syncs again. */
{
  const realDefine = s2.defineCourse, realWarn = console.warn;
  console.warn = () => {}; // the rejection path warns; keep test output clean
  s2.defineCourse = () => { /* simulate engine rejection: loadedCourses untouched */ };
  const ok = R.remoteApply('BS', payload, 8);
  assert.equal(ok, false, 'engine-rejected payload reports failure');
  assert.equal(s2.__remoteCurricula.versions.BS, 7, 'rejected version is not recorded');
  assert.equal(JSON.parse(store.get('remoteCurriculum:v1:BS')).version, 7, 'rejected payload is not cached');
  s2.defineCourse = realDefine;
  // The real buildCourse always returns a fresh object; clone so the mock behaves likewise.
  assert.equal(R.remoteApply('BS', JSON.parse(JSON.stringify(payload)), 8), true, 'accepted payload reports success');
  assert.equal(s2.__remoteCurricula.versions.BS, 8);
  console.warn = realWarn;
}

/* Render coordination: never rebuild under an actively watching student, but DO rebuild
   right after a page load (no interaction yet), and once off the lesson route. */
{
  let renders = 0;
  s2.render = () => { renders++ };
  const RC = s2.__remoteCurricula;
  s2.location.hash = '#subjects/BS/bs-l01'; RC.interacted = true;
  R.remoteRenderSoon();
  assert.equal(renders, 0, 'no re-render while a lesson is actively open');
  assert.equal(RC.pendingRender, true, 'deferred render is remembered');
  s2.location.hash = '#subjects/BS';
  R.remoteRenderSoon();
  assert.equal(renders, 1, 're-renders once the student leaves the lesson');
  assert.equal(RC.pendingRender, false);
  s2.location.hash = '#subjects/BS/bs-l01'; RC.interacted = false; // fresh page load, nothing played yet
  R.remoteRenderSoon();
  assert.equal(renders, 2, 'fresh load on a lesson route re-renders with swapped data (safe boundary)');
}

/* ---------- Static contract: wiring, no credentials, migration alignment ---------- */
const remoteSrc = fs.readFileSync(path.join(ROOT, 'js/courses/remote.js'), 'utf8');
assert.match(remoteSrc, /from\('curriculum_published'\)/, 'student sync reads the published table');
assert.match(remoteSrc, /curriculum_published.*version/, 'sync checks versions before downloading payloads');
assert.ok(!/from\('curriculum_drafts'\)|from\('curriculum_versions'\)/.test(remoteSrc), 'students never read drafts/history tables');
assert.match(consoleSrc, /rpc\('curriculum_save_draft'/, 'Studio saves drafts via RPC');
assert.match(consoleSrc, /rpc\('curriculum_publish'/, 'Studio publishes via RPC');
assert.match(consoleSrc, /rpc\('curriculum_rollback'/, 'Studio rolls back via RPC');
assert.match(consoleSrc, /rpc\('curriculum_history'/, 'Studio reads history via RPC');
assert.match(consoleSrc, /id="cs-save-draft"/, 'Save Draft control exists');
assert.match(consoleSrc, /id="cs-publish"/, 'Publish Changes control exists');
assert.match(consoleSrc, /id="cs-history-btn"/, 'Version History control exists');
assert.match(consoleSrc, /id="cs-pub-status"/, 'publication status line exists');
/* A failed draft load must stay retryable: it must not mark the draft loaded (which would
   strand savedRevision=null and disable Save Draft + Publish Changes for the session). */
assert.match(consoleSrc, /entry\.remoteLoaded=false;entry\.remoteLoadFailed=true/, 'failed draft load remains retryable');
assert.ok(!/entry\.remoteLoaded=true; \/\/ offline/.test(consoleSrc), 'failed load is no longer marked loaded');
assert.match(consoleSrc, /remoteLoadFailed\)text='Saved draft could not be loaded/, 'load failure is surfaced in the status line');
/* Student sync triggers: in-app (pushState) navigation rechecks, same-tab account switches
   re-init, open tabs converge on the 30s interval, and engine rejections are not recorded. */
assert.match(remoteSrc, /hashchange/, 'hash navigation rechecks published versions');
assert.match(remoteSrc, /closest\?\.\('\[data-go\]'\)/, 'in-app pushState navigation rechecks published versions');
assert.match(remoteSrc, /sessionLive/, 'same-tab logout→login re-initialises sync');
assert.match(remoteSrc, /setInterval\(\(\) => refreshRemoteCurricula\(\), 30000\)/, 'open tabs recheck every 30s');
assert.match(remoteSrc, /loadedCourses\.get\(subject\) === before/, 'engine-rejected payloads are not recorded as seen');
assert.ok(!/service_role|SERVICE_ROLE|service-role/.test(consoleSrc + remoteSrc), 'no service-role credentials in frontend code');
const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert.match(indexHtml, /<script src="js\/courses\/remote\.js"><\/script>/, 'remote sync script is loaded');
const migration = fs.readFileSync(path.join(ROOT, 'supabase/migrations/20261224200000_universal_curriculum_publishing.sql'), 'utf8');
for (const needle of ['curriculum_save_draft', 'curriculum_publish', 'curriculum_rollback', 'curriculum_history', 'validate_curriculum', "errcode = '40001'", 'curriculum_published_select', "my_role()) is not null", "my_role()) = 'owner'"]) {
  assert.ok(migration.includes(needle), 'migration contains ' + needle);
}

console.log('PASS: Universal curriculum publishing frontend logic (diff, sync, pruning, wiring contract)');
