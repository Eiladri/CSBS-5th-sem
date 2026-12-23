/* Universal Course Schema Validator.
   Runs identically in the browser and in Node.js CLI / test runners. */
(function (root) {
  const SCHEMA = root.COURSE_SCHEMA || (typeof require === 'function' ? require('../../data/courses/schema.js') : null);
  const VALID_STATUSES = SCHEMA ? SCHEMA.statuses : ['draft', 'published', 'archived', 'coming-soon'];
  const VALID_SOURCE_TYPES = SCHEMA ? SCHEMA.sourceTypes : ['video', 'audio', 'reading', 'external', 'hls'];
  const VALID_ID = /^[\w-]+$/;

  const isNonEmptyString = v => typeof v === 'string' && v.trim().length > 0;
  const isSafeAssetPath = v => typeof v === 'string' && v.trim().length > 0 && !v.includes('..') && !/^javascript:/i.test(v);
  const isSafeHttpUrl = v => {
    try {
      const u = new URL(v);
      return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
      return false;
    }
  };

  function validateCourse(course, options = {}) {
    const errors = [];
    const warnings = [];
    const knownAssets = options.knownAssets ? new Set(options.knownAssets) : null;
    const knownThumbnails = options.knownThumbnails ? new Set(options.knownThumbnails) : null;
    const err = (record, field, message) => errors.push({ record, field, message });
    const warn = (record, field, message) => warnings.push({ record, field, message });

    if (!course || typeof course !== 'object' || Array.isArray(course)) {
      err('course', 'root', 'Course definition must be a plain object.');
      return { valid: false, errors, warnings };
    }

    if (course.schemaVersion !== 1) err('course', 'schemaVersion', 'Expected schemaVersion to be 1.');
    if (!isNonEmptyString(course.courseId) || !VALID_ID.test(course.courseId)) {
      err('course', 'courseId', 'courseId must be a non-empty alphanumeric/hyphen/underscore identifier.');
    }
    if (!isNonEmptyString(course.version)) err('course', 'version', 'version is required.');
    if (!isNonEmptyString(course.title)) err('course', 'title', 'title is required.');
    if (!VALID_STATUSES.includes(course.status)) {
      err('course', 'status', `Invalid publication status "${course.status}". Expected one of: ${VALID_STATUSES.join(', ')}.`);
    }

    const sourceIds = new Set();
    if (!Array.isArray(course.sources)) {
      err('course', 'sources', 'sources must be an array.');
    } else {
      course.sources.forEach((src, i) => {
        const rec = `sources[${i}]` + (src?.id ? ` (${src.id})` : '');
        if (!src || typeof src !== 'object') return err(rec, 'root', 'Source must be an object.');
        if (!isNonEmptyString(src.id) || !VALID_ID.test(src.id)) err(rec, 'id', 'Invalid or missing source id.');
        else if (sourceIds.has(src.id)) err(rec, 'id', `Duplicate source id "${src.id}".`);
        else sourceIds.add(src.id);
        if (!isNonEmptyString(src.title)) err(rec, 'title', 'Source title is required.');
        if (src.type && !VALID_SOURCE_TYPES.includes(src.type)) {
          err(rec, 'type', `Invalid source type "${src.type}".`);
        }
        if (src.url && !isSafeHttpUrl(src.url)) err(rec, 'url', `Invalid HTTP(S) URL "${src.url}".`);
        if (src.assetId && !VALID_ID.test(src.assetId)) err(rec, 'assetId', `Invalid assetId "${src.assetId}".`);
        if (src.assetId && knownAssets && !knownAssets.has(src.assetId)) {
          err(rec, 'assetId', `Media asset "${src.assetId}" is not registered.`);
        }
      });
    }

    const unitIds = new Set();
    const unitNumbers = new Set();
    if (!Array.isArray(course.units) || course.units.length === 0) {
      err('course', 'units', 'units must be a non-empty array.');
    } else {
      course.units.forEach((u, i) => {
        const rec = `units[${i}]` + (u?.id ? ` (${u.id})` : '');
        if (!u || typeof u !== 'object') return err(rec, 'root', 'Unit must be an object.');
        if (!isNonEmptyString(u.id) || !VALID_ID.test(u.id)) err(rec, 'id', 'Invalid or missing unit id.');
        else if (unitIds.has(u.id)) err(rec, 'id', `Duplicate unit id "${u.id}".`);
        else unitIds.add(u.id);
        if (!Number.isInteger(u.number) || u.number < 1) err(rec, 'number', 'Unit number must be a positive integer.');
        else if (unitNumbers.has(u.number)) err(rec, 'number', `Duplicate unit number ${u.number}.`);
        else unitNumbers.add(u.number);
        if (!isNonEmptyString(u.title)) err(rec, 'title', 'Unit title is required.');
      });
    }

    const lessonIds = new Set();
    const topicIds = new Set();
    const clipIds = new Set();
    const resourceIds = new Set();

    if (Array.isArray(course.resources)) {
      course.resources.forEach((r, i) => {
        const rec = `resources[${i}]` + (r?.id ? ` (${r.id})` : '');
        if (!r || typeof r !== 'object') return err(rec, 'root', 'Resource must be an object.');
        if (!isNonEmptyString(r.id) || !VALID_ID.test(r.id)) err(rec, 'id', 'Invalid or missing resource id.');
        else if (resourceIds.has(r.id)) err(rec, 'id', `Duplicate resource id "${r.id}".`);
        else resourceIds.add(r.id);
        if (!isNonEmptyString(r.title)) err(rec, 'title', 'Resource title is required.');
        if (r.url && !isSafeHttpUrl(r.url)) err(rec, 'url', `Invalid resource URL "${r.url}".`);
        if (r.path && !isSafeAssetPath(r.path)) err(rec, 'path', `Unsafe resource path "${r.path}".`);
        if (!r.url && !r.path && !r.file) warn(rec, 'path', 'Resource has no url, path, or file.');
      });
    }

    if (!Array.isArray(course.lessons) || course.lessons.length === 0) {
      err('course', 'lessons', 'lessons must be a non-empty array.');
    } else {
      course.lessons.forEach((l, i) => {
        const rec = `lessons[${i}]` + (l?.id ? ` (${l.id})` : '');
        if (!l || typeof l !== 'object') return err(rec, 'root', 'Lesson must be an object.');
        if (!isNonEmptyString(l.id) || !VALID_ID.test(l.id)) err(rec, 'id', 'Invalid or missing lesson id.');
        else if (lessonIds.has(l.id)) err(rec, 'id', `Duplicate lesson id "${l.id}".`);
        else lessonIds.add(l.id);

        if (!isNonEmptyString(l.unitId) || !unitIds.has(l.unitId)) {
          err(rec, 'unitId', `Lesson references unknown unitId "${l.unitId}".`);
        }
        if (!isNonEmptyString(l.title)) err(rec, 'title', 'Lesson title is required.');
        if (l.status !== undefined && !VALID_STATUSES.includes(l.status)) {
          err(rec, 'status', `Invalid lesson status "${l.status}".`);
        }
        const mins = l.estimatedMinutes ?? l.minutes;
        if (mins !== undefined && mins !== null && (!Number.isFinite(mins) || mins < 0)) {
          err(rec, 'estimatedMinutes', 'estimatedMinutes must be a non-negative number.');
        }

        if (l.topics !== undefined && !Array.isArray(l.topics)) {
          err(rec, 'topics', 'topics must be an array.');
        } else {
          (l.topics || []).forEach((t, j) => {
            const trec = `${rec}.topics[${j}]` + (t?.id !== undefined ? ` (${t.id})` : '');
            if (!t || typeof t !== 'object') return err(trec, 'root', 'Topic must be an object.');
            const tid = String(t.id ?? '');
            if (!tid || !VALID_ID.test(tid)) err(trec, 'id', 'Invalid or missing topic id.');
            else if (topicIds.has(tid)) err(trec, 'id', `Duplicate topic id "${tid}".`);
            else topicIds.add(tid);
            if (!isNonEmptyString(t.title ?? t.name)) err(trec, 'title', 'Topic title/name is required.');
            if (t.quiz) {
              if (!isNonEmptyString(t.quiz.q) || !Array.isArray(t.quiz.options) || t.quiz.options.length < 2) {
                err(trec, 'quiz', 'Quiz requires question text and at least 2 options.');
              } else if (!Number.isInteger(t.quiz.correct) || t.quiz.correct < 0 || t.quiz.correct >= t.quiz.options.length) {
                err(trec, 'quiz.correct', 'Quiz correct index is out of range.');
              }
            }
          });
        }

        let clipTotalSeconds = 0;
        let allClipsHaveEnd = true;
        if (l.clips !== undefined && !Array.isArray(l.clips)) {
          err(rec, 'clips', 'clips must be an array.');
        } else {
          (l.clips || []).forEach((clip, j) => {
            const crec = `${rec}.clips[${j}]` + (clip?.id ? ` (${clip.id})` : '');
            if (!clip || typeof clip !== 'object') return err(crec, 'root', 'Clip must be an object.');
            if (clip.id !== undefined) {
              if (!isNonEmptyString(clip.id) || !VALID_ID.test(clip.id)) err(crec, 'id', 'Invalid clip id.');
              else if (clipIds.has(clip.id)) err(crec, 'id', `Duplicate clip id "${clip.id}".`);
              else clipIds.add(clip.id);
            }
            if (clip.sourceId && sourceIds.size && !sourceIds.has(clip.sourceId)) {
              err(crec, 'sourceId', `Clip references unknown sourceId "${clip.sourceId}".`);
            }
            if (clip.assetId && !VALID_ID.test(clip.assetId)) {
              err(crec, 'assetId', `Invalid assetId "${clip.assetId}".`);
            }
            if (clip.assetId && knownAssets && !knownAssets.has(clip.assetId)) {
              err(crec, 'assetId', `Clip media asset "${clip.assetId}" is not registered.`);
            }
            if (clip.url && !isSafeHttpUrl(clip.url)) {
              err(crec, 'url', `Invalid clip URL "${clip.url}".`);
            }
            const hasStart = Number.isFinite(clip.start);
            const hasEnd = Number.isFinite(clip.end);
            if (!hasStart || clip.start < 0) {
              err(crec, 'start', `Clip start timestamp must be a non-negative number (got ${clip.start}).`);
            }
            if (clip.end !== null && clip.end !== undefined) {
              if (!hasEnd || clip.end < 0) {
                err(crec, 'end', `Clip end timestamp must be a non-negative number or null (got ${clip.end}).`);
              } else if (hasStart && clip.end <= clip.start) {
                err(crec, 'end', `Clip end (${clip.end}) must be greater than start (${clip.start}).`);
              } else if (hasStart) {
                clipTotalSeconds += clip.end - clip.start;
              }
            } else {
              allClipsHaveEnd = false;
            }
            if (clip.sourceStart !== undefined && clip.sourceStart !== null) {
              if (!Number.isFinite(clip.sourceStart) || clip.sourceStart < 0) {
                err(crec, 'sourceStart', `Invalid sourceStart (${clip.sourceStart}).`);
              }
            }
            if (clip.sourceEnd !== undefined && clip.sourceEnd !== null) {
              if (!Number.isFinite(clip.sourceEnd) || (Number.isFinite(clip.sourceStart) && clip.sourceEnd <= clip.sourceStart)) {
                err(crec, 'sourceEnd', `sourceEnd (${clip.sourceEnd}) must be greater than sourceStart (${clip.sourceStart}).`);
              }
            }
            if (clip.extracted && hasStart && clip.start !== 0) {
              warn(crec, 'start', 'Extracted clip should normally start at 0 seconds.');
            }
            if (clip.thumbnail) {
              if (!isSafeAssetPath(clip.thumbnail)) err(crec, 'thumbnail', `Invalid thumbnail path "${clip.thumbnail}".`);
              else if (knownThumbnails && !knownThumbnails.has(clip.thumbnail)) {
                err(crec, 'thumbnail', `Missing thumbnail file "${clip.thumbnail}".`);
              }
            }
          });
        }

        if (Array.isArray(l.clips) && l.clips.length > 0 && allClipsHaveEnd && Number.isFinite(mins) && mins > 0) {
          const clipMins = clipTotalSeconds / 60;
          if (clipMins > mins * 3 && clipMins - mins > 60) {
            warn(rec, 'estimatedMinutes', `Lesson estimatedMinutes (${mins}) is much lower than total clip duration (${Math.round(clipMins)} min).`);
          }
        }

        if (Array.isArray(l.resources)) {
          l.resources.forEach((r, j) => {
            const rrec = `${rec}.resources[${j}]`;
            if (typeof r === 'string') {
              if (resourceIds.size && !resourceIds.has(r)) err(rrec, 'id', `Lesson references unknown resource "${r}".`);
            } else if (r && typeof r === 'object') {
              if (r.resourceId && resourceIds.size && !resourceIds.has(r.resourceId)) {
                err(rrec, 'resourceId', `Lesson references unknown resource "${r.resourceId}".`);
              }
              if (r.url && !isSafeHttpUrl(r.url)) err(rrec, 'url', `Invalid resource URL "${r.url}".`);
              if (r.path && !isSafeAssetPath(r.path)) err(rrec, 'path', `Unsafe resource path "${r.path}".`);
            }
          });
        }
      });
    }

    if (course.assessments && typeof course.assessments === 'object') {
      const unitTests = course.assessments.unitTests || [];
      unitTests.forEach((t, i) => {
        const rec = `assessments.unitTests[${i}]`;
        if (t.unitId && !unitIds.has(t.unitId)) err(rec, 'unitId', `Unit test references unknown unitId "${t.unitId}".`);
        if (!Array.isArray(t.questions) || !t.questions.length) err(rec, 'questions', 'Unit test must contain questions.');
      });
      const mockIds = new Set();
      (course.assessments.mocks || []).forEach((m, i) => {
        const rec = `assessments.mocks[${i}]` + (m?.id ? ` (${m.id})` : '');
        if (!isNonEmptyString(m?.id) || !VALID_ID.test(m.id)) err(rec, 'id', 'Invalid or missing mock id.');
        else if (mockIds.has(m.id)) err(rec, 'id', `Duplicate mock id "${m.id}".`);
        else mockIds.add(m.id);
        if (!Array.isArray(m.groups) || !m.groups.length) err(rec, 'groups', 'Mock must have at least one question group.');
      });
    }

    return { valid: errors.length === 0, errors, warnings };
  }

  function validateRegistry(registry, courses = {}) {
    const errors = [];
    const warnings = [];
    if (!registry || typeof registry !== 'object') {
      return { valid: false, errors: [{ record: 'registry', field: 'root', message: 'Registry must be an object.' }], warnings };
    }
    const seenIds = new Set();
    for (const [key, entry] of Object.entries(registry)) {
      const rec = `registry.${key}`;
      if (!entry || typeof entry !== 'object') {
        errors.push({ record: rec, field: 'root', message: 'Registry entry must be an object.' });
        continue;
      }
      if (entry.courseId !== key) {
        errors.push({ record: rec, field: 'courseId', message: `courseId "${entry.courseId}" must match registry key "${key}".` });
      }
      if (seenIds.has(entry.courseId)) {
        errors.push({ record: rec, field: 'courseId', message: `Duplicate courseId "${entry.courseId}".` });
      }
      seenIds.add(entry.courseId);
      if (!VALID_STATUSES.includes(entry.status)) {
        errors.push({ record: rec, field: 'status', message: `Invalid status "${entry.status}".` });
      }
      if (courses[key]) {
        const res = validateCourse(courses[key]);
        res.errors.forEach(e => errors.push({ ...e, record: `${key}.${e.record}` }));
        res.warnings.forEach(w => warnings.push({ ...w, record: `${key}.${w.record}` }));
      } else if (entry.status === 'published') {
        errors.push({ record: rec, field: 'data', message: `Published course "${key}" has no loaded course data.` });
      }
    }
    return { valid: errors.length === 0, errors, warnings };
  }

  const CourseValidation = { validateCourse, validateRegistry, isSafeHttpUrl, isSafeAssetPath };
  root.CourseValidation = CourseValidation;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseValidation;
})(typeof globalThis !== 'undefined' ? globalThis : this);
