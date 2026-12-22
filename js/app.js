        const DAY = 864e5, START = Date.UTC(2026, 11, 13), KEY = 'mission9.v1', KEYS = ['done', 'notes', 'lab', 'extra', 'hours', 'edits', 'subjects'];
        const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
        const obj = o => o && typeof o === 'object' && !Array.isArray(o);
        const clean = o => Object.fromEntries([...KEYS,'learning','pyq'].map(k => [k, obj(o?.[k]) ? o[k] : {}]));
        let st; try { st = clean(JSON.parse(localStorage.getItem(KEY))) } catch { st = clean() }
        const canStore = () => { try { localStorage.setItem(KEY + '.t', '1'); localStorage.removeItem(KEY + '.t'); return true } catch { return false } };
        const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)) } catch { toast('Could not save. Download a backup.') } };
        const toast = m => { const t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(t.h); t.h = setTimeout(() => t.className = '', 2600) };
        const istDay = () => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
        function ses(i, j) {
            const d = RAW[i], [c, topic, practice, off] = d[j], id = `d${i}-${j}`, e = st.edits[id] || {};
            return { id, i, j, c, off, topic: e.topic || topic, practice: e.practice || practice, mins: +e.mins || ((i >= 19 && d.length === 3 && j === 0) ? 240 : (i > 0 && i < 6) ? 90 : 120) }
        }
        const all = () => RAW.flatMap((d, i) => d.map((_, j) => ses(i, j)));
        const bar = (p, c) => `<div class="bar"><i style="width:${p}%${c ? ';background:' + c : ''}"></i></div>`;
        const tag = c => `<span class="tag" style="--c:${S[c][2]}">${c}</span>`;
        const ext = (u, t, cls = '') => `<a class="${cls}" href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
        const link = (c, off) => { if(c==='CN')return cnLink('overview','CN guided course');const r=THEORY.includes(c)?subjectData(c).primary:null; return r?.url ? ext(r.url,esc(r.title)) : ext(RES[c][1] + (off ? '?t=' + off : ''),esc(RES[c][0])); };
        const open = new Set();
        const todayIx = () => Math.floor((istDay() - START) / DAY);
        const PAGES = [['home', 'Overview'], ['exams','Exam routine'], ['dsa', 'DSA · Java'], ['subjects', 'Subjects'], ['library', 'Study library'], ['labs', 'Practicals'], ['bank', 'Practice bank'], ['resources', 'Resources'], ['settings', 'Settings']];
        let filter = 'ALL', query = '';
        const bankList = () => all().filter(s => (filter === 'ALL' || s.c === filter) && (s.c + ' ' + S[s.c][0] + ' ' + s.topic + ' ' + s.practice).toLowerCase().includes(query.toLowerCase()));
        const bankHTML = () => bankList().map(s => `<div class="glass task" style="--c:${S[s.c][2]}">${tag(s.c)} <span class="mu">${esc(s.topic)}</span><p>${esc(s.practice)}</p><details data-d="bank-${s.id}" ${open.has('bank-'+s.id)?'open':''}><summary>Study materials</summary>${link(s.c,s.off)}${pathSession(s)}${librarySessionLinks(s)}</details>
        <details data-d="${s.id}" ${open.has(s.id)?'open':''}><summary>Notes${st.notes[s.id]?' (saved)':''}</summary><textarea data-note="${s.id}" aria-label="Practice notes">${esc(st.notes[s.id])}</textarea></details></div>`).join('') || '<p class="mu">No deliverables match. Clear the search or choose ALL.</p>';
        const head = (h, p) => `<h2>${h}</h2><p class="mu">${p}</p>`;

        const dsaOn=i=>Number.isInteger(+i)&&+i>=1&&+i<=7;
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

            home: renderOverview,
            exams: renderExams,
            subjects(c, focus) { return renderSubjects(c,focus); },
            library(c) { return renderStudyLibrary(c); },
            labs() {
                const ck = (k, id, h) => `<label class="ck"><input type="checkbox" data-k="${k}" data-id="${id}" ${st[k][id] ? 'checked' : ''}><span>${h}</span></label>`;
                return head('Practicals', 'Tick an item only after you can demonstrate it on your own.') + `<div class="g g3">${Object.entries(LABS).map(([c, v]) => { const l = v.split('|'), d = l.filter((_, n) => st.lab[c + n]).length; return `<div class="glass">${tag(c)}<h3>${S[c][0]}</h3><span class="mu">${d}/${l.length} demonstrated</span>${bar(d / l.length * 100, S[c][2])}${l.map((x, n) => ck('lab', c + n, x)).join('')}<button data-go="subjects/${c}">View lab topics</button></div>` }).join('')}</div><br><div class="glass"><h3>Reserve checklist</h3>${EXTRA.map((e, n) => ck('extra', n, `${tag(e[0])} <b>${e[1]}</b> <span class="mu">${e[2]}</span>`)).join('')}</div>`
            },
            bank(c,mode) { if(THEORY.includes(c))return practiceTabs(false)+pyqPage(c,mode); return practiceTabs(true) + `<div class="glass note">Academic integrity: attempt each task yourself. Use references to check your work, and follow your college’s rules on AI help for submitted assignments.</div><br><div class="row"><select id="f" aria-label="Subject">${['ALL', ...Object.keys(S)].map(c => `<option value="${c}" ${c === filter ? 'selected' : ''}>${c === 'ALL' ? 'ALL' : S[c][0]}</option>`).join('')}</select><input id="q" type="search" placeholder="Search tasks" value="${esc(query)}"><button data-a="sheet">↓ Practice sheet</button></div><br><div id="list">${bankHTML()}</div>` },
            resources() { return head('Resources', 'One main source for each component.') + `<div class="glass note">These links open external sites. Check each topic against your official syllabus.</div><div class="g g3">${Object.keys(S).map(c => `<div class="glass hv">${tag(c)}<h3>${esc(c==='CN'?'5 Minutes Engineering · guided course':THEORY.includes(c)?subjectData(c).primary.title:RES[c][0])}</h3><p class="mu">${S[c][0]}</p>${c==='CN'?cnLink('overview','Open CN course','cta'):ext(THEORY.includes(c)?subjectData(c).primary.url:RES[c][1], 'Open resource', 'btn')}</div>`).join('')}<div class="glass hv">${tag('SQL')}<h3>Chai aur Code · supplementary SQL practice</h3><p class="mu">Extra practice</p>${ext('https://youtu.be/hi9yINy2Yj4', 'Open resource', 'btn')}</div></div>` },
            settings() { return head('Settings', 'Your progress stays in this browser.') + `<div class="g g3"><div class="glass"><h3>Backup</h3><p class="mu">Save all progress as mission9-backup.json.</p><button data-a="backup">↓ Download backup</button></div><div class="glass"><h3>Restore</h3><p class="mu">Replace current progress with a backup file.</p><input type="file" id="file" accept=".json,application/json"></div><div class="glass"><h3>Storage</h3><p>${canStore() ? 'localStorage is available. Changes save automatically.' : 'localStorage is unavailable. Download a backup before closing.'}</p><button data-a="reset">Reset all data</button></div></div>` }
        };
        let route = 'home', depth = 0, lastDay = istDay();
        function render(fresh) {
            if(fresh){lastResource=null;lastTask=null}
            clearInterval(pyqTimer);
            closeCourseClip();
            if(route.split('/')[0]==='plan'){route='home';history.replaceState({r:route,d:depth},'','#home')}
            if(route==='bank'){
                route='bank/'+defaultPyqSubject();
                history.replaceState({r:route,d:depth},'','#'+route);
            }
            const [p, v, focus] = route.split('/'), page = V[p] ? p : 'home', m = $('#main');
            $('#nav').innerHTML = PAGES.map(([k, n]) => `<button data-go="${k}" ${k === page ? 'aria-current="page"' : ''}>${n}</button>`).join('');
            const sx = $('.strip')?.scrollLeft;
            m.innerHTML = (page==='subjects' && v ? '<div class="subject-back"><button data-a="back">← Back</button><button data-go="subjects">All subjects</button></div>' : page === 'home' ? '' : '<button class="compact-back" data-a="back">← Back</button>') + V[page](v,focus);
            if(page==='library') mountStudyLibrary(m,v);
            clearInterval(cnTimer); if(page==='subjects'&&v==='CN')mountCNCourse(focus);
            layoutPage(m,page);
            if(page==='home')revealNextExam();
            const s = $('.strip'); if (s) { if (sx != null) s.scrollLeft = sx; const c = s.querySelector('[aria-current]'); if (fresh) s.scrollLeft = c.offsetLeft - s.offsetLeft - s.clientWidth / 2 + 31 }
            if (fresh) { m.className = ''; void m.offsetWidth; m.className = 'enter'; scrollTo(0, 0); if(page==='subjects'&&focus) jumpPath(v+'/'+focus); } lastDay = istDay()
        }
        function go(r) { if (r === route) return; const prevStep=typeof cnLessonStep==='function'?cnLessonStep(route):null; const nextStep=typeof cnLessonStep==='function'?cnLessonStep(r):null; if(prevStep&&nextStep&&prevStep.id===nextStep.id){ rememberStudy(); route=r; depth++; try{history.pushState({r,d:depth},'','#'+r)}catch{}; if(typeof cnApplyStep==='function')cnApplyStep(prevStep.id,nextStep.step); window.scrollTo(0,0); return; } rememberStudy(); route = r; depth++; try { history.pushState({ r, d: depth }, '', '#' + r) } catch { } render(true) }
        function read() { rememberStudy(); const newRoute=history.state?.r || location.hash.slice(1) || 'home'; const prevStep=typeof cnLessonStep==='function'?cnLessonStep(route):null; const nextStep=typeof cnLessonStep==='function'?cnLessonStep(newRoute):null; if(prevStep&&nextStep&&prevStep.id===nextStep.id){ route=newRoute; depth=history.state?.d||0; if(typeof cnApplyStep==='function')cnApplyStep(prevStep.id,nextStep.step); return; } route=newRoute; depth=history.state?.d||0; render(true) }
        addEventListener('popstate', read);

        const dl = window.claude?.use?.('downloads');
        async function download(filename, data) { try { if (window.claude) { const d = await dl; if (!d) return toast('Downloads are unavailable in this view.'); await d.save({ filename, data }) } else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000) } } catch { toast('Download was not completed.') } }
        const backup = () => download('mission9-backup.json', JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data: st }, null, 2));
        function ask(html, label, fn) { const d = $('#dlg'); d.innerHTML = html + `<div class="row"><button data-x>Cancel</button><button class="cta" data-ok>${label}</button></div>`; d.querySelector('[data-x]').onclick = () => d.close(); d.querySelector('[data-ok]').onclick = () => { if (fn(d) !== false) d.close() }; d.showModal() }
        const A = {
            calendar: () => download('mission9-exams-2027.ics',examCalendar()),
            continueStudy,
            pathJump: jumpPath, subjectEdit: editSubject, subjectLog: logSubject, subjectPatch: importSubject, subjectExport: exportSubject, subjectQuestion: addQuestion,
            back: () => depth ? history.back() : go('home'), backup,
            sheet: () => download('mission9-practice-sheet.txt', bankList().map(s => `[ ] ${S[s.c][0]}\n${s.topic}\n${s.practice}\n`).join('\n')),
            reset: () => ask('<h3>Reset all data?</h3><p class="mu">This erases your local ticks, notes, hours, edits and subject updates. The bundled starting progress remains. Download a backup first if you want them.</p>', 'Reset all data', () => { st = clean(); save(); render(); toast('All data reset') })
        };
        document.addEventListener('click', e => { const b = e.target.closest('[data-go],[data-a]'); if (!b) return; if(b.dataset.a==='pathJump')e.preventDefault(); b.dataset.go ? go(b.dataset.go) : A[b.dataset.a](b.dataset.v) });
        document.addEventListener('change', e => {
            const t = e.target, d = t.dataset;
            if (d.subjectField) { updateSubjectField(t); return; }
            if (d.k) { st[d.k][d.id] = t.checked; save(); render(); document.querySelector(`[data-k="${d.k}"][data-id="${d.id}"]`)?.focus({ preventScroll: true }) }
            if (t.id === 'f') { filter = t.value; $('#list').innerHTML = bankHTML(); pageCards($('#list'),'bank',9,true) }
            if (t.id === 'file' && t.files[0]) t.files[0].text().then(x => { const j = JSON.parse(x); if (j.version !== 1 || !obj(j.data) || !KEYS.filter(k => k !== 'subjects').every(k => obj(j.data[k]))) throw 0; ask('<h3>Restore this backup?</h3><p class="mu">It replaces your current progress.</p>', 'Restore backup', () => { st = clean(j.data); save(); render(); toast('Backup restored') }) }).catch(() => toast('That is not a valid Mission 9+ backup.')).finally(() => t.value = '')
        });
        document.addEventListener('input', e => { const t = e.target; if (t.dataset.note) { st.notes[t.dataset.note] = t.value; save() } if (t.id === 'q') { query = t.value; $('#list').innerHTML = bankHTML(); pageCards($('#list'),'bank',9,true) } });
        document.addEventListener('toggle', e => { const key=e.target.dataset?.pathUnit; if(key&&e.target.isConnected)pathExpanded.set(key,e.target.open); const id = e.target.dataset?.d; if (id) open[e.target.open ? 'add' : 'delete'](id) }, true);
        const hoverMotion=matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)');
        let glowFrame=0;
        document.addEventListener('pointermove', e => {
            if(!hoverMotion.matches||e.pointerType==='touch'||document.fullscreenElement)return;
            cancelAnimationFrame(glowFrame);
            const card=e.target.closest?.('.workspace-banner,.glass,.workspace-tools button,.library-card,.cn-clip,.subject-item,.cn-question-card,.path-unit');
            if(!card)return;
            glowFrame=requestAnimationFrame(()=>{
                const rect=card.getBoundingClientRect();
                card.style.setProperty('--x',e.clientX-rect.left+'px');
                card.style.setProperty('--y',e.clientY-rect.top+'px');
            });
        },{passive:true});
        function tick() {
            $('#clock').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());
            refreshExams();
        }

    
