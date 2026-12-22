        const DAY = 864e5, START = Date.UTC(2026, 11, 13), END = Date.UTC(2027, 0, 7), KEYS = ['done', 'notes', 'lab', 'extra', 'hours', 'edits', 'subjects', 'profile'];
        const $ = s => document.querySelector(s), esc = v => String(v ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
        const obj = o => o && typeof o === 'object' && !Array.isArray(o);
        const clean = o => Object.fromEntries(KEYS.map(k => [k, obj(o?.[k]) ? o[k] : {}]));
        let st = clean();
        const save = () => account.queue();
        const toast = m => { const t = $('#toast'); t.textContent = m; t.className = 'on'; clearTimeout(t.h); t.h = setTimeout(() => t.className = '', 2600) };
        const istDay = () => Date.parse(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()));
        const fmt = (t, o) => new Intl.DateTimeFormat('en-GB', { timeZone: 'UTC', ...o }).format(t);
        const full = i => fmt(START + i * DAY, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        function ses(i, j) {
            const d = RAW[i], [c, topic, practice, off] = d[j], id = `d${i}-${j}`, e = st.edits[id] || {};
            return { id, i, j, c, off, topic: e.topic || topic, practice: e.practice || practice, mins: +e.mins || ((i >= 19 && d.length === 3 && j === 0) ? 240 : (i > 0 && i < 6) ? 90 : 120) }
        }
        const all = () => RAW.flatMap((d, i) => d.map((_, j) => ses(i, j)));
        function stat(a) { const d = a.filter(s => st.done[s.id]).length; return { d, n: a.length, p: a.length ? Math.round(d / a.length * 100) : 0 } }
        const bar = (p, c) => `<div class="bar"><i style="width:${p}%${c ? ';background:' + c : ''}"></i></div>`;
        const tag = c => `<span class="tag" style="--c:${S[c][2]}">${c}</span>`;
        const ext = (u, t, cls = '') => `<a class="${cls}" href="${esc(safeUrl(u)||'#')}" target="_blank" rel="noopener noreferrer">${t}</a>`;
        const link = (c, off) => { if(c==='CN')return cnLink('overview','CN guided course');const r=THEORY.includes(c)?subjectData(c).primary:null; return r?.url ? ext(r.url,esc(r.title)) : ext(RES[c][1] + (off ? '?t=' + off : ''),esc(RES[c][0])); };
        const open = new Set();
        function task(s, date) {
            return `<article class="glass task ${st.done[s.id] ? 'done' : ''}" style="--c:${S[s.c][2]}">
<div class="row"><label><input type="checkbox" data-k="done" data-id="${s.id}" ${st.done[s.id] ? 'checked' : ''}>${tag(s.c)} <span class="mu">${date ? fmt(START + s.i * DAY, { day: 'numeric', month: 'short' }) + ', ' : ''}${s.mins} min</span></label><button data-a="edit" data-v="${s.i},${s.j}">Edit session</button></div>
<h3>${esc(s.topic)}</h3><p class="mu">${esc(s.practice)}</p>${link(s.c, s.off)}${pathSession(s)}${librarySessionLinks(s)}
<details data-d="${s.id}" ${open.has(s.id) ? 'open' : ''}><summary>Notes${st.notes[s.id] ? ' (saved)' : ''}</summary><textarea data-note="${s.id}" aria-label="Session notes">${esc(st.notes[s.id])}</textarea></details></article>`
        }

        const todayIx = () => Math.floor((istDay() - START) / DAY), clamp = i => Math.min(24, Math.max(0, i | 0));
        const PAGES = [['home', 'Overview'], ['plan', 'Study planner'], ['dsa', 'DSA · Java'], ['subjects', 'Subjects'], ['library', 'Study library'], ['labs', 'Practicals'], ['bank', 'Practice bank'], ['resources', 'Resources'], ['settings', 'Settings']];
        let filter = 'ALL', query = '';
        const bankList = () => all().filter(s => (filter === 'ALL' || s.c === filter) && (s.c + ' ' + S[s.c][0] + ' ' + s.topic + ' ' + s.practice).toLowerCase().includes(query.toLowerCase()));
        const bankHTML = () => bankList().map(s => `<div class="glass task" style="--c:${S[s.c][2]}">${tag(s.c)} <span class="mu">Day ${s.i + 1}: ${esc(s.topic)}</span><p>${esc(s.practice)}</p><button data-go="plan/${s.i}">Open session →</button></div>`).join('') || '<p class="mu">No deliverables match. Clear the search or choose ALL.</p>';
        const head = (h, p) => `<h2>${h}</h2><p class="mu">${p}</p>`;

        const dsaOn=i=>account.profile().showDSA&&Number.isInteger(+i)&&+i>=1&&+i<=7;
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

            home() {
                const a = all(), t = stat(a), days = RAW.filter((d, i) => d.every((_, j) => st.done[`d${i}-${j}`])).length, mt = a.reduce((n, s) => n + s.mins, 0), md = a.reduce((n, s) => n + (st.done[s.id] ? s.mins : 0), 0), x = todayIx(), left = Math.max(0, Math.round((END - istDay()) / DAY));
                const kpi = (k, v, s, p) => `<div class="glass hv"><div class="k">${k}</div><div class="big">${v}</div><div class="mu">${s}</div>${p == null ? '' : bar(p)}</div>`;
                return `<section class="glass hv hero"><div class="face account-avatar" role="img" aria-label="Your profile photo">${account.avatar()}</div><div><div class="k">SEMESTER 05 · 2026–27</div><h1>Exam Workspace</h1><p class="who">${esc(account.profile().name)} · CSBS${account.profile().college?' · '+esc(account.profile().college):''}</p><p class="mu">13 December – 6 January · 7 theory subjects · 3 practicals · 24 credits</p><button class="cta" data-go="plan/${clamp(x)}">Open today’s plan</button></div>
<div class="orb"><i></i><i></i><i></i><div><b>${left}</b><span class="k">DAYS LEFT</span></div></div></section>
<div class="g g4">${kpi('Scheduled sessions', t.p + '%', `${t.d} / ${t.n} sessions`, t.p)}${kpi('Days completed', days + '/25', 'All sessions checked', days * 4)}${kpi('Scheduled time completed', (md / 60).toFixed(1) + 'h', `of ${(mt / 60).toFixed(1)}h planned`, md / mt * 100)}${kpi('Semester target', esc(account.profile().target), '24 credits · 10 components')}</div>
${cnHomeCard()}${libraryHomeCard()}${account.profile().showDSA?`<div class="g"><section class="glass"><div class="row"><div><h3>DSA · Java</h3><p class="mu">14–20 December · 2 hours daily · ${dsaTotal()}/35 stages</p></div><button data-go="dsa">Open DSA →</button></div>${bar(Math.round(dsaTotal()/35*100),'#94c0e8')}</section>${dsaCard(x)}</div>`:''}<div class="g g2"><div><h3>Today’s sessions</h3>${x >= 0 && x < 25 ? RAW[x].map((_, j) => task(ses(x, j))).join('') : '<div class="glass">Today is outside the 13 December – 6 January study window. Browse any day in the Study planner.</div>'}</div>
<div><h3>Subject learning coverage</h3><div class="glass">${THEORY.map(c => { const t = lectureStat(c); return `<button class="subject-home-link" data-go="subjects/${c}"><span>${S[c][0]}</span><span class="mu">${t.label}</span></button>${t.p===null?'':bar(t.p,S[c][2])}` }).join('')}<br><button data-go="subjects">Open all subjects →</button></div><br>
<div class="glass"><h3>Exam timeline</h3>${[['13 Dec–6 Jan', 'Theory + lab readiness'], ['7–16 Jan', 'Theory exams · dates pending'], ['17 Jan', 'Practical revision only'], ['18–20 Jan', 'Practical examinations']].map(r => `<p><b>${r[0]}</b><br><span class="mu">${r[1]}</span></p>`).join('')}</div></div></div>`
            },
            plan(i) {
                i = i===undefined?clamp(todayIx()):clamp(i); const s = RAW[i].map((_, j) => ses(i, j)), t = stat(s);
                return `<div class="strip">${RAW.map((d, k) => { const p = stat(d.map((_, j) => ses(k, j))).p; return `<button data-go="plan/${k}" class="${p === 100 ? 'full' : ''}" ${k === i ? 'aria-current="date"' : ''}><span class="k">${fmt(START + k * DAY, { month: 'short' })}</span><b>${fmt(START + k * DAY, { day: 'numeric' })}</b><small>${p}%</small></button>` }).join('')}</div>
<section class="glass"><div class="k">Day ${String(i + 1).padStart(2, '0')}/25</div><div class="row"><h2>${full(i)}</h2><div><button data-go="plan/${i - 1}" ${i ? '' : 'disabled'}>Previous day</button> <button data-go="plan/${i + 1}" ${i < 24 ? '' : 'disabled'}>Next day</button></div></div>
<p class="mu">Academic hours: ${(s.reduce((n, x) => n + x.mins, 0) / 60).toFixed(1)}h${dsaOn(i)?` · DSA: 2h · Total: ${(s.reduce((n,x)=>n+x.mins,0)/60+2).toFixed(1)}h`:''}. Phase: ${i < 10 ? 'Foundations' : i < 19 ? 'Coverage' : 'Mocks and revision'}</p>${bar(t.p)}<span class="mu">${t.d} of ${t.n} done (${t.p}%)</span></section><br>${s.map(x => task(x)).join('')}${dsaCard(i,true)}
<div class="glass note">Finish the practice deliverable before ticking a session. Carry unfinished work into your notes.</div><br>
<label class="glass row">Actual study hours today <input type="number" min="0" max="24" step="0.25" data-hours="${i}" value="${esc(st.hours[i])}"></label>`
            },
            subjects(c, focus) { return renderSubjects(c,focus); },
            library(c) { return renderStudyLibrary(c); },
            labs() {
                const ck = (k, id, h) => `<label class="ck"><input type="checkbox" data-k="${k}" data-id="${id}" ${st[k][id] ? 'checked' : ''}><span>${h}</span></label>`;
                return head('Practicals', 'Tick an item only after you can demonstrate it on your own.') + `<div class="g g3">${Object.entries(LABS).map(([c, v]) => { const l = v.split('|'), d = l.filter((_, n) => st.lab[c + n]).length; return `<div class="glass">${tag(c)}<h3>${S[c][0]}</h3><span class="mu">${d}/${l.length} demonstrated</span>${bar(d / l.length * 100, S[c][2])}${l.map((x, n) => ck('lab', c + n, x)).join('')}<button data-go="subjects/${c}">View sessions</button></div>` }).join('')}</div><br><div class="glass"><h3>Reserve checklist</h3>${EXTRA.map((e, n) => ck('extra', n, `${tag(e[0])} <b>${e[1]}</b> <span class="mu">${e[2]}</span>`)).join('')}</div>`
            },
            bank() { return head('Practice bank', 'Every practice deliverable in the schedule.') + `<div class="glass note">Academic integrity: attempt each task yourself. Use references to check your work, and follow your college’s rules on AI help for submitted assignments.</div><br><div class="row"><select id="f" aria-label="Subject">${['ALL', ...Object.keys(S)].map(c => `<option value="${c}" ${c === filter ? 'selected' : ''}>${c === 'ALL' ? 'ALL' : S[c][0]}</option>`).join('')}</select><input id="q" type="search" placeholder="Search tasks" value="${esc(query)}"><button data-a="sheet">↓ Practice sheet</button></div><br><div id="list">${bankHTML()}</div>` },
            resources() { return head('Resources', 'One main source for each component.') + `<div class="glass note">These links open external sites. Check each topic against your official syllabus.</div><div class="g g3">${Object.keys(S).map(c => `<div class="glass hv">${tag(c)}<h3>${esc(c==='CN'?'5 Minutes Engineering · guided course':THEORY.includes(c)?subjectData(c).primary.title:RES[c][0])}</h3><p class="mu">${S[c][0]}</p>${c==='CN'?cnLink('overview','Open CN course','cta'):ext(THEORY.includes(c)?subjectData(c).primary.url:RES[c][1], 'Open resource', 'btn')}</div>`).join('')}<div class="glass hv">${tag('SQL')}<h3>Chai aur Code · supplementary SQL practice</h3><p class="mu">Extra practice</p>${ext('https://youtu.be/hi9yINy2Yj4', 'Open resource', 'btn')}</div></div>` },
            settings() { return head('Settings', 'Your profile and study progress belong to your signed-in account.') + `<div class="g g3"><div class="glass"><h3>Backup</h3><p class="mu">Save all progress as mission9-backup.json.</p><button data-a="backup">↓ Download backup</button></div><div class="glass"><h3>Restore</h3><p class="mu">Restore your own trusted backup; this replaces study progress, not your identity.</p><input type="file" id="file" accept=".json,application/json"></div><div class="glass"><h3>Storage</h3><p>Progress is synced to your private cloud workspace. Check the sync status above; download a backup before switching devices or resetting.</p><button data-a="reset">Reset all data</button></div></div>` }
        };
        let route = 'home', depth = 0, lastDay = istDay();
        function render(fresh) {
            if (!account.ready) return;
            const [p, v, focus] = route.split('/'), page = V[p] && (p!=='dsa'||account.profile().showDSA) ? p : 'home', m = $('#main');
            $('#nav').innerHTML = PAGES.filter(([k])=>k!=='dsa'||account.profile().showDSA).map(([k, n]) => `<button data-go="${k}" ${k === page ? 'aria-current="page"' : ''}>${n}</button>`).join('');
            const sx = $('.strip')?.scrollLeft;
            m.innerHTML = (page === 'home' ? '' : '<button data-a="back">← Back</button><br><br>') + V[page](v,focus);
            if(page==='library') mountStudyLibrary(m,v);
            clearInterval(cnTimer); if(page==='subjects'&&v==='CN')mountCNCourse(focus);
            const s = $('.strip'); if (s) { if (sx != null) s.scrollLeft = sx; const c = s.querySelector('[aria-current]'); if (fresh) s.scrollLeft = c.offsetLeft - s.offsetLeft - s.clientWidth / 2 + 31 }
            if (fresh) { m.className = ''; void m.offsetWidth; m.className = 'enter'; scrollTo(0, 0); if(page==='subjects'&&focus) jumpPath(v+'/'+focus); } lastDay = istDay(); account.bindAvatars()
        }
        function go(r) { if (r === route) return; route = r; depth++; try { history.pushState({ r, d: depth }, '', '#' + r) } catch { } render(true) }
        function read() { if (!account.ready) return; route = history.state?.r || location.hash.slice(1) || 'home'; depth = history.state?.d || 0; render(true) }
        addEventListener('popstate', read);

        const dl = window.claude?.use?.('downloads');
        async function download(filename, data) { try { if (window.claude) { const d = await dl; if (!d) return toast('Downloads are unavailable in this view.'); await d.save({ filename, data }) } else { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data])); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000) } } catch { toast('Download was not completed.') } }
        const backup = () => download('mission9-backup.json', JSON.stringify({ version: 1, exportedAt: new Date().toISOString(), data: {...st, profile: {} } }, null, 2));
        function ask(html, label, fn) { const d = $('#dlg'); d.innerHTML = html + `<div class="row"><button data-x>Cancel</button><button class="cta" data-ok>${label}</button></div>`; d.querySelector('[data-x]').onclick = () => d.close(); d.querySelector('[data-ok]').onclick = () => { if (fn(d) !== false) d.close() }; d.showModal() }
        function edit(i, j) { const s = ses(i, j); ask(`<h3>Edit session</h3><label>Topic<textarea id="et">${esc(s.topic)}</textarea></label><label>Practice objective<textarea id="ep">${esc(s.practice)}</textarea></label><label>Duration in minutes (5–600)<input id="em" type="number" min="5" max="600" value="${s.mins}"></label>`, 'Save session', () => { const topic = $('#et').value.trim(), practice = $('#ep').value.trim(), mins = +$('#em').value; if (!topic || !practice || !(mins >= 5 && mins <= 600)) { toast('Fill both fields and use 5–600 minutes.'); return false } st.edits[s.id] = { topic, practice, mins }; save(); render(); toast('Session saved') }) }
        const A = {
            pathJump: jumpPath, subjectEdit: editSubject, subjectLog: logSubject, subjectPatch: importSubject, subjectExport: exportSubject, subjectQuestion: addQuestion,
            back: () => depth ? history.back() : go('home'), backup,
            edit: v => edit(...v.split(',').map(Number)),
            sheet: () => download('mission9-practice-sheet.txt', bankList().map(s => `[ ] Day ${s.i + 1} · ${S[s.c][0]}\n${s.topic}\n${s.practice}\n`).join('\n')),
            reset: () => ask('<h3>Reset all data?</h3><p class="mu">This clears your own progress, notes, hours and subject updates. Your profile and shared course materials stay unchanged. Download a backup first.</p>', 'Reset all data', () => { st = {...clean(),profile:st.profile}; save(); render(); toast('Progress reset; syncing') })
        };
        document.addEventListener('click', e => { const b = e.target.closest('[data-go],[data-a]'); if (!b || !account.ready) return; if(b.dataset.a==='pathJump')e.preventDefault(); b.dataset.go ? go(b.dataset.go) : A[b.dataset.a]?.(b.dataset.v) });
        document.addEventListener('change', e => {
            if (!account.ready) return; const t = e.target, d = t.dataset;
            if (d.subjectField) { updateSubjectField(t); return; }
            if (d.k && ['done','lab','extra'].includes(d.k)) { st[d.k][d.id] = t.checked; save(); render(); document.querySelector(`[data-k="${d.k}"][data-id="${d.id}"]`)?.focus({ preventScroll: true }) }
            if (d.hours) { const v = t.value === '' ? '' : Math.min(24, Math.max(0, +t.value)); st.hours[d.hours] = t.value = v; save() }
            if (t.id === 'f') { filter = t.value; $('#list').innerHTML = bankHTML() }
            if (t.id === 'file' && t.files[0]) account.restore(t.files[0]).finally(() => t.value = '')
        });
        document.addEventListener('input', e => { if (!account.ready) return; const t = e.target; if (t.dataset.note) { st.notes[t.dataset.note] = t.value; save() } if (t.id === 'q') { query = t.value; $('#list').innerHTML = bankHTML() } });
        document.addEventListener('toggle', e => { const key=e.target.dataset?.pathUnit; if(key&&e.target.isConnected)pathExpanded.set(key,e.target.open); const id = e.target.dataset?.d; if (id) open[e.target.open ? 'add' : 'delete'](id) }, true);
        document.addEventListener('pointermove', e => { const c = e.target.closest?.('.hv'); if (c) { const r = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px') } });
        function tick() {
            $('#clock').textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()) + ' · SEMESTER 05';
            if (account.ready && istDay() !== lastDay && route === 'home' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !$('#dlg').open) render()
        }

    