const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { readCourse, validateFile } = require('../../tools/courses/validate.cjs');

const ROOT = path.resolve(__dirname, '../..');
const sePath = path.join(ROOT, 'data/courses/SE.js');

// 1. Official validator passes with zero errors
const issues = validateFile(sePath).filter(x => x.level === 'error');
assert.deepEqual(issues, [], 'SE.js validation errors: ' + JSON.stringify(issues));

const se = readCourse(fs.readFileSync(sePath, 'utf8'), sePath);
assert.equal(se.subject, 'SE');
assert.equal(se.code, 'ESC-CSBS501');
assert.equal(se.version, '2.0.0');

// 2. Structure: 7 chapters, 34 preserved lesson IDs, 42 segments, 16 unique YouTube sources
assert.equal(se.units.length, 7);
const expectedSegCounts = [3, 8, 4, 8, 7, 7, 5];
se.units.forEach((u, i) => {
  assert.equal(u.id, `se-u${i + 1}`);
  const count = u.lessons.flatMap(l => l.clips).length;
  assert.equal(count, expectedSegCounts[i], `Chapter ${i + 1} expected ${expectedSegCounts[i]} segments, got ${count}`);
});

const lessons = se.units.flatMap(u => u.lessons);
assert.equal(lessons.length, 34);
for (let i = 1; i <= 34; i++) {
  const lid = 'se-l' + String(i).padStart(2, '0');
  assert.ok(lessons.some(l => l.id === lid), `Missing preserved lesson ID: ${lid}`);
}

const allClips = lessons.flatMap(l => l.clips);
assert.equal(allClips.length, 42, 'Expected 42 total segments');
assert.equal(se.sources.length, 16, 'Expected 16 unique YouTube sources');
assert.equal(Object.keys(se.media).length, 16, 'Expected 16 media assets');
assert.equal(new Set(se.sources.map(s => s.ref)).size, 16, 'All 16 YouTube IDs must be unique');

// 3. Validate clip boundaries, zero overlaps per source, and no fabricated durations
const intervalsByAsset = {};
for (const l of lessons) {
  assert.ok(l.clips.length >= 1, `Lesson ${l.id} has no clips`);
  for (const c of l.clips) {
    const m = se.media[c.asset];
    assert.ok(m, `Missing media asset ${c.asset} on ${c.id}`);
    assert.equal(m.provider, 'youtube', `Expected youtube provider on ${c.asset}`);
    assert.ok(/^[\w-]{11}$/.test(m.youtubeId), `Invalid YouTube ID on ${c.asset}`);
    if (c.fullVideo && c.end === null) {
      assert.equal(c.start, 0, `Full video clip ${c.id} must start at 0`);
      assert.equal(m.duration, undefined, `Unverified full-video asset ${c.asset} must not fabricate duration`);
    } else {
      assert.ok(Number.isInteger(c.start) && c.start >= 0, `Invalid start on ${c.id}`);
      assert.ok(Number.isInteger(c.end) && c.end > c.start, `Invalid end on ${c.id}`);
      if (m.duration !== undefined) {
        assert.ok(c.end <= m.duration, `Out-of-bounds clip ${c.id}: ${c.end} > ${m.duration}`);
      }
      (intervalsByAsset[c.asset] ??= []).push([c.start, c.end, c.id]);
    }
  }
}
for (const [asset, ivs] of Object.entries(intervalsByAsset)) {
  ivs.sort((a, b) => a[0] - b[0]);
  for (let i = 1; i < ivs.length; i++) {
    assert.ok(ivs[i][0] >= ivs[i - 1][1], `Overlapping clip on ${asset}: ${ivs[i - 1][2]} vs ${ivs[i][2]}`);
  }
}

// 4. Media abstraction resolves every segment to YouTube
const mediaCtx = {
  account: { isOwner: false },
  onLocalhost: () => false,
  loadedCourses: new Map(),
  navigator: {},
  performance: { now: () => 0 },
  fetch: async () => ({ ok: false, status: 404, headers: { get: () => null } }),
  URL, Set, Map, Date
};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/courses/media.js'), 'utf8'), mediaCtx);
const seWithLessons = { ...se, lessons };
for (const c of allClips) {
  const src = mediaCtx.mediaSource(seWithLessons, c);
  assert.equal(src.provider, 'youtube', `Clip ${c.id} must resolve to youtube`);
  assert.equal(src.videoId, se.media[c.asset].youtubeId);
}

// 5. Synchronization with data/subjects/SE.js and data/schedule.js
const subjCtx = { SUBJECTS: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'data/subjects/SE.js'), 'utf8'), subjCtx);
assert.equal(subjCtx.SUBJECTS.SE.primary.url, 'https://www.youtube.com/watch?v=NlLM3sVF8wY');
assert.deepEqual(Array.from(subjCtx.SUBJECTS.SE.chapters, ch => ch.id), se.units.map(u => u.id));
const schedSrc = fs.readFileSync(path.join(ROOT, 'data/schedule.js'), 'utf8');
assert.ok(schedSrc.includes("SE: ['KnowledgeGATE · Complete Software Engineering One Shot', 'https://www.youtube.com/watch?v=NlLM3sVF8wY']"));

// 6. Compute verified vs unverified duration summary
let verifiedSec = 0;
let unverifiedClips = 0;
for (const c of allClips) {
  if (Number.isFinite(c.end)) verifiedSec += (c.end - c.start);
  else unverifiedClips++;
}
console.log(`PASS: SE v2.0.0 integrated (7 chapters, 34 lessons, 42 clips, 16 unique YouTube sources, ${verifiedSec}s verified duration, ${unverifiedClips} natural-length full-video clips)`);
