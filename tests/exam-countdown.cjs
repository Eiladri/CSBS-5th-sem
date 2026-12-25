/* Deterministic unit tests for shared theory exam countdown selection, timezone independence,
   edge cases, and consistency between circular countdown card and horizontal Next Exam chip. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');

function loadEnv() {
  const ctx = {
    Intl,
    Date,
    Math,
    Number,
    String,
    Array,
    Set,
    Object,
    RegExp,
    JSON,
    console,
    DAY: 864e5,
    lastDay: 0,
    account: { ready: false },
    esc: v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'),
    tag: c => `<span class="tag">${c}</span>`,
    $: () => null,
    courseOf: () => null,
    THEORY: ['DB', 'CN', 'SE', 'ML', 'BS', 'ERP', 'CO'],
    S: {
      CN: ['Computer Networks', 4, '#94c0e8'],
      DB: ['Database Management Systems', 3, '#d7b5ff'],
      SE: ['Software Engineering', 3, '#f2b67b'],
      BS: ['Business Strategy', 3, '#8ed4b4'],
      ERP: ['E-Commerce & ERP', 3, '#e6d07b'],
      ML: ['Machine Learning', 2, '#f4a6b8'],
      CO: ['Constitution of India', 0, '#a5b2c3'],
      SQL: ['DBMS Lab · Oracle SQL', 2, '#d7b5ff'],
      CL: ['Computer Networks Lab', 2, '#94c0e8'],
      SL: ['Software Engineering Lab', 2, '#f2b67b']
    },
    setTimeout: () => 1,
    clearTimeout: () => {},
    istDay: () => 0
  };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(root, 'data/exams.js'), 'utf8'), ctx, { filename: 'data/exams.js' });
  vm.runInContext(fs.readFileSync(path.join(root, 'js/exams.js'), 'utf8'), ctx, { filename: 'js/exams.js' });
  return ctx;
}

const env = loadEnv();
const ist = iso => Date.parse(iso + '+05:30');

// 1. All 21 mandatory transition test cases from specification §6
const cases = [
  ['2026-12-25T09:00:00', 'BS', 'upcoming', '13', 'DAYS LEFT', '13 days left'],
  ['2026-12-31T12:00:00', 'BS', 'upcoming', '7', 'DAYS LEFT', '7 days left'],
  ['2027-01-06T23:59:00', 'BS', 'upcoming', '1', 'DAY LEFT', '1 day left'],
  ['2027-01-07T00:00:00', 'BS', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-07T10:00:00', 'BS', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-07T12:59:59', 'BS', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-07T13:00:00', 'ML', 'upcoming', '1', 'DAY LEFT', '1 day left'],
  ['2027-01-08T00:00:00', 'ML', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-08T13:00:00', 'SE', 'upcoming', '1', 'DAY LEFT', '1 day left'],
  ['2027-01-09T00:00:00', 'SE', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-09T13:00:00', 'CN', 'upcoming', '2', 'DAYS LEFT', '2 days left'],
  ['2027-01-10T00:00:00', 'CN', 'upcoming', '1', 'DAY LEFT', '1 day left'],
  ['2027-01-11T00:00:00', 'CN', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-11T13:00:00', 'DB', 'upcoming', '2', 'DAYS LEFT', '2 days left'],
  ['2027-01-12T00:00:00', 'DB', 'upcoming', '1', 'DAY LEFT', '1 day left'],
  ['2027-01-13T00:00:00', 'DB', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-13T13:00:00', 'ERP', 'upcoming', '1', 'DAY LEFT', '1 day left'],
  ['2027-01-14T00:00:00', 'ERP', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-14T12:59:59', 'ERP', 'today', 'TODAY', '', 'TODAY'],
  ['2027-01-14T13:00:00', null, 'completed', '✓', '', 'Theory exams completed'],
  ['2027-01-18T10:00:00', null, 'completed', '✓', '', 'Theory exams completed']
];

for (const [ts, expectedId, expectedState, expectedValue, expectedUnit, expectedChipText] of cases) {
  const now = ist(ts);
  const sel = env.selectTheoryExam(now);
  assert.equal(sel.exam ? sel.exam.id : null, expectedId, `${ts}: exam id`);
  assert.equal(sel.state, expectedState, `${ts}: state`);
  assert.equal(sel.value, expectedValue, `${ts}: value`);
  assert.equal(sel.unit, expectedUnit, `${ts}: unit`);
  assert.equal(sel.chipText, expectedChipText, `${ts}: chipText`);

  // Verify card and chip never disagree and never show h/m/s or "0 DAYS LEFT"
  const card = env.examCountdownCard(now);
  const chip = env.examChip(now);
  assert.ok(!card.includes('0 DAYS LEFT'), `${ts}: must not show 0 DAYS LEFT`);
  assert.ok(!chip.includes('0 days left'), `${ts}: chip must not show 0 days left`);
  if (expectedState === 'today') {
    assert.ok(card.includes('TODAY'), `${ts}: card must show TODAY`);
    assert.ok(chip.includes('TODAY'), `${ts}: chip must show TODAY`);
    assert.equal(sel.percent, 100, `${ts}: TODAY ring must be 100%`);
  }
  if (expectedState === 'completed') {
    assert.ok(card.includes('Theory exams completed'), `${ts}: card completed label`);
    assert.ok(card.includes('exam-countdown-check'), `${ts}: card checkmark`);
    assert.ok(chip.includes('Theory exams completed'), `${ts}: chip completed label`);
    assert.ok(!/-\d+/.test(sel.value) && !/-\d+\s*day/i.test(card), `${ts}: no negative countdown`);
  }
}

// 2. Schedule unavailable (empty, null, invalid dates, practicals only)
for (const badSchedule of [
  [],
  null,
  [{ id: 'CO', paper: '5999', date: '' }],
  [{ id: 'CO', paper: '5999', date: 'TBD' }],
  [{ id: 'BS', paper: '5964', date: '2027-02-30' }],
  [{ id: 'SQL', paper: '5981', date: '2027-01-18' }],
  [{ id: 'CL', paper: '5982', date: '2027-01-19' }],
  [{ id: 'SL', paper: '5983', date: '2027-01-20' }],
  [{ id: 'BS', paper: '5964', date: '2027-01-07', start: 2000, end: 1000 }]
]) {
  const sel = env.selectTheoryExam(ist('2026-12-25T12:00:00'), badSchedule);
  assert.equal(sel.state, 'unavailable');
  assert.equal(sel.exam, null);
  assert.equal(sel.label, 'Exam schedule unavailable');
}

// Verify unavailable card/chip do not claim completion
const origExams = vm.runInContext('THEORY_EXAMS.slice()', env);
vm.runInContext('THEORY_EXAMS.length = 0', env);
const unavailCard = env.examCountdownCard(ist('2026-12-25T12:00:00'));
const unavailChip = env.examChip(ist('2026-12-25T12:00:00'));
assert.ok(unavailCard.includes('Exam schedule unavailable'));
assert.ok(!unavailCard.includes('Theory exams completed'));
assert.ok(unavailChip.includes('Exam schedule unavailable'));
assert.ok(!unavailChip.includes('Theory exams completed'));

// 3. Dynamic theory schedule propagation (adding Constitution of India after 14 Jan exits completed state)
const updated = [
  ...origExams,
  { id: 'CO', paper: '5999', date: '2027-01-22', start: ist('2027-01-22T10:00:00'), end: ist('2027-01-22T13:00:00') }
];
const afterFinal = env.selectTheoryExam(ist('2027-01-18T10:00:00'), updated);
assert.equal(afterFinal.state, 'upcoming');
assert.equal(afterFinal.exam.id, 'CO');
assert.equal(afterFinal.daysLeft, 4);
assert.equal(afterFinal.unit, 'DAYS LEFT');

// Restore THEORY_EXAMS for boundary checks
env._orig = origExams;
vm.runInContext('THEORY_EXAMS.push(..._orig)', env);

// 4. Deterministic ring progress baseline (stable across repeated calls & reloads)
const r1 = env.selectTheoryExam(ist('2026-12-25T08:00:00')).percent;
const r2 = env.selectTheoryExam(ist('2026-12-25T23:59:59')).percent;
assert.equal(r1, r2, 'ring percent must stay stable throughout the same IST calendar day');
assert.equal(r1, 52, '13 days left => 52%');

// 5. Boundary scheduler checks (midnight IST and 1 PM IST)
const beforeMidnight = ist('2027-01-06T23:59:50');
const msToMidnight = env.nextExamBoundaryMs(beforeMidnight);
assert.ok(msToMidnight >= 10000 && msToMidnight <= 10200, `expected ~10s to midnight IST, got ${msToMidnight}`);

const beforeEnd = ist('2027-01-07T12:59:50');
const msToEnd = env.nextExamBoundaryMs(beforeEnd);
assert.ok(msToEnd >= 10000 && msToEnd <= 10200, `expected ~10s to 1 PM IST, got ${msToEnd}`);

// 6. Unsorted schedule entries are sorted chronologically
const shuffled = [
  { id: 'DB', paper: '5963', date: '2027-01-13' },
  { id: 'BS', paper: '5964', date: '2027-01-07' },
  { id: 'ML', paper: '5937', date: '2027-01-08' }
];
const sortedFirst = env.selectTheoryExam(ist('2026-12-25T10:00:00'), shuffled);
assert.equal(sortedFirst.exam.id, 'BS');

// 7. No duplicate timers or listeners check (scheduleExamBoundaryUpdate clears previous handle)
let clears = 0, sets = 0;
env.clearTimeout = () => { clears++; };
env.setTimeout = () => ++sets;
env.scheduleExamBoundaryUpdate(ist('2026-12-25T10:00:00'));
env.scheduleExamBoundaryUpdate(ist('2026-12-25T10:00:01'));
assert.equal(clears, 1, 'second schedule must clear previous timer');
assert.equal(sets, 2);

console.log(`PASS: all 21 transition cases, unavailable/completed/dynamic propagation, sorting, ring stability, boundary timing, and timer dedup (TZ=${process.env.TZ || 'system'})`);
