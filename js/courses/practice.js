/* Universal Course Practice Bank Module.
   Renders filterable question banks for any course that supplies practice items,
   lessons with practice prompts, or topic recall quizzes. */
(function (root) {
  const filterState = {};

  function getFilters(courseId) {
    if (!filterState[courseId]) filterState[courseId] = { type: 'all', unit: 'all', q: '' };
    return filterState[courseId];
  }

  function setFilters(courseId, next) {
    const f = getFilters(courseId);
    if (next && typeof next === 'object') {
      for (const k of ['type', 'unit', 'q']) {
        if (typeof next[k] === 'string') f[k] = next[k];
      }
    }
    return f;
  }

  function resetFilters() {
    for (const k of Object.keys(filterState)) delete filterState[k];
  }

  function getBankItems(course) {
    const items = [];
    const extra = root.CourseRegistry.getCoursePractice(course.courseId) || [];
    for (const x of extra) items.push(x);
    for (const l of root.CourseRegistry.getCourseLessons(course)) {
      const unitNum = root.CourseRegistry.getUnitNumber(course, l);
      if (l.practice) {
        items.push({ id: `${l.id}-practice`, unit: unitNum, kind: 'Practice', marks: null, q: l.practice, a: l.solution || '' });
      }
      for (const t of (l.topics || [])) {
        if (t.quiz) {
          items.push({
            id: `${course.courseId.toLowerCase()}-recall-${t.id}`,
            unit: unitNum,
            kind: 'Recall',
            marks: 1,
            q: t.quiz.q,
            a: `${t.quiz.options[t.quiz.correct]}. ${t.quiz.why || ''}`
          });
        }
      }
    }
    return items;
  }

  function formatKind(q) {
    if (q.kind === 'related') return `Related MAKAUT PYQ · ${q.year || ''} · ${q.ref || ''}`.replace(/\s*·\s*$/, '');
    if (q.kind === 'Expected') return 'Expected question · original';
    if (q.kind === 'Numerical') return 'Numerical · original';
    return `${q.kind || 'Practice'} · original`;
  }

  const e = v => (typeof esc === 'function' ? esc : root.esc || (x => String(x ?? '')))(v);
  const urlOk = v => (typeof safeUrl === 'function' ? safeUrl : root.safeUrl || (() => ''))(v);

  function renderBank(course) {
    const f = getFilters(course.courseId);
    const items = getBankItems(course);
    if (!items.length) return '';
    const kinds = ['all', ...new Set(items.map(i => i.kind))];
    const units = root.CourseRegistry.getCourseUnits(course);
    const kindLabel = x => x === 'all' ? 'All questions' : x === 'related' ? 'Related MAKAUT PYQs' : x;
    const notice = course.bankNotice || 'Practice, recall and expected questions are original study prompts unless explicitly marked as sourced PYQs.';
    return `<section class="glass course-bank"><h3>Question bank</h3>
      <p class="mu">${e(notice)}</p>
      <div class="cn-filter course-filter">
        <label>Classification<select id="course-kind">${kinds.map(x => `<option value="${e(x)}" ${f.type === x ? 'selected' : ''}>${e(kindLabel(x))}</option>`).join('')}</select></label>
        <label>Chapter<select id="course-unit"><option value="all">All chapters</option>${units.map(u => `<option value="${u.number}" ${f.unit === String(u.number) ? 'selected' : ''}>${e(u.title)}</option>`).join('')}</select></label>
        <label>Search<input id="course-search" type="search" value="${e(f.q)}" placeholder="Filter questions…"></label>
      </div>
      <p id="course-bank-count" class="mu"></p>
      <div id="course-bank-list"></div>
    </section>`;
  }

  function mountBank(course, rootEl) {
    const listEl = rootEl.querySelector('#course-bank-list');
    const countEl = rootEl.querySelector('#course-bank-count');
    if (!listEl || !countEl) return;

    function updateList() {
      const state = root.CourseProgress.getCourseState(course.courseId);
      const f = getFilters(course.courseId);
      const query = f.q.toLowerCase();
      const filtered = getBankItems(course).filter(t =>
        (f.type === 'all' || t.kind === f.type) &&
        (f.unit === 'all' || t.unit === +f.unit) &&
        [t.q, t.a, formatKind(t)].join(' ').toLowerCase().includes(query)
      );
      countEl.textContent = `${filtered.length} questions · ${filtered.filter(x => state.bank[x.id]).length} solved`;
      listEl.innerHTML = filtered.map(t => `<article class="cn-question-card course-question-card">
        <div class="k">${e(formatKind(t))} · Unit ${t.unit}${t.marks ? ` · ${t.marks} marks${t.kind === 'related' && String(t.ref).includes('themes') ? ' per theme' : ''}` : ' · submarks not specified'}</div>
        <p>${e(t.q)}</p>
        ${t.source && urlOk(t.source) ? `<a href="${e(urlOk(t.source))}" target="_blank" rel="noopener noreferrer">View original paper</a>` : ''}
        ${t.a ? `<details><summary>Reveal answer guide</summary><p>${e(t.a)}</p></details>` : ''}
        <label class="ck"><input type="checkbox" data-course-bank="${e(t.id)}" ${state.bank[t.id] ? 'checked' : ''}><span>Solved independently</span></label>
      </article>`).join('') || '<p>No questions match.</p>';
      if (typeof root.pageCards === 'function') {
        root.pageCards(listEl, `${course.courseId.toLowerCase()}-bank`, 6, true);
      }
    }

    updateList();
    const kindSel = rootEl.querySelector('#course-kind');
    const unitSel = rootEl.querySelector('#course-unit');
    const searchIn = rootEl.querySelector('#course-search');
    if (kindSel) kindSel.onchange = ev => { getFilters(course.courseId).type = ev.target.value; updateList(); };
    if (unitSel) unitSel.onchange = ev => { getFilters(course.courseId).unit = ev.target.value; updateList(); };
    if (searchIn) searchIn.oninput = ev => { getFilters(course.courseId).q = ev.target.value; updateList(); };
  }

  const CoursePractice = { getFilters, setFilters, resetFilters, getBankItems, formatKind, renderBank, mountBank };
  root.CoursePractice = CoursePractice;
  if (typeof module !== 'undefined' && module.exports) module.exports = CoursePractice;
})(typeof globalThis !== 'undefined' ? globalThis : this);
