/* Unit tests for universal SVG cover generator (docs/frontend-audit/SVG_THUMBNAIL_SPEC.md §10). */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { readCourse } = require('../../tools/courses/validate.cjs');

const ROOT = path.resolve(__dirname, '../..');
const ctx = {
  S: {
    CN: ['Computer Networks', 4, '#94c0e8'],
    DB: ['Database Management Systems', 3, '#d7b5ff'],
    SE: ['Software Engineering', 3, '#f2b67b'],
    ML: ['Machine Learning', 2, '#f4a6b8'],
    BS: ['Business Strategy', 3, '#8ed4b4'],
    ERP: ['E-Commerce & ERP', 3, '#e6d07b'],
    CO: ['Constitution of India', 0, '#a5b2c3']
  },
  esc: v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
  clockTime: s => {
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
    return h ? `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}` : `${m}:${String(sec).padStart(2, '0')}`;
  },
  module: { exports: {} }
};
vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js/courses/cover.js'), 'utf8'), ctx);
const { segmentCover, coverMetaRow, resolveEducator, wrapTitle, safeHue } = ctx.module.exports;

// 1. Determinism & zero k.source leakage
const se = readCourse(fs.readFileSync(path.join(ROOT, 'data/courses/SE.js'), 'utf8'), 'SE.js');
const seLesson = se.units[0].lessons[0];
const seClip = seLesson.clips[0];
const svg1 = segmentCover(se, seLesson, seClip, 0, { verb: 'start' });
const svg2 = segmentCover(se, seLesson, seClip, 0, { verb: 'start' });
assert.equal(svg1, svg2, 'Cover generation must be deterministic');
assert.ok(svg1.includes('1.1 Software and software engineering fundamentals'));
assert.ok(!svg1.includes(se.source), 'k.source must never appear in cover SVG');
assert.ok(!svg1.includes('<script') && !svg1.includes('<foreignObject') && !svg1.includes('<image'));
assert.ok(svg1.includes('role="img"') && svg1.includes('aria-labelledby='));

// 2. Educator resolution chain & meta row (never leaks k.source)
assert.equal(resolveEducator(se, seClip), 'KnowledgeGATE by Sanchit Sir');
const meta = coverMetaRow(se, seClip);
assert.ok(meta.includes('KnowledgeGATE by Sanchit Sir'));
assert.ok(!meta.includes(se.source));

// 3. Title wrapping edge cases (§5)
assert.ok(wrapTitle('Data abstraction (3 levels), schema, instance & 1/2/3-tier DBMS architectures').lines.length <= 3);
assert.ok(wrapTitle('A'.repeat(140)).lines.length <= 3);
assert.ok(wrapTitle('   ').full === 'Untitled segment');
assert.ok(wrapTitle('ER & SQL <diagram> "test"').lines.length >= 1);
assert.ok(wrapTitle('データベース設計 🚀 测试').lines.length >= 1);

// 4. Escaping & XSS hardening (§7)
const xssSvg = segmentCover({ subject: 'SE', source: 'BAD' }, { unit: 1, title: 'x' }, { id: 'bad"id', title: '<script>alert(1)</script>', start: 0, end: 60 }, 0, {});
assert.ok(!xssSvg.includes('<script>alert(1)</script>'));
assert.ok(xssSvg.includes('&#60;script&#62;'));
assert.equal(safeHue('red;background:url(x)'), '#ffb08a');
assert.equal(safeHue('#94c0e8'), '#94c0e8');

// 5. Mini chip mode (no text)
const mini = segmentCover(se, seLesson, seClip, 0, {}, { mini: true });
assert.ok(mini.includes('course-motif-chip') && !mini.includes('<text'));

// 6. All 7 subjects produce distinct SVG motifs
const svgs = Object.keys(ctx.S).map(code => segmentCover({ subject: code }, { unit: 1, title: code + ' topic' }, { id: code.toLowerCase() + '-0', title: code + ' intro', start: 0, end: 300 }, 0, {}));
assert.equal(new Set(svgs).size, 7);

// 7. Longest SE title does not overflow 3 lines
const maxSeClip = se.units.flatMap(u => u.lessons).flatMap(l => l.clips).sort((a, b) => b.title.length - a.title.length)[0];
assert.ok(wrapTitle(maxSeClip.title).lines.length <= 3);

console.log('PASS: Universal SVG cover generator unit checks (7 subjects, escaping, wrapping, determinism, educator meta)');
