#!/usr/bin/env node
/* Mission 9+ Offline Course Manifest CLI (zero dependencies, Windows-compatible).
 *
 * Usage:
 *   node scripts/course-manifest.cjs --validate data/courses/cn.js
 *   node scripts/course-manifest.cjs --csv path/to/manifest.csv --out data/courses/se.js
 *   node scripts/course-manifest.cjs --json path/to/course.json --out data/courses/se.js
 */
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const { validateCourse } = require(path.join(root, 'js/courses/validation.js'));
const COURSE_SCHEMA = require(path.join(root, 'data/courses/schema.js'));

function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];
    if (inQuotes) {
      if (ch === '"' && next === '"') { cell += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cell += ch;
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell.trim()); cell = '';
    } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
      if (ch === '\r') i++;
      row.push(cell.trim()); cell = '';
      if (row.some(Boolean)) rows.push(row);
      row = [];
    } else if (ch !== '\r') {
      cell += ch;
    }
  }
  if (cell.length || row.length) {
    row.push(cell.trim());
    if (row.some(Boolean)) rows.push(row);
  }
  if (rows.length < 2) throw Error('CSV must include a header row and at least one data row.');
  const headers = rows[0].map(h => h.replace(/^\uFEFF/, ''));
  return rows.slice(1).map((values, idx) => {
    const rec = { _row: idx + 2 };
    headers.forEach((h, j) => { rec[h] = values[j] ?? ''; });
    return rec;
  });
}

function toNumOrNull(val) {
  if (val === '' || val === null || val === undefined) return null;
  const n = Number(val);
  return Number.isFinite(n) ? n : val;
}

function csvRowsToCourse(rows) {
  const first = rows[0];
  const course = {
    schemaVersion: 1,
    courseId: first.course_id,
    version: '1.0.0',
    title: first.course_title,
    status: first.publication_status || 'draft',
    completionMode: 'video-only',
    sources: [],
    units: [],
    lessons: [],
    resources: [],
    practice: [],
    assessments: { unitTests: [], mocks: [] }
  };
  const sources = new Map();
  const units = new Map();
  const lessons = new Map();

  for (const r of rows) {
    if (r.source_id && !sources.has(r.source_id)) {
      const src = {
        id: r.source_id,
        type: 'video',
        title: r.source_title || r.source_id,
        assetId: r.asset_id || r.source_id
      };
      sources.set(r.source_id, src);
      course.sources.push(src);
    }
    if (r.unit_id && !units.has(r.unit_id)) {
      const unit = {
        id: r.unit_id,
        number: Number(r.unit_number) || units.size + 1,
        title: r.unit_title || r.unit_id,
        description: '',
        order: Number(r.unit_number) || units.size + 1
      };
      units.set(r.unit_id, unit);
      course.units.push(unit);
    }
    let lesson = lessons.get(r.lesson_id);
    if (!lesson) {
      const topicIds = r.topic_ids ? r.topic_ids.split(';').map(s => s.trim()).filter(Boolean) : [];
      const topicNames = r.topic_names ? r.topic_names.split(';').map(s => s.trim()).filter(Boolean) : [];
      lesson = {
        id: r.lesson_id,
        unitId: r.unit_id,
        order: Number(r.lesson_order) || lessons.size + 1,
        title: r.lesson_title || r.lesson_id,
        objective: r.learning_objective || '',
        estimatedMinutes: 0,
        status: r.publication_status || course.status,
        completionMode: 'video-only',
        topics: topicIds.map((id, i) => ({
          id,
          title: topicNames[i] || id,
          required: true
        })),
        clips: [],
        resources: []
      };
      lessons.set(r.lesson_id, lesson);
      course.lessons.push(lesson);
    }
    if (r.segment_id) {
      const sourceStart = toNumOrNull(r.source_start);
      const sourceEnd = toNumOrNull(r.source_end);
      const playbackStart = toNumOrNull(r.playback_start);
      const playbackEnd = toNumOrNull(r.playback_end);
      const extracted = playbackStart === 0 && sourceStart !== null && sourceStart > 0;
      const clip = COURSE_SCHEMA.normalizeClip({
        id: r.segment_id,
        order: Number(r.segment_order) || lesson.clips.length + 1,
        title: r.segment_title || r.segment_id,
        sourceId: r.source_id || undefined,
        assetId: r.asset_id || undefined,
        mode: extracted ? 'extracted-clip' : 'full-mp4',
        extracted,
        sourceStart,
        sourceEnd,
        start: playbackStart ?? sourceStart ?? 0,
        end: playbackEnd ?? sourceEnd,
        thumbnail: r.thumbnail || undefined,
        required: r.required ? r.required.toLowerCase() !== 'false' : true
      });
      lesson.clips.push(clip);
    }
  }

  for (const lesson of course.lessons) {
    lesson.clips.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    const secs = lesson.clips.reduce((s, c) => s + (Number.isFinite(c.end) && Number.isFinite(c.start) ? Math.max(0, c.end - c.start) : 0), 0);
    lesson.estimatedMinutes = Math.ceil(secs / 60);
  }
  course.units.sort((a, b) => a.order - b.order);
  course.lessons.sort((a, b) => a.order - b.order);
  return course;
}

