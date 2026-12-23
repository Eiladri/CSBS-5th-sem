/* Backward-compatibility adapter for legacy CN globals.
   Delegates directly to the Universal Course Engine so existing tests, bookmarks,
   and external hooks continue working without maintaining a second renderer. */
(function (root) {
  function cnCourse() {
    return root.CourseRegistry?.getCourse('CN') || root.CN_COURSE;
  }

  const CN_UNITS = root.CourseRegistry?.getCourse('CN')
    ? root.CourseRegistry.getCourseUnits(root.CourseRegistry.getCourse('CN')).map(u => u.title)
    : ['Networking foundations', 'Data Link Layer', 'Network Layer', 'Transport Layer', 'Application Layer & Security'];
  const CN_BASE = root.CourseRegistry?.getCourseMeta('CN')?.assetBase || 'assets/study-materials/cn/';

  // Expose legacy CN_COURSE / CN_EXTRA / CN_MOCKS if only universal data files were loaded.
  if (!root.CN_COURSE && root.CourseRegistry?.getCourse('CN')) {
    const c = root.CourseRegistry.getCourse('CN');
    const assessments = root.CourseRegistry.getCourseAssessments('CN');
    root.CN_COURSE = {
      video: c.sources?.[0]?.externalId || '',
      lessons: root.CourseRegistry.getCourseLessons(c).map(l => ({
        ...l,
        unit: root.CourseRegistry.getUnitNumber(c, l),
        minutes: l.estimatedMinutes ?? l.minutes,
        topics: (l.topics || []).map(t => ({ ...t, name: t.title ?? t.name }))
      })),
      tests: (assessments.unitTests || []).map(t => t.questions.map(q => [q.q ?? q[0], q.marks ?? q[1], q.a ?? q[2]])),
      related: root.CourseRegistry.getCoursePractice('CN').filter(q => q.kind === 'related')
    };
  }
  if (!root.CN_EXTRA && root.CourseRegistry?.getCoursePractice('CN')) {
    root.CN_EXTRA = root.CourseRegistry.getCoursePractice('CN').filter(q => q.kind !== 'related');
  }
  if (!root.CN_MOCKS && root.CourseRegistry?.getCourse('CN')) {
    root.CN_MOCKS = root.CourseRegistry.getMocks(root.CourseRegistry.getCourse('CN'));
  }

  const cnPath = (focus = '') => root.CourseNavigation.coursePath('CN', focus);
  const cnDate = () => root.CourseProgress.courseDate();
  const cnTime = n => root.CourseProgress.formatClock(n);
  const cnState = () => root.CourseProgress.getCourseState('CN');
  const cnSave = patch => root.CourseProgress.saveCourseState('CN', patch);
  const cnDone = l => root.CourseProgress.isLessonDone('CN', l);
  const cnProgress = () => root.CourseProgress.getCourseProgress(cnCourse());
  const cnNext = () => root.CourseProgress.getNextLesson(cnCourse());
  const cnLink = (focus, label, cls = '') => root.CourseNavigation.courseLink('CN', focus, label, cls);
  const cnPdf = (file, p, label) => {
    const e = v => (typeof esc === 'function' ? esc : root.esc || (x => String(x ?? '')))(v);
    return `<a class="btn" target="_blank" rel="noopener noreferrer" href="${CN_BASE}${file}${p ? '#page=' + p : ''}">${e(label)}</a>`;
  };
  const clipPoster = (id, index) => {
    const c = cnCourse();
    const l = c ? root.CourseRegistry.getLessonById(c, id) : null;
    return l ? root.CourseRegistry.getClipPoster(c, l, index) : `assets/videos/covers/${id}-${index + 1}.jpg`;
  };
  const clipPosition = (id, index, clip) => root.CourseProgress.getClipPosition('CN', id, index, clip);
  const latestClip = lessons => root.CourseProgress.getLatestClip(cnCourse(), lessons);
  const cnSession = s => root.CourseRenderer.renderSessionLink(s);
  const renderCNCourse = (focus = 'overview') => root.CourseEngine.renderCourse('CN', focus);
  const mountCNCourse = (focus = 'overview') => root.CourseEngine.mountCourse('CN', focus);
  const cnApplyStep = (lessonId, step) => root.CourseNavigation.applyLessonStep('CN', lessonId, step);
  const cnLessonStep = routeStr => {
    const res = root.CourseNavigation.getLessonStep(routeStr);
    return res && res.courseId === 'CN' ? { id: res.id, step: res.step } : null;
  };
  const playCourseClip = (lesson, index, restart = false) => root.CoursePlayer.playClip(cnCourse(), lesson, index, restart);
  const closeCourseClip = () => root.CoursePlayer.close();

  Object.defineProperty(root, 'cnFilters', {
    configurable: true,
    get() { return root.CoursePractice.getFilters('CN'); },
    set(v) { root.CoursePractice.setFilters('CN', v); }
  });
  Object.defineProperty(root, 'activeClip', {
    configurable: true,
    get() { return root.CoursePlayer.getActiveClip(); }
  });

  Object.assign(root, {
    CN_UNITS,
    CN_BASE,
    cnPath,
    cnDate,
    cnTime,
    cnState,
    cnSave,
    cnDone,
    cnProgress,
    cnNext,
    cnLink,
    cnPdf,
    clipPoster,
    clipPosition,
    latestClip,
    cnSession,
    renderCNCourse,
    mountCNCourse,
    cnApplyStep,
    cnLessonStep,
    playCourseClip,
    closeCourseClip
  });
})(typeof globalThis !== 'undefined' ? globalThis : this);
