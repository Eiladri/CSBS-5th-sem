        const DAY = 864e5, START = Date.UTC(2026, 11, 13), KEYS = ['done', 'notes', 'lab', 'extra', 'hours', 'edits', 'subjects', 'profile'];
        const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
        const obj = o => o && typeof o === 'object' && !Array.isArray(o);
        const clean = o => Object.fromEntries([...KEYS,'learning','pyq','days'].map(k => [k, obj(o?.[k]) ? o[k] : {}]));
        let st = clean();
        const save = () => account.queue();
        const toast = m => { const t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(t.h); t.h = setTimeout(() => t.className = '', 2600) };
        const istDay = () => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
        function ses(i, j) {
            const d = RAW[i], [c, topic, practice, off] = d[j], id = `d${i}-${j}`, e = st.edits[id] || {};
            return { id, i, j, c, off, topic: e.topic || topic, practice: e.practice || practice, mins: +e.mins || ((i >= 19 && d.length === 3 && j === 0) ? 240 : (i > 0 && i < 6) ? 90 : 120) }
        }
        const all = () => RAW.flatMap((d, i) => d.map((_, j) => ses(i, j)));
        const bar = (p, c) => { const v = Math.max(0, Math.min(100, Math.round(Number(p) || 0))); return `<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${v}"><i style="width:${v}%${c ? ';background:' + c : ''}"></i></div>`; };
        const tag = c => `<span class="tag" style="--c:${S[c][2]}">${c}</span>`;
        const ext = (u, t, cls = '') => `<a class="${cls}" href="${esc(safeUrl(u)||'#')}" target="_blank" rel="noopener noreferrer">${t}</a>`;
        const link = (c, off) => { if(courseOf(c))return courseLink(c,'overview',c+' guided course');const r=THEORY.includes(c)?subjectData(c).primary:null; return r?.url ? ext(r.url,esc(r.title)) : ext(RES[c][1] + (off ? '?t=' + off : ''),esc(RES[c][0])); };
        const open = new Set();
        const todayIx = () => Math.floor((istDay() - START) / DAY);
        const OWNER_PAGES = [['home', 'Overview'], ['exams','Exam routine'], ['dsa', 'DSA · Java'], ['subjects', 'Subjects'], ['labs', 'Practicals'], ['bank', 'Practice & tests'], ['revision', 'Revision'], ['progress', 'My progress'], ['resources', 'Resources'], ['settings', 'Settings'], ['console', 'Creator console']];
        const STUDENT_PAGES = [['home', 'Overview'], ['subjects', 'Subjects'], ['bank', 'Practice & tests'], ['revision', 'Revision'], ['progress', 'My progress']];
        // Pages students reach from inside another page or preserved compatibility routes.
        const STUDENT_LINKED = ['exams', 'labs', 'library'];
        const OWNER_LINKED = ['library'];
        // Hiding these is a simpler interface, not security. Database rules protect accounts and records.
        const OWNER_ACTIONS = ['subjectEdit', 'subjectLog', 'subjectPatch', 'subjectExport', 'subjectQuestion', 'reset', 'previewStudent'];
        const menu = () => account.isOwner ? OWNER_PAGES : STUDENT_PAGES;
        const allowed = p => menu().some(([k]) => k === p) || (account.isOwner ? OWNER_LINKED.includes(p) : STUDENT_LINKED.includes(p));
        let filter = 'ALL', query = '';
        const bankList = () => all().filter(s => (filter === 'ALL' || s.c === filter) && (s.c + ' ' + S[s.c][0] + ' ' + s.topic + ' ' + s.practice).toLowerCase().includes(query.toLowerCase()));
        const bankHTML = () => bankList().map(s => `<div class="glass task" style="--c:${S[s.c][2]}">${tag(s.c)} <span class="mu">${esc(s.topic)}</span><p>${esc(s.practice)}</p><details data-d="bank-${s.id}" ${open.has('bank-'+s.id)?'open':''}><summary>Study materials</summary>${link(s.c,s.off)}${pathSession(s)}${librarySessionLinks(s)}</details>
        <details data-d="${s.id}" ${open.has(s.id)?'open':''}><summary>Notes${st.notes[s.id]?' (saved)':''}</summary><textarea data-note="${s.id}" aria-label="Practice notes">${esc(st.notes[s.id])}</textarea></details></div>`).join('') || '<p class="mu">No deliverables match. Clear the search or choose ALL.</p>';
        const head = (h, p) => `<h2>${h}</h2><p class="mu">${p}</p>`;

        const dsaOn=i=>account.isOwner&&Number.isInteger(+i)&&+i>=1&&+i<=7;
        const dsaId=(i,j)=>`dsa-${i}-${j}`;
        const dsaCount=i=>Array.from({length:5},(_,j)=>!!st.done[dsaId(i,j)]).filter(Boolean).length;
        const dsaTotal=()=>DSA_WEEK.reduce((n,_,i)=>n+dsaCount(i+1),0);
        const dsaSteps=i=>{const d=DSA_WEEK[i-1];return [['Learn',d.learn,35],['Independent Java implementation',d.implement,25],['Pattern recognition',d.pattern,10],['LeetCode problem-solving','Attempt each assigned question independently before reading solutions. If Sunday’s problem is already solved, choose an unseen Easy question from the FAANG sheet.',40],['Revision and error analysis',d.revise,10]]};
        const dsaProblemLinks=d=>`<div class="dsa-problems" aria-label="Assigned LeetCode problems">${d.problems.map(([n,t,slug,diff])=>`<a class="dsa-problem-link" href="https://leetcode.com/problems/${slug}/" target="_blank" rel="noopener noreferrer"><span class="dsa-number">#${n}</span><span>${esc(t)}</span><small>${diff} ↗</small></a>`).join('')}</div>`;
        function dsaCard(i,fullView=false){i=+i;if(!dsaOn(i))return '';const d=DSA_WEEK[i-1],n=dsaCount(i),id=`dsa-${i}`;
            return `<section class="glass dsa-card"><div class="row"><div><div class="k">Java DSA · Day ${i}/7 · 120 min</div><h3>${esc(d.topic)}</h3></div><span class="mu">${n}/5 stages</span></div>${bar(n*20,'#94c0e8')}${fullView?dsaSteps(i).map(([name,detail,mins],j)=>`<div class="dsa-step"><input type="checkbox" id="${dsaId(i,j)}" data-k="done" data-id="${dsaId(i,j)}" ${st.done[dsaId(i,j)]?'checked':''}><div><label for="${dsaId(i,j)}"><b>${esc(name)}</b></label><p>${esc(detail)}</p>${j===0&&!d.assessment?ext(DSA_RES.sigma[1],'Open Sigma 12.0 ↗','btn'):j===2?ext(DSA_RES.patterns[1],'Open pattern guide ↗','btn'):j===3?dsaProblemLinks(d):''}</div><span class="k">${mins} min</span></div>`).join('')+`<details data-d="${id}" ${open.has(id)?'open':''}><summary>Revision notes / errors${st.notes[id]?' (saved)':''}</summary><textarea data-note="${id}" aria-label="DSA revision notes" placeholder="Complexity, mistakes, and next action">${esc(st.notes[id])}</textarea></details>`:`<p class="mu">Learn → Implement → Recognize → Solve → Revise</p>${dsaProblemLinks(d)}<button data-go="dsa/${i}">Open DSA workflow →</button>`}</section>`;
        }

        const V = {
            dsa(i){i=dsaOn(i)?+i:Math.max(1,Math.min(7,todayIx()));return head('DSA · Java','14–20 December · 2 hours daily · 14 hours total')+`<section class="glass"><div class="row"><h3>Weekly progress</h3><b>${dsaTotal()}/35 stages</b></div>${bar(Math.round(dsaTotal()/35*100),'#94c0e8')}<div class="mu">Tracked separately from semester preparation.</div></section><div class="dsa-resource-grid">${Object.values(DSA_RES).map(([t,u])=>`<div class="glass"><h3>${esc(t)}</h3>${ext(u,'Open resource ↗','btn')}</div>`).join('')}</div><div class="strip dsa-strip">${DSA_WEEK.map((d,j)=>`<button data-go="dsa/${j+1}" ${i===j+1?'aria-current="date"':''} class="${dsaCount(j+1)===5?'full':''}"><span class="k">Dec</span><b>${14+j}</b><small>${dsaCount(j+1)*20}%</small></button>`).join('')}</div>${dsaCard(i,true)}`},

            home: () => account.isOwner ? renderOverview() : renderStudentHome(),
            revision: renderRevision,
            progress: renderProgress,
            console: renderConsole,
            exams: renderExams,
            subjects(c, focus) { return renderSubjects(c,focus); },
            library(c) { return renderStudyLibrary(c); },
            labs() {
                const ck = (k, id, h) => `<label class="ck"><input type="checkbox" data-k="${k}" data-id="${id}" ${st[k][id] ? 'checked' : ''}><span>${h}</span></label>`;
                return head('Practicals', 'Tick an item only after you can demonstrate it on your own.') + `<div class="labs-list">${Object.entries(LABS).map(([c, v]) => { const l = v.split('|'), d = l.filter((_, n) => st.lab[c + n]).length; return `<details class="glass lab-fold"><summary class="lab-fold-head"><span>${tag(c)} <strong>${S[c][0]}</strong></span><span class="mu">${d}/${l.length} demonstrated</span></summary>${bar(d / l.length * 100, S[c][2])}<div class="lab-fold-items">${l.map((x, n) => ck('lab', c + n, x)).join('')}</div><button class="text-link" data-go="subjects/${c}">View lab topics →</button></details>` }).join('')}</div><details class="glass lab-fold"><summary class="lab-fold-head"><strong>Reserve checklist</strong><span class="mu">${EXTRA.length} items</span></summary><div class="lab-fold-items">${EXTRA.map((e, n) => ck('extra', n, `${tag(e[0])} <b>${e[1]}</b> <span class="mu">${e[2]}</span>`)).join('')}</div></details>`
            },
            bank(c,mode) { if(THEORY.includes(c))return practiceTabs(c)+pyqPage(c,mode); if(c==='general')return practiceTabs('') + `<div class="glass note">Legacy general practice archive. Prefer subject-specific Practice &amp; tests.</div><br><div class="row"><select id="f" aria-label="Subject">${['ALL', ...Object.keys(S)].map(c => `<option value="${c}" ${c === filter ? 'selected' : ''}>${c === 'ALL' ? 'ALL' : S[c][0]}</option>`).join('')}</select><input id="q" type="search" placeholder="Search tasks" value="${esc(query)}"><button data-a="sheet">↓ Practice sheet</button></div><br><div id="list">${bankHTML()}</div>`; return practiceHub(); },
            resources() { return head('Resources', 'One main source for each component.') + `<div class="glass note">These links open external sites. Check each topic against your official syllabus.</div><div class="g g3">${Object.keys(S).map(c => { const k = courseOf(c); const title = k ? k.title : THEORY.includes(c) ? subjectData(c).primary.title : RES[c][0]; const sub = k ? k.source : S[c][0]; return `<div class="glass hv">${tag(c)}<h3>${esc(title)}</h3><p class="mu">${esc(sub)}</p>${k ? courseLink(c, 'overview', 'Open ' + c + ' course', 'cta') : ext(THEORY.includes(c) ? subjectData(c).primary.url : RES[c][1], 'Open resource', 'btn')}</div>`; }).join('')}<div class="glass hv">${tag('SQL')}<h3>Chai aur Code · supplementary SQL practice</h3><p class="mu">Extra practice</p>${ext('https://youtu.be/hi9yINy2Yj4', 'Open resource', 'btn')}</div></div>` },
            settings() { return head('Settings', 'Your profile and study progress belong to your signed-in account.') + `<section class="glass settings-primary-box"><div class="settings-pair"><div><h3>Backup</h3><p class="mu">Save all progress as mission9-backup.json.</p><button class="cta" data-a="backup">↓ Download backup</button></div><div><h3>Restore</h3><p class="mu">Load a backup file. Replaces your current progress, not your profile.</p><input type="file" id="file" accept=".json,application/json"></div></div><hr class="notes-mgr-divider"><div class="settings-danger-row"><div><h3>Storage &amp; reset</h3><p class="mu">Progress saves to your private cloud workspace. The status at the top shows when it is saved.</p></div><button class="btn btn-danger" data-a="reset">Reset all data</button></div></section>` }
        };
        let route = 'home', depth = 0, lastDay = istDay();
        function render(fresh) {
            if (!account.ready) return;
            if(fresh){lastResource=null;lastTask=null}
            clearInterval(pyqTimer);
            closeCourseClip();
            if(route.split('/')[0]==='plan'){route='home';history.replaceState({r:route,d:depth},'','#home')}
            if(route==='bank'){
                route='bank/'+defaultPyqSubject();
                history.replaceState({r:route,d:depth},'','#'+route);
            }
            const [p, v, focus, subFocus] = route.split('/'), page = allowed(p) ? p : 'home', m = $('#main');
            if(page==='subjects'&&v&&focus&&subFocus==='notes'){
                route=`subjects/${v}/${focus}`;
                history.replaceState({r:route,d:depth},'','#'+route);
            }
            $('#nav').innerHTML = menu().map(([k, n]) => `<button data-go="${k}" title="${esc(n)}" aria-label="${esc(n)}" ${k === ({labs:'subjects',exams:'home'}[!account.isOwner && page] || page) ? 'aria-current="page"' : ''}>${navIcon(k)}<span class="nav-label">${n}</span></button>`).join('');
            const sx = $('.strip')?.scrollLeft;
            m.innerHTML = (page==='subjects' && v ? '<div class="subject-back"><button data-a="back">← Back</button><button data-go="subjects">All subjects</button></div>' : page === 'home' ? '' : '<button class="compact-back" data-a="back">← Back</button>') + V[page](v,focus);
            if(page==='library') mountStudyLibrary(m,v);
            if(page==='subjects'&&v&&typeof subjectNotes!=='undefined'){
                if(focus==='notes')subjectNotes.mountSubjectNotes(m,v);
                else {
                    subjectNotes.refresh(false);
                    if(focus==='resources'){
                        const panel=m.querySelector('.library-subject-panel');
                        if(panel)panel.onclick=e=>{
                            const rid=e.target.closest('[data-lib-note-read]')?.dataset.libNoteRead;
                            if(rid){subjectNotes.openViewer(subjectNotes.byId(rid));return;}
                            const did=e.target.closest('[data-lib-note-dl]')?.dataset.libNoteDl;
                            if(did)subjectNotes.downloadNote(subjectNotes.byId(did));
                        };
                    }
                }
            }
            clearInterval(courseTimer); if(page==='subjects'&&courseView(v))mountCourse(courseView(v),focus);
            layoutPage(m,page);
            if(page==='home')revealNextExam();
            if(page==='console'){mountConsole(v,focus);mountMediaPanel()}
            const s = $('.strip'); if (s) { if (sx != null) s.scrollLeft = sx; const c = s.querySelector('[aria-current]'); if (fresh) s.scrollLeft = c.offsetLeft - s.offsetLeft - s.clientWidth / 2 + 31 }
            if (fresh) { m.className = ''; void m.offsetWidth; m.className = 'enter'; scrollTo(0, 0); if(page==='subjects'&&focus) jumpPath(v+'/'+focus); } lastDay = istDay(); account.bindAvatars()
        }
        function go(r) { closeMobileDrawer(false); if (r === route || !account.ready) return; const prevStep=courseLessonStep(route),nextStep=courseLessonStep(r); if(prevStep&&nextStep&&prevStep.id===nextStep.id){ rememberStudy(); route=r; depth++; try{history.pushState({r,d:depth},'','#'+r)}catch{}; showLessonStep(nextStep.step); window.scrollTo(0,0); return; } rememberStudy(); route = r; depth++; try { history.pushState({ r, d: depth }, '', '#' + r) } catch { } render(true) }
        function read() { if (!account.ready) return; rememberStudy(); const newRoute=history.state?.r || location.hash.slice(1) || 'home'; const prevStep=courseLessonStep(route),nextStep=courseLessonStep(newRoute); if(prevStep&&nextStep&&prevStep.id===nextStep.id){ route=newRoute; depth=history.state?.d||0; showLessonStep(nextStep.step); return; } route=newRoute; depth=history.state?.d||0; render(true) }
        addEventListener('popstate', read);

        const dl = window.claude?.use?.('downloads');
        async function download(filename, data) { try { if (window.claude) { const d = await dl; if (!d) return toast('Downloads are unavailable in this view.'); await d.save({ filename, data }) } else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000) } } catch { toast('Download was not completed.') } }
        const backup = () => account.previewing ? toast('Not available in student preview.') : download('mission9-backup.json', JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data: { ...st, profile: {} } }, null, 2));
        function ask(html, label, fn) { const d = $('#dlg'); d.innerHTML = html + `<div class="row"><button data-x>Cancel</button><button class="cta" data-ok>${label}</button></div>`; d.querySelector('[data-x]').onclick = () => d.close(); d.querySelector('[data-ok]').onclick = () => { if (fn(d) !== false) d.close() }; d.showModal() }
        const A = {
            calendar: () => download('mission9-exams-2027.ics',examCalendar()),
            continueStudy,
            pathJump: jumpPath, subjectEdit: editSubject, subjectLog: logSubject, subjectPatch: importSubject, subjectExport: exportSubject, subjectQuestion: addQuestion,
            back: () => depth ? history.back() : go('home'), backup,
            sheet: () => download('mission9-practice-sheet.txt', bankList().map(s => `[ ] ${S[s.c][0]}\n${s.topic}\n${s.practice}\n`).join('\n')),
            previewStudent: () => account.preview(true), openDraft, closeDraft,
            reset: () => ask('<h3>Reset all data?</h3><p class="mu">This erases your own ticks, notes, answers and subject updates. Your profile stays. Download a backup first if you want to keep them.</p>', 'Reset all data', () => { st = { ...clean(), profile: st.profile }; save(); render(); toast('All data reset') })
        };
        document.addEventListener('click', e => { const b = e.target.closest('[data-go],[data-a]'); if (!b || !account.ready || !account.isOwner && OWNER_ACTIONS.includes(b.dataset.a)) return; if (b.dataset.go && b.tagName === 'A') { if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return; e.preventDefault(); } if(b.dataset.a==='pathJump')e.preventDefault(); b.dataset.go ? go(b.dataset.go) : A[b.dataset.a](b.dataset.v) });
        document.addEventListener('change', e => {
            if (!account.ready) return;
            const t = e.target, d = t.dataset;
            if (d.subjectField) { updateSubjectField(t); return; }
            if (['done', 'lab', 'extra'].includes(d.k)) { st[d.k][d.id] = t.checked; markStudyDay(); save(); render(); document.querySelector(`[data-k="${d.k}"][data-id="${d.id}"]`)?.focus({ preventScroll: true }) }
            if (t.id === 'f') { filter = t.value; $('#list').innerHTML = bankHTML(); pageCards($('#list'),'bank',9,true) }
            if (t.id === 'file' && t.files[0]) account.restore(t.files[0]).finally(() => t.value = '')
        });
        document.addEventListener('input', e => { if (!account.ready) return; const t = e.target; if (t.dataset.note) { st.notes[t.dataset.note] = t.value; save() } if (t.id === 'q') { query = t.value; $('#list').innerHTML = bankHTML(); pageCards($('#list'),'bank',9,true) } });
        document.addEventListener('toggle', e => { const key=e.target.dataset?.pathUnit; if(key&&e.target.isConnected)pathExpanded.set(key,e.target.open); const id = e.target.dataset?.d; if (id) open[e.target.open ? 'add' : 'delete'](id) }, true);
        const hoverMotion=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
        let glowFrame=0;
        document.addEventListener('pointermove', e => {
            if(!hoverMotion.matches||e.pointerType==='touch'||document.fullscreenElement)return;
            cancelAnimationFrame(glowFrame);
            const card=e.target.closest?.('.workspace-banner,.glass,.workspace-tools button,.library-card,.course-clip,.subject-item,.course-question-card,.path-unit');
            if(!card)return;
            glowFrame=requestAnimationFrame(()=>{
                const rect=card.getBoundingClientRect();
                card.style.setProperty('--x',e.clientX-rect.left+'px');
                card.style.setProperty('--y',e.clientY-rect.top+'px');
            });
        },{passive:true});
        function tick() {
            $('#clock').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
            if (account.ready) refreshExams();
        }
        function navIcon(k){
            const p={
                home:'<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
                exams:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
                dsa:'<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
                subjects:'<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
                library:'<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
                labs:'<path d="M9 3h6"/><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/>',
                bank:'<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
                revision:'<polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>',
                progress:'<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
                resources:'<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
                console:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/>',
                settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.77 1.05 1.51 1.15H21a2 2 0 0 1 0 4h-.09c-.74.1-1.25.55-1.51 1.15z"/>'
            };
            return `<svg class="nav-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[k]||p.resources}</svg>`;
        }
        function closeMobileDrawer(returnFocus=false){
            const mob=$('#mobile-nav-toggle');
            if(!document.body.classList.contains('sidebar-mobile-open'))return;
            document.body.classList.remove('sidebar-mobile-open');
            mob?.setAttribute('aria-expanded','false');
            if(returnFocus)mob?.focus({preventScroll:true});
        }
        {
            const KEY='csbs_sidebar_collapsed',btn=$('#sidebar-toggle'),mob=$('#mobile-nav-toggle'),cls=$('#mobile-nav-close'),backdrop=$('#sidebar-backdrop');
            const apply=c=>{if(c)document.body.classList.add('sidebar-collapsed');else document.body.classList.remove('sidebar-collapsed');if(btn){btn.setAttribute('aria-expanded',String(!c));btn.title=c?'Expand sidebar':'Collapse sidebar';}};
            try{apply(localStorage.getItem(KEY)!=='0');}catch{apply(true);}
            if(btn)btn.onclick=()=>{const next=!document.body.classList.contains('sidebar-collapsed');apply(next);try{localStorage.setItem(KEY,next?'1':'0');}catch{}};
            if(mob)mob.onclick=()=>{const isOpen=document.body.classList.toggle('sidebar-mobile-open');mob.setAttribute('aria-expanded',String(isOpen));if(isOpen)cls?.focus({preventScroll:true});};
            if(cls)cls.onclick=()=>closeMobileDrawer(true);
            if(backdrop)backdrop.onclick=()=>closeMobileDrawer(true);
            $('#nav')?.addEventListener?.('click',e=>{if(e.target.closest('[data-go]'))closeMobileDrawer(false);});
            document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMobileDrawer(true);});
        }

    
