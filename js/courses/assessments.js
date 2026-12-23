/* Universal Course Assessments Module.
   Renders unit mastery tests and timed full-length mock examinations for any course. */
(function (root) {
  let activeTimer = null;

  function clearTimer() {
    if (activeTimer) {
      clearInterval(activeTimer);
      activeTimer = null;
    }
  }

  const e = v => (typeof esc === 'function' ? esc : root.esc || (x => String(x ?? '')))(v);
  const notify = msg => { const fn = typeof toast === 'function' ? toast : root.toast; if (typeof fn === 'function') fn(msg); };

  function renderTestList(course) {
    const tests = root.CourseRegistry.getCourseAssessments(course.courseId).unitTests || [];
    if (!tests.length) return '';
    const state = root.CourseProgress.getCourseState(course.courseId);
    const passRatio = course.passThresholdRatio ?? 0.85;
    return `<div class="card-set mastery-cards">${tests.map(t => {
      const unitNum = t.unitNumber ?? root.CourseRegistry.getUnitById(course, t.unitId)?.number;
      const unit = root.CourseRegistry.getUnitByNumber(course, unitNum);
      const total = t.totalMarks ?? t.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0);
      const passMark = t.passMarks ?? Math.ceil(total * passRatio);
      const score = state.tests[unitNum]?.score;
      return `<section class="glass">
        <div class="k">CHAPTER ${unitNum} · ${total} MARKS</div>
        <h3>${e(t.title || unit?.title || `Unit ${unitNum}`)}</h3>
        <p class="mu">${Number.isFinite(score) ? `Last score ${score}/${total}` : 'Not attempted'} · Target ${passMark}/${total}</p>
        ${root.CourseNavigation.courseLink(course.courseId, `test-${unitNum}`, 'Open mastery test', 'cta')}
      </section>`;
    }).join('')}</div>`;
  }

  function renderUnitTest(course, unitNum) {
    const test = root.CourseRegistry.getUnitTest(course, unitNum);
    if (!test) return '';
    const total = test.totalMarks ?? test.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0);
    const passMark = test.passMarks ?? Math.ceil(total * (course.passThresholdRatio ?? 0.85));
    const minutes = test.durationMinutes ?? 25;
    const record = root.CourseProgress.getCourseState(course.courseId).tests[unitNum] || {};
    return `<section class="glass">
      <h3>Chapter ${unitNum} mastery test</h3>
      <p class="mu">${total} marks · closed-book, ${minutes} minutes. Write answers before opening the marking guide; score honestly.</p>
      <form id="course-test-form">
        ${test.questions.map((item, i) => {
          const q = item.q ?? item[0];
          const m = item.marks ?? item[1];
          const a = item.a ?? item[2];
          return `<article class="cn-question-card course-question-card">
            <strong>${e(q)} [${m}]</strong>
            <textarea data-course-test-draft="${i}" rows="3" placeholder="Your answer or paper reference">${e(record.drafts?.[i] || '')}</textarea>
            <details><summary>Marking guide</summary><p>${e(a)}</p></details>
            <label>Marks awarded (0–${m})<input type="number" min="0" max="${m}" step="1" name="score${i}" required value="${e(record.marks?.[i] ?? '')}"></label>
          </article>`;
        }).join('')}
        <button type="submit" class="cta">Save mastery result</button>
        ${Number.isFinite(record.score) ? ` <strong>${record.score}/${total} · ${record.score >= passMark ? 'Passed' : 'Revise and retry'}</strong>` : ''}
      </form>
    </section>`;
  }

  function renderMockList(course) {
    const mocks = root.CourseRegistry.getMocks(course);
    if (!mocks.length) return '';
    const state = root.CourseProgress.getCourseState(course.courseId);
    const note = course.mockNote || 'Self-marked full-length timed practice papers.';
    return `<section class="glass"><h3>${mocks.length === 3 ? 'Three full length mocks' : 'Full-length mocks'}</h3>
      <p class="mu">${e(note)}</p>
      ${mocks.map(m => {
        const total = m.totalMarks ?? 70;
        const r = state.mocks[m.id];
        return `<div class="cn-lesson-row course-lesson-row">
          <div><h3>${e(m.title)}</h3>
          <p class="mu">${Number.isFinite(r?.final) ? `${r.final}/${total} · self-marked` : r?.started ? 'Attempt in progress' : 'Not started'}</p></div>
          ${root.CourseNavigation.courseLink(course.courseId, m.id, 'Open mock', 'cta')}
        </div>`;
      }).join('')}
    </section>`;
  }

  function renderMock(course, mock) {
    const record = root.CourseProgress.getCourseState(course.courseId).mocks[mock.id] || {};
    const submitted = Boolean(record.submitted);
    const totalMarks = mock.totalMarks ?? 70;
    const durationMin = mock.durationMinutes ?? 180;
    const pattern = mock.patternLabel || mock.groups.map(g => `${g.choose}×${g.marks}`).join(' + ');
    return `<section class="glass">
      <div class="row">
        <div>
          <div class="k">ORIGINAL PRACTICE PAPER · ${totalMarks} MARKS</div>
          <h3>${e(mock.title)}</h3>
          <p class="mu">${durationMin / 60} hours · ${e(pattern)}. Choose required questions.</p>
        </div>
        <div id="course-timer" class="big">${record.started && !submitted ? '' : root.CourseProgress.formatClock(durationMin * 60)}</div>
      </div>
      ${!record.started
        ? '<button class="cta" data-course-start-mock>Start timed attempt</button>'
        : submitted
          ? '<p class="cn-notice course-notice">Attempt submitted. Mark the selected answers independently with the solutions.</p>'
          : '<p class="mu">Timer persists if you leave this page; submit when time is up.</p>'}
    </section>` +
    (record.started ? `<form id="course-mock-form">
      ${mock.groups.map((g, i) => `<section class="glass">
        <h3>${e(g.title)} · choose ${g.choose} · ${g.marks} marks each</h3>
        ${g.questions.map(q => `<article class="cn-question-card course-question-card">
          <label class="ck"><input type="checkbox" data-course-mock-choice="${e(q.id)}" data-group="${i}" ${record.selected?.[q.id] ? 'checked' : ''} ${submitted ? 'disabled' : ''}><span>${e(q.q)}</span></label>
          ${record.selected?.[q.id] ? `<textarea data-course-mock-draft="${e(q.id)}" rows="3" placeholder="Answer or paper reference" ${submitted ? 'readonly' : ''}>${e(record.drafts?.[q.id] || '')}</textarea>` : ''}
          ${submitted && record.selected?.[q.id] ? `<details><summary>Model answer / marking guide</summary><p>${e(q.a)}</p></details>
            <label>Self-awarded marks (0–${g.marks})<input type="number" required min="0" max="${g.marks}" step="1" name="m${e(q.id)}" value="${e(record.marks?.[q.id] ?? '')}"></label>` : ''}
        </article>`).join('')}
      </section>`).join('')}
      <section class="glass">
        <button type="submit" class="cta">${submitted ? 'Save self-marked score' : 'Submit answers & reveal marking guides'}</button>
        ${Number.isFinite(record.final) ? ` <strong>${record.final}/${totalMarks}</strong>` : ''}
        ${submitted ? ' <button type="button" data-course-retry-mock>Retake (replaces this attempt)</button>' : ''}
      </section>
    </form>` : '');
  }

  function mountAssessments(course, rootEl, { testNum, mock }) {
    clearTimer();
    if (testNum) {
      const test = root.CourseRegistry.getUnitTest(course, testNum);
      const form = rootEl.querySelector('#course-test-form');
      if (form && test) {
        form.onsubmit = ev => {
          ev.preventDefault();
          const data = new FormData(form);
          const marks = test.questions.map((_, i) => +data.get(`score${i}`));
          const score = marks.reduce((a, b) => a + b, 0);
          root.CourseProgress.patchTest(course.courseId, testNum, {
            marks,
            score,
            date: root.CourseProgress.courseDate()
          });
          root.render();
          notify('Mastery result saved');
        };
      }
    }
    if (mock) {
      const r = root.CourseProgress.getCourseState(course.courseId).mocks[mock.id] || {};
      const durationMs = (mock.durationMinutes ?? 180) * 60000;
      if (r.started && !r.submitted) {
        const tick = () => {
          const remaining = Math.max(0, Math.ceil((r.started + durationMs - Date.now()) / 1000));
          const timerEl = rootEl.querySelector('#course-timer');
          if (timerEl) timerEl.textContent = root.CourseProgress.formatClock(remaining);
          if (!remaining) clearTimer();
        };
        tick();
        activeTimer = setInterval(tick, 1000);
      }
      const form = rootEl.querySelector('#course-mock-form');
      if (form) {
        form.onsubmit = ev => {
          ev.preventDefault();
          const latest = root.CourseProgress.getCourseState(course.courseId).mocks[mock.id] || {};
          if (!latest.submitted) {
            if (mock.groups.some(g => g.questions.filter(q => latest.selected?.[q.id]).length !== g.choose)) {
              notify('Choose exactly the required number in each group.');
              return;
            }
            root.CourseProgress.patchMock(course.courseId, mock.id, { submitted: true, submittedAt: Date.now() });
          } else {
            const fd = new FormData(form);
            const marks = {};
            const final = mock.groups.reduce((sum, g) => sum + g.questions
              .filter(q => latest.selected?.[q.id])
              .reduce((s, q) => {
                marks[q.id] = +fd.get(`m${q.id}`);
                return s + marks[q.id];
              }, 0), 0);
            root.CourseProgress.patchMock(course.courseId, mock.id, { marks, final });
          }
          root.render();
          notify(latest.submitted ? 'Mock score saved' : 'Answers submitted');
        };
      }
    }
  }

  const CourseAssessments = {
    clearTimer,
    renderTestList,
    renderUnitTest,
    renderMockList,
    renderMock,
    mountAssessments
  };
  root.CourseAssessments = CourseAssessments;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseAssessments;
})(typeof globalThis !== 'undefined' ? globalThis : this);
