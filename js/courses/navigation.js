/* Universal Course Navigation & Routing Helpers.
   Handles #subjects/<COURSE_ID>/<focus>/<step> URLs, smooth in-lesson step switches,
   and video-aware previous/next segment, lesson, and chapter resolution. */
(function (root) {
  const STEPS = ['learn', 'write', 'recall'];

  function coursePath(courseId, focus = '') {
    return `subjects/${courseId}${focus ? '/' + focus : ''}`;
  }

  function courseLink(courseId, focus, label, cls = '') {
    const e = v => (typeof esc === 'function' ? esc : root.esc || (x => String(x ?? '')))(v);
    return `<button class="${cls}" data-go="${coursePath(courseId, focus)}">${e(label)}</button>`;
  }

  function parseCourseRoute(routeStr) {
    const parts = String(routeStr || '').split('/');
    if (parts[0] !== 'subjects' || !parts[1]) return null;
    const courseId = parts[1];
    const course = root.CourseRegistry?.getCourse(courseId);
    if (!course) return null;
    const focus = parts[2] || 'overview';
    const step = parts[3] || '';
    return { courseId, course, focus, step };
  }

  function getLessonStep(routeStr) {
    const parsed = parseCourseRoute(routeStr);
    if (!parsed) return null;
    const { courseId, course, focus, step } = parsed;
    if (!root.CourseRegistry.getLessonById(course, focus)) return null;
    const resolvedStep = step || 'learn';
    if (!STEPS.includes(resolvedStep)) return null;
    return { courseId, id: focus, step: resolvedStep };
  }

  function applyLessonStep(courseId, lessonId, step) {
    const nextStep = STEPS.includes(step) ? step : 'learn';
    const el = document.querySelector(`.course-shell[data-course-id="${courseId}"]`) || document.querySelector('.cn-course');
    if (!el) return false;
    const course = root.CourseRegistry?.getCourse(courseId);
    if (!root.CourseRegistry?.getLessonById(course, lessonId)) return false;
    el.querySelectorAll('[data-course-step]:not(button),[data-cn-step]:not(button)').forEach(node => {
      const target = node.dataset.courseStep || node.dataset.cnStep;
      node.hidden = target !== nextStep;
    });
    el.querySelectorAll('button[data-course-step],button[data-cn-step]').forEach(btn => {
      const target = btn.dataset.courseStep || btn.dataset.cnStep;
      if (target === nextStep) btn.setAttribute('aria-current', 'step');
      else btn.removeAttribute('aria-current');
    });
    return true;
  }

  function resolveFocus(course, focus = 'overview') {
    const lesson = root.CourseRegistry.getLessonById(course, focus);
    const mock = root.CourseRegistry.getMockById(course, focus);
    const unitCount = root.CourseRegistry.getCourseUnits(course).length;
    const testMatch = typeof focus === 'string' ? focus.match(/^test-(\d+)$/) : null;
    const testNum = testMatch && +testMatch[1] >= 1 && +testMatch[1] <= unitCount ? +testMatch[1] : 0;
    const page = lesson ? 'chapters' : (mock || testNum || focus === 'mocks') ? 'assessments' : focus;
    return { lesson, mock, testNum, page };
  }

  function resolveAdjacentVideo(course, lesson, clipIndex, level, direction) {
    const lessons = root.CourseRegistry.getCourseLessons(course);
    let lessonIdx = lessons.findIndex(l => l.id === lesson.id);
    const clips = lesson.clips || [];
    const readingSkipped = [];

    if (level === 'Segment' && clips[clipIndex + direction]) {
      return { lesson: lessons[lessonIdx], lessonIndex: lessonIdx, clipIndex: clipIndex + direction, readingSkipped };
    }
    if (level === 'Chapter') {
      const unitNums = [...new Set(lessons.filter(l => l.clips?.length).map(l => root.CourseRegistry.getUnitNumber(course, l)))];
      const currentUnit = root.CourseRegistry.getUnitNumber(course, lesson);
      const targetUnit = unitNums[unitNums.indexOf(currentUnit) + direction];
      if (targetUnit === undefined) return null;
      lessonIdx = lessons.findIndex(l => root.CourseRegistry.getUnitNumber(course, l) === targetUnit && l.clips?.length);
    } else {
      lessonIdx += direction;
      while (lessons[lessonIdx] && !lessons[lessonIdx].clips?.length) {
        readingSkipped.push(lessonIdx + 1);
        lessonIdx += direction;
      }
    }
    const targetLesson = lessons[lessonIdx];
    if (!targetLesson) return null;
    const nextClipIndex = level === 'Segment' && direction < 0 ? targetLesson.clips.length - 1 : 0;
    return { lesson: targetLesson, lessonIndex: lessonIdx, clipIndex: nextClipIndex, readingSkipped };
  }

  const CourseNavigation = {
    STEPS,
    coursePath,
    courseLink,
    parseCourseRoute,
    getLessonStep,
    applyLessonStep,
    resolveFocus,
    resolveAdjacentVideo
  };

  root.CourseNavigation = CourseNavigation;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseNavigation;
})(typeof globalThis !== 'undefined' ? globalThis : this);
