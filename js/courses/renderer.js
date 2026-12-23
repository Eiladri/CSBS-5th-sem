/* Universal Course Renderer.
   Produces the dashboard, curriculum, lesson interface, and progress views for any
   course matching schemaVersion 1 — both video-only and full integrated courses.
   Empty optional sections are hidden gracefully. */
(function (root) {
  function e(v) {
    const fn = typeof esc === 'function' ? esc : root.esc;
    return typeof fn === 'function' ? fn(v) : String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  }

  function renderMetrics(course) {
    const stats = root.CourseRegistry.getCourseStats(course);
    const progress = root.CourseProgress.getCourseProgress(course);
    const assess = root.CourseProgress.getAssessmentStats(course);
    const video = root.CourseProgress.getVideoStats(course);
    const hours = Math.round(stats.estimatedMinutes / 60 * 10) / 10;
    const remHours = Math.round(progress.remainingMinutes / 60 * 10) / 10;

    const cards = [];
    if (stats.topics > 0) {
      cards.push(['Syllabus progress', `${progress.p}%`, progress.label]);
    } else {
      cards.push(['Course progress', `${progress.p}%`, `${progress.done}/${progress.total} lessons`]);
    }
    cards.push(['Lessons', `${progress.done}/${progress.total}`, `${stats.lessons} guided lessons${hours ? ` · ${remHours}h left` : ''}`]);
    if (assess.testsTotal > 0) {
      cards.push(['Mastery tests', `${assess.testsPassed}/${assess.testsTotal}`, `Target ${Math.round((course.passThresholdRatio ?? 0.85) * 100)}% each`]);
    } else if (video.total > 0) {
      cards.push(['Video segments', `${video.done}/${video.total}`, `${stats.clips} segments across ${stats.units} chapters`]);
    }
    if (assess.mocksTotal > 0) {
      const target = Math.round((course.mockTargetRatio ?? (60 / 70)) * (root.CourseRegistry.getMocks(course)[0]?.totalMarks ?? 70));
      cards.push([`Mocks ≥${target}`, `${assess.mocksReady}/${assess.mocksTotal}`, course.targetLabel || 'Self-marked practice']);
    } else if (stats.units > 0 && cards.length < 4) {
      cards.push(['Chapters', `${stats.units}`, `${hours ? `${hours}h est.` : 'Self-paced'}`]);
    }

    const colClass = cards.length >= 4 ? 'g4' : cards.length === 3 ? 'g3' : 'g2';
    return `<div class="g ${colClass} cn-kpis course-kpis">${cards.map(([label, big, sub]) =>
      `<div class="glass"><div class="k">${e(label)}</div><div class="big">${e(big)}</div><p class="mu">${e(sub)}</p></div>`
    ).join('')}</div>`;
  }

  function renderOverview(course) {
    const recent = root.CourseProgress.getLatestClip(course);
    const next = recent?.lesson || root.CourseProgress.getNextLesson(course);
    const unitNum = next ? root.CourseRegistry.getUnitNumber(course, next) : 0;
    const mins = next ? (next.estimatedMinutes ?? next.minutes ?? 0) : 0;
    const hasAssess = root.CourseRegistry.getCourseAssessments(course.courseId).unitTests?.length > 0 ||
      root.CourseRegistry.getMocks(course).length > 0;
    const fallbackTarget = hasAssess ? 'assessments' : 'chapters';
    const detail = next
      ? `Chapter ${unitNum}${mins ? ` · ${mins} min` : ''}${course.completionMode === 'video-only' ? ' · Watch video segments' : ' · Read, practise and check recall'}`
      : 'All lessons complete';
    const statusNote = course.status === 'draft'
      ? '<p class="cn-notice course-notice">Draft preview (owner only). Content is not yet published to students.</p>'
      : '';
    return statusNote +
      root.subjectNext(course.courseId, next?.id || fallbackTarget, next?.title || (hasAssess ? 'Complete assessments and mocks' : 'Review chapters'), detail) +
      renderMetrics(course) +
      renderCurriculum(course, true);
  }

  function renderCurriculum(course, compact = false) {
    const stats = root.CourseRegistry.getCourseStats(course);
    const units = root.CourseRegistry.getCourseUnits(course);
    const next = root.CourseProgress.getNextLesson(course);
    const nextUnitNum = next ? root.CourseRegistry.getUnitNumber(course, next) : 0;
    const sMap = typeof S !== 'undefined' ? S : root.S;
    const accent = course.accent || sMap?.[course.courseId]?.[2] || '#94c0e8';
    const summaryParts = [];
    if (stats.topics) summaryParts.push(`${stats.topics} topics`);
    else summaryParts.push(`${stats.lessons} lessons`);
    if (stats.estimatedMinutes) summaryParts.push(`About ${Math.round(stats.estimatedMinutes / 60)} hours of lessons`);
    if (stats.mocks) summaryParts.push(`${Math.round(stats.mockMinutes / 60)} hours of mock exams`);

    const unitPdf = (unitNum) => {
      const match = (course.resources || []).find(r => r.type === 'chapter-pdf' && r.unit === unitNum);
      if (match) return root.CourseResources.resourceLink(course, match, 1, 'Chapter PDF');
      return '';
    };

    return `<div class="glass cn-course-list course-curriculum">
      <h3>Course curriculum</h3>
      <p class="mu">${e(summaryParts.join(' · '))}</p>
      ${units.map(u => {
        const ls = root.CourseRegistry.getUnitLessons(course, u.id);
        const done = ls.filter(l => root.CourseProgress.isLessonDone(course.courseId, l)).length;
        const pct = ls.length ? Math.round(done / ls.length * 100) : 0;
        const totalMin = ls.reduce((s, l) => s + (Number.isFinite(l.estimatedMinutes ?? l.minutes) ? (l.estimatedMinutes ?? l.minutes) : 0), 0);
        const hasTest = Boolean(root.CourseRegistry.getUnitTest(course, u.number));
        const rowsFn = typeof pyqRows === 'function' ? pyqRows : root.pyqRows;
        const btnFn = typeof pyqButton === 'function' ? pyqButton : root.pyqButton;
        const barFn = typeof bar === 'function' ? bar : root.bar;
        const hasPyqs = typeof rowsFn === 'function' && rowsFn(course.courseId).length > 0;
        const pyqBtn = hasPyqs && typeof btnFn === 'function' ? btnFn(course.courseId, `u${u.number}`, 'Chapter PYQs') : '';
        const pdfBtn = unitPdf(u.number);
        const testBtn = hasTest ? root.CourseNavigation.courseLink(course.courseId, `test-${u.number}`, `Chapter ${u.number} mastery test`) : '';
        const numLabel = String(u.number).padStart(2, '0');
        return `<details class="path-unit" ${!compact && nextUnitNum === u.number ? 'open' : ''}>
          <summary>
            <span class="path-number">${numLabel}</span>
            <span class="path-unit-label">
              <strong>${e(u.title)}</strong>
              <small>${done}/${ls.length} lessons${totalMin ? ` · ${totalMin} min` : ''}</small>
            </span>
            <span class="path-percent">${pct}%</span>
          </summary>
          ${typeof barFn === 'function' ? barFn(pct, accent) : ''}
          <div class="path-steps">
            ${ls.map(l => {
              const lDone = root.CourseProgress.isLessonDone(course.courseId, l);
              const lMin = l.estimatedMinutes ?? l.minutes;
              const topicNames = (l.topics || []).map(t => e(t.title ?? t.name)).join(' · ');
              const clipInfo = l.clips?.length ? `${l.clips.length} clip${l.clips.length === 1 ? '' : 's'}` : 'Reading only';
              return `<div class="cn-lesson-row course-lesson-row">
                <div>
                  <span class="k">${lDone ? 'Completed' : l.id === next?.id ? 'Up next' : 'Lesson'}${lMin ? ` · ${lMin} min` : ''}</span>
                  <h3>${e(l.title)}</h3>
                  <p class="mu">${topicNames || e(l.objective || clipInfo)}</p>
                </div>
                ${root.CourseNavigation.courseLink(course.courseId, l.id, lDone ? 'Review' : 'Open lesson', l.id === next?.id ? 'cta' : '')}
              </div>`;
            }).join('')}
            ${[pyqBtn, pdfBtn, testBtn].filter(Boolean).join(' ')}
          </div>
        </details>`;
      }).join('')}
    </div>`;
  }

  function renderQuiz(course, lesson, record) {
    const quizzable = (lesson.topics || []).filter(t => t.quiz);
    if (!quizzable.length) return '';
    return `<form id="course-quiz">
      <div class="cn-question-list course-question-list">
        ${quizzable.map(t => `<fieldset>
          <legend>${e(t.quiz.q)}</legend>
          ${t.quiz.options.map((opt, j) => `<label class="ck">
            <input type="radio" name="q${e(t.id)}" value="${j}" required ${record.answers?.[t.id] === j ? 'checked' : ''}>
            <span>${e(opt)}</span>
          </label>`).join('')}
          ${record.answers && Object.hasOwn(record.answers, t.id)
            ? `<p class="cn-feedback course-feedback ${record.answers[t.id] === t.quiz.correct ? 'good' : 'bad'}">${record.answers[t.id] === t.quiz.correct ? 'Correct. ' : 'Review. '}${e(t.quiz.why || '')}</p>`
            : ''}
        </fieldset>`).join('')}
      </div>
      <button class="cta" type="submit">Check recall</button>
      ${Number.isFinite(record.score) ? ` <strong>${record.score}/${quizzable.length}</strong>` : ''}
    </form>`;
  }

  function renderLesson(course, lesson, routeStr) {
    const lessons = root.CourseRegistry.getCourseLessons(course);
    const index = lessons.findIndex(l => l.id === lesson.id);
    const unitNum = root.CourseRegistry.getUnitNumber(course, lesson);
    const state = root.CourseProgress.getCourseState(course.courseId);
    const record = state.lessons[lesson.id] || {};
    const bookmarked = Boolean(state.bookmarks?.[lesson.id]);
    const noteText = state.notes?.[lesson.id] || '';
    const mins = lesson.estimatedMinutes ?? lesson.minutes ?? 0;
    const topics = lesson.topics || [];
    const quizzable = topics.filter(t => t.quiz);
    const hasPractice = Boolean(lesson.practice);
    const hasQuiz = quizzable.length > 0;
    const isVideoOnly = (lesson.completionMode || course.completionMode) === 'video-only' || (!hasPractice && !hasQuiz);
    const textbook = (course.resources || []).find(r => r.type === 'textbook');
    const notesPdf = (course.resources || []).find(r => r.type === 'notes');
    const ratings = root.COURSE_SCHEMA?.ratingLabels || { C: 'Core-covered', P: 'Partial — supplement required', M: 'Missing — textbook required' };

    const steps = [['learn', 'Learn']];
    if (hasPractice) steps.push(['write', 'Practise']);
    if (hasQuiz) steps.push(['recall', 'Recall']);
    const routeStep = String(routeStr || '').split('/')[3];
    const step = steps.some(([k]) => k === routeStep) ? routeStep : 'learn';
    const vis = key => key === step ? '' : ' hidden';
    const stepNav = steps.length > 1
      ? `<div class="lesson-steps" role="navigation" aria-label="Lesson steps">${steps.map(([k, label], i) =>
          `<button data-go="${root.CourseNavigation.coursePath(course.courseId, `${lesson.id}/${k}`)}" data-course-step="${k}" data-cn-step="${k}" ${step === k ? 'aria-current="step"' : ''}>${i + 1} · ${label}</button>`
        ).join('')}</div>`
      : '';

    const passQuiz = !hasQuiz || record.score === quizzable.length;
    const doneWrite = !hasPractice || Boolean(record.written);
    const canComplete = isVideoOnly ? !record.completed : (passQuiz && doneWrite && !record.completed);

    const bookRefs = textbook && Array.isArray(lesson.book) && lesson.book.length
      ? `<div class="row">${lesson.book.map(p => root.CourseResources.resourceLink(course, textbook, p, `Textbook p. ${p}`)).join(' ')}</div>`
      : '';

    const topicRefs = topics.length
      ? `<details><summary>Topic references and notes</summary><div class="cn-topic-refs course-topic-refs">
          ${topics.map(t => {
            const name = t.title ?? t.name;
            const meta = [
              t.anchor ? `Video: ${t.anchor}` : '',
              t.notes ? `Original notes: ${t.notes}` : '',
              t.rating ? (ratings[t.rating] || t.rating) : ''
            ].filter(Boolean).join(' · ');
            const tb = t.book && textbook ? root.CourseResources.resourceLink(course, textbook, t.book, `Corrected textbook p. ${t.book}`) : '';
            const nt = t.notes && t.notes !== '—' && notesPdf ? root.CourseResources.resourceLink(course, notesPdf, parseInt(t.notes, 10), `Original notes p. ${parseInt(t.notes, 10)}`) : '';
            return `<div><strong>${e(name)}</strong>${meta ? `<p class="mu">${e(meta)}</p>` : ''}${tb} ${nt}</div>`;
          }).join('')}
        </div></details>`
      : '';

    const lessonResources = (lesson.resources || []).map(r => {
      if (typeof r === 'string') {
        const ref = (course.resources || []).find(x => x.id === r);
        if (!ref || (bookRefs && ref.type === 'textbook')) return '';
        return root.CourseResources.resourceLink(course, ref);
      }
      return root.CourseResources.resourceLink(course, r);
    }).filter(Boolean).join(' ');

    const objectivesBlock = topics.length
      ? `<details><summary>Study objectives</summary><ul>${topics.map(t => `<li><strong>${e(t.title ?? t.name)}</strong>${t.objective ? ` — ${e(t.objective)}` : ''}</li>`).join('')}</ul></details>`
      : lesson.objective ? `<p class="mu">${e(lesson.objective)}</p>` : '';

    const nextStepKey = hasPractice ? 'write' : hasQuiz ? 'recall' : null;
    const prevLink = root.CourseNavigation.courseLink(course.courseId, lessons[index - 1]?.id || 'overview', 'Previous');
    const currLink = root.CourseNavigation.courseLink(course.courseId, 'chapters', 'Curriculum');
    const hasAssessments = root.CourseRegistry.getCourseAssessments(course.courseId).unitTests?.length > 0 ||
      root.CourseRegistry.getMocks(course).length > 0;
    const nextLink = root.CourseNavigation.courseLink(
      course.courseId,
      lessons[index + 1]?.id || (hasAssessments ? 'assessments' : 'overview'),
      index + 1 < lessons.length ? 'Next lesson' : (hasAssessments ? 'Assessments' : 'Overview')
    );

    const playerBlock = lesson.clips?.length
      ? root.CoursePlayer.renderSegments(course, lesson)
      : '<p class="cn-notice course-notice">Reading-only supplement: no substantive video segment verified.</p>';

    const notesAndBookmark = `<div class="row course-lesson-meta">
      <button type="button" data-course-bookmark="${e(lesson.id)}" aria-pressed="${bookmarked}">${bookmarked ? '★ Bookmarked' : '☆ Bookmark lesson'}</button>
    </div>
    <details class="course-notes-fold"><summary>Personal lesson notes${noteText ? ' (saved)' : ''}</summary>
      <textarea data-course-note="${e(lesson.id)}" rows="3" placeholder="Key takeaways, formulas, or doubts for this lesson…">${e(noteText)}</textarea>
    </details>`;

    const finishRow = `<div class="row"${isVideoOnly ? '' : `${vis(hasQuiz ? 'recall' : 'write')} data-course-step="${hasQuiz ? 'recall' : 'write'}" data-cn-step="${hasQuiz ? 'recall' : 'write'}"`}>
      <div>
        <h3>${record.completed ? 'Lesson completed' : 'Finish the lesson'}</h3>
        <p class="mu">${record.completed
          ? `Revision checkpoints scheduled from ${e(record.completedDate || 'today')}`
          : isVideoOnly
            ? 'Mark complete once you have studied this lesson.'
            : 'Complete written practice and pass all recall items.'}</p>
      </div>
      <button class="cta" data-course-finish ${!canComplete ? 'disabled' : ''}>${record.completed ? 'Completed' : 'Mark complete'}</button>
    </div>`;

    return stepNav +
      `<section class="glass cn-learn-header course-learn-header">
        <div class="k">CHAPTER ${unitNum} · ${index + 1}/${lessons.length}${mins ? ` · ${mins} MIN EST.` : ''}</div>
        <h2>${e(lesson.title)}</h2>
        <div${vis('learn')} data-course-step="learn" data-cn-step="learn">${objectivesBlock}${bookRefs}${lessonResources ? `<div class="row">${lessonResources}</div>` : ''}${notesAndBookmark}</div>
      </section>
      <section class="glass cn-video-section course-video-section"${vis('learn')} data-course-step="learn" data-cn-step="learn">
        <h3>${steps.length > 1 ? '1. ' : ''}Learn from the sources</h3>
        <p class="mu">${lesson.clips?.length ? (lessonResources || bookRefs ? 'Read the assigned pages and use the clips for clarification.' : 'Watch each video segment and resume anytime from where you paused.') : 'Complete the assigned reading and notes for this lesson.'}</p>
        ${playerBlock}
        ${topicRefs}
        ${nextStepKey ? root.CourseNavigation.courseLink(course.courseId, `${lesson.id}/${nextStepKey}`, nextStepKey === 'write' ? 'Continue to practice →' : 'Continue to recall →', 'cta') : ''}
      </section>
      ${hasPractice ? `<section class="glass"${vis('write')} data-course-step="write" data-cn-step="write">
        <h3>2. Exam practice</h3>
        <p>${e(lesson.practice)}</p>
        <textarea data-course-draft rows="4" placeholder="Write your answer here, or solve on paper and record errors.">${e(record.draft || '')}</textarea>
        ${lesson.solution ? `<details><summary>Reveal model answer and compare</summary><p>${e(lesson.solution)}</p></details>` : ''}
        <label class="ck"><input type="checkbox" id="course-written" ${record.written ? 'checked' : ''}><span>I wrote/solved this independently and checked my answer against the model.</span></label>
        ${hasQuiz ? root.CourseNavigation.courseLink(course.courseId, `${lesson.id}/recall`, 'Continue to recall →', 'cta') : ''}
      </section>` : ''}
      ${hasQuiz ? `<section class="glass"${vis('recall')} data-course-step="recall" data-cn-step="recall">
        <h3>${hasPractice ? '3' : '2'}. Closed-book recall</h3>
        <p class="mu">Answer every question without reading. Correct all errors before marking the lesson complete.</p>
        ${renderQuiz(course, lesson, record)}
      </section>` : ''}
      <section class="glass">
        ${finishRow}
        <div class="row">${prevLink}${currLink}${nextLink}</div>
      </section>`;
  }

  function renderProgress(course) {
    const state = root.CourseProgress.getCourseState(course.courseId);
    const units = root.CourseRegistry.getCourseUnits(course);
    const sMap = typeof S !== 'undefined' ? S : root.S;
    const barFn = typeof bar === 'function' ? bar : root.bar;
    const secFn = typeof section === 'function' ? section : root.section;
    const stateRoot = typeof st !== 'undefined' ? st : root.st;
    const acct = typeof account !== 'undefined' ? account : root.account;
    const subData = typeof subjectData === 'function' ? subjectData : root.subjectData;
    const labFor = typeof LAB_FOR !== 'undefined' ? LAB_FOR : root.LAB_FOR;
    const labsMap = typeof LABS !== 'undefined' ? LABS : root.LABS;
    const accent = course.accent || sMap?.[course.courseId]?.[2] || '#94c0e8';
    const revDays = course.defaults?.revisionDays || [1, 3, 7];
    const chapters = units.map(u => {
      const ls = root.CourseRegistry.getUnitLessons(course, u.id);
      const finished = ls.filter(l => root.CourseProgress.isLessonDone(course.courseId, l));
      const reviews = finished.reduce((c, l) => c + revDays.filter(d => state.revision[`${l.id}-${d}`]).length, 0);
      const test = root.CourseRegistry.getUnitTest(course, u.number);
      const score = state.tests[u.number]?.score;
      const total = test ? (test.totalMarks ?? test.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0)) : 0;
      const target = finished.length === ls.length && test ? `test-${u.number}` : (ls.find(l => !root.CourseProgress.isLessonDone(course.courseId, l))?.id || 'chapters');
      return `<div class="cn-lesson-row course-lesson-row">
        <div>
          <strong>${e(u.title)}</strong>
          <p class="mu">${finished.length}/${ls.length} lessons · ${reviews}/${finished.length * revDays.length} scheduled reviews${test ? ` · ${Number.isFinite(score) ? `${score}/${total}` : 'Test pending'}` : ''}</p>
          ${typeof barFn === 'function' ? barFn(ls.length ? finished.length / ls.length * 100 : 0, accent) : ''}
        </div>
        ${root.CourseNavigation.courseLink(course.courseId, target, finished.length === ls.length && test ? 'Mastery test' : 'Continue')}
      </div>`;
    }).join('');

    const labKey = labFor?.[course.courseId];
    const labCard = labKey && labsMap?.[labKey]
      ? `<section class="glass"><h3>Practical preparation</h3><p class="mu">Tick an item once you can demonstrate it on your own.</p>${labsMap[labKey].split('|').map((x, n) => `<label class="ck"><input type="checkbox" data-k="lab" data-id="${labKey + n}" ${stateRoot.lab[labKey + n] ? 'checked' : ''}><span>${e(x)}</span></label>`).join('')}<button data-go="labs">Open practicals</button></section>`
      : '';

    const ownerNote = acct?.isOwner
      ? `<section class="glass"><h3>Study records</h3>
          ${course.legacyRecordNote ? `<p class="mu">${e(course.legacyRecordNote)}</p>` : '<p class="mu">Personal study logs and export for this subject.</p>'}
          <p>${e(subData(course.courseId).notes)}</p>
          <button data-a="subjectLog" data-v="${e(course.courseId)}">Log study session</button>
          <button data-a="subjectExport" data-v="${e(course.courseId)}">Export ${e(course.shortTitle || course.courseId)} progress</button>
          <details><summary>Existing study log</summary>${subData(course.courseId).activity.map(a => `<p><strong>${e(a.date)}</strong> ${e(a.note)}</p>`).join('')}</details>
        </section>`
      : '';

    return renderMetrics(course) +
      secFn('Chapter progress', 'Lesson completion, revision and mastery results', chapters) +
      ((labCard || ownerNote) ? `<div class="g ${labCard && ownerNote ? 'g2' : ''}">${labCard}${ownerNote}</div>` : '');
  }

  function renderSessionLink(session) {
    const course = root.CourseRegistry.getCourse(session.c);
    if (!course || !root.CourseRegistry.isCourseAccessible(course.courseId)) return '';
    const map = course.sessionLessonMap;
    if (!Array.isArray(map)) return '';
    const allFn = typeof all === 'function' ? all : root.all;
    const subSessions = allFn().filter(x => x.c === session.c);
    const idx = subSessions.findIndex(x => x.id === session.id);
    const lessonNum = map[idx];
    const lesson = lessonNum ? root.CourseRegistry.getCourseLessons(course)[lessonNum - 1] : null;
    const hasMocks = root.CourseRegistry.getMocks(course).length > 0;
    return `<div class="path-session"><div class="k">Guided ${e(course.shortTitle || course.courseId)} course</div><p class="mu">${e(lesson ? lesson.title : 'Exam practice and weak-area revision')}</p>${root.CourseNavigation.courseLink(course.courseId, lesson?.id || (hasMocks ? 'mocks' : 'overview'), 'Open course session')}</div>`;
  }

  const CourseRenderer = {
    renderMetrics,
    renderOverview,
    renderCurriculum,
    renderQuiz,
    renderLesson,
    renderProgress,
    renderSessionLink
  };

  root.CourseRenderer = CourseRenderer;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseRenderer;
})(typeof globalThis !== 'undefined' ? globalThis : this);
