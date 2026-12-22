/* Mission 9+ guided CN edition. Stored within the original mission9.v1 subject map.
   Existing legacy course ticks are never silently converted into verified mastery. */
const CN_UNITS=['Networking foundations','Data Link Layer','Network Layer','Transport Layer','Application Layer & Security'];
const CN_BASE='assets/study-materials/cn/';
const cnPath=(focus='')=>'subjects/CN'+(focus?'/'+focus:'');
const cnDate=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
const cnState=()=>{const p=mapObj(st.subjects.CN?.courseV2);return {...p,lessons:mapObj(p.lessons),tests:mapObj(p.tests),revision:mapObj(p.revision),bank:mapObj(p.bank),mocks:mapObj(p.mocks)};};
function cnSave(patch){const p=cnState();updateSubject('CN',{courseV2:{...p,...patch}});}
const cnDone=l=>!!cnState().lessons[l.id]?.completed;
const cnProgress=()=>{const n=CN_COURSE.lessons.filter(cnDone).length,total=CN_COURSE.lessons.length,covered=CN_COURSE.lessons.filter(cnDone).reduce((s,l)=>s+l.topics.length,0);return {done:n,total,p:Math.round(covered/50*100),covered,label:covered+'/50 syllabus topics'};};
const cnNext=()=>CN_COURSE.lessons.find(l=>!cnDone(l));
const cnLink=(f,t,cl='')=>'<button class="'+cl+'" data-go="'+cnPath(f)+'">'+esc(t)+'</button>';
const cnPdf=(file,p,label)=>'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+CN_BASE+file+(p?'#page='+p:'')+'">'+esc(label)+'</a>';
const cnTime=n=>[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0')).join(':');
function latestClip(lessons=CN_COURSE.lessons.filter(l=>!cnDone(l))){
 const records=cnState().playback;
 if(!records)return null;
 let recent=null;
 for(const lesson of lessons)lesson.clips.forEach((clip,index)=>{
  const at=clipPosition(lesson.id,index,clip),updated=records[lesson.id+'-'+index]?.updated;
  if(at>clip.start&&updated>(recent?.updated||0))recent={lesson,index,updated,time:cnTime(Math.floor(at-clip.start))};
 });
 return recent;
}
function cnSession(s){
 const cn=all().filter(x=>x.c==='CN'),i=cn.findIndex(x=>x.id===s.id),map=[1,3,6,8,9,10,11,13,14,15,18,19,21];
 const l=CN_COURSE.lessons[map[i]-1];return '<div class="path-session"><div class="k">Guided CN course</div><p class="mu">'+esc(l?l.title:'Exam practice and weak-area revision')+'</p>'+cnLink(l?.id||'mocks','Open course session')+'</div>';
}
function cnMetrics(){
 const p=cnProgress(),state=cnState();
 const passed=CN_UNITS.filter((_,i)=>state.tests[i+1]?.score>=17).length;
 const ready=CN_MOCKS.filter(m=>state.mocks[m.id]?.final>=60).length;
 return '<div class="g g4 cn-kpis">'+[['Syllabus progress',p.p+'%',p.label],['Lessons',p.done+'/'+p.total,'21 guided lessons'],['Mastery tests',passed+'/5','Target 17/20 each'],['Mocks ≥60',ready+'/3','Exam target 65+/70']].map(([a,b,c])=>'<div class="glass"><div class="k">'+a+'</div><div class="big">'+b+'</div><p class="mu">'+c+'</p></div>').join('')+'</div>';
}
function cnOverview(){
 const next=latestClip()?.lesson||cnNext();
 return subjectNext('CN',next?.id||'assessments',next?.title||'Complete assessments and mocks',
 next?`Chapter ${next.unit} · ${next.minutes} min · Read, practise and check recall`:'All lessons complete')+cnMetrics()+cnChapters(true);
}
function cnChapters(compact=false){
 const next=cnNext();
 return '<div class="glass cn-course-list"><h3>Course curriculum</h3><p class="mu">50 topics · About 15 hours of lessons · 9 hours of mock exams</p>'+
 CN_UNITS.map((name,i)=>{const ls=CN_COURSE.lessons.filter(l=>l.unit===i+1),done=ls.filter(cnDone).length;return '<details class="path-unit" '+(!compact&&next?.unit===i+1?'open':'')+'><summary><span class="path-number">0' +(i+1)+'</span><span class="path-unit-label"><strong>'+esc(name)+'</strong><small>'+done+'/'+ls.length+' lessons · '+ls.reduce((s,l)=>s+l.minutes,0)+' min</small></span><span class="path-percent">'+Math.round(done/ls.length*100)+'%</span></summary>'+bar(done/ls.length*100,S.CN[2])+'<div class="path-steps">'+ls.map(l=>'<div class="cn-lesson-row"><div><span class="k">'+(cnDone(l)?'Completed':l.id===next?.id?'Up next':'Lesson')+' · '+l.minutes+' min</span><h3>'+esc(l.title)+'</h3><p class="mu">'+l.topics.map(t=>esc(t.name)).join(' · ')+'</p></div>'+cnLink(l.id,cnDone(l)?'Review':'Open lesson',l.id===next?.id?'cta':'')+'</div>').join('')+pyqButton('CN','u'+(i+1),'Chapter PYQs')+' '+cnPdf('integrated-chapter-0'+(i+1)+'.pdf',1,'Chapter PDF')+' '+cnLink('test-'+(i+1),'Chapter '+(i+1)+' mastery test')+'</div></details>'}).join('')+'</div>';
}
function cnRecords(){
 const state=cnState();
 const chapters=CN_UNITS.map((name,i)=>{
   const lessons=CN_COURSE.lessons.filter(l=>l.unit===i+1);
   const finished=lessons.filter(cnDone);
   const reviews=finished.reduce((count,l)=>count+[1,3,7].filter(day=>state.revision[l.id+'-'+day]).length,0);
   const score=state.tests[i+1]?.score;
   return `<div class="cn-lesson-row"><div><strong>${esc(name)}</strong>
    <p class="mu">${finished.length}/${lessons.length} lessons · ${reviews}/${finished.length*3} scheduled reviews · ${Number.isFinite(score)?score+'/20':'Test pending'}</p>
    ${bar(finished.length/lessons.length*100,S.CN[2])}</div>
    ${cnLink(lessons.find(l=>!cnDone(l))?.id||'test-'+(i+1),finished.length===lessons.length?'Mastery test':'Continue')}</div>`;
 }).join('');
 return cnMetrics()+section('Chapter progress','Lesson completion, revision and mastery results',chapters)+'<div class="g g2"><section class="glass"><h3>Practical preparation</h3><p class="mu">Original CN lab tracker, unchanged.</p>'+LABS.CL.split('|').map((x,n)=>'<label class="ck"><input type="checkbox" data-k="lab" data-id="CL'+n+'" '+(st.lab['CL'+n]?'checked':'')+'><span>'+esc(x)+'</span></label>').join('')+'<button data-go="labs">Open practicals</button></section><section class="glass"><h3>Study records</h3><p class="mu">Existing KnowledgeGATE ticks are preserved as legacy records. They do not count as 5 Minutes Engineering mastery unless you complete the new lessons.</p><p>'+esc(subjectData('CN').notes)+'</p><button data-a="subjectLog" data-v="CN">Log study session</button> <button data-a="subjectExport" data-v="CN">Export CN progress</button><details><summary>Existing study log</summary>'+subjectData('CN').activity.map(a=>'<p><strong>'+esc(a.date)+'</strong> '+esc(a.note)+'</p>').join('')+'</details></section></div>';
}
function cnQuiz(l,record){return '<form id="cn-quiz"><div class="cn-question-list">'+l.topics.map((t,i)=>'<fieldset><legend>'+esc(t.quiz.q)+'</legend>'+t.quiz.options.map((o,j)=>'<label class="ck"><input type="radio" name="q'+t.id+'" value="'+j+'" required '+(record.answers?.[t.id]===j?'checked':'')+'><span>'+esc(o)+'</span></label>').join('')+(record.answers&&Object.hasOwn(record.answers,t.id)?'<p class="cn-feedback '+(record.answers[t.id]===t.quiz.correct?'good':'bad')+'">'+(record.answers[t.id]===t.quiz.correct?'Correct. ':'Review. ')+esc(t.quiz.why)+'</p>':'')+'</fieldset>').join('')+'</div><button class="cta" type="submit">Check recall</button> '+(Number.isFinite(record.score)?'<strong>'+record.score+'/'+l.topics.length+'</strong>':'')+'</form>';}
const clipPoster=(id,index)=>'assets/videos/covers/'+id+'-'+(index+1)+'.jpg';
function cnSegments(lesson){
 const {clips,id}=lesson,recent=latestClip([lesson]),selected=recent?.index??0;
 const player=`<div class="cn-deck"><div class="k">MISSION 9+ · LESSON PLAYER</div>
 <div id="cn-player" class="cn-player"><div class="cn-cover cn-poster">
 <img src="${clipPoster(id,selected)}" alt="${esc(lesson.title)}">
 <button class="cta" data-cn-clip="${selected}">▶ ${recent?'Resume · '+recent.time:'Play segment 1'}</button>
 </div></div></div>`;
 return player+'<div class="cn-keys mu">Space · Play / pause &nbsp; ← / → · Skip 10s &nbsp; F · Fullscreen</div><div class="cn-clips">'+clips.map((clip,i)=>{
   const offset=clipPosition(id,i,clip)-clip.start;
   return `
   <div class="cn-clip">
     <img class="cn-preview" src="${clipPoster(id,i)}" alt="">
     <div><div class="k">Segment ${i+1}</div><strong>${cnTime(clip.start)} – ${cnTime(clip.end)}</strong>
       <small class="mu"> · ${Math.ceil((clip.end-clip.start)/60)} min at 1×</small>
       <progress aria-label="Segment ${i+1} playback" max="${clip.end-clip.start}" value="${offset}"></progress></div>
     <button data-cn-clip="${i}">${offset?'Resume · '+cnTime(Math.floor(offset)):'Play segment'}</button>
   </div>`}).join('')+'</div>';
}
function highlightSegment(lesson,index){
 document.querySelectorAll('.cn-clips button').forEach((button,i)=>{
  const clip=lesson.clips[i],offset=clipPosition(lesson.id,i,clip)-clip.start;
  button.dataset.restart=String(i===index);
  button.textContent=i===index?'Restart segment':offset?'Resume · '+cnTime(Math.floor(offset)):'Play segment';
  button.classList.toggle('cta',i===index);
 });
}

// The fullscreen element and all its ancestors must remain attached during autoplay.
function showPlayingLesson(lesson){
 route=cnPath(lesson.id);
 history.replaceState({r:route,d:depth},'','#'+route);
 const content=$('.cn-content'),fresh=document.createElement('div');
 fresh.innerHTML=cnLesson(lesson);
 const current=content.querySelector('.cn-video-section'),next=fresh.querySelector('.cn-video-section');
 for(const child of [...content.children])if(child!==current)child.remove();
 while(next.previousElementSibling)content.prepend(next.previousElementSibling);
 while(next.nextElementSibling)content.append(next.nextElementSibling);
 for(const selector of ['.cn-clips',':scope > details',':scope > button']){
  current.querySelector(selector).replaceWith(next.querySelector(selector));
 }
 mountCNCourse(lesson.id);
}
function cnLesson(l){const p=cnState(),r=p.lessons[l.id]||{},index=CN_COURSE.lessons.indexOf(l),pass=r.score===l.topics.length;
 const steps=[['learn','Learn'],['write','Practise'],['recall','Recall']];
 const step=steps.find(([key])=>key===route.split('/')[3])?.[0]||'learn';
 const visible=key=>key===step?'':' hidden';
 const controls=steps.map(([key,label],i)=>`<button data-go="${cnPath(l.id+'/'+key)}" data-cn-step="${key}" ${step===key?'aria-current="step"':''}>${i+1} · ${label}</button>`).join('');
 return `<div class="lesson-steps" role="navigation" aria-label="Lesson steps">${controls}</div>`+
 '<section class="glass cn-learn-header"><div class="k">CHAPTER '+l.unit+' · '+(index+1)+'/'+CN_COURSE.lessons.length+' · '+l.minutes+' MIN EST.</div><h2>'+esc(l.title)+'</h2><div'+visible('learn')+' data-cn-step="learn"><details><summary>Study objectives</summary><ul>'+l.topics.map(t=>'<li><strong>'+esc(t.name)+'</strong> — '+esc(t.objective)+'</li>').join('')+'</ul></details><div class="row">'+l.book.map(p=>cnPdf('integrated-textbook.pdf',p,'Textbook p. '+p)).join(' ')+'</div></div></section>'+ 
 '<section class="glass cn-video-section"'+visible('learn')+' data-cn-step="learn"><h3>1. Learn from the sources</h3><p class="mu">Read the assigned pages and use the clips for clarification.</p>'+
 (l.clips.length?cnSegments(l):'<p class="cn-notice">Reading-only supplement: no substantive video segment verified.</p>')+
 '<details><summary>Topic references and notes</summary><div class="cn-topic-refs">'+l.topics.map(t=>'<div><strong>'+esc(t.name)+'</strong><p class="mu">Video: '+esc(t.anchor)+' · Original notes: '+esc(t.notes)+' · '+({C:'Core-covered',P:'Partial — supplement required',M:'Missing — textbook required'}[t.rating])+'</p>'+cnPdf('integrated-textbook.pdf',t.book,'Corrected textbook p. '+t.book)+' '+(t.notes!=='—'?cnPdf('5me-notes.pdf',parseInt(t.notes),'Original notes p. '+parseInt(t.notes)):'')+'</div>').join('')+'</div></details>'+cnLink(l.id+'/write','Continue to practice →','cta')+'</section>'+
 '<section class="glass"'+visible('write')+' data-cn-step="write"><h3>2. Exam practice</h3><p>'+esc(l.practice)+'</p><textarea data-cn-draft rows="4" placeholder="Write your answer here, or solve on paper and record errors.">'+esc(r.draft||'')+'</textarea><details><summary>Reveal model answer and compare</summary><p>'+esc(l.solution)+'</p></details><label class="ck"><input type="checkbox" id="cn-written" '+(r.written?'checked':'')+'><span>I wrote/solved this independently and checked my answer against the model.</span></label>'+cnLink(l.id+'/recall','Continue to recall →','cta')+'</section>'+
 '<section class="glass"'+visible('recall')+' data-cn-step="recall"><h3>3. Closed-book recall</h3><p class="mu">Answer every question without reading. Correct all errors before marking the lesson complete.</p>'+cnQuiz(l,r)+'</section>'+
 '<section class="glass"><div class="row"'+visible('recall')+' data-cn-step="recall"><div><h3>'+ (r.completed?'Lesson completed':'Finish the lesson')+'</h3><p class="mu">'+(r.completed?'Revision checkpoints scheduled from '+esc(r.completedDate||'today'):'Complete written practice and pass all recall items.')+'</p></div><button class="cta" data-cn-finish '+(!pass||!r.written||r.completed?'disabled':'')+'>'+ (r.completed?'Completed':'Mark complete')+'</button></div><div class="row">'+cnLink(CN_COURSE.lessons[index-1]?.id||'overview','Previous')+cnLink('chapters','Curriculum')+cnLink(CN_COURSE.lessons[index+1]?.id||'assessments',index+1<CN_COURSE.lessons.length?'Next lesson':'Assessments')+'</div></section>';
}
const cnBankItems=()=>[...CN_COURSE.related,...CN_EXTRA,...CN_COURSE.lessons.map(l=>({id:l.id+'-practice',unit:l.unit,kind:'Practice',marks:null,q:l.practice,a:l.solution})),...CN_COURSE.lessons.flatMap(l=>l.topics.map(t=>({id:'cn-recall-'+t.id,unit:l.unit,kind:'Recall',marks:1,q:t.quiz.q,a:t.quiz.options[t.quiz.correct]+'. '+t.quiz.why})))];
const cnBankKind=q=>q.kind==='related'?'Related MAKAUT PYQ · '+q.year+' · '+q.ref:q.kind==='Expected'?'Expected question · original':q.kind==='Numerical'?'Numerical · original':q.kind+' · original';
let cnFilters={type:'all',unit:'all',q:''};
function cnBank(){return '<section class="glass"><h3>Question bank</h3><p class="mu">No exact PCC-CSBS501 PYQ authenticated. Related papers are from EC602/PCC-CS602, Semester VI, and are paraphrased. Practice, recall and expected questions are original, not claims of upcoming questions.</p><div class="cn-filter"><label>Classification<select id="cn-kind">'+['all','related','Expected','Numerical','Practice','Recall'].map(x=>'<option value="'+x+'" '+(cnFilters.type===x?'selected':'')+'>'+esc(x==='all'?'All questions':x==='related'?'Related MAKAUT PYQs':x)+'</option>').join('')+'</select></label><label>Chapter<select id="cn-unit"><option value="all">All chapters</option>'+CN_UNITS.map((u,i)=>'<option value="'+(i+1)+'" '+(cnFilters.unit===String(i+1)?'selected':'')+'>'+esc(u)+'</option>').join('')+'</select></label><label>Search<input id="cn-search" type="search" value="'+esc(cnFilters.q)+'" placeholder="e.g. CRC, DNS, subnet"></label></div><p id="cn-bank-count" class="mu"></p><div id="cn-bank-list"></div></section>';}
function cnRenderBank(){const p=cnState(),q=cnFilters.q.toLowerCase(),items=cnBankItems().filter(t=>(cnFilters.type==='all'||t.kind===cnFilters.type)&&(cnFilters.unit==='all'||t.unit===+cnFilters.unit)&&[t.q,t.a,cnBankKind(t)].join(' ').toLowerCase().includes(q));$('#cn-bank-count').textContent=items.length+' questions · '+items.filter(x=>p.bank[x.id]).length+' solved';$('#cn-bank-list').innerHTML=items.map(t=>'<article class="cn-question-card"><div class="k">'+esc(cnBankKind(t))+' · Unit '+t.unit+(t.marks?' · '+t.marks+' marks'+(t.kind==='related'&&t.ref.includes('themes')?' per theme':''):' · submarks not specified')+'</div><p>'+esc(t.q)+'</p>'+(t.source?'<a href="'+t.source+'" target="_blank" rel="noopener noreferrer">View original paper</a>':'')+'<details><summary>Reveal answer guide</summary><p>'+esc(t.a)+'</p></details><label class="ck"><input type="checkbox" data-cn-bank="'+t.id+'" '+(p.bank[t.id]?'checked':'')+'><span>Solved independently</span></label></article>').join('')||'<p>No questions match.</p>';pageCards($('#cn-bank-list'),'cn-bank',6,true);}
function cnTests(){const p=cnState();return '<div class="card-set mastery-cards">'+CN_UNITS.map((u,i)=>'<section class="glass"><div class="k">CHAPTER '+(i+1)+' · 20 MARKS</div><h3>'+esc(u)+'</h3><p class="mu">'+(Number.isFinite(p.tests[i+1]?.score)?'Last score '+p.tests[i+1].score+'/20':'Not attempted')+' · Target 17/20</p>'+cnLink('test-'+(i+1),'Open mastery test','cta')+'</section>').join('')+'</div>';}
function cnTest(u){const t=CN_COURSE.tests[u-1],p=cnState(),r=p.tests[u]||{};return '<section class="glass"><h3>Chapter '+u+' mastery test</h3><p class="mu">20 marks · closed-book, 25 minutes. Write answers before opening the marking guide; score honestly.</p><form id="cn-test-form">'+t.map(([q,m,a],i)=>'<article class="cn-question-card"><strong>'+esc(q)+' ['+m+']</strong><textarea data-cn-test-draft="'+i+'" rows="3" placeholder="Your answer or paper reference">'+esc(r.drafts?.[i]||'')+'</textarea><details><summary>Marking guide</summary><p>'+esc(a)+'</p></details><label>Marks awarded (0–'+m+')<input type="number" min="0" max="'+m+'" step="1" name="score'+i+'" required value="'+esc(r.marks?.[i]??'')+'"></label></article>').join('')+'<button type="submit" class="cta">Save mastery result</button> '+(Number.isFinite(r.score)?'<strong>'+r.score+'/20 · '+(r.score>=17?'Passed':'Revise and retry')+'</strong>':'')+'</form></section>';}
function cnRevision(){const p=cnState(),today=cnDate(),due=[];for(const l of CN_COURSE.lessons.filter(cnDone)){const date=p.lessons?.[l.id]?.completedDate||cnDate();if(!date)continue;for(const n of [1,3,7]){let day;try{day=new Date(date+'T00:00:00Z');if(!Number.isFinite(day.getTime()))continue;day.setUTCDate(day.getUTCDate()+n);if(!Number.isFinite(day.getTime()))continue;due.push({id:l.id+'-'+n,l,n,date:day.toISOString().slice(0,10)});}catch(e){continue;}}}due.sort((a,b)=>a.date.localeCompare(b.date));return '<section class="glass"><h3>Active recall schedule</h3><p class="mu">Day 1, 3 and 7 from each lesson completion. Review a diagram, formula and written question. Mark only after recall.</p>'+(!due.length?'<p>Complete your first lesson to schedule revision.</p>':due.map(x=>'<div class="cn-lesson-row"><div><strong>'+esc(x.l.title)+'</strong><p class="mu">Day '+x.n+' · '+x.date+' · '+(p.revision[x.id]?'Done':x.date<=today?'Due':'Upcoming')+'</p></div>'+cnLink(x.l.id,'Review')+'<label class="ck"><input type="checkbox" data-cn-revision="'+x.id+'" '+(p.revision[x.id]?'checked':'')+'><span>Recalled</span></label></div>').join(''))+'</section><section class="glass"><h3>Weak areas</h3>'+CN_UNITS.map((u,i)=>{const r=p.tests[i+1];return r&&r.score<17?'<p>'+esc(u)+' · '+r.score+'/20 '+cnLink('test-'+(i+1),'Retry')+'</p>':''}).join('')+CN_COURSE.lessons.filter(l=>p.lessons[l.id]?.answers&&p.lessons[l.id].score<l.topics.length).map(l=>'<p>'+esc(l.title)+' '+cnLink(l.id+'/recall','Redo recall')+'</p>').join('')+'<p class="mu">Check textbook pages 25–28 for rapid revision and answer strategy.</p>'+cnPdf('integrated-textbook.pdf',25,'Open revision sheet')+'</section>';}
function cnMocks(){const p=cnState();return '<section class="glass"><h3>Three full length mocks</h3><p class="mu">Original 70-mark papers based on related-paper pattern, not official PCC-CSBS501 papers. 180 minutes each, answer 10/12 + 3/5 + 3/5. Target 60+ consistently; stretch 65+. Scores are self-marked using answer guides.</p>'+CN_MOCKS.map(m=>'<div class="cn-lesson-row"><div><h3>'+esc(m.title)+'</h3><p class="mu">'+(Number.isFinite(p.mocks[m.id]?.final)?p.mocks[m.id].final+'/70 · self-marked':p.mocks[m.id]?.started?'Attempt in progress':'Not started')+'</p></div>'+cnLink(m.id,'Open mock','cta')+'</div>').join('')+'</section>';}
function cnMock(m){const r=cnState().mocks[m.id]||{},submitted=!!r.submitted;return '<section class="glass"><div class="row"><div><div class="k">ORIGINAL PRACTICE PAPER · 70 MARKS</div><h3>'+esc(m.title)+'</h3><p class="mu">3 hours · 10×1 + 3×5 + 3×15. Choose required questions.</p></div><div id="cn-timer" class="big">'+(r.started&&!submitted?'':'3:00:00')+'</div></div>'+(!r.started?'<button class="cta" data-cn-start>Start timed attempt</button>':submitted?'<p class="cn-notice">Attempt submitted. Mark the selected answers independently with the solutions.</p>':'<p class="mu">Timer persists if you leave this page; submit when time is up.</p>')+'</section>'+
 (r.started?'<form id="cn-mock-form">'+m.groups.map((g,i)=>'<section class="glass"><h3>'+g.title+' · choose '+g.choose+' · '+g.marks+' marks each</h3>'+g.questions.map(q=>'<article class="cn-question-card"><label class="ck"><input type="checkbox" data-cn-mock-choice="'+q.id+'" data-group="'+i+'" '+(r.selected?.[q.id]?'checked':'')+' '+(submitted?'disabled':'')+'><span>'+esc(q.q)+'</span></label>'+(r.selected?.[q.id]?'<textarea data-cn-mock-draft="'+q.id+'" rows="3" placeholder="Answer or paper reference" '+(submitted?'readonly':'')+'>'+esc(r.drafts?.[q.id]||'')+'</textarea>':'')+(submitted&&r.selected?.[q.id]?'<details><summary>Model answer / marking guide</summary><p>'+esc(q.a)+'</p></details><label>Self-awarded marks (0–'+g.marks+')<input type="number" required min="0" max="'+g.marks+'" step="1" name="m'+q.id+'" value="'+esc(r.marks?.[q.id]??'')+'"></label>':'')+'</article>').join('')+'</section>').join('')+'<section class="glass"><button type="submit" class="cta">'+(submitted?'Save self-marked score':'Submit answers & reveal marking guides')+'</button> '+(Number.isFinite(r.final)?'<strong>'+r.final+'/70</strong>':'')+(submitted?' <button type="button" data-cn-retry>Retake (replaces this attempt)</button>':'')+'</section></form>':'');}
function cnResources(){return '<section class="glass"><h3>Source library</h3><p class="mu">Official syllabus: PCC-CSBS501, 70 external + 30 internal. Marks per unit not specified. Audit uses 50 grouped requirements. Transcript anchors are navigation points, not frame-exact.</p><div class="cn-source-links">'+cnPdf('integrated-textbook.pdf',1,'28-page integrated textbook')+cnPdf('5me-notes.pdf',1,'84-page handwritten notes')+'<a class="btn" href="'+CN_BASE+'transcript.txt" download>Timestamped transcript</a><a class="btn" href="'+CN_BASE+'resource-audit.md" download>Complete resource audit</a><a class="btn" href="'+CN_BASE+'official-syllabus.pdf#page=2" target="_blank" rel="noopener noreferrer">Official syllabus PDF · pp.2–3</a><a class="btn" href="https://makautexam.net/aicte_details/Syllabus/CSBS/sem520.pdf#page=2" target="_blank" rel="noopener noreferrer">MAKAUT syllabus source</a><a class="btn" href="https://www.makaut.com/papers/btech-ec-6-sem-computer-networks-ec602-2023.pdf" target="_blank" rel="noopener noreferrer">2023 related paper</a><a class="btn" href="https://www.makaut.com/papers/btech-ec-cse-6-sem-computer-networks-ec602-2024.pdf" target="_blank" rel="noopener noreferrer">2024 related paper</a></div></section><section class="glass"><h3>Syllabus coverage matrix</h3>'+CN_UNITS.map((u,i)=>'<details class="path-unit"><summary>'+esc(u)+'</summary>'+CN_COURSE.lessons.filter(l=>l.unit===i+1).flatMap(l=>l.topics.map(t=>'<div class="cn-question-card"><strong>'+esc(t.name)+'</strong><p>'+esc(t.objective)+'</p><p class="mu">Video '+esc(t.anchor)+' · Notes '+esc(t.notes)+' · '+(t.rating==='M'?'Missing in one-shot; read corrected book':t.rating==='P'?'Partial; supplement in corrected book':'Core covered; use corrected book')+'</p>'+cnLink(l.id,'Open lesson')+' '+cnPdf('integrated-textbook.pdf',t.book,'Textbook p. '+t.book)+'</div>')).join('')+'</details>').join('')+'</section>';}
function renderCNCourse(focus='overview'){
 const lesson=CN_COURSE.lessons.find(x=>x.id===focus);
 const mock=CN_MOCKS.find(x=>x.id===focus);
 const test=/^test-[1-5]$/.test(focus)?+focus.slice(5):0;
 const page=lesson?'chapters':mock||test||focus==='mocks'?'assessments':focus;
 const pages={
   overview:cnOverview,
   chapters:()=>lesson?cnLesson(lesson):cnChapters(),
   bank:cnBank,
   assessments:()=>mock?cnMock(mock):test?cnTest(test):focus==='mocks'?cnMocks():cnTests()+cnMocks(),
   revision:cnRevision,
   resources:()=>renderSubjectLibrary('CN')+cnResources(),
   progress:cnRecords
 };
 return subjectShell('CN',page,pages,page==='overview'?cnLink('chapters','Browse chapters'):cnLink('overview','Course overview'));
}
let cnTimer;
function mountCNCourse(focus='overview'){
 clearInterval(cnTimer);const l=CN_COURSE.lessons.find(x=>x.id===focus),m=CN_MOCKS.find(x=>x.id===focus),test=/^test-[1-5]$/.test(focus)?+focus.slice(5):0,root=document.querySelector('.cn-course');if(!root)return;
 const lessonPatch=p=>{const s=cnState();cnSave({lessons:{...s.lessons,[l.id]:{...s.lessons[l.id],...p}}});};
 const mockPatch=p=>{const s=cnState();cnSave({mocks:{...s.mocks,[m.id]:{...s.mocks[m.id],...p}}});};
 const testPatch=p=>{const s=cnState();cnSave({tests:{...s.tests,[test]:{...s.tests[test],...p}}});};
 if(focus==='bank'){cnRenderBank();$('#cn-kind').onchange=e=>{cnFilters.type=e.target.value;cnRenderBank()};$('#cn-unit').onchange=e=>{cnFilters.unit=e.target.value;cnRenderBank()};$('#cn-search').oninput=e=>{cnFilters.q=e.target.value;cnRenderBank()};}
 if(l){$('#cn-written').onchange=e=>{lessonPatch({written:e.target.checked});render()};const cnDraft=root.querySelector('[data-cn-draft]');if(cnDraft)cnDraft.oninput=e=>lessonPatch({draft:e.target.value});$('#cn-quiz').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),answers=Object.fromEntries(l.topics.map(t=>[t.id,+f.get('q'+t.id)])),score=l.topics.filter(t=>answers[t.id]===t.quiz.correct).length;lessonPatch({answers,score});render();toast(score+'/'+l.topics.length+' correct');};}
 if(test){$('#cn-test-form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),marks=CN_COURSE.tests[test-1].map((_,i)=>+f.get('score'+i)),score=marks.reduce((a,b)=>a+b,0);testPatch({marks,score,date:cnDate()});render();toast('Mastery result saved');};}
 if(m){const r=cnState().mocks[m.id]||{};if(r.started&&!r.submitted){const tick=()=>{const remaining=Math.max(0,Math.ceil((r.started+10800000-Date.now())/1000));if($('#cn-timer'))$('#cn-timer').textContent=cnTime(remaining);if(!remaining)clearInterval(cnTimer);};tick();cnTimer=setInterval(tick,1000);}
 const f=$('#cn-mock-form');if(f)f.onsubmit=e=>{e.preventDefault();const r=cnState().mocks[m.id]||{};if(!r.submitted){if(m.groups.some(g=>g.questions.filter(q=>r.selected?.[q.id]).length!==g.choose)){toast('Choose exactly the required number in each group.');return;}mockPatch({submitted:true,submittedAt:Date.now()});}else{const form=new FormData(f),marks={},final=m.groups.reduce((sum,g)=>sum+g.questions.filter(q=>r.selected?.[q.id]).reduce((s,q)=>{marks[q.id]=+form.get('m'+q.id);return s+marks[q.id]},0),0);mockPatch({marks,final});}render();toast(r.submitted?'Mock score saved':'Answers submitted');};}
 root.onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-cn-clip')){
   const index=Number(b.dataset.cnClip);
   playCourseClip(l,index,b.dataset.restart==='true');
   highlightSegment(l,index);
   if($('#cn-player').getBoundingClientRect().top<0)$('#cn-player').scrollIntoView({block:'center'});
   return;
 }
 if(b.hasAttribute('data-cn-finish')){
  const r=cnState().lessons[l.id];
  if(r?.written&&r?.score===l.topics.length&&!r.completed){
   lessonPatch({completed:true,completedDate:cnDate()});
   render();
   const chapter=CN_COURSE.lessons.filter(item=>item.unit===l.unit);
   if(chapter.every(cnDone))showCheckpoint('Chapter '+l.unit+' complete',CN_UNITS[l.unit-1],chapter.length+' lessons completed · Revision scheduled');
   else toast('Lesson complete · revision scheduled');
  }
 }
 if(b.hasAttribute('data-cn-start')){mockPatch({started:Date.now(),selected:{},drafts:{},submitted:false,final:null});render();}
 if(b.hasAttribute('data-cn-retry')){ask('<h3>Retake this mock?</h3><p>This replaces the current attempt. Export your backup first if needed.</p>','Retake',()=>{mockPatch({started:Date.now(),selected:{},drafts:{},submitted:false,final:null,marks:{}});render();});}};
 root.onchange=e=>{const t=e.target,d=t.dataset;if(d.cnBank){const p=cnState();cnSave({bank:{...p.bank,[d.cnBank]:t.checked}});$('#cn-bank-count').textContent=($('#cn-bank-list').querySelectorAll('.cn-question-card').length)+' questions · '+$('#cn-bank-list').querySelectorAll('[data-cn-bank]:checked').length+' solved';}
 if(d.cnRevision){const p=cnState();cnSave({revision:{...p.revision,[d.cnRevision]:t.checked}});render();}
 if(d.cnMockChoice){const r=cnState().mocks[m.id]||{},g=m.groups[+d.group],sel={...r.selected,[d.cnMockChoice]:t.checked};if(g.questions.filter(q=>sel[q.id]).length>g.choose){t.checked=false;toast('Maximum '+g.choose+' questions in this group');return;}mockPatch({selected:sel});render();}};
 root.oninput=e=>{const d=e.target.dataset;if(d.cnMockDraft){const r=cnState().mocks[m.id]||{};mockPatch({drafts:{...r.drafts,[d.cnMockDraft]:e.target.value}});}if(d.cnTestDraft!==undefined){const r=cnState().tests[test]||{};testPatch({drafts:{...r.drafts,[d.cnTestDraft]:e.target.value}});}};
}

function cnApplyStep(lessonId, step){
  if(!['learn','write','recall'].includes(step)) step='learn';
  const root=document.querySelector('.cn-course');
  if(!root) return false;
  const lesson=CN_COURSE.lessons.find(x=>x.id===lessonId);
  if(!lesson) return false;
  root.querySelectorAll('[data-cn-step]:not(button)').forEach(el=>{
    el.hidden = el.dataset.cnStep !== step;
  });
  root.querySelectorAll('button[data-cn-step]').forEach(b=>{
    if(b.dataset.cnStep===step) b.setAttribute('aria-current','step');
    else b.removeAttribute('aria-current');
  });
  return true;
}
function cnLessonStep(route){
  const parts=String(route||'').split('/');
  if(parts[0]!=='subjects'||parts[1]!=='CN') return null;
  const id=parts[2];
  if(!CN_COURSE?.lessons?.some(l=>l.id===id)) return null;
  const step=parts[3]||'learn';
  if(!['learn','write','recall'].includes(step)) return null;
  return {id,step};
}
