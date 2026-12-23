/* Universal Course Resources & Syllabus Coverage Matrix Module. */
(function (root) {
  function resolvePath(course, fileOrPath) {
    if (!fileOrPath || typeof fileOrPath !== 'string' || fileOrPath.includes('..')) return '';
    if (/^assets\//.test(fileOrPath)) return fileOrPath;
    const base = course?.assetBase || root.CourseRegistry.getCourseMeta(course?.courseId)?.assetBase || '';
    return base + fileOrPath;
  }

  const e = v => (typeof esc === 'function' ? esc : root.esc || (x => String(x ?? '')))(v);
  const urlOk = v => (typeof safeUrl === 'function' ? safeUrl : root.safeUrl || (() => ''))(v);

  function resourceLink(course, res, page = null, label = '') {
    const text = label || res.title || 'Open resource';
    if (res.url && urlOk(res.url)) {
      return `<a class="btn" href="${e(urlOk(res.url))}" target="_blank" rel="noopener noreferrer">${e(text)}</a>`;
    }
    const p = resolvePath(course, res.path || res.file);
    if (!p) return '';
    const href = page ? `${p}#page=${page}` : p;
    const download = res.download ? ' download' : ' target="_blank" rel="noopener noreferrer"';
    return `<a class="btn" href="${e(href)}"${download}>${e(text)}</a>`;
  }

  function renderResources(course) {
    const resources = course.resources || [];
    const sources = root.CourseRegistry.getCourseSources(course);
    const units = root.CourseRegistry.getCourseUnits(course);
    const lessons = root.CourseRegistry.getCourseLessons(course);
    const hasTopics = lessons.some(l => l.topics?.length);
    const ratings = (typeof COURSE_SCHEMA !== 'undefined' ? COURSE_SCHEMA : root.COURSE_SCHEMA)?.ratingLabels || { C: 'Core-covered', P: 'Partial — supplement required', M: 'Missing — textbook required' };

    const sourceItems = [
      ...resources.map(r => resourceLink(course, r, r.page || null, r.title)),
      ...sources.filter(s => s.url && urlOk(s.url))
        .map(s => `<a class="btn" href="${e(urlOk(s.url))}" target="_blank" rel="noopener noreferrer">${e(s.title)}</a>`)
    ].filter(Boolean);

    const libraryHtml = typeof root.renderSubjectLibrary === 'function' ? root.renderSubjectLibrary(course.courseId) : '';
    const sourcePanel = (sourceItems.length || course.syllabusNote)
      ? `<section class="glass"><h3>Source library</h3>
          ${course.syllabusNote ? `<p class="mu">${e(course.syllabusNote)}</p>` : ''}
          ${sourceItems.length ? `<div class="cn-source-links course-source-links">${sourceItems.join('')}</div>` : ''}
        </section>`
      : '';

    const matrixPanel = hasTopics
      ? `<section class="glass"><h3>Syllabus coverage matrix</h3>
          ${units.map(u => {
            const unitLessons = root.CourseRegistry.getUnitLessons(course, u.id);
            const topicRows = unitLessons.flatMap(l => (l.topics || []).map(t => {
              const title = t.title ?? t.name;
              const ratingText = t.rating ? (ratings[t.rating] || t.rating) : '';
              const meta = [
                t.anchor ? `Video ${t.anchor}` : '',
                t.notes ? `Notes ${t.notes}` : '',
                ratingText
              ].filter(Boolean).join(' · ');
              const textbookRef = t.book && (resources.find(r => r.type === 'textbook'))
                ? resourceLink(course, resources.find(r => r.type === 'textbook'), t.book, `Textbook p. ${t.book}`)
                : '';
              return `<div class="cn-question-card course-question-card">
                <strong>${e(title)}</strong>
                ${t.objective ? `<p>${e(t.objective)}</p>` : ''}
                ${meta ? `<p class="mu">${e(meta)}</p>` : ''}
                ${root.CourseNavigation.courseLink(course.courseId, l.id, 'Open lesson')} ${textbookRef}
              </div>`;
            })).join('');
            return topicRows ? `<details class="path-unit"><summary>${e(u.title)}</summary>${topicRows}</details>` : '';
          }).join('')}
        </section>`
      : '';

    return libraryHtml + sourcePanel + matrixPanel;
  }

  const CourseResources = { resolvePath, resourceLink, renderResources };
  root.CourseResources = CourseResources;
  if (typeof module !== 'undefined' && module.exports) module.exports = CourseResources;
})(typeof globalThis !== 'undefined' ? globalThis : this);
