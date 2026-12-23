/* Student overview, revision and progress. The creator uses the last two as well. */
const shortDay=ms=>new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'numeric',month:'short'}).format(ms);
const plural=(n,one,many=one+'s')=>n+' '+(n===1?one:many);
function greeting(){
 const h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',hourCycle:'h23'}).format(new Date());
 return h<5||h>=17?'Good evening':h<12?'Good morning':'Good afternoon';
}
const planRow=x=>`<button class="plan-row" style="--c:${S[x.c][2]}" data-go="${esc(x.go)}"><span><small>${esc(x.kind)}</small><strong>${esc(x.title)}</strong>${x.note?`<small class="mu">${esc(x.note)}</small>`:''}</span><span aria-hidden="true">→</span></button>`;
const statTile=(label,value,note,go)=>`<button class="glass stat-tile" data-go="${go}"><span class="k">${label}</span><b>${value}</b><span class="mu">${note}</span></button>`;

function renderStudentHome(){
 const p=account.profile(),plan=todaySessions(),first=plan[0];
 const theory=THEORY.map(c=>({c,done:completion(c),skill:mastery(c)}));
 const done=theory.reduce((s,x)=>s+x.done.done,0),total=theory.reduce((s,x)=>s+x.done.total,0);
 const due=revisionQueue().filter(r=>r.late).length,pace=dailyPace();
 // The next unpassed test, from the course whose exam needs attention first.
 const tested=publishedCourses().filter(k=>k.tests.length),ranked=rankedSubjects();
 const next=ranked.map(c=>tested.find(k=>k.subject===c)).filter(Boolean).map(k=>({k,t:k.tests.find(t=>!testPassed(k,t))})).find(x=>x.t);
 const allPassed='All '+(tested.length===1?tested[0].subject+' ':'')+'tests passed';
 const start=`<section class="glass featured-course student-start"><div><div class="k">Start with this</div>
   <h3>${first?esc(first.title):'You are up to date'}</h3><p class="mu">${first?esc(S[first.c][0])+'. The site keeps your place, so you can stop at any time.':'Use the practice bank to stay sharp.'}</p>
   <button class="cta" data-go="${first?esc(first.go):'bank'}">${first?'Start studying →':'Open practice →'}</button></div></section>`;
 return `<section class="workspace-banner">
   <div class="face account-avatar" role="img" aria-label="Your profile photo">${account.avatar()}</div>
   <div class="workspace-identity"><div class="k">CSBS · Semester 05</div>
    <h1>${greeting()}, ${esc(p.name.split(/\s+/)[0])}</h1><p>${p.college?esc(p.college):'Your private study space'}</p></div>
   <div data-exams="banner">${examBanner()}</div>
  </section>
  <div class="student-focus">
   <div>${currentStudy()?continueCard():start}
   <div class="stat-row">
   ${statTile('Coverage',Math.round(done/total*100)+'%',done+' of '+total+' lessons and topics','progress')}
   ${statTile('Daily pace',nextExam()?pace:'—',nextExam()?(pace===1?'lesson or topic':'lessons or topics')+' a day before the exams':'Exams finished','subjects')}
   ${statTile('Revision due',due,due?'Do these first':'Nothing waiting','revision')}
   ${tested.length?statTile('Next test',next?next.k.subject+' '+next.t.unit:'—',next?esc(next.t.unitTitle):allPassed,next?coursePath(next.k.subject,next.t.id):'bank'):''}
   </div></div>
   <section class="glass plan-card"><h3>Today’s sessions</h3><p class="mu">Picked from your exam dates and what you have left.</p>${plan.map(planRow).join('')||'<p>Nothing is due today.</p>'}</section>
  </div>
  <section data-exams="strip">${examStrip()}</section>
  <div class="workspace-heading"><h2>My subjects</h2><button data-go="subjects">All subjects →</button></div>
  <div class="workspace-subjects">${theory.map(({c,done})=>`<button class="glass hv" style="--subject:${S[c][2]}" data-go="subjects/${c}">
    <span class="subject-symbol">${workspaceIcon(c)}</span><span class="k">${courseStatus(c)[0]}</span>
    <strong>${esc(S[c][0])}</strong><span class="mu">${done.done}/${done.total} done</span>${bar(done.p,S[c][2])}</button>`).join('')}
   <button class="glass hv" style="--subject:#ffb08a" data-go="labs"><span class="subject-symbol">${workspaceIcon('labs')}</span><span class="k">3 labs</span><strong>Practicals</strong></button></div>`;
}

