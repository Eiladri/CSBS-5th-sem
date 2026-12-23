/* Universal Course Revision & Weak Areas Module. */
(function (root) {
  function getRevisionDue(course) {
    const state = root.CourseProgress.getCourseState(course.courseId);
    const revDays = course.defaults?.revisionDays || [1, 3, 7];
    const doneLessons = root.CourseRegistry.getCourseLessons(course).filter(l => root.CourseProgress.isLessonDone(course.courseId, l));
    const due = [];
    for (const l of doneLessons) {
      const date = state.lessons?.[l.id]?.completedDate || root.CourseProgress.courseDate();
      for (const n of revDays) {
        const day = new Date(date + 'T00:00:00Z');
        if (Number.isNaN(day.getTime())) continue;
        day.setUTCDate(day.getUTCDate() + n);
        due.push({
          id: `${l.id}-${n}`,
          lesson: l,
          n,
          date: day.toISOString().slice(0, 10),
          done: Boolean(state.revision[`${l.id}-${n}`])
        });
      }
    }
    return due.sort((a, b) => a.date.localeCompare(b.date));
  }

  function renderRevision(course) {
    const e = v => (typeof esc === 'function' ? esc : root.esc || (x => String(x ?? '')))(v);
    const state = root.CourseProgress.getCourseState(course.courseId);
    const today = root.CourseProgress.courseDate();
    const due = getRevisionDue(course);
    const units = root.CourseRegistry.getCourseUnits(course);
    const unitTests = root.CourseRegistry.getCourseAssessments(course.courseId).unitTests || [];
    const passRatio = course.passThresholdRatio ?? 0.85;

    const weakTests = unitTests.map(t => {
      const num = t.unitNumber ?? root.CourseRegistry.getUnitById(course, t.unitId)?.number;
      const unit = units.find(u => u.number === num);
      const total = t.totalMarks ?? t.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0);
      const passMark = t.passMarks ?? Math.ceil(total * passRatio);
      const r = state.tests[num];
      if (!r || !Number.isFinite(r.score) || r.score >= passMark) return '';
      return `<p>${e(unit?.title || `Unit ${num}`)} · ${r.score}/${total} ${root.CourseNavigation.courseLink(course.courseId, `test-${num}`, 'Retry')}</p>`;
    }).join('');

    const weakLessons = root.CourseRegistry.getCourseLessons(course)
      .filter(l => l.topics?.some(t => t.quiz) && state.lessons[l.id]?.answers && state.lessons[l.id].score < l.topics.filter(t => t.quiz).length)
      .map(l => `<p>${e(l.title)} ${root.CourseNavigation.courseLink(course.courseId, `${l.id}/recall`, 'Redo recall')}</p>`)
      .join('');

    const revSheet = (course.resources || []).find(r => r.id === 'revision-sheet' || r.type === 'textbook');
    const revLink = revSheet && revSheet.path
      ? root.CourseResources.resourceLink(course, revSheet, revSheet.revisionPage || 1, 'Open revision sheet')
      : '';

    return `<section class="glass">
      <h3>Active recall schedule</h3>
      <p class="mu">Day 1, 3 and 7 from each lesson completion. Review a diagram, formula and written question. Mark only after recall.</p>
      ${!due.length
        ? '<p>Complete your first lesson to schedule revision.</p>'
        : due.map(x => `<div class="cn-lesson-row course-lesson-row">
            <div><strong>${e(x.lesson.title)}</strong>
            <p class="mu">Day ${x.n} · ${x.date} · ${x.done ? 'Done' : x.date <= today ? 'Due' : 'Upcoming'}</p></div>
            ${root.CourseNavigation.courseLink(course.courseId, x.lesson.id, 'Review')}
            <label class="ck"><input type="checkbox" data-course-revision="${e(x.id)}" ${x.done ? 'checked' : ''}><span>Recalled</span></label>
          </div>`).join('')}
    </section>
    <section class="glass">
      <h3>Weak areas</h3>
      ${weakTests || weakLessons || '<p class="mu">No weak areas flagged yet. Failed mastery tests and incomplete recall checks appear here.</p>'}
      ${revLink ? `<p class="mu">Use your rapid revision sheet before each checkpoint.</p>${revLink}` : ''}
    </section>`;
  }

  const CourseRevision = { getRevisionDue, renderRevision };
  root.CourseRevision = CourseRevision;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseRevision;
})(typeof globalThis !== 'undefined' ? globalThis : this);
