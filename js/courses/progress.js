/* Universal per-subject course progress manager.
   Stores state under st.subjects[courseId].courseV2, preserving legacy CN records verbatim.
   Keeps video completion, lesson completion, syllabus coverage, assessment mastery, and
   revision completion strictly independent. */
(function (root) {
  const courseDate = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
  const formatClock = n => {
    const safe = Math.max(0, Math.floor(Number.isFinite(n) ? n : 0));
    return [Math.floor(safe / 3600), Math.floor(safe / 60) % 60, safe % 60].map(v => String(v).padStart(2, '0')).join(':');
  };
  const isObj = v => v && typeof v === 'object' && !Array.isArray(v);
  const toObj = v => (isObj(v) ? v : {});

  function getCourseState(courseId) {
    const stateRoot = typeof st !== 'undefined' ? st : root.st;
    const p = toObj(stateRoot?.subjects?.[courseId]?.courseV2);
    return {
      ...p,
      lessons: toObj(p.lessons),
      tests: toObj(p.tests),
      revision: toObj(p.revision),
      bank: toObj(p.bank),
      mocks: toObj(p.mocks),
      playback: toObj(p.playback),
      watched: toObj(p.watched),
      bookmarks: toObj(p.bookmarks),
      notes: toObj(p.notes)
    };
  }

  function saveCourseState(courseId, patch) {
    const current = getCourseState(courseId);
    const next = { ...current, ...patch, updatedAt: Date.now() };
    const meta = root.CourseRegistry?.getCourse(courseId);
    if (meta?.version && !next.contentVersion) next.contentVersion = meta.version;
    // Strip empty optional maps so workspace JSON stays compact below Supabase's 1 MiB limit.
    for (const k of ['watched', 'bookmarks', 'notes']) {
      if (isObj(next[k]) && Object.keys(next[k]).length === 0) delete next[k];
    }
    const updater = typeof updateSubject === 'function' ? updateSubject : root.updateSubject;
    const stateRoot = typeof st !== 'undefined' ? st : root.st;
    if (typeof updater === 'function') {
      updater(courseId, { courseV2: next });
    } else if (stateRoot?.subjects) {
      stateRoot.subjects[courseId] = { ...toObj(stateRoot.subjects[courseId]), courseV2: next };
    }
    return next;
  }

  function patchLesson(courseId, lessonId, patch) {
    const s = getCourseState(courseId);
    return saveCourseState(courseId, {
      lessons: { ...s.lessons, [lessonId]: { ...toObj(s.lessons[lessonId]), ...patch } },
      lastLesson: lessonId,
      lastAccessed: Date.now()
    });
  }

  function patchTest(courseId, unitNumber, patch) {
    const s = getCourseState(courseId);
    return saveCourseState(courseId, {
      tests: { ...s.tests, [unitNumber]: { ...toObj(s.tests[unitNumber]), ...patch } }
    });
  }

  function patchMock(courseId, mockId, patch) {
    const s = getCourseState(courseId);
    return saveCourseState(courseId, {
      mocks: { ...s.mocks, [mockId]: { ...toObj(s.mocks[mockId]), ...patch } }
    });
  }

  function toggleRevision(courseId, key, checked) {
    const s = getCourseState(courseId);
    return saveCourseState(courseId, { revision: { ...s.revision, [key]: Boolean(checked) } });
  }

  function toggleBankItem(courseId, key, checked) {
    const s = getCourseState(courseId);
    return saveCourseState(courseId, { bank: { ...s.bank, [key]: Boolean(checked) } });
  }

  function toggleBookmark(courseId, lessonId, value) {
    const s = getCourseState(courseId);
    const bookmarks = { ...s.bookmarks };
    if (value) bookmarks[lessonId] = true;
    else delete bookmarks[lessonId];
    return saveCourseState(courseId, { bookmarks });
  }

  function saveLessonNote(courseId, lessonId, text) {
    const s = getCourseState(courseId);
    const notes = { ...s.notes };
    if (text && text.trim()) notes[lessonId] = text;
    else delete notes[lessonId];
    return saveCourseState(courseId, { notes });
  }

  function playbackKey(lessonId, index) {
    return `${lessonId}-${index}`;
  }

  function getClipPosition(courseId, lessonId, index, clip) {
    const start = Number.isFinite(clip?.start) ? clip.start : 0;
    const end = Number.isFinite(clip?.end) ? clip.end : null;
    const record = getCourseState(courseId).playback[playbackKey(lessonId, index)];
    if (!record || !Number.isFinite(record.at)) return start;
    if (record.start !== start) return start;
    if (end !== null && record.end !== null && record.end !== undefined && record.end !== end) return start;
    if (record.at > start && (end === null || record.at < end)) return record.at;
    return start;
  }

  function saveClipPosition(courseId, lessonId, index, clip, at, finished = false) {
    const start = Number.isFinite(clip?.start) ? clip.start : 0;
    const end = Number.isFinite(clip?.end) ? clip.end : null;
    const clamped = finished
      ? start
      : Math.max(start, end !== null ? Math.min(end, at) : at);
    const s = getCourseState(courseId);
    const key = playbackKey(lessonId, index);
    const patch = {
      playback: { ...s.playback, [key]: { start, end, at: clamped, updated: Date.now() } },
      lastLesson: lessonId,
      lastAccessed: Date.now()
    };
    if (finished) {
      patch.watched = { ...s.watched, [clip?.id || key]: true };
    }
    return saveCourseState(courseId, patch);
  }

  function getLatestClip(course, lessons) {
    if (!course) return null;
    const list = lessons || root.CourseRegistry.getCourseLessons(course).filter(l => !isLessonDone(course.courseId, l));
    const records = getCourseState(course.courseId).playback;
    if (!records || !Object.keys(records).length) return null;
    let recent = null;
    for (const lesson of list) {
      (lesson.clips || []).forEach((clip, index) => {
        const at = getClipPosition(course.courseId, lesson.id, index, clip);
        const updated = records[playbackKey(lesson.id, index)]?.updated;
        if (at > (clip.start || 0) && updated > (recent?.updated || 0)) {
          recent = {
            courseId: course.courseId,
            lesson,
            index,
            updated,
            time: formatClock(Math.floor(at - (clip.start || 0)))
          };
        }
      });
    }
    return recent;
  }

  function isLessonDone(courseId, lesson) {
    if (!lesson) return false;
    return Boolean(getCourseState(courseId).lessons[lesson.id]?.completed);
  }

  function isClipWatched(courseId, lessonId, index, clip) {
    const s = getCourseState(courseId);
    return Boolean(s.watched[clip?.id || playbackKey(lessonId, index)]);
  }

  function getNextLesson(course) {
    return root.CourseRegistry.getCourseLessons(course).find(l => !isLessonDone(course.courseId, l)) || null;
  }

  function getVideoStats(course) {
    const lessons = root.CourseRegistry.getCourseLessons(course);
    let total = 0, done = 0;
    for (const l of lessons) {
      (l.clips || []).forEach((c, i) => {
        if (c.required === false) return;
        total++;
        if (isClipWatched(course.courseId, l.id, i, c)) done++;
      });
    }
    return { done, total, p: total ? Math.round(done / total * 100) : null };
  }

  function getLessonStats(course) {
    const lessons = root.CourseRegistry.getCourseLessons(course);
    const done = lessons.filter(l => isLessonDone(course.courseId, l)).length;
    const total = lessons.length;
    const remainingMinutes = lessons
      .filter(l => !isLessonDone(course.courseId, l))
      .reduce((s, l) => s + (Number.isFinite(l.estimatedMinutes ?? l.minutes) ? (l.estimatedMinutes ?? l.minutes) : 0), 0);
    return { done, total, p: total ? Math.round(done / total * 100) : 0, remainingMinutes };
  }

  function getSyllabusStats(course) {
    const lessons = root.CourseRegistry.getCourseLessons(course);
    const totalTopics = lessons.reduce((s, l) => s + (l.topics?.length || 0), 0);
    const covered = lessons
      .filter(l => isLessonDone(course.courseId, l))
      .reduce((s, l) => s + (l.topics?.length || 0), 0);
    return {
      covered,
      total: totalTopics,
      p: totalTopics ? Math.round(covered / totalTopics * 100) : null,
      label: totalTopics ? `${covered}/${totalTopics} syllabus topics` : 'Topics not mapped'
    };
  }

  function getAssessmentStats(course) {
    const state = getCourseState(course.courseId);
    const assessments = root.CourseRegistry.getCourseAssessments(course.courseId);
    const unitTests = assessments.unitTests || [];
    const mocks = assessments.mocks || [];
    const passRatio = course.passThresholdRatio ?? 0.85;
    const mockRatio = course.mockTargetRatio ?? (60 / 70);

    let testsPassed = 0, testScoreSum = 0, testMaxSum = 0;
    for (const t of unitTests) {
      const unitNum = t.unitNumber ?? root.CourseRegistry.getUnitById(course, t.unitId)?.number;
      const max = t.totalMarks ?? t.questions.reduce((s, q) => s + (q.marks ?? q[1] ?? 0), 0);
      const passMark = t.passMarks ?? Math.ceil(max * passRatio);
      const score = state.tests[unitNum]?.score;
      testMaxSum += max;
      if (Number.isFinite(score)) {
        testScoreSum += score;
        if (score >= passMark) testsPassed++;
      }
    }

    let mocksReady = 0;
    for (const m of mocks) {
      const max = m.totalMarks ?? 70;
      const target = m.targetMarks ?? Math.ceil(max * mockRatio);
      const final = state.mocks[m.id]?.final;
      if (Number.isFinite(final) && final >= target) mocksReady++;
    }

    return {
      testsPassed,
      testsTotal: unitTests.length,
      testScoreSum,
      testMaxSum,
      testPercent: testMaxSum ? Math.round(testScoreSum / testMaxSum * 100) : null,
      mocksReady,
      mocksTotal: mocks.length
    };
  }

  function getRevisionStats(course) {
    const state = getCourseState(course.courseId);
    const revDays = course.defaults?.revisionDays || [1, 3, 7];
    const doneLessons = root.CourseRegistry.getCourseLessons(course).filter(l => isLessonDone(course.courseId, l));
    const total = doneLessons.length * revDays.length;
    const done = doneLessons.reduce((sum, l) => sum + revDays.filter(d => state.revision[`${l.id}-${d}`]).length, 0);
    return { done, total, p: total ? Math.round(done / total * 100) : null };
  }

  /**
   * Combined summary object compatible with legacy `cnProgress()` shape.
   */
  function getCourseProgress(course) {
    if (!course) return { done: 0, total: 0, p: null, covered: 0, label: 'Unconfirmed' };
    const lessonStats = getLessonStats(course);
    const syllabusStats = getSyllabusStats(course);
    const hasTopics = syllabusStats.total > 0;
    return {
      done: lessonStats.done,
      total: lessonStats.total,
      covered: syllabusStats.covered,
      totalTopics: syllabusStats.total,
      remainingMinutes: lessonStats.remainingMinutes,
      p: hasTopics ? syllabusStats.p : lessonStats.p,
      label: hasTopics ? syllabusStats.label : `${lessonStats.done}/${lessonStats.total} lessons`
    };
  }

  const CourseProgress = {
    courseDate,
    formatClock,
    getCourseState,
    saveCourseState,
    patchLesson,
    patchTest,
    patchMock,
    toggleRevision,
    toggleBankItem,
    toggleBookmark,
    saveLessonNote,
    playbackKey,
    getClipPosition,
    saveClipPosition,
    getLatestClip,
    isLessonDone,
    isClipWatched,
    getNextLesson,
    getVideoStats,
    getLessonStats,
    getSyllabusStats,
    getAssessmentStats,
    getRevisionStats,
    getCourseProgress
  };

  root.CourseProgress = CourseProgress;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseProgress;
})(typeof globalThis !== 'undefined' ? globalThis : this);
