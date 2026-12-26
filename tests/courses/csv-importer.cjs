/* Automated tests for Universal CSV Course Importer.
   Run with: node tests/courses/csv-importer.cjs */
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '../..');

function loadCourseDef(subject) {
  let def = null;
  const ctx = { defineCourse: d => { def = d; } };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, `data/courses/${subject}.js`), 'utf8'), ctx);
  assert.ok(def, `Failed to load course definition for ${subject}`);
  return def;
}

const mediaSrc = fs.readFileSync(path.join(ROOT, 'js/courses/media.js'), 'utf8');
const importerSrc = fs.readFileSync(path.join(ROOT, 'js/creator/csv-importer.js'), 'utf8');
const consoleSrc = fs.readFileSync(path.join(ROOT, 'js/creator/console.js'), 'utf8');

const esc = s => String(s ?? '').replace(/[&<>"']/g, ch => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
));

const ctx = {
  console,
  URL,
  THEORY: ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO'],
  S: {
    DB: ['Database Management Systems'],
    CN: ['Computer Networks'],
    SE: ['Software Engineering'],
    ML: ['Machine Learning'],
    BS: ['Business Strategy'],
    ERP: ['E-Commerce & ERP'],
    CO: ['Constitution of India']
  },
  loadedCourses: new Map(),
  courseView: () => null,
  account: { isOwner: true, roster: async () => [] },
  esc,
  tag: c => `<span>${c}</span>`,
  head: (t, s) => `<h1>${t}</h1><p>${s}</p>`,
  mediaPanel: () => '<section id="media-panel"></section>',
  plural: (n, w) => `${n} ${w}`
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(mediaSrc, ctx, { filename: 'media.js' });
vm.runInContext(importerSrc, ctx, { filename: 'csv-importer.js' });
vm.runInContext(consoleSrc, ctx, { filename: 'console.js' });

const CI = ctx.csvImporter;
assert.ok(CI, 'csvImporter must attach to window/global');

const ML = loadCourseDef('ML');
const CN = loadCourseDef('CN');

// 1. Timestamp conversion & validation
{
  const s = CI.parseStrictTimestamp('01:23:29');
  const e = CI.parseStrictTimestamp('01:34:03');
  assert.strictEqual(s.ok, true);
  assert.strictEqual(e.ok, true);
  assert.strictEqual(s.seconds, 5009);
  assert.strictEqual(e.seconds, 5643);
  assert.strictEqual(e.seconds - s.seconds, 634);
  assert.strictEqual(CI.parseStrictTimestamp('-00:01:00').ok, false, 'negative rejected');
  assert.strictEqual(CI.parseStrictTimestamp('00:65:00').ok, false, 'invalid minutes rejected');
  assert.strictEqual(CI.parseStrictTimestamp('00:10:99').ok, false, 'invalid seconds rejected');
  assert.strictEqual(CI.parseStrictTimestamp('12:34').ok, false, 'non HH:MM:SS rejected');
  assert.strictEqual(CI.parseStrictTimestamp('').ok, false, 'empty rejected');
}

// 2. Lesson number parsing preserves strings (1.1 vs 1.10)
{
  const a = CI.parseLessonNumber('1.1');
  const b = CI.parseLessonNumber('1.10');
  assert.strictEqual(a.ok, true);
  assert.strictEqual(b.ok, true);
  assert.notStrictEqual(a.key, b.key, '1.1 and 1.10 must remain distinct');
  assert.strictEqual(a.key, '1.1');
  assert.strictEqual(b.key, '1.10');
  assert.strictEqual(CI.parseLessonNumber('3.A').ok, false, '3.A must fail');
  assert.strictEqual(CI.parseLessonNumber('0.1').ok, false, '0.1 must fail');
  assert.strictEqual(CI.parseLessonNumber('5').ok, false, 'single integer must fail');
}

// 3. YouTube URL normalization
{
  const cases = [
    ['https://www.youtube.com/watch?v=2oGsCHlfBUg', '2oGsCHlfBUg'],
    ['https://youtu.be/2oGsCHlfBUg', '2oGsCHlfBUg'],
    ['https://www.youtube.com/embed/2oGsCHlfBUg?start=10', '2oGsCHlfBUg'],
    ['https://www.youtube-nocookie.com/embed/2oGsCHlfBUg', '2oGsCHlfBUg'],
    ['https://m.youtube.com/watch?v=2oGsCHlfBUg', '2oGsCHlfBUg']
  ];
  for (const [url, expectedId] of cases) {
    const res = CI.normalizeCsvVideoSource(url, ML);
    assert.strictEqual(res.ok, true, `Should accept ${url}`);
    assert.strictEqual(res.provider, 'youtube');
    assert.strictEqual(res.videoId, expectedId);
  }
  assert.strictEqual(CI.normalizeCsvVideoSource('https://example.com/video.mp4', ML).ok, false, 'unsupported host rejected');
  assert.strictEqual(CI.normalizeCsvVideoSource('https://youtu.be/2oGsCHlfBUg?access_token=secret', ML).ok, false, 'token in URL rejected');
}

// 4. CSV parsing edge cases: BOM, CRLF, quoted commas, UTF-8, escaped quotes
{
  const bomCsv = '\uFEFFlesson_number,lesson_title,learning_objective,video_url,start_time,end_time\r\n'
    + '1.1,Fundamentals of Learning,"Understand learning, ""experience"", and performance — résumé.",https://youtu.be/2oGsCHlfBUg,00:01:43,00:11:36\r\n';
  const parsed = CI.parseCsvText(bomCsv);
  assert.strictEqual(parsed.ok, true);
  assert.strictEqual(parsed.rows.length, 1);
  assert.strictEqual(parsed.rows[0].lesson_number, '1.1');
  assert.strictEqual(parsed.rows[0].learning_objective, 'Understand learning, "experience", and performance — résumé.');

  const badHeader = CI.parseCsvText('chapter,title,url\n1.1,Test,https://youtu.be/2oGsCHlfBUg\n');
  assert.strictEqual(badHeader.ok, false);
  assert.ok(badHeader.errors[0].message.includes('Missing required CSV column'));

  assert.strictEqual(CI.parseCsvText('').ok, false, 'empty CSV rejected');
  assert.strictEqual(CI.parseCsvText(CI.CSV_COLUMNS.join(',') + '\n').ok, false, 'header-only CSV rejected');
}

// 5. Machine Learning acceptance scenario:
//    - maps existing lessons (1.1, 1.2)
//    - creates missing lesson 1.6 with TWO clips under ONE lesson
//    - keeps 1.1 and 1.10 distinct
//    - supports multiple YouTube videos under one lesson
//    - preserves unrelated lessons and chapters
{
  const sampleCsv = [
    'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
    '1.1,Fundamentals of Learning,"Understand learning, experience, and performance.",https://youtu.be/2oGsCHlfBUg,00:01:43,00:11:36',
    '1.2,Learning Paradigms,Differentiate supervised and unsupervised learning.,https://youtu.be/2oGsCHlfBUg,00:11:36,00:18:41',
    '1.6,Hypothesis Learning and Generalization,Understand concept learning and inductive bias.,https://youtu.be/2oGsCHlfBUg,01:42:53,01:51:05',
    '1.6,Hypothesis Learning and Generalization,Understand concept learning and inductive bias.,https://www.youtube.com/watch?v=dQw4w9WgXcQ,03:14:20,03:19:38',
    '1.10,Advanced Generalization,Compare PAC bounds across hypothesis spaces.,https://youtu.be/2oGsCHlfBUg,00:20:00,00:25:00'
  ].join('\n');

  const originalSnapshot = JSON.stringify(ML);
  const plan = CI.buildCsvImportPlan(ML, sampleCsv);
  assert.strictEqual(plan.valid, true, 'Sample ML CSV should be valid: ' + JSON.stringify(plan.errors));
  assert.strictEqual(plan.summary.totalRows, 5);
  assert.strictEqual(plan.summary.uniqueLessons, 4, '1.6 rows must collapse into 1 lesson; 1.1 and 1.10 must stay distinct');
  assert.strictEqual(plan.summary.chaptersAffected, 1);
  assert.strictEqual(plan.summary.newLessons, 2, '1.6 and 1.10 are new in ML chapter 1');
  assert.strictEqual(plan.summary.existingLessonsAffected, 2, '1.1 and 1.2 are existing');
  assert.strictEqual(plan.summary.totalClips, 5);

  const l16 = plan.lessons.find(l => l.lessonNumber === '1.6');
  assert.ok(l16, 'Lesson 1.6 must exist in plan');
  assert.strictEqual(l16.clips.length, 2, 'Lesson 1.6 must have 2 video portions');
  assert.strictEqual(l16.clips[0].videoId, '2oGsCHlfBUg');
  assert.strictEqual(l16.clips[1].videoId, 'dQw4w9WgXcQ', 'Second clip uses different YouTube source');
  assert.strictEqual(l16.clips[0].startSec, 6173);
  assert.strictEqual(l16.clips[0].endSec, 6665);

  const applied = CI.applyCsvImportPlan(ML, plan);
  assert.strictEqual(JSON.stringify(ML), originalSnapshot, 'Original course object must never be mutated');

  // Verify no duplicate lesson IDs or clip IDs, and unrelated chapters untouched
  assert.strictEqual(applied.course.units.length, ML.units.length);
  assert.strictEqual(JSON.stringify(applied.course.units[6]), JSON.stringify(ML.units[6]), 'Unrelated Chapter 7 untouched');
  const ch1Lessons = applied.course.units[0].lessons;
  assert.strictEqual(ch1Lessons.length, ML.units[0].lessons.length + 2);
  assert.ok(ch1Lessons.some(l => l.title.startsWith('1.1 ')));
  assert.ok(ch1Lessons.some(l => l.title.startsWith('1.10 ')));
  const merged16 = ch1Lessons.find(l => l.title.startsWith('1.6 '));
  assert.strictEqual(merged16.clips.length, 2, 'Single lesson card with 2 clips');
  assert.strictEqual(CI.validateCoursePayload(applied.course).length, 0);

  // Reimport the SAME CSV: must produce ZERO new lessons and ZERO duplicate clips!
  const plan2 = CI.buildCsvImportPlan(applied.course, sampleCsv);
  assert.strictEqual(plan2.valid, true);
  assert.strictEqual(plan2.summary.newLessons, 0, 'Reimport creates 0 new lessons');
  const applied2 = CI.applyCsvImportPlan(applied.course, plan2);
  const ch1Lessons2 = applied2.course.units[0].lessons;
  assert.strictEqual(ch1Lessons2.length, ch1Lessons.length, 'Reimport must not duplicate lessons');
  assert.strictEqual(ch1Lessons2.find(l => l.title.startsWith('1.6 ')).clips.length, 2, 'Reimport must not duplicate clips');

  // Replace mode explicitly replaces only affected lesson's clips
  const replacementCsv = [
    'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
    '1.6,Hypothesis Learning and Generalization,Understand concept learning and inductive bias.,https://youtu.be/2oGsCHlfBUg,00:30:00,00:40:00'
  ].join('\n');
  const repPlan = CI.buildCsvImportPlan(applied.course, replacementCsv, { replaceClips: true });
  assert.strictEqual(repPlan.valid, true);
  const repApplied = CI.applyCsvImportPlan(applied.course, repPlan, { replaceClips: true });
  const rep16 = repApplied.course.units[0].lessons.find(l => l.title.startsWith('1.6 '));
  assert.strictEqual(rep16.clips.length, 1, 'Replace mode replaces existing clips on lesson 1.6');
  assert.strictEqual(rep16.clips[0].start, 1800);
  assert.strictEqual(rep16.clips[0].end, 2400);
}

// 6. Validation errors: unknown chapter, invalid lesson number, end <= start, conflicting metadata, duration overflow
{
  const badCsv = [
    'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
    '3.A,Bad Number,Obj,https://youtu.be/2oGsCHlfBUg,00:00:00,00:05:00',
    '9.1,Unknown Chapter,Obj,https://youtu.be/2oGsCHlfBUg,00:00:00,00:05:00',
    '1.1,Bad Time,Obj,https://youtu.be/2oGsCHlfBUg,00:10:00,00:05:00',
    '1.1,Different Title,Obj,https://youtu.be/2oGsCHlfBUg,00:15:00,00:20:00',
    '1.2,Missing Video,Obj,,00:00:00,00:05:00'
  ].join('\n');
  const plan = CI.buildCsvImportPlan(ML, badCsv);
  assert.strictEqual(plan.valid, false);
  const msgs = plan.errors.map(e => e.message).join('\n');
  assert.ok(msgs.includes('Invalid lesson number "3.A"'), msgs);
  assert.ok(msgs.includes('Chapter 9 does not exist'), msgs);
  assert.ok(msgs.includes('End timestamp must be greater than start timestamp'), msgs);
  assert.ok(msgs.includes('Conflicting lesson title for lesson 1.1'), msgs);
  assert.ok(msgs.includes('Missing video URL'), msgs);
  assert.throws(() => CI.applyCsvImportPlan(ML, plan), 'Applying invalid plan must throw');

  // Duration metadata verification
  const durCsv = [
    'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
    '1.1,Long Clip,Obj,https://youtu.be/2oGsCHlfBUg,00:01:00,00:15:00'
  ].join('\n');
  const durPlan = CI.buildCsvImportPlan(ML, durCsv, { mediaDurations: { '2oGsCHlfBUg': 600 } });
  assert.strictEqual(durPlan.valid, false);
  assert.ok(durPlan.errors[0].message.includes('exceeds video duration'));
}

// 7. Duplicate clips within the same CSV are flagged as duplicate_clip warning and skipped
{
  const dupCsv = [
    'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
    '1.1,Fundamentals,Obj,https://youtu.be/2oGsCHlfBUg,00:01:00,00:05:00',
    '1.1,Fundamentals,Obj,https://www.youtube.com/watch?v=2oGsCHlfBUg,00:01:00,00:05:00'
  ].join('\n');
  const plan = CI.buildCsvImportPlan(ML, dupCsv);
  assert.strictEqual(plan.valid, true);
  assert.strictEqual(plan.summary.duplicateClips, 1);
  assert.strictEqual(plan.summary.totalClips, 1);
}

// 8. Computer Networks preserves private-stream delivery
{
  const cnCsv = [
    'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
    '1.1,Communication,Understand basics,cn-lecture,00:00:00,00:05:00',
    '1.2,OSI Model,Understand layers,https://youtu.be/1V9mhVgVH3A,00:05:00,00:12:00'
  ].join('\n');
  const plan = CI.buildCsvImportPlan(CN, cnCsv);
  assert.strictEqual(plan.valid, true, 'CN private asset CSV should be valid: ' + JSON.stringify(plan.errors));
  assert.strictEqual(plan.lessons[0].clips[0].provider, 'private-stream');
  assert.strictEqual(plan.lessons[0].clips[0].assetId, 'cn-lecture');
  assert.strictEqual(plan.lessons[1].clips[0].provider, 'private-stream', 'CN mapped YouTube ref preserves private-stream');
  const applied = CI.applyCsvImportPlan(CN, plan);
  assert.strictEqual(applied.course.video, 'cn-lecture');
  assert.strictEqual(applied.course.media['cn-lecture'].source, '5me-oneshot');
  assert.strictEqual(CI.validateCoursePayload(applied.course).length, 0);
}

// 9. Universal compatibility across all 7 registered theory subjects
{
  const allSubjects = ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO'];
  for (const subj of allSubjects) {
    const course = loadCourseDef(subj);
    const videoRef = subj === 'CN' ? 'cn-lecture' : 'https://youtu.be/2oGsCHlfBUg';
    const csv = [
      'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
      `1.1,Test Lesson ${subj},Verify universal importer works for ${subj}.,${videoRef},00:01:00,00:06:00`
    ].join('\n');
    const plan = CI.buildCsvImportPlan(course, csv);
    assert.strictEqual(plan.valid, true, `${subj} import plan failed: ${JSON.stringify(plan.errors)}`);
    const applied = CI.applyCsvImportPlan(course, plan);
    assert.strictEqual(applied.course.subject, subj);
    assert.strictEqual(CI.validateCoursePayload(applied.course).length, 0, `${subj} merged course invalid`);
  }
}

// 10. Creator-only access guard & XSS escaping in UI
{
  ctx.account.isOwner = false;
  assert.strictEqual(ctx.renderConsole('import'), '', 'Students must not render CSV importer');
  ctx.account.isOwner = true;
  const html = ctx.renderConsole('import');
  assert.ok(html.includes('id="csv-importer"'), 'Owner renders CSV importer');
  assert.ok(html.includes('data-go="console/import" aria-current="page"'), 'Import tab highlighted');
  assert.ok(ctx.renderConsole('overview').includes('Import Course CSV'), 'Overview links to importer');
  assert.ok(ctx.renderConsole('studio').includes('Import Course CSV'), 'Course Studio links to importer');

  const xssCsv = [
    'lesson_number,lesson_title,learning_objective,video_url,start_time,end_time',
    '1.1,<script>alert(1)</script>,"<img src=x onerror=alert(2)>",https://youtu.be/2oGsCHlfBUg,00:00:00,00:05:00'
  ].join('\n');
  const xssPlan = CI.buildCsvImportPlan(ML, xssCsv);
  assert.strictEqual(xssPlan.valid, true);
  // Check escape helper used in preview
  assert.ok(importerSrc.includes('_esc(r.lesson_title)'));
  assert.ok(importerSrc.includes('_esc(r.learning_objective'));
}

console.log('PASS: Universal CSV Course Importer (parsing, mapping, multi-clip, CN private-stream, all 7 subjects, idempotency, replace mode, validation, security)');