function renderRevision(){
 const all=revisionQueue(),due=all.filter(r=>r.late),next=all.filter(r=>!r.late),weak=weakAreas();
 const row=r=>`<div class="review-row" style="--c:${S[r.c][2]}">${tag(r.c)}<div><strong>${esc(r.title)}</strong><small class="mu">Day ${r.n} review${r.late?'':' · '+shortDay(r.due)}</small></div>
  <button data-go="${esc(r.go)}">Open</button>${r.late?`<button class="cta" data-review="${esc(r.c+'|'+r.id)}">Reviewed</button>`:''}</div>`;
 return head('Revision','Each finished lesson comes back after 1, 3 and 7 days. Reviews that would fall after the exam are left out.')+
 `<section class="glass student-section"><h3>Due now${due.length?' · '+due.length:''}</h3>${due.map(row).join('')||`<p class="mu">${all.length?'Nothing is due today.':'Finish a lesson and its first review appears here the next day.'}</p>`}</section>
 <section class="glass student-section"><h3>Weak areas</h3>${weak.map(w=>`<div class="review-row" style="--c:${S[w.c][2]}">${tag(w.c)}<div><strong>${esc(w.title)}</strong><small class="mu">${esc(w.note)}</small></div><button data-go="${esc(w.go)}">Practise</button></div>`).join('')||'<p class="mu">Failed tests and questions you mark “Needs revision” are collected here.</p>'}</section>
 ${next.length?`<section class="glass student-section"><h3>Coming up</h3>${next.slice(0,8).map(row).join('')}${next.length>8?`<p class="mu">And ${next.length-8} more later.</p>`:''}</section>`:''}`;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-review]');
 if(!b||!account.ready)return;
 const [c,id]=b.dataset.review.split('|');
 if(courseOf(c))courseSave(c,{revision:{...courseState(c).revision,[id]:true}});
 else updateSubject(c,{revision:{...subjectData(c).revision,[id]:true}});
 render();toast('Review recorded');
});

function renderProgress(){
 const days=Object.keys(st.days).length,results=[];
 for(const k of publishedCourses())for(const [x,s] of [...k.tests.map(t=>[t,testScore(k,t)]),...k.mocks.map(m=>[m,mockScore(k,m)])])
  if(Number.isFinite(s))results.push([k.subject,x.title,s,x.total,coursePath(k.subject,x.id)]);
 for(const c of THEORY)for(const h of pyqState(c).history||[])results.push([c,h.title,h.score,h.total,'bank/'+c+'/test']);
 return head('My progress','Completion shows what you have covered. Mastery shows what you can do without help. They are counted separately.')+
 `<div class="glass progress-table" role="table" aria-label="Progress by subject"><div class="progress-head" role="row"><span role="columnheader">Subject</span><span role="columnheader">Completion</span><span role="columnheader">Mastery</span><span role="columnheader">Previous-year questions</span></div>
 ${THEORY.map(c=>{const d=completion(c),m=mastery(c),q=pyqRows(c),sure=q.filter(x=>pyqRecord(c,x).rating==='Confident').length;
  return `<div role="row"><span role="cell"><button data-go="subjects/${c}">${esc(S[c][0])}</button><small class="mu">${courseStatus(c)[0]}</small></span>
  <span role="cell" data-label="Completion"><b>${d.p}%</b><small class="mu">${d.done}/${d.total} done</small>${bar(d.p,S[c][2])}</span>
  <span role="cell" data-label="Mastery"><b>${m.p}%</b><small class="mu">${m.label}</small>${bar(m.p,'#72e4b3')}</span>
  <span role="cell" data-label="Previous-year questions">${q.length?`<b>${sure}/${q.length}</b><small class="mu">confident</small>`:'<small class="mu">Not added yet</small>'}</span></div>`}).join('')}</div>
 <div class="g g2 progress-foot"><section class="glass student-section"><h3>Results</h3>${results.map(([c,t,s,n,go])=>`<div class="review-row" style="--c:${S[c][2]}">${tag(c)}<div><strong>${esc(t)}</strong><small class="mu">Marked by you</small></div><b>${esc(s)}/${esc(n)}</b><button data-go="${esc(go)}">Open</button></div>`).join('')||'<p class="mu">Your latest test and mock scores appear here.</p>'}</section>
 <section class="glass student-section"><h3>Study days</h3><p><b class="big">${days}</b> ${days===1?'day':'days'} with recorded study.</p><p class="mu">Your progress saves to your account. You can also keep your own copy.</p><button data-a="backup">↓ Download a copy</button></section></div>`;
}
