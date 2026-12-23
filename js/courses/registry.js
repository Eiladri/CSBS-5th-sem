/* Universal Course Registry Runtime.
   Provides subject-independent lookup, publication visibility rules, and dynamic stats. */
(function (root) {
  const COURSE_DATA = root.COURSE_DATA || (root.COURSE_DATA = {});
  const COURSE_PRACTICE = root.COURSE_PRACTICE || (root.COURSE_PRACTICE = {});
  const COURSE_ASSESSMENTS = root.COURSE_ASSESSMENTS || (root.COURSE_ASSESSMENTS = {});

  function registerCourseData(course) {
    if (!course || !course.courseId) throw Error('Course definition requires courseId.');
    COURSE_DATA[course.courseId] = course;
    if (course.practice && !COURSE_PRACTICE[course.courseId]) {
      COURSE_PRACTICE[course.courseId] = course.practice;
    }
    if (course.assessments && !COURSE_ASSESSMENTS[course.courseId]) {
      COURSE_ASSESSMENTS[course.courseId] = course.assessments;
    }
    return course;
  }

  function getRegistry() {
    return root.COURSE_REGISTRY || {};
  }

  function getCourseMeta(courseId) {
    return getRegistry()[courseId] || null;
  }

  function getCourse(courseId) {
    return COURSE_DATA[courseId] || null;
  }

  function listCourseMeta() {
    return Object.values(getRegistry());
  }

  function isOwnerSession() {
    const acct = typeof account !== 'undefined' ? account : root.account;
    return Boolean(acct?.isOwner);
  }

  function getCourseStatus(courseId) {
    return getCourse(courseId)?.status || getCourseMeta(courseId)?.status || 'coming-soon';
  }

  /**
   * Determines whether a guided course should be accessible to the current session.
   * Ordinary students see only `published` courses. Owners may also inspect `draft` courses.
   * Note: UI visibility is NOT a security boundary; protected media is enforced server-side.
   */
  function isCourseAccessible(courseId, options = {}) {
    const course = getCourse(courseId);
    if (!course) return false;
    const status = getCourseStatus(courseId);
    const owner = options.isOwner !== undefined ? options.isOwner : isOwnerSession();
    if (status === 'published') return true;
    if (status === 'draft' && owner) return true;
    return false;
  }

  function hasPublishedCourse(courseId) {
    return Boolean(getCourse(courseId) && getCourseStatus(courseId) === 'published');
  }

  function getPublishedCourseIds() {
    return Object.keys(COURSE_DATA).filter(id => getCourseStatus(id) === 'published');
  }

  function getAccessibleCourseIds(options = {}) {
    return Object.keys(COURSE_DATA).filter(id => isCourseAccessible(id, options));
  }

  function getCourseUnits(course) {
    if (!course) return [];
    return [...(course.units || [])].sort((a, b) => (a.order ?? a.number ?? 0) - (b.order ?? b.number ?? 0));
  }

  function getUnitById(course, unitId) {
    return (course?.units || []).find(u => u.id === unitId) || null;
  }

  function getUnitByNumber(course, num) {
    return (course?.units || []).find(u => u.number === num) || null;
  }

  function getUnitNumber(course, lesson) {
    if (!lesson) return 0;
    if (Number.isInteger(lesson.unit)) return lesson.unit;
    const unit = getUnitById(course, lesson.unitId);
    return unit?.number || 0;
  }

  function getCourseLessons(course) {
    if (!course) return [];
    const unitOrder = new Map(getCourseUnits(course).map((u, i) => [u.id, u.order ?? u.number ?? i + 1]));
    return [...(course.lessons || [])].sort((a, b) => {
      const ua = unitOrder.get(a.unitId) ?? (a.unit || 0);
      const ub = unitOrder.get(b.unitId) ?? (b.unit || 0);
      if (ua !== ub) return ua - ub;
      return (a.order ?? 0) - (b.order ?? 0);
    });
  }

  function getUnitLessons(course, unitOrNumber) {
    const unitId = typeof unitOrNumber === 'string'
      ? unitOrNumber
      : getUnitByNumber(course, unitOrNumber)?.id;
    return getCourseLessons(course).filter(l => l.unitId === unitId);
  }

  function getLessonById(course, lessonId) {
    return (course?.lessons || []).find(l => l.id === lessonId) || null;
  }

  function getLessonIndex(course, lessonId) {
    return getCourseLessons(course).findIndex(l => l.id === lessonId);
  }

  function getCourseSources(course) {
    return course?.sources || [];
  }

  function getSourceById(course, sourceId) {
    return getCourseSources(course).find(s => s.id === sourceId) || null;
  }

  function getCoursePractice(courseId) {
    return COURSE_PRACTICE[courseId] || getCourse(courseId)?.practice || [];
  }

  function getCourseAssessments(courseId) {
    return COURSE_ASSESSMENTS[courseId] || getCourse(courseId)?.assessments || { unitTests: [], mocks: [] };
  }

  function getUnitTest(course, unitNumber) {
    const assessments = getCourseAssessments(course?.courseId);
    const unit = getUnitByNumber(course, unitNumber);
    return (assessments.unitTests || []).find(t =>
      t.unitNumber === unitNumber || (unit && t.unitId === unit.id)
    ) || null;
  }

  function getMocks(course) {
    return getCourseAssessments(course?.courseId).mocks || [];
  }

  function getMockById(course, mockId) {
    return getMocks(course).find(m => m.id === mockId) || null;
  }

  function getClipPoster(course, lesson, clipIndex) {
    const clip = lesson?.clips?.[clipIndex];
    if (clip?.thumbnail) return clip.thumbnail;
    const base = course?.posterBase || getCourseMeta(course?.courseId)?.posterBase || 'assets/videos/covers/';
    return `${base}${lesson.id}-${clipIndex + 1}.jpg`;
  }

  function getCourseStats(course) {
    const units = getCourseUnits(course);
    const lessons = getCourseLessons(course);
    const topics = lessons.reduce((sum, l) => sum + (l.topics?.length || 0), 0);
    const requiredTopics = lessons.reduce((sum, l) => sum + (l.topics || []).filter(t => t.required !== false).length, 0);
    const clips = lessons.reduce((sum, l) => sum + (l.clips?.length || 0), 0);
    const videoLessons = lessons.filter(l => l.clips?.length > 0).length;
    const readingOnlyLessons = lessons.length - videoLessons;
    const estimatedMinutes = lessons.reduce((sum, l) => sum + (Number.isFinite(l.estimatedMinutes ?? l.minutes) ? (l.estimatedMinutes ?? l.minutes) : 0), 0);
    const assessments = getCourseAssessments(course?.courseId);
    const unitTests = assessments.unitTests?.length || 0;
    const mocks = assessments.mocks?.length || 0;
    const mockMinutes = (assessments.mocks || []).reduce((sum, m) => sum + (Number.isFinite(m.durationMinutes) ? m.durationMinutes : 180), 0);
    return {
      units: units.length,
      lessons: lessons.length,
      videoLessons,
      readingOnlyLessons,
      topics,
      requiredTopics,
      clips,
      estimatedMinutes,
      unitTests,
      mocks,
      mockMinutes,
      isVideoOnly: Boolean(course && units.length > 0 && videoLessons > 0 && !unitTests && !mocks && !getCoursePractice(course.courseId).length && topics === 0)
    };
  }

  const CourseRegistry = {
    COURSE_DATA,
    COURSE_PRACTICE,
    COURSE_ASSESSMENTS,
    registerCourseData,
    getCourseMeta,
    getCourse,
    listCourseMeta,
    getCourseStatus,
    isCourseAccessible,
    hasPublishedCourse,
    getPublishedCourseIds,
    getAccessibleCourseIds,
    getCourseUnits,
    getUnitById,
    getUnitByNumber,
    getUnitNumber,
    getCourseLessons,
    getUnitLessons,
    getLessonById,
    getLessonIndex,
    getCourseSources,
    getSourceById,
    getCoursePractice,
    getCourseAssessments,
    getUnitTest,
    getMocks,
    getMockById,
    getClipPoster,
    getCourseStats
  };

  root.COURSE_DATA = COURSE_DATA;
  root.COURSE_PRACTICE = COURSE_PRACTICE;
  root.COURSE_ASSESSMENTS = COURSE_ASSESSMENTS;
  root.CourseRegistry = CourseRegistry;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseRegistry;
})(typeof globalThis !== 'undefined' ? globalThis : this);
