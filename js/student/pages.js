/* Student overview, revision and progress. The creator uses the last two as well. */
const shortDay=ms=>new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',day:'numeric',month:'short'}).format(ms);
const plural=(n,one,many=one+'s')=>n+' '+(n===1?one:many);
function greeting(){
 const h=+new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'2-digit',hourCycle:'h23'}).format(new Date());
 return h<5||h>=17?'Good evening':h<12?'Good morning':'Good afternoon';
}
const planRow=x=>`<button class="plan-row" style="--c:${S[x.c][2]}" data-go="${esc(x.go)}"><span><small>${esc(x.kind)}</small><strong>${esc(x.title)}</strong>${x.note?`<small class="mu">${esc(x.note)}</small>`:''}</span><span aria-hidden="true">→</span></button>`;
const statTile=(label,value,note,go)=>`<button class="glass stat-tile" data-go="${go}"><span class="k">${label}</span><b>${value}</b><span class="mu">${note}</span></button>`;

const recCard=x=>`<button class="rec-card" style="--c:${S[x.c][2]}" data-go="${esc(x.go)}">
 <span class="rec-card-head">${tag(x.c)}<span class="rec-reason">${esc(x.kind)}</span></span>
 <strong class="rec-title">${esc(x.title)}</strong>
 ${x.note?`<small class="mu rec-note">${esc(x.note)}</small>`:''}
 <span class="rec-arrow" aria-hidden="true">→</span>
</button>`;

function studentRecommendations(excludePath){
 const raw=todaySessions(8)||[];
 const seen=new Set();
 if(excludePath)seen.add(excludePath);
 const out=[];
 for(const x of raw){
  if(!x?.go||seen.has(x.go))continue;
  seen.add(x.go);
  out.push(x);
  if(out.length>=3)break;
 }
 return out;
}