function loadCourseFile(filePath) {
  const abs = path.resolve(filePath);
  const text = fs.readFileSync(abs, 'utf8');
  if (abs.endsWith('.json')) return JSON.parse(text);
  const captured = [];
  const sandbox = {
    console,
    COURSE_SCHEMA,
    COURSE_DATA: {},
    COURSE_PRACTICE: {},
    COURSE_ASSESSMENTS: {},
    CourseRegistry: {
      registerCourseData(c) { captured.push(c); return c; }
    },
    module: { exports: {} }
  };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(text, sandbox, { filename: abs });
  if (captured.length) return captured[0];
  if (sandbox.module.exports && sandbox.module.exports.courseId) return sandbox.module.exports;
  throw Error(`Could not find a course object in ${filePath}`);
}

function formatCourseJs(course) {
  return `/* Generated by scripts/course-manifest.cjs — review before publishing. */
(function (root) {
  const course = ${JSON.stringify(course, null, 2)};
  if (root.CourseRegistry) root.CourseRegistry.registerCourseData(course);
  if (typeof module !== 'undefined' && module.exports) module.exports = course;
})(typeof globalThis !== 'undefined' ? globalThis : this);
`;
}

function printReport(label, result) {
  if (result.valid) {
    console.log(`PASS: ${label} is valid (${result.warnings.length} warnings)`);
  } else {
    console.error(`FAIL: ${label} has ${result.errors.length} error(s):`);
    for (const e of result.errors) console.error(`  - [${e.record}] ${e.field}: ${e.message}`);
  }
  for (const w of result.warnings) console.warn(`  warn [${w.record}] ${w.field}: ${w.message}`);
}

function main(argv) {
  const getArg = flag => {
    const i = argv.indexOf(flag);
    return i >= 0 ? argv[i + 1] : null;
  };
  const checkThumbs = argv.includes('--check-thumbnails');
  const options = {};
  if (checkThumbs) {
    const coversDir = path.join(root, 'assets/videos/covers');
    if (fs.existsSync(coversDir)) {
      options.knownThumbnails = fs.readdirSync(coversDir).map(f => `assets/videos/covers/${f}`);
    }
  }

  const validatePath = getArg('--validate');
  if (validatePath) {
    const course = loadCourseFile(validatePath);
    const result = validateCourse(course, options);
    printReport(validatePath, result);
    process.exitCode = result.valid ? 0 : 1;
    return;
  }

  const csvPath = getArg('--csv');
  const jsonPath = getArg('--json');
  const outPath = getArg('--out');
  if (!csvPath && !jsonPath) {
    console.log('Usage:\n  node scripts/course-manifest.cjs --validate <file> [--check-thumbnails]\n  node scripts/course-manifest.cjs --csv <manifest.csv> [--out <output.js|output.json>]\n  node scripts/course-manifest.cjs --json <manifest.json> [--out <output.js>]');
    return;
  }

  const course = csvPath
    ? csvRowsToCourse(parseCsv(fs.readFileSync(path.resolve(csvPath), 'utf8')))
    : JSON.parse(fs.readFileSync(path.resolve(jsonPath), 'utf8'));

  const result = validateCourse(course, options);
  printReport(csvPath || jsonPath, result);
  if (!result.valid) {
    process.exitCode = 1;
    return;
  }
  if (outPath) {
    const absOut = path.resolve(outPath);
    fs.mkdirSync(path.dirname(absOut), { recursive: true });
    const body = absOut.endsWith('.json') ? JSON.stringify(course, null, 2) + '\n' : formatCourseJs(course);
    fs.writeFileSync(absOut, body, 'utf8');
    console.log(`Wrote ${outPath}`);
  }
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { parseCsv, csvRowsToCourse, loadCourseFile, formatCourseJs };
