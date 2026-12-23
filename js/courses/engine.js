/* Universal Course Engine Orchestrator.
   Coordinates rendering, mounting, timers, interactions, and cross-page integrations
   for any registered course without subject-specific branches. */
(function (root) {
  function renderCourse(courseId, focus = 'overview') {
    const course = root.CourseRegistry.getCourse(courseId);
    if (!course || !root.CourseRegistry.isCourseAccessible(courseId)) return null;
    const { lesson, mock, testNum, page } = root.CourseNavigation.resolveFocus(course, focus);
    const hasPractice = root.CoursePractice.getBankItems(course).length > 0;
    const assessments = root.CourseRegistry.getCourseAssessments(courseId);
    const hasTests = (assessments.unitTests?.length || 0) > 0;
    const hasMocks = (assessments.mocks?.length || 0) > 0;

    const activeRoute = typeof route !== 'undefined' ? route : root.route;
    const pages = {
      overview: () => root.CourseRenderer.renderOverview(course),
      chapters: () => lesson ? root.CourseRenderer.renderLesson(course, lesson, activeRoute) : root.CourseRenderer.renderCurriculum(course),
      bank: () => hasPractice ? root.CoursePractice.renderBank(course) : `<section class="glass"><h3>Question bank</h3><p class="mu">No practice questions have been authored for this course yet.</p></section>`,
      assessments: () => mock ? root.CourseAssessments.renderMock(course, mock)
        : testNum ? root.CourseAssessments.renderUnitTest(course, testNum)
        : focus === 'mocks' ? (root.CourseAssessments.renderMockList(course) || '<section class="glass"><h3>Mocks</h3><p class="mu">No mock exams configured for this course yet.</p></section>')
        : ((root.CourseAssessments.renderTestList(course) + root.CourseAssessments.renderMockList(course)) || '<section class="glass"><h3>Assessments</h3><p class="mu">No mastery tests or mock exams have been added to this course yet.</p></section>'),
      revision: () => root.CourseRevision.renderRevision(course),
      resources: () => root.CourseResources.renderResources(course),
      progress: () => root.CourseRenderer.renderProgress(course)
    };

    const active = Object.hasOwn(pages, page) ? page : 'overview';
    const actionBtn = active === 'overview'
      ? root.CourseNavigation.courseLink(courseId, 'chapters', 'Browse chapters')
      : root.CourseNavigation.courseLink(courseId, 'overview', 'Course overview');

    const tabsFilter = [];
    if (!hasPractice) tabsFilter.push('bank');
    if (!hasTests && !hasMocks) tabsFilter.push('assessments');

    return root.subjectShell(courseId, active, pages, actionBtn, {
      course,
      hideTabs: tabsFilter
    });
  }

  function notify(msg) {
    const fn = typeof toast === 'function' ? toast : root.toast;
    if (typeof fn === 'function') fn(msg);
  }

  function showPlayingLesson(course, lesson) {
    const newRoute = root.CourseNavigation.coursePath(course.courseId, lesson.id);
    if (typeof route !== 'undefined') route = newRoute;
    else root.route = newRoute;
    const curDepth = typeof depth !== 'undefined' ? depth : root.depth;
    try { history.replaceState({ r: newRoute, d: curDepth }, '', '#' + newRoute); } catch {}
    const content = document.querySelector(`.course-shell[data-course-id="${course.courseId}"] .course-content`) || document.querySelector('.cn-content');
    if (!content) return;
    const fresh = document.createElement('div');
    fresh.innerHTML = root.CourseRenderer.renderLesson(course, lesson, newRoute);
    const current = content.querySelector('.course-video-section, .cn-video-section');
    const next = fresh.querySelector('.course-video-section, .cn-video-section');
    if (!current || !next) return;
    for (const child of [...content.children]) if (child !== current) child.remove();
    while (next.previousElementSibling) content.prepend(next.previousElementSibling);
    while (next.nextElementSibling) content.append(next.nextElementSibling);
    for (const selector of ['.course-clips,.cn-clips', ':scope > details', ':scope > button']) {
      const a = current.querySelector(selector);
      const b = next.querySelector(selector);
      if (a && b) a.replaceWith(b);
      else if (a && !b) a.remove();
      else if (!a && b) current.append(b);
    }
    mountCourse(course.courseId, lesson.id);
  }

  function mountCourse(courseId, focus = 'overview') {
    root.CourseAssessments.clearTimer();
    const course = root.CourseRegistry.getCourse(courseId);
    if (!course || !root.CourseRegistry.isCourseAccessible(courseId)) return;
    const container = document.querySelector(`.course-shell[data-course-id="${courseId}"]`) || document.querySelector('.cn-course');
    if (!container) return;

    const { lesson, mock, testNum } = root.CourseNavigation.resolveFocus(course, focus);
    if (focus === 'bank') root.CoursePractice.mountBank(course, container);
    if (testNum || mock) root.CourseAssessments.mountAssessments(course, container, { testNum, mock });

    if (lesson) {
      const writtenEl = container.querySelector('#course-written');
      if (writtenEl) {
        writtenEl.onchange = ev => {
          root.CourseProgress.patchLesson(courseId, lesson.id, { written: ev.target.checked });
          root.render();
        };
      }
      const draftEl = container.querySelector('[data-course-draft]');
      if (draftEl) {
        draftEl.oninput = ev => root.CourseProgress.patchLesson(courseId, lesson.id, { draft: ev.target.value });
      }
      const quizForm = container.querySelector('#course-quiz');
      if (quizForm) {
        const quizzable = (lesson.topics || []).filter(t => t.quiz);
        quizForm.onsubmit = ev => {
          ev.preventDefault();
          const fd = new FormData(quizForm);
          const answers = Object.fromEntries(quizzable.map(t => [t.id, +fd.get(`q${t.id}`)]));
          const score = quizzable.filter(t => answers[t.id] === t.quiz.correct).length;
          root.CourseProgress.patchLesson(courseId, lesson.id, { answers, score });
          root.render();
          notify(`${score}/${quizzable.length} correct`);
        };
      }
    }

    container.onclick = ev => {
      const btn = ev.target.closest('button');
      if (!btn) return;
      if (btn.hasAttribute('data-course-clip') || btn.hasAttribute('data-cn-clip')) {
        if (!lesson) return;
        const idx = Number(btn.dataset.courseClip ?? btn.dataset.cnClip);
        root.CoursePlayer.playClip(course, lesson, idx, btn.dataset.restart === 'true');
        root.CoursePlayer.highlightSegment(course, lesson, idx);
        const playerEl = document.getElementById('course-player') || document.getElementById('cn-player');
        if (playerEl && playerEl.getBoundingClientRect().top < 0) playerEl.scrollIntoView({ block: 'center' });
        return;
      }
      if (btn.hasAttribute('data-course-bookmark')) {
        const lid = btn.dataset.courseBookmark;
        const current = Boolean(root.CourseProgress.getCourseState(courseId).bookmarks?.[lid]);
        root.CourseProgress.toggleBookmark(courseId, lid, !current);
        btn.setAttribute('aria-pressed', String(!current));
        btn.textContent = !current ? '★ Bookmarked' : '☆ Bookmark lesson';
        notify(!current ? 'Lesson bookmarked' : 'Bookmark removed');
        return;
      }
      if (btn.hasAttribute('data-course-finish') && lesson) {
        const r = root.CourseProgress.getCourseState(courseId).lessons[lesson.id];
        const quizzable = (lesson.topics || []).filter(t => t.quiz);
        const hasPractice = Boolean(lesson.practice);
        const isVideoOnly = (lesson.completionMode || course.completionMode) === 'video-only' || (!hasPractice && !quizzable.length);
        const ready = isVideoOnly
          ? !r?.completed
          : (!hasPractice || r?.written) && (!quizzable.length || r?.score === quizzable.length) && !r?.completed;
        if (ready) {
          root.CourseProgress.patchLesson(courseId, lesson.id, {
            completed: true,
            completedDate: root.CourseProgress.courseDate()
          });
          root.render();
          const unitNum = root.CourseRegistry.getUnitNumber(course, lesson);
          const unit = root.CourseRegistry.getUnitByNumber(course, unitNum);
          const unitLessons = root.CourseRegistry.getUnitLessons(course, lesson.unitId);
          if (unitLessons.every(item => root.CourseProgress.isLessonDone(courseId, item))) {
            root.showCheckpoint?.(`Chapter ${unitNum} complete`, unit?.title || `Chapter ${unitNum}`, `${unitLessons.length} lessons completed · Revision scheduled`);
          } else {
            notify('Lesson complete · revision scheduled');
          }
        }
        return;
      }
      if (btn.hasAttribute('data-course-start-mock') && mock) {
        root.CourseProgress.patchMock(courseId, mock.id, {
          started: Date.now(), selected: {}, drafts: {}, submitted: false, final: null
        });
        root.render();
        return;
      }
      if (btn.hasAttribute('data-course-retry-mock') && mock) {
        root.ask('<h3>Retake this mock?</h3><p>This replaces the current attempt and its score.</p>', 'Retake', () => {
          root.CourseProgress.patchMock(courseId, mock.id, {
            started: Date.now(), selected: {}, drafts: {}, submitted: false, final: null, marks: {}
          });
          root.render();
        });
      }
    };

    container.onchange = ev => {
      const t = ev.target, d = t.dataset;
      if (d.courseBank) {
        root.CourseProgress.toggleBankItem(courseId, d.courseBank, t.checked);
        const countEl = container.querySelector('#course-bank-count');
        const listEl = container.querySelector('#course-bank-list');
        if (countEl && listEl) {
          countEl.textContent = `${listEl.querySelectorAll('.course-question-card,.cn-question-card').length} questions · ${listEl.querySelectorAll('[data-course-bank]:checked').length} solved`;
        }
      }
      if (d.courseRevision) {
        root.CourseProgress.toggleRevision(courseId, d.courseRevision, t.checked);
        root.render();
      }
      if (d.courseMockChoice && mock) {
        const r = root.CourseProgress.getCourseState(courseId).mocks[mock.id] || {};
        const group = mock.groups[+d.group];
        const sel = { ...r.selected, [d.courseMockChoice]: t.checked };
        if (group.questions.filter(q => sel[q.id]).length > group.choose) {
          t.checked = false;
          notify(`Maximum ${group.choose} questions in this group`);
          return;
        }
        root.CourseProgress.patchMock(courseId, mock.id, { selected: sel });
        root.render();
      }
    };

    container.oninput = ev => {
      const t = ev.target, d = t.dataset;
      if (d.courseNote) {
        root.CourseProgress.saveLessonNote(courseId, d.courseNote, t.value);
      }
      if (d.courseMockDraft && mock) {
        const r = root.CourseProgress.getCourseState(courseId).mocks[mock.id] || {};
        root.CourseProgress.patchMock(courseId, mock.id, { drafts: { ...r.drafts, [d.courseMockDraft]: t.value } });
      }
      if (d.courseTestDraft !== undefined && testNum) {
        const r = root.CourseProgress.getCourseState(courseId).tests[testNum] || {};
        root.CourseProgress.patchTest(courseId, testNum, { drafts: { ...r.drafts, [d.courseTestDraft]: t.value } });
      }
    };
  }

  function courseStatus(courseId) {
    const course = root.CourseRegistry.getCourse(courseId);
    const acct = typeof account !== 'undefined' ? account : root.account;
    const subData = typeof subjectData === 'function' ? subjectData : root.subjectData;
    if (course && root.CourseRegistry.hasPublishedCourse(courseId)) {
      const stats = root.CourseRegistry.getCourseStats(course);
      if (stats.isVideoOnly) return ['Video course', 'Guided chapters and video segments.'];
      if (stats.unitTests || stats.mocks) return ['Full course', 'Lessons, notes, tests and mock exams'];
      return ['Guided course', 'Structured lessons and revision checkpoints'];
    }
    if (course && acct?.isOwner && course.status === 'draft') {
      return ['Draft course', 'Owner-only draft preview. Not published to students yet.'];
    }
    if (subData?.(courseId)?.chapters?.length) {
      return ['Video chapters', 'Lecture chapters and exercises. No mastery tests yet.'];
    }
    return ['Topic list', 'Topics, exercises and one main resource. Lessons are not ready yet.'];
  }

  function studyTasks(courseId) {
    const course = root.CourseRegistry.getCourse(courseId);
    if (course && root.CourseRegistry.hasPublishedCourse(courseId)) {
      return root.CourseRegistry.getCourseLessons(course).map(l => ({
        title: l.title,
        where: `Chapter ${root.CourseRegistry.getUnitNumber(course, l)}`,
        go: root.CourseNavigation.coursePath(courseId, l.id),
        done: root.CourseProgress.isLessonDone(courseId, l)
      }));
    }
    return null;
  }

  function masterySummary(courseId) {
    const course = root.CourseRegistry.getCourse(courseId);
    if (course && root.CourseRegistry.hasPublishedCourse(courseId)) {
      const a = root.CourseProgress.getAssessmentStats(course);
      if (a.testsTotal > 0) {
        return {
          p: a.testPercent ?? 0,
          label: `${a.testsPassed}/${a.testsTotal} tests passed`
        };
      }
    }
    return null;
  }

  function revisionItems(courseId) {
    const course = root.CourseRegistry.getCourse(courseId);
    if (!course || !root.CourseRegistry.hasPublishedCourse(courseId)) return null;
    const state = root.CourseProgress.getCourseState(courseId);
    return root.CourseRegistry.getCourseLessons(course)
      .filter(l => root.CourseProgress.isLessonDone(courseId, l))
      .map(l => ({
        item: l.id,
        title: l.title,
        go: root.CourseNavigation.coursePath(courseId, l.id),
        date: state.lessons[l.id]?.completedDate,
        ticks: state.revision
      }));
  }

  function weakItems(courseId) {
    const course = root.CourseRegistry.getCourse(courseId);
    if (!course || !root.CourseRegistry.hasPublishedCourse(courseId)) return null;
    const state = root.CourseProgress.getCourseState(courseId);
    const out = [];
    const assessments = root.CourseRegistry.getCourseAssessments(courseId);
    const passRatio = course.passThresholdRatio ?? 0.85;
    const mockRatio = course.mockTargetRatio ?? (60 / 70);
    for (const t of (assessments.unitTests || [])) {
      const num = t.unitNumber ?? root.CourseRegistry.getUnitById(course, t.unitId)?.number;
      const unit = root.CourseRegistry.getUnitByNumber(course, num);
      const total = t.totalMarks ?? t.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0);
      const passMark = t.passMarks ?? Math.ceil(total * passRatio);
      const s = state.tests[num]?.score;
      if (Number.isFinite(s) && s < passMark) {
        out.push({ c: courseId, title: `${unit?.title || `Unit ${num}`} mastery test`, note: `${s}/${total} · pass mark ${passMark}`, go: root.CourseNavigation.coursePath(courseId, `test-${num}`), test: true });
      }
    }
    for (const m of (assessments.mocks || [])) {
      const total = m.totalMarks ?? 70;
      const target = m.targetMarks ?? Math.ceil(total * mockRatio);
      const s = state.mocks[m.id]?.final;
      if (Number.isFinite(s) && s < target) {
        out.push({ c: courseId, title: m.title, note: `${s}/${total} · aim for ${target}`, go: root.CourseNavigation.coursePath(courseId, m.id), test: true });
      }
    }
    return out;
  }

  function assessmentResults(courseId) {
    const course = root.CourseRegistry.getCourse(courseId);
    if (!course || !root.CourseRegistry.hasPublishedCourse(courseId)) return [];
    const state = root.CourseProgress.getCourseState(courseId);
    const assessments = root.CourseRegistry.getCourseAssessments(courseId);
    const out = [];
    for (const t of (assessments.unitTests || [])) {
      const num = t.unitNumber ?? root.CourseRegistry.getUnitById(course, t.unitId)?.number;
      const unit = root.CourseRegistry.getUnitByNumber(course, num);
      const total = t.totalMarks ?? t.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0);
      const s = state.tests[num]?.score;
      if (Number.isFinite(s)) out.push([courseId, `${unit?.title || `Unit ${num}`} mastery test`, s, total, root.CourseNavigation.coursePath(courseId, `test-${num}`)]);
    }
    for (const m of (assessments.mocks || [])) {
      const total = m.totalMarks ?? 70;
      const s = state.mocks[m.id]?.final;
      if (Number.isFinite(s)) out.push([courseId, m.title, s, total, root.CourseNavigation.coursePath(courseId, m.id)]);
    }
    return out;
  }

  function nextPendingTest() {
    for (const id of root.CourseRegistry.getPublishedCourseIds()) {
      const overFn = typeof examOver === 'function' ? examOver : root.examOver;
      if (typeof overFn === 'function' && overFn(id)) continue;
      const course = root.CourseRegistry.getCourse(id);
      const tests = root.CourseRegistry.getCourseAssessments(id).unitTests || [];
      if (!tests.length) continue;
      const state = root.CourseProgress.getCourseState(id);
      const passRatio = course.passThresholdRatio ?? 0.85;
      for (const t of tests) {
        const num = t.unitNumber ?? root.CourseRegistry.getUnitById(course, t.unitId)?.number;
        const unit = root.CourseRegistry.getUnitByNumber(course, num);
        const total = t.totalMarks ?? t.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0);
        const passMark = t.passMarks ?? Math.ceil(total * passRatio);
        if (!(state.tests[num]?.score >= passMark)) {
          return { courseId: id, unitNum: num, title: unit?.title || `Unit ${num}`, go: root.CourseNavigation.coursePath(id, `test-${num}`) };
        }
      }
    }
    return null;
  }

  function latestCourseActivity() {
    let best = null;
    for (const id of root.CourseRegistry.getAccessibleCourseIds()) {
      const course = root.CourseRegistry.getCourse(id);
      const clip = root.CourseProgress.getLatestClip(course);
      if (clip && clip.updated > (best?.updated || 0)) {
        best = { id, path: root.CourseNavigation.coursePath(id, clip.lesson.id), clip: clip.index, updated: clip.updated };
      }
    }
    return best;
  }

  const CourseEngine = {
    renderCourse,
    showPlayingLesson,
    mountCourse,
    courseStatus,
    studyTasks,
    masterySummary,
    revisionItems,
    weakItems,
    assessmentResults,
    nextPendingTest,
    latestCourseActivity
  };

  root.CourseEngine = CourseEngine;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseEngine;
})(typeof globalThis !== 'undefined' ? globalThis : this);