function renderStudentHome(){
 const p=account.profile();
 const active=currentStudy();
 const excludePath=active?.path||(active?null:todaySessions(1)[0]?.go)||null;
 const recs=studentRecommendations(excludePath);
 const first=todaySessions(1)[0];
 const theory=THEORY.map(c=>({c,done:completion(c),skill:mastery(c)}));
 const done=theory.reduce((s,x)=>s+x.done.done,0),total=theory.reduce((s,x)=>s+x.done.total,0);
 const pct=total?Math.round(done/total*100):0;
 const due=revisionQueue().filter(r=>r.late).length,pace=dailyPace();
 const tested=publishedCourses().filter(k=>k.tests.length),ranked=rankedSubjects();
 const next=ranked.map(c=>tested.find(k=>k.subject===c)).filter(Boolean).map(k=>({k,t:k.tests.find(t=>!testPassed(k,t))})).find(x=>x.t);
 const labsCount=typeof LABS!=='undefined'?LABS.length:3;
 const start=`<section class="glass featured-course student-start"><div><div class="k">Start with this</div>
   <h3>${first?esc(first.title):'You are up to date'}</h3><p class="mu">${first?esc(S[first.c][0])+'. Progress saves automatically so you can stop any time.':'Use Practice &amp; tests to stay sharp.'}</p>
   <button class="cta" data-go="${first?esc(first.go):'bank'}">${first?'Start studying →':'Open practice →'}</button></div></section>`;
 const metaItems=[
  `<button class="meta-link" data-go="progress">Coverage: <b>${pct}%</b> (${done}/${total})</button>`,
  `<button class="meta-link" data-go="subjects">Required daily pace: <b>${nextExam()?pace+' / day':'Done'}</b></button>`,
  `<button class="meta-link" data-go="revision">Revision due: <b>${due}</b></button>`
 ];
 if(tested.length)metaItems.push(`<button class="meta-link" data-go="${next?coursePath(next.k.subject,next.t.id):'bank'}">Next assessment: <b>${next?esc(next.k.subject+' '+next.t.unit):'All passed'}</b></button>`);
 const recsBlock=recs.length?`<section class="rec-section" aria-label="Recommended next">
  <div class="rec-section-head"><h3>Recommended next</h3><span class="mu">Based on study priority</span></div>
  <div class="rec-grid">${recs.map(recCard).join('')}</div>
 </section>`:'';
 return `<div class="home-shell">
  <div class="home-top-line">
   <div class="home-greeting">
    <div class="face account-avatar home-avatar" role="img" aria-label="Your profile photo">${account.avatar()}</div>
    <div><h1>${greeting()}, ${esc(p.name.split(/\s+/)[0])}</h1><p class="mu">${p.college?esc(p.college):'CSBS Semester 05'}</p></div>
   </div>
   <div class="home-exam-slot" data-exams="chip">${examChip()}</div>
  </div>
  <div class="home-primary"><div class="home-hero-grid">${active?continueCard():start}${examCountdownCard()}</div></div>
  ${recsBlock}
  <div class="home-meta-strip" aria-label="Study summary">${metaItems.join('<span class="meta-sep" aria-hidden="true">·</span>')}</div>
  <section class="glass home-subjects-list">
   <div class="home-list-head"><h2>My subjects</h2><button class="text-link" data-go="subjects">All subjects →</button></div>
   <div class="subject-rows">
    ${theory.map(({c,done:d})=>`<button class="subject-row-item" style="--subject:${S[c][2]}" data-go="subjects/${c}">
     <span class="subject-symbol">${workspaceIcon(c)}</span>
     <span class="subject-row-body"><strong>${esc(S[c][0])}</strong><small class="mu">${courseStatus(c)[0]} · ${d.done}/${d.total} done · ${d.p}%</small></span>
     <span class="subject-row-bar">${bar(d.p,S[c][2])}</span>
     <span class="subject-row-arrow" aria-hidden="true">→</span>
    </button>`).join('')}
    <button class="subject-row-item" style="--subject:#ffb08a" data-go="labs">
     <span class="subject-symbol">${workspaceIcon('labs')}</span>
     <span class="subject-row-body"><strong>Practicals</strong><small class="mu">${labsCount} labs</small></span>
     <span class="subject-row-arrow" aria-hidden="true">→</span>
    </button>
   </div>
  </section>
 </div>`;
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
 `<div class="glass progress-table-wrap"><table class="progress-table-el" aria-label="Progress by subject"><thead><tr><th scope="col">Subject</th><th scope="col">Completion</th><th scope="col">Mastery</th><th scope="col">Previous-year questions</th></tr></thead><tbody>
 ${THEORY.map(c=>{const d=completion(c),m=mastery(c),q=pyqRows(c),sure=q.filter(x=>pyqRecord(c,x).rating==='Confident').length;
  return `<tr><td><button class="text-link" data-go="subjects/${c}">${esc(S[c][0])}</button><small class="mu" style="display:block">${courseStatus(c)[0]}</small></td>
  <td data-label="Completion"><b>${d.p}%</b> <small class="mu">${d.done}/${d.total} done</small>${bar(d.p,S[c][2])}</td>
  <td data-label="Mastery"><b>${m.p}%</b> <small class="mu">${m.label}</small>${bar(m.p,'#72e4b3')}</td>
  <td data-label="Previous-year questions">${q.length?`<b>${sure}/${q.length}</b> <small class="mu">confident</small>`:'<small class="mu">Not added yet</small>'}</td></tr>`}).join('')}</tbody></table></div>
 <div class="g g2 progress-foot"><section class="glass student-section"><h3>Results</h3>${results.map(([c,t,s,n,go])=>`<div class="review-row" style="--c:${S[c][2]}">${tag(c)}<div><strong>${esc(t)}</strong><small class="mu">Marked by you</small></div><b>${esc(s)}/${esc(n)}</b><button data-go="${esc(go)}">Open</button></div>`).join('')||'<p class="mu">Your latest test and mock scores appear here.</p>'}</section>
 <section class="glass student-section"><h3>Study days</h3><p><b class="big">${days}</b> ${days===1?'day':'days'} with recorded study.</p><p class="mu">Your progress saves to your account. You can also keep your own copy.</p><button data-a="backup">↓ Download a copy</button></section></div>`;
}
