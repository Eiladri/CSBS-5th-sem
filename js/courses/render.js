/* Course pages. Every section is drawn from course data and left out when the data is absent. */
const COVERAGE={core:'Core-covered',partial:'Partial — supplement required',missing:'Missing — textbook required'};
const NUMBER_WORDS=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
const minutesLabel=l=>l.minutes?' · '+l.minutes+' min':'';
const totalMinutes=ls=>ls.reduce((s,l)=>s+(l.minutes||0),0);
// Turns a page address into the lesson, test or mock it names.
function courseFocus(k,focus){
 return {lesson:k.lessons.find(l=>l.id===focus),test:k.tests.find(t=>t.id===focus),mock:k.mocks.find(m=>m.id===focus)};
}
document.addEventListener?.('click',e=>{
 const b=e.target?.closest?.('[data-a="toggleAllChapters"]');if(!b)return;
 const list=b.closest('.course-list');if(!list)return;
 const items=[...list.querySelectorAll('details.path-unit')];
 const openAll=items.some(d=>!d.open);
 items.forEach(d=>d.open=openAll);
 b.textContent=openAll?'Collapse all':'Expand all';
});
function lessonSteps(l){
 return [['learn','Learn'],l.practice&&['write','Practise'],l.quiz.length&&['recall','Recall']].filter(Boolean);
}

function courseMetrics(k){
 const p=courseProgress(k);
 const items=[`${progressName(k)}: <b>${p.p}%</b> (${p.done}/${p.total})`];
 if(k.tests.length)items.push(`Tests: <b>${k.tests.filter(t=>testPassed(k,t)).length}/${k.tests.length}</b>`);
 if(k.mocks.length)items.push(`Mocks: <b>${k.mocks.filter(m=>mockScore(k,m)>=m.pass).length}/${k.mocks.length}</b>`);
 return `<div class="home-meta-strip course-kpi-strip" aria-label="Course progress summary">${items.join('<span class="meta-sep" aria-hidden="true">·</span>')}</div>`;
}
function courseActivity(l){
 const parts=[l.resources.length?'Read':l.clips.length?'Watch':'',l.practice?'practise':'',l.quiz.length?'check recall':''].filter(Boolean);
 const text=parts.length>1?parts.slice(0,-1).join(', ')+' and '+parts.at(-1):parts[0]||'Study';
 return text[0].toUpperCase()+text.slice(1);
}
function courseOverview(k){
 const next=latestClip(k)?.lesson||courseNext(k);
 const topicOnly=k.lessons.every(l=>!l.clips?.length);
 const framing=topicOnly?'<p class="topic-only-note">Topics &amp; exercises — no videos yet for this subject.</p>':'';
 return subjectNext(k.subject,next?.id||(k.tests.length||k.mocks.length?'assessments':'revision'),next?.title||(k.tests.length||k.mocks.length?'Complete assessments and mocks':'Review your lessons'),
 next?`Chapter ${next.unit}${minutesLabel(next)} · ${courseActivity(next)}`:'All lessons complete')+courseMetrics(k)+framing+courseChapters(k,true);
}
function courseSize(k){
 const topics=k.lessons.reduce((s,l)=>s+l.topics.length,0),minutes=totalMinutes(k.lessons),mock=k.mocks.reduce((s,m)=>s+m.minutes,0);
 return [topics?topics+' topics':plural(k.lessons.length,'lesson'),
  minutes>=60?'About '+plural(Math.round(minutes/60),'hour')+' of lessons':minutes?minutes+' minutes of lessons':'',
  mock?plural(Math.round(mock/60),'hour')+' of mock exams':''].filter(Boolean).join(' · ');
}
function courseChapters(k,compact=false){
 const c=k.subject,next=courseNext(k),done=l=>lessonDone(k,l);
 return '<div class="glass course-list"><div class="course-list-head"><div><h3>Course curriculum</h3><p class="mu">'+courseSize(k)+'</p></div><button type="button" class="text-link" data-a="toggleAllChapters" aria-label="Expand or collapse all chapters">Expand all</button></div>'+
 k.units.map(u=>{
  const ls=u.lessons,n=ls.filter(done).length,percent=ls.length?n/ls.length*100:0;
  const extras=[pyqRows(c).some(q=>q.unit===u.number)?pyqButton(c,'u'+u.number,'Chapter PYQs'):'',...u.resources.map(r=>resourceLink(k,r)),u.test?courseLink(c,u.test.id,'Chapter '+u.number+' mastery test'):''].filter(Boolean).join(' ');
  return '<details class="path-unit" '+(!compact&&next?.unit===u.number?'open':'')+'><summary><span class="path-number">'+String(u.number).padStart(2,'0')+'</span><span class="path-unit-label"><strong>'+esc(u.title)+'</strong><small>'+(ls.length?n+'/'+ls.length+' lessons'+(totalMinutes(ls)?' · '+totalMinutes(ls)+' min':''):'Not taught in this course')+'</small></span><span class="path-percent">'+Math.round(percent)+'%</span></summary>'+bar(percent,S[c][2])+'<div class="path-steps">'+
  ls.map(l=>'<div class="course-lesson-row"><div><span class="k">'+(done(l)?'Completed':l.id===next?.id?'Up next':'Lesson')+minutesLabel(l)+'</span><h3>'+esc(l.title)+'</h3><p class="mu">'+l.topics.map(t=>esc(t.title)).join(' · ')+'</p></div>'+courseLink(c,l.id,done(l)?'Review':'Open lesson',l.id===next?.id?'cta':'')+'</div>').join('')+extras+'</div></details>'}).join('')+'</div>';
}
function courseRecords(k){
 const c=k.subject,state=courseState(c),lab=LAB_FOR[c],legacy=mapObj(st.subjects[c]?.lecture);
 const chapters=k.units.filter(u=>u.lessons.length).map(u=>{
   const lessons=u.lessons,finished=lessons.filter(l=>lessonDone(k,l));
   const reviews=finished.reduce((count,l)=>count+[1,3,7].filter(day=>state.revision[l.id+'-'+day]).length,0);
   const score=u.test&&testScore(k,u.test),clips=lessons.flatMap(l=>l.clips),played=clips.filter(x=>state.playback[x.id]?.watched).length;
   const parts=[`${finished.length}/${lessons.length} lessons`,`${reviews}/${finished.length*3} scheduled reviews`,played?`${played}/${clips.length} segments played`:'',u.test?(Number.isFinite(score)?score+'/'+u.test.total:'Test pending'):''].filter(Boolean);
   return `<div class="course-lesson-row"><div><strong>${esc(u.title)}</strong>
    <p class="mu">${parts.join(' · ')}</p>
    ${bar(finished.length/lessons.length*100,S[c][2])}</div>
    ${courseLink(c,lessons.find(l=>!lessonDone(k,l))?.id||u.test?.id||'revision',finished.length<lessons.length?'Continue':u.test?'Mastery test':'Revise')}</div>`;
 }).join('');
 const practical=lab?'<section class="glass"><h3>Practical preparation</h3><p class="mu">Tick an item once you can demonstrate it on your own.</p>'+LABS[lab].split('|').map((x,n)=>'<label class="ck"><input type="checkbox" data-k="lab" data-id="'+lab+n+'" '+(st.lab[lab+n]?'checked':'')+'><span>'+esc(x)+'</span></label>').join('')+'<button data-go="labs">Open practicals</button></section>':'';
 const d=subjectData(c);
 const records=account.isOwner?'<section class="glass"><h3>Study records</h3>'+(k.recordsNote?'<p class="mu">'+esc(k.recordsNote)+'</p>':'')+'<p>'+esc(d.notes)+'</p><button data-a="subjectLog" data-v="'+c+'">Log study session</button> <button data-a="subjectExport" data-v="'+c+'">Export '+c+' progress</button><details><summary>Existing study log</summary>'+d.activity.map(a=>'<p><strong>'+esc(a.date)+'</strong> '+esc(a.note)+'</p>').join('')+'</details></section>':'';
 // Ticks made before this subject had a course are shown, not converted into finished lessons.
 const ticked=d.chapters.filter(ch=>legacy[ch.id]===true);
 const earlier=ticked.length?'<section class="glass"><h3>Ticked before this course</h3><p class="mu">These earlier chapter ticks are kept. They do not count as finished lessons.</p><ul>'+ticked.map(ch=>'<li>'+esc(ch.title)+'</li>').join('')+'</ul></section>':'';
 const foot=practical+records+earlier;
 return courseMetrics(k)+section('Chapter progress',k.tests.length?'Lesson completion, revision and mastery results':'Lesson completion and revision',chapters)+(foot?'<div class="g g2">'+foot+'</div>':'');
}

function courseQuiz(l,record){
 return '<form id="course-quiz"><div class="course-question-list">'+l.quiz.map(t=>'<fieldset><legend>'+esc(t.quiz.q)+'</legend>'+t.quiz.options.map((o,j)=>'<label class="ck"><input type="radio" name="q'+esc(t.id)+'" value="'+j+'" required '+(record.answers?.[t.id]===j?'checked':'')+'><span>'+esc(o)+'</span></label>').join('')+(record.answers&&Object.hasOwn(record.answers,t.id)?'<p class="course-feedback '+(record.answers[t.id]===t.quiz.correct?'good':'bad')+'">'+(record.answers[t.id]===t.quiz.correct?'Correct. ':'Review. ')+esc(t.quiz.why)+'</p>':'')+'</fieldset>').join('')+'</div><button class="cta" type="submit">Check recall</button> '+(Number.isFinite(record.score)?'<strong>'+record.score+'/'+l.quiz.length+'</strong>':'')+'</form>';
}
const clipButton=offset=>offset?'Resume · '+clockTime(Math.floor(offset)):'Play segment';
function renderIdleDeck(k,lesson,selected){
 const clips=lesson.clips||[];
 if(!clips.length){
  return `<div class="course-pending-row" role="status">
   <span class="course-pending-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8v4l2.5 2.5"/></svg></span>
   <div><strong>Video resource pending</strong><p class="mu">This lesson’s lecture has not been added yet. Use the overview, notes, or practice sections below.</p></div>
  </div>`;
 }
 const clip=clips[selected]||clips[0],thumb=clip.thumb,hasEnd=Number.isFinite(clip.end);
 const offset=hasEnd?Math.max(0,clipPosition(k,clip)-clip.start):0;
 const doneSeg=!!courseState(k.subject).playback[clip.id]?.watched;
 const verb=offset>0?'resume':doneSeg?'replay':'start';
 const atLabel=offset>0?clockTime(Math.floor(offset)):'';
 const durStr=hasEnd?clockTime(Math.floor(clip.end-clip.start)):'';
 const btnText=verb==='resume'?`Resume · ${atLabel}`:verb==='replay'?`Replay${durStr?' · '+durStr:''}`:`Start${durStr?' · '+durStr:''}`;
 const ariaLabel=`${verb==='resume'?'Resume at '+atLabel:verb==='replay'?'Replay':'Start'} segment ${selected+1}: ${clip.title||lesson.title}${durStr?', '+durStr:''}`;
 const coverHtml=thumb
  ?`<img src="${esc(thumb)}" alt="${esc(clip.title||lesson.title)}" width="1280" height="720" loading="lazy" decoding="async">`
  :(typeof segmentCover==='function'?segmentCover(k,lesson,clip,selected,{verb,atLabel}):`<div class="course-cover-meta"><strong>${esc(clip.title||lesson.title)}</strong></div>`);
 const play=`<button type="button" class="cta cover-play" data-course-clip="${selected}" aria-label="${esc(ariaLabel)}">▶ ${esc(btnText)}</button>`;
 const metaRow=typeof coverMetaRow==='function'?coverMetaRow(k,clip):'';
 return `<div class="course-deck"><div id="course-player" class="course-player"><div class="course-cover${thumb?' course-poster':' course-generated'}" data-clip-id="${esc(clip.id)}">${coverHtml}${play}</div></div></div>${metaRow}`;
}
function renderSegmentList(k,lesson){
 const clips=lesson.clips||[];
 // Single-segment lessons skip the redundant segment list and duplicate Play button (FE-02).
 if(clips.length<=1)return '';
 const c=k.subject,recent=latestClip(k,[lesson]),activeIdx=recent?.index??0;
 return `<div class="course-clips" role="region" aria-label="Lesson segments"${clips.length>6?' tabindex="0"':''}>`+clips.map((clip,i)=>{
  const hasEnd=Number.isFinite(clip.end);
  const offset=hasEnd?Math.max(0,clipPosition(k,clip)-clip.start):0,length=hasEnd?clip.end-clip.start:0,from=clip.sourceStart??clip.start;
  const range=hasEnd?clockTime(from)+' – '+clockTime(clip.sourceEnd??from+length):'Full video';
  const durTxt=hasEnd?Math.ceil(length/60)+' min':'natural length';
  const doneSeg=!!courseState(c).playback[clip.id]?.watched;
  const chip=clip.thumb
   ?`<img class="course-preview" src="${esc(clip.thumb)}" alt="" width="1280" height="720" loading="lazy" decoding="async">`
   :(typeof segmentCover==='function'?segmentCover(k,lesson,clip,i,{},{mini:true}):'');
  return `<div class="course-clip${i===activeIdx?' is-active':''}${doneSeg?' is-done':''}">
   ${chip}
   <div class="course-clip-info"><div class="k">Segment ${i+1}${doneSeg?' · Completed':''}</div><strong>${clip.title?esc(clip.title):range}</strong><small class="mu">${clip.title?range+' · ':''}${durTxt}</small>${hasEnd?`<progress aria-label="Segment ${i+1} playback" max="${length}" value="${offset}"></progress>`:`<progress aria-label="Segment ${i+1} playback" max="1" value="${doneSeg?1:0}"></progress>`}</div>
   <button type="button" data-course-clip="${i}">${clipButton(offset)}</button>
  </div>`;
 }).join('')+`</div>`;
}
function courseSegments(k,lesson){
 const recent=latestClip(k,[lesson]),selected=recent?.index??0;
 return renderIdleDeck(k,lesson,selected)+renderSegmentList(k,lesson);
}
function highlightSegment(k,lesson,index){
 document.querySelectorAll('.course-clips .course-clip').forEach((row,i)=>row.classList.toggle('is-active',i===index));
 document.querySelectorAll('.course-clips button').forEach((button,i)=>{
  const clip=lesson.clips[i],offset=Number.isFinite(clip.end)?Math.max(0,clipPosition(k,clip)-clip.start):0;
  button.dataset.restart=String(i===index);
  button.textContent=i===index?'Restart segment':clipButton(offset);
  button.classList.toggle('cta',i===index);
 });
}

// The fullscreen element and all its ancestors must remain attached during autoplay.
function showPlayingLesson(k,lesson){
 route=coursePath(k.subject,lesson.id);
 history.replaceState({r:route,d:depth},'','#'+route);
 const content=$('.course-content'),fresh=document.createElement('div');
 fresh.innerHTML=courseLesson(k,lesson);
 const current=content.querySelector('.course-video-section'),next=fresh.querySelector('.course-video-section');
 for(const child of [...content.children])if(child!==current)child.remove();
 while(next.previousElementSibling)content.prepend(next.previousElementSibling);
 while(next.nextElementSibling)content.append(next.nextElementSibling);
 for(const selector of ['.course-clips',':scope > details',':scope > button']){
  const old=current.querySelector(selector),updated=next.querySelector(selector);
  if(old&&updated)old.replaceWith(updated);
  else if(old)old.remove();
  else if(updated)current.append(updated);
 }
 mountCourse(k,lesson.id);
}
const lessonIntro=l=>l.intro||(l.resources.length&&l.clips.length?'Read the assigned pages and use the clips for clarification.':
 l.resources.length?'Read the assigned pages.':l.clips.length?'Watch each segment, then explain it in your own words. Your place is saved.':'Work through the topics below.');
function topicReferences(k,l){
 const rows=l.topics.filter(t=>t.video||t.notes||t.coverage||t.resources?.length);
 if(!rows.length)return '';
 return '<details><summary>Topic references and notes</summary><div class="course-topic-refs">'+rows.map(t=>'<div><strong>'+esc(t.title)+'</strong><p class="mu">'+[t.video?'Video: '+esc(t.video):'',t.notes?'Original notes: '+esc(t.notes):'',t.coverage?COVERAGE[t.coverage]:''].filter(Boolean).join(' · ')+'</p>'+(t.resources||[]).map(r=>resourceLink(k,r)).join(' ')+'</div>').join('')+'</div></details>';
}
function lessonMcqs(k,l){
 return (k.questions||[]).filter(q=>q.lessonId===l.id&&Array.isArray(q.options));
}
function lessonPyqs(k,l){
 if(typeof pyqRows!=='function')return [];
 return pyqRows(k.subject).filter(q=>q.unit===l.unit&&(q.lesson===l.pyq||!q.lesson));
}
function renderLessonPractice(mcqs,savedAnswers={}){
 if(!mcqs.length)return '<p class="mu">No institutional MCQs are mapped to this lesson yet.</p>';
 return mcqs.map((q,qi)=>{
  const picked=savedAnswers[q.id];
  const scored=q.verified===true&&Number.isInteger(q.ans);
  const badge=scored?'':'<span class="badge-review">Awaiting review · not scored</span>';
  const opts=q.options.map((o,oi)=>{
   const sel=picked===oi;
   const cls=sel&&scored?(oi===q.ans?'mcq-opt is-correct':'mcq-opt is-wrong'):'mcq-opt';
   return `<label class="${cls}"><input type="radio" name="lp-${esc(q.id)}" data-lp-mcq="${esc(q.id)}" value="${oi}" ${sel?'checked':''}><span>${esc(o)}</span></label>`;
  }).join('');
  const fb=picked!==undefined&&scored?`<p class="course-feedback ${picked===q.ans?'good':'bad'}">${picked===q.ans?'Correct.':'Incorrect — review this concept.'}</p>`:picked!==undefined&&!scored?'<p class="mu">Recorded for practice only (key awaiting academic review).</p>':'';
  return `<article class="mcq-card"><div class="k">Q${qi+1}${q.co?.length?' · '+esc(q.co.join(', ')):''}${q.btl?.length?' · '+esc(q.btl.join(', ')):''}${badge}</div><p>${esc(q.q)}</p>${opts}${fb}</article>`;
 }).join('');
}
function renderLessonPyqs(pyqs){
 if(!pyqs.length)return '<p class="mu">No previous-year questions mapped to this lesson.</p>';
 return pyqs.map(q=>`<article class="pyq-compact"><div class="k">${esc(q.years||'Year N/A')} · ${esc(q.marks||'Marks N/A')} · ${esc(q.status||'Related MAKAUT PYQ')}${q.refs?.length?' · Refs: '+esc(q.refs.join(', ')):''}</div><p>${esc(q.text)}</p></article>`).join('');
}
function renderLessonCurriculum(k,current){
 const c=k.subject;
 const units=k.units.map(u=>{
  const ls=u.lessons||[];
  const doneCount=ls.filter(x=>lessonDone(k,x)).length;
  const open=u.number===current.unit?' open':'';
  const items=ls.map(x=>{
   const isActive=x.id===current.id;
   const done=lessonDone(k,x);
   return `<button type="button" class="lesson-curr-item${isActive?' is-active':''}" data-go="${esc(coursePath(c,x.id))}" ${isActive?'aria-current="page"':''}>`+
    `<span class="lesson-curr-dot" aria-hidden="true">${done?'✓':'○'}</span>`+
    `<span>${esc(x.title)}</span></button>`;
  }).join('');
  return `<details class="lesson-curr-ch"${open}><summary><span>${String(u.number).padStart(2,'0')} · ${esc(u.title)}</span><span class="lesson-curr-ch-meta">${doneCount}/${ls.length}</span></summary><div class="lesson-curr-lessons">${items||'<span class="mu" style="padding:4px 8px;font-size:11.5px">No lessons</span>'}</div></details>`;
 }).join('');
 return `<aside class="lesson-curr-aside" aria-label="Course curriculum"><div class="lesson-curr-head"><strong>Curriculum</strong><button type="button" class="lesson-curr-toggle" data-a="toggleLessonCurr" aria-label="Hide curriculum sidebar">Hide</button></div>${units}</aside>`;
}
document.addEventListener?.('click',e=>{
 const b=e.target?.closest?.('[data-a="toggleLessonCurr"]');if(!b)return;
 const grid=b.closest('.lesson-ws-grid')||document.getElementById('lesson-ws-grid');if(!grid)return;
 grid.classList.toggle('is-curr-collapsed');
});
function courseLesson(k,l){
 const c=k.subject,r=courseState(c).lessons[l.id]||{},index=k.lessons.indexOf(l),steps=lessonSteps(l),last=steps.at(-1)[0];
 const step=steps.find(([key])=>key===route.split('/')[3])?.[0]||'learn',visible=key=>key===step?'':' hidden';
 const number=key=>steps.findIndex(([x])=>x===key)+1;
 const finishRow=disabled=>`<div class="lesson-quick-nav">
  <button class="cta" data-course-finish ${disabled?'disabled':''}>${r.completed?'Completed':'Mark complete'}</button>
  <span class="lesson-quick-links">${courseLink(c,k.lessons[index-1]?.id||'overview','← Prev')}${courseLink(c,'chapters','Curriculum')}${courseLink(c,k.lessons[index+1]?.id||'assessments',index+1<k.lessons.length?'Next →':'Assessments →')}<button type="button" class="btn lesson-curr-show-btn" data-a="toggleLessonCurr">Show curriculum</button></span>
 </div>`;
 const notesLink=typeof subjectNotes!=='undefined'&&subjectNotes.hasPublished(c)?`<div class="lesson-notes-hint"><button type="button" class="text-link" data-go="subjects/${c}/notes">Subject notes &amp; PDFs →</button></div>`:'';
 const currAside=renderLessonCurriculum(k,l);
 const useFourTabs=(k.questions||[]).some(q=>q.lessonId);
 if(useFourTabs){
  const mcqs=lessonMcqs(k,l),pyqs=lessonPyqs(k,l);
  const recent=latestClip(k,[l]),sel=recent?.index??0;
  const objHtml=l.topics.length?'<ul class="lesson-obj-list">'+l.topics.map(t=>'<li><strong>'+esc(t.title)+'</strong>'+(t.objective?' — '+esc(t.objective):'')+'</li>').join('')+'</ul>':'';
  const playerBlock=renderIdleDeck(k,l,sel);
  const segListHtml=renderSegmentList(k,l);
  const main=`<section class="course-learn-header-compact"><div class="k">CH ${l.unit} · ${esc(l.id)} · ${index+1}/${k.lessons.length}</div><h2>${esc(l.title)}</h2></section>`+
  `<section class="glass course-video-section">${playerBlock}${finishRow(r.completed)}`+
  `<div class="lesson-tabs" role="tablist" aria-label="Lesson content">`+
   `<button type="button" role="tab" id="ltab-overview" aria-controls="ltab-panel-overview" tabindex="0" data-ltab="overview" aria-selected="true">Overview</button>`+
   `<button type="button" role="tab" id="ltab-practice" aria-controls="ltab-panel-practice" tabindex="-1" data-ltab="practice" aria-selected="false">Practice (${mcqs.length})</button>`+
   `<button type="button" role="tab" id="ltab-pyqs" aria-controls="ltab-panel-pyqs" tabindex="-1" data-ltab="pyqs" aria-selected="false">PYQs (${pyqs.length})</button>`+
  `</div>`+
  `<div class="lesson-tab-panel" role="tabpanel" id="ltab-panel-overview" aria-labelledby="ltab-overview" data-ltab-panel="overview">${objHtml}${notesLink}${segListHtml}</div>`+
  `<div class="lesson-tab-panel" role="tabpanel" id="ltab-panel-practice" aria-labelledby="ltab-practice" data-ltab-panel="practice" hidden>${renderLessonPractice(mcqs,r.mcqAnswers||{})}</div>`+
  `<div class="lesson-tab-panel" role="tabpanel" id="ltab-panel-pyqs" aria-labelledby="ltab-pyqs" data-ltab-panel="pyqs" hidden>${renderLessonPyqs(pyqs)}</div>`+
  `</section>`;
  return `<div class="lesson-ws-grid" id="lesson-ws-grid"><div class="lesson-ws-main">${main}</div>${currAside}</div>`;
 }
 const controls=steps.map(([key,label],i)=>`<button data-go="${coursePath(c,l.id+'/'+key)}" data-course-step="${key}" ${step===key?'aria-current="step"':''}>${i+1} · ${label}</button>`).join('');
 const after=steps[1]&&courseLink(c,l.id+'/'+steps[1][0],steps[1][0]==='write'?'Continue to practice →':'Continue to recall →','btn');
 const todo=[l.practice?'complete written practice':'',l.quiz.length?'pass all recall items':''].filter(Boolean).join(' and ');
 const objectives=l.topics.length?'<ul class="lesson-obj-list">'+l.topics.map(t=>'<li><strong>'+esc(t.title)+'</strong>'+(t.objective?' — '+esc(t.objective):'')+'</li>').join('')+'</ul>':'';
 const main=(steps.length>1?`<div class="lesson-steps" role="navigation" aria-label="Lesson steps">${controls}</div>`:'')+
 '<section class="course-learn-header-compact"><div class="k">CH '+l.unit+' · '+(index+1)+'/'+k.lessons.length+(l.minutes?' · '+l.minutes+' MIN EST.':'')+'</div><h2>'+esc(l.title)+'</h2><div'+visible('learn')+' data-course-step="learn">'+objectives+(l.resources.length?'<div class="row lesson-res-row">'+l.resources.map(x=>resourceLink(k,x)).join(' ')+'</div>':'')+notesLink+'</div></section>'+
 '<section class="glass course-video-section"'+visible('learn')+' data-course-step="learn">'+
 (l.clips.length?courseSegments(k,l):renderIdleDeck(k,l,0))+finishRow(!lessonReady(l,r)||r.completed)+topicReferences(k,l)+(after||'')+'</section>'+
 (l.practice?'<section class="glass"'+visible('write')+' data-course-step="write"><h3>'+number('write')+'. Exam practice</h3><p>'+esc(l.practice.prompt)+'</p><textarea data-course-draft rows="4" placeholder="Write your answer here, or solve on paper and record errors.">'+esc(r.draft||'')+'</textarea>'+(l.practice.solution?'<details><summary>Reveal model answer and compare</summary><p>'+esc(l.practice.solution)+'</p></details>':'')+'<label class="ck"><input type="checkbox" id="course-written" '+(r.written?'checked':'')+'><span>'+(l.practice.solution?'I wrote/solved this independently and checked my answer against the model.':'I wrote/solved this independently and checked it against my notes.')+'</span></label>'+(l.quiz.length?courseLink(c,l.id+'/recall','Continue to recall →','cta'):'')+'</section>':'')+
 (l.quiz.length?'<section class="glass"'+visible('recall')+' data-course-step="recall"><h3>'+number('recall')+'. Closed-book recall</h3><p class="mu">Answer every question without reading. Correct all errors before marking the lesson complete.</p>'+courseQuiz(l,r)+'</section>':'')+
 '<section class="glass"'+visible(last)+' data-course-step="'+last+'"><div class="row"><div><h3>'+(r.completed?'Lesson completed':'Finish the lesson')+'</h3><p class="mu">'+(r.completed?'Revision checkpoints scheduled from '+esc(r.completedDate||'today'):todo?todo[0].toUpperCase()+todo.slice(1)+'.':'Mark it once you have studied it. This records coverage, not mastery.')+'</p></div><button class="cta" data-course-finish '+(!lessonReady(l,r)||r.completed?'disabled':'')+'>'+(r.completed?'Completed':'Mark complete')+'</button></div><div class="row">'+courseLink(c,k.lessons[index-1]?.id||'overview','Previous')+courseLink(c,'chapters','Curriculum')+courseLink(c,k.lessons[index+1]?.id||'assessments',index+1<k.lessons.length?'Next lesson':'Assessments')+'</div></section>';
 return `<div class="lesson-ws-grid" id="lesson-ws-grid"><div class="lesson-ws-main">${main}</div>${currAside}</div>`;
}

/* Practice prompts and recall questions join the bank automatically. */
function courseBankItems(k){
 return [...k.questions,
  ...k.lessons.filter(l=>l.practice?.solution).map(l=>({id:l.id+'-practice',unit:l.unit,kind:'Practice',marks:null,q:l.practice.prompt,a:l.practice.solution})),
  ...k.lessons.flatMap(l=>l.quiz.map(t=>({id:k.id+'-recall-'+t.id,unit:l.unit,kind:'Recall',marks:1,q:t.quiz.q,a:t.quiz.options[t.quiz.correct]+'. '+t.quiz.why})))];
}
const courseBankKind=q=>q.kind==='related'?'Related MAKAUT PYQ · '+q.year+' · '+q.ref:q.kind==='Expected'?'Expected question · original':q.kind==='Numerical'?'Numerical · original':q.kind+' · original';
const BANK_KINDS=['related','Expected','Numerical','Practice','Recall'];
const courseFilters={};
const courseFilter=c=>courseFilters[c]??={type:'all',unit:'all',q:''};
function courseBank(k){
 const f=courseFilter(k.subject),found=new Set(courseBankItems(k).map(q=>q.kind)),kinds=[...BANK_KINDS.filter(x=>found.has(x)),...[...found].filter(x=>!BANK_KINDS.includes(x))];
 if(!kinds.length)return '<section class="glass"><h3>Question bank</h3><p class="mu">No practice questions have been added to this course yet.</p></section>';
 return '<section class="glass"><h3>Question bank</h3>'+(k.bankNote?'<p class="mu">'+esc(k.bankNote)+'</p>':'')+'<div class="course-filter"><label>Classification<select id="course-kind">'+['all',...kinds].map(x=>'<option value="'+esc(x)+'" '+(f.type===x?'selected':'')+'>'+esc(x==='all'?'All questions':x==='related'?'Related MAKAUT PYQs':x)+'</option>').join('')+'</select></label><label>Chapter<select id="course-unit"><option value="all">All chapters</option>'+k.units.map(u=>'<option value="'+u.number+'" '+(f.unit===String(u.number)?'selected':'')+'>'+esc(u.title)+'</option>').join('')+'</select></label><label>Search<input id="course-search" type="search" value="'+esc(f.q)+'" placeholder="'+esc(k.searchHint||'Search questions')+'"></label></div><p id="course-bank-count" class="mu"></p><div id="course-bank-list"></div></section>';
}
function renderCourseBank(k){
 const f=courseFilter(k.subject),solved=courseState(k.subject).bank,q=f.q.toLowerCase();
 const items=courseBankItems(k).filter(t=>(f.type==='all'||t.kind===f.type)&&(f.unit==='all'||t.unit===+f.unit)&&[t.q,t.a,courseBankKind(t)].join(' ').toLowerCase().includes(q));
 $('#course-bank-count').textContent=items.length+' questions · '+items.filter(x=>solved[x.id]).length+' solved';
 $('#course-bank-list').innerHTML=items.map(t=>'<article class="course-question-card"><div class="k">'+esc(courseBankKind(t))+' · Unit '+t.unit+(t.marks?' · '+t.marks+' marks'+(t.kind==='related'&&t.ref.includes('themes')?' per theme':''):' · submarks not specified')+'</div><p>'+esc(t.q)+'</p>'+(safeUrl(t.source)?'<a href="'+esc(safeUrl(t.source))+'" target="_blank" rel="noopener noreferrer">View original paper</a>':'')+(t.a?'<details><summary>Reveal answer guide</summary><p>'+esc(t.a)+'</p></details>':'')+'<label class="ck"><input type="checkbox" data-course-bank="'+esc(t.id)+'" '+(solved[t.id]?'checked':'')+'><span>Solved independently</span></label></article>').join('')||'<p>No questions match.</p>';
 pageCards($('#course-bank-list'),k.subject+'/bank',6,true);
}

function courseTests(k){
 return '<div class="card-set mastery-cards">'+k.tests.map(t=>{const score=testScore(k,t);return '<section class="glass"><div class="k">CHAPTER '+t.unit+' · '+t.total+' MARKS</div><h3>'+esc(t.unitTitle)+'</h3><p class="mu">'+(Number.isFinite(score)?'Last score '+score+'/'+t.total:'Not attempted')+' · Target '+t.pass+'/'+t.total+'</p>'+courseLink(k.subject,t.id,'Open mastery test','cta')+'</section>'}).join('')+'</div>';
}
function courseTest(k,t){
 const r=courseState(k.subject).tests[t.key]||{};
 if(t.kind==='quiz'){
  const qs=t.questions,total=qs.length,ans=r.answers||{};
  if(!r.started){
   const prev=Number.isFinite(r.score)?`<p class="mu">Last score: <strong>${r.score}/${total}</strong> (${Math.round(r.score/total*100)}%)</p>`:'<p class="mu">Not attempted yet.</p>';
   return `<section class="glass"><div class="k">CHAPTER ${t.unit} · ${total} VALIDATED MCQs</div><h3>${esc(t.title)}</h3>${t.note?`<p class="mu">${esc(t.note)}</p>`:''}${prev}<button type="button" class="cta" data-quiz-start>${Number.isFinite(r.score)?'Retake assessment':'Start assessment'}</button></section>`;
  }
  if(r.submitted){
   const correct=qs.filter(q=>ans[q.id]===q.correct).length;
   const unanswered=qs.filter(q=>ans[q.id]===undefined).length;
   const wrong=total-correct-unanswered;
   const pct=total?Math.round(correct/total*100):0;
   const rows=qs.map((q,i)=>{
    const p=ans[q.id],ok=p===q.correct,lbl=p===undefined?'Unanswered':ok?'Correct':'Incorrect';
    const revLink=q.lessonId?courseLink(k.subject,q.lessonId,'Revise lesson'):'';
    return `<article class="mcq-card"><div class="row"><span class="k">Q${i+1} · ${lbl}</span>${revLink}</div><p>${esc(q.q)}</p></article>`;
   }).join('');
   return `<section class="glass"><div class="k">CHAPTER ${t.unit} · RESULTS</div><h3>${esc(t.title)}</h3><div class="quiz-stats"><div class="quiz-stat"><span class="k">Score</span><b>${correct}/${total}</b></div><div class="quiz-stat"><span class="k">Accuracy</span><b>${pct}%</b></div><div class="quiz-stat"><span class="k">Correct</span><b>${correct}</b></div><div class="quiz-stat"><span class="k">Incorrect</span><b>${wrong}</b></div><div class="quiz-stat"><span class="k">Unanswered</span><b>${unanswered}</b></div></div><button type="button" class="cta" data-quiz-start>Retake assessment</button></section><section class="glass">${rows}</section>`;
  }
  const idx=Math.max(0,Math.min(total-1,r.index||0)),q=qs[idx],picked=ans[q.id];
  const nav=qs.map((item,i)=>`<button type="button" data-quiz-jump="${i}" data-answered="${ans[item.id]!==undefined}" ${i===idx?'aria-current="true"':''}>${i+1}</button>`).join('');
  const opts=q.options.map((o,oi)=>`<label class="mcq-opt"><input type="radio" name="qz-${esc(q.id)}" data-quiz-pick="${esc(q.id)}" value="${oi}" ${picked===oi?'checked':''}><span>${esc(o)}</span></label>`).join('');
  return `<section class="glass quiz-shell"><div class="row"><div class="k">QUESTION ${idx+1} OF ${total}</div><span class="mu">${Object.keys(ans).length}/${total} answered</span></div>${bar((idx+1)/total*100,S[k.subject]?.[2]||'#FFAE88')}<h3>${esc(q.q)}</h3><div>${opts}</div><div class="row"><button type="button" data-quiz-jump="${idx-1}" ${idx===0?'disabled':''}>Previous</button><button type="button" data-quiz-jump="${idx+1}" ${idx===total-1?'disabled':''}>Next</button><button type="button" class="cta" data-quiz-submit>Submit assessment</button></div><div class="quiz-nav" aria-label="Question navigator">${nav}</div></section>`;
 }
 const descResult=Number.isFinite(r.score)?`<div class="quiz-stats" aria-label="Assessment result"><div class="quiz-stat"><span class="k">Score</span><b>${r.score}/${t.total}</b></div><div class="quiz-stat"><span class="k">Accuracy</span><b>${t.total?Math.round(r.score/t.total*100):0}%</b></div><div class="quiz-stat"><span class="k">Target</span><b>${t.pass}/${t.total}</b></div><div class="quiz-stat"><span class="k">Status</span><b>${r.score>=t.pass?'Passed':'Revise'}</b></div></div>`:'';
 return '<section class="glass"><h3>Chapter '+t.unit+' mastery test</h3><p class="mu">'+t.total+' marks · closed-book'+(t.minutes?', '+t.minutes+' minutes':'')+'. Write answers before opening the marking guide; score honestly.</p>'+descResult+'<form id="course-test-form">'+t.questions.map((x,i)=>'<article class="course-question-card"><strong>'+esc(x.q)+' ['+x.marks+']</strong><textarea data-course-test-draft="'+i+'" rows="3" placeholder="Your answer or paper reference">'+esc(r.drafts?.[i]||'')+'</textarea><details><summary>Marking guide</summary><p>'+esc(x.a)+'</p></details><label>Marks awarded (0–'+x.marks+')<input type="number" min="0" max="'+x.marks+'" step="1" name="score'+i+'" required value="'+esc(r.marks?.[i]??'')+'"></label></article>').join('')+'<button type="submit" class="cta">Save mastery result</button></form></section>';
}
const noTests='<section class="glass"><h3>No assessments yet</h3><p class="mu">Tests appear here once they have been written and checked for this course.</p></section>';
function courseMocks(k){
 if(!k.mocks.length)return '';
 const mocks=courseState(k.subject).mocks,n=k.mocks.length;
 return '<section class="glass"><h3>'+(NUMBER_WORDS[n]||n)+' full length mock'+(n===1?'':'s')+'</h3><p class="mu">'+esc(k.mocksNote||'Scores are self-marked using answer guides.')+'</p>'+k.mocks.map(m=>'<div class="course-lesson-row"><div><h3>'+esc(m.title)+'</h3><p class="mu">'+(Number.isFinite(mocks[m.id]?.final)?mocks[m.id].final+'/'+(m.groups.some(g=>g.ungraded)?m.groups.filter(g=>!g.ungraded).reduce((s,g)=>s+g.choose*g.marks,0)+' objective':m.total+' · self-marked'):mocks[m.id]?.started?'Attempt in progress':'Not started')+'</p></div>'+courseLink(k.subject,m.id,'Open mock','cta')+'</div>').join('')+'</section>';
}
const shortClock=minutes=>Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0')+':00';
const mockLength=minutes=>minutes%60?minutes+' minutes':minutes/60+(minutes===60?' hour':' hours');
function courseMock(k,m){
 const r=courseState(k.subject).mocks[m.id]||{},submitted=!!r.submitted;
 const hasUngraded=m.groups.some(g=>g.ungraded);
 return '<section class="glass"><div class="row"><div><div class="k">'+(m.provisional?'PROVISIONAL QUESTION-ONLY PAPER':'ORIGINAL PRACTICE PAPER')+' · '+m.total+' MARKS</div><h3>'+esc(m.title)+'</h3><p class="mu">'+mockLength(m.minutes)+' · '+m.groups.map(g=>g.choose+'×'+g.marks).join(' + ')+'. Choose required questions.'+(hasUngraded?' Descriptive groups are ungraded (no model answers).':'')+'</p></div><div id="course-timer" class="big">'+(r.started&&!submitted?'':shortClock(m.minutes))+'</div></div>'+(!r.started?'<button class="cta" data-course-start>Start timed attempt</button>':submitted?'<p class="course-notice">'+(hasUngraded?'Attempt submitted. Objective items are scored separately; descriptive items remain ungraded.':'Attempt submitted. Mark the selected answers independently with the solutions.')+'</p>':'<p class="mu">Timer persists if you leave this page; submit when time is up.</p>')+'</section>'+
 (r.started?'<form id="course-mock-form">'+m.groups.map((g,i)=>'<section class="glass"><h3>'+esc(g.title)+' · choose '+g.choose+' · '+g.marks+' marks each</h3>'+g.questions.map(q=>'<article class="course-question-card"><label class="ck"><input type="checkbox" data-course-mock-choice="'+esc(q.id)+'" data-group="'+i+'" '+(r.selected?.[q.id]?'checked':'')+' '+(submitted?'disabled':'')+'><span>'+esc(q.q)+'</span></label>'+(r.selected?.[q.id]?'<textarea data-course-mock-draft="'+esc(q.id)+'" rows="3" placeholder="Answer or paper reference" '+(submitted?'readonly':'')+'>'+esc(r.drafts?.[q.id]||'')+'</textarea>':'')+(submitted&&r.selected?.[q.id]&&!g.ungraded&&q.a?'<details><summary>Model answer / marking guide</summary><p>'+esc(q.a)+'</p></details><label>Self-awarded marks (0–'+g.marks+')<input type="number" required min="0" max="'+g.marks+'" step="1" name="m'+esc(q.id)+'" value="'+esc(r.marks?.[q.id]??'')+'"></label>':submitted&&r.selected?.[q.id]&&g.ungraded?'<p class="mu">Ungraded descriptive question (no model answer provided).</p>':'')+'</article>').join('')+'</section>').join('')+'<section class="glass"><button type="submit" class="cta">'+(submitted?(hasUngraded?'Save objective score':'Save self-marked score'):(hasUngraded?'Submit attempt':'Submit answers & reveal marking guides'))+'</button> '+(Number.isFinite(r.final)?'<strong>'+r.final+'/'+(hasUngraded?m.groups.filter(g=>!g.ungraded).reduce((s,g)=>s+g.choose*g.marks,0)+' objective':m.total)+'</strong>':'')+(submitted?' <button type="button" data-course-retry>Retake (replaces this attempt)</button>':'')+'</section></form>':'');
}

function courseRevision(k){
 const c=k.subject,p=courseState(c),today=courseDate(),due=[];
 for(const l of k.lessons.filter(l=>lessonDone(k,l))){
  const date=p.lessons[l.id].completedDate||today;
  for(const n of [1,3,7]){
   const day=new Date(date+'T00:00:00Z');
   if(Number.isNaN(day.getTime()))continue;
   day.setUTCDate(day.getUTCDate()+n);
   due.push({id:l.id+'-'+n,l,n,date:day.toISOString().slice(0,10)});
  }
 }
 due.sort((a,b)=>a.date.localeCompare(b.date));
 const weak=k.tests.filter(t=>p.tests[t.key]&&p.tests[t.key].score<t.pass).map(t=>'<p>'+esc(t.unitTitle)+' · '+p.tests[t.key].score+'/'+t.total+' '+courseLink(c,t.id,'Retry')+'</p>').join('')+
  k.lessons.filter(l=>l.quiz.length&&p.lessons[l.id]?.answers&&p.lessons[l.id].score<l.quiz.length).map(l=>'<p>'+esc(l.title)+' '+courseLink(c,l.id+'/recall','Redo recall')+'</p>').join('');
 const sheet=k.revisionSheet;
 const weekOut=new Date(today+'T00:00:00Z');weekOut.setUTCDate(weekOut.getUTCDate()+7);const weekIso=weekOut.toISOString().slice(0,10);
 const revRow=x=>'<div class="course-lesson-row"><div><strong>'+esc(x.l.title)+'</strong><p class="mu">Day '+x.n+' · '+x.date+' · '+(p.revision[x.id]?'Done':x.date<=today?'Due':'Upcoming')+'</p></div>'+courseLink(c,x.l.id,'Review')+'<label class="ck"><input type="checkbox" data-course-revision="'+x.id+'" '+(p.revision[x.id]?'checked':'')+'><span>Recalled</span></label></div>';
 const near=due.filter(x=>x.date<=weekIso),later=due.filter(x=>x.date>weekIso);
 return '<section class="glass"><h3>Active recall schedule</h3><p class="mu">Day 1, 3 and 7 from each lesson completion. Showing due and next 7 days.</p>'+(!due.length?'<p>Complete your first lesson to schedule revision.</p>':(near.length?near.map(revRow).join(''):'<p class="mu">Nothing due in the next 7 days.</p>')+(later.length?'<details class="rev-later-fold"><summary>Show all '+later.length+' later checkpoints</summary>'+later.map(revRow).join('')+'</details>':''))+'</section>'+
 (weak||sheet||k.tests.length?'<section class="glass"><h3>Weak areas</h3>'+weak+(sheet?'<p class="mu">'+esc(sheet.note)+'</p>'+resourceLink(k,sheet):weak?'':'<p class="mu">Failed tests and recall errors are collected here.</p>')+'</section>':'');
}

function courseResources(k){
 const c=k.subject,lib=k.library,topics=k.lessons.some(l=>l.topics.length),long={...COVERAGE,...k.coverageNotes};
 const lessonNames=ids=>ids.map(id=>k.lessons.find(l=>l.id===id)).filter(Boolean).map(l=>courseLink(c,l.id,l.title)).join(' ');
 return (lib?'<section class="glass"><h3>Source library</h3><p class="mu">'+esc(lib.note)+'</p><div class="course-source-links">'+lib.links.map(x=>resourceLink(k,x)).join('')+'</div></section>':'')+
 (k.syllabus?.items?'<section class="glass"><h3>Official syllabus check</h3><p class="mu">'+esc(k.syllabus.note||k.syllabus.source)+'</p>'+k.syllabus.items.map(x=>'<div class="course-question-card"><strong>'+(x.unit?'Unit '+x.unit+' · ':'')+esc(x.title)+'</strong><p class="mu">'+(x.lessons?.length?'Taught in':'Not taught in this course. Study it from your notes or textbook.')+'</p>'+lessonNames(x.lessons||[])+'</div>').join('')+'</section>':'')+
 (topics?'<section class="glass"><h3>'+(k.syllabus?.aligned?'Syllabus coverage matrix':'Topics by chapter')+'</h3>'+k.units.map(u=>'<details class="path-unit"><summary>'+esc(u.title)+'</summary>'+u.lessons.flatMap(l=>l.topics.map(t=>'<div class="course-question-card"><strong>'+esc(t.title)+'</strong>'+(t.objective?'<p>'+esc(t.objective)+'</p>':'')+(t.video||t.notes||t.coverage?'<p class="mu">'+[t.video?'Video '+esc(t.video):'',t.notes?'Notes '+esc(t.notes):'',t.coverage?esc(long[t.coverage]):''].filter(Boolean).join(' · ')+'</p>':'')+courseLink(c,l.id,'Open lesson')+' '+(t.resources?.length?resourceLink(k,{to:t.resources[0].to,page:t.resources[0].page}):'')+'</div>')).join('')+'</details>').join('')+'</section>':'');
}
// A question in the practice bank points at a lesson by number and, where known, at a segment.
const pyqLesson=(k,q)=>k?.lessons.find(l=>l.pyq===q.lesson);
function pyqClipIndex(k,q){
 const id=k?.pyqClips?.[q.id],index=id?pyqLesson(k,q)?.clips.findIndex(x=>x.id===id):-1;
 return index>=0?index:undefined;
}
function courseSession(k,s){
 const c=k.subject,index=all().filter(x=>x.c===c).findIndex(x=>x.id===s.id),planned=k.sessions?.[index],l=k.sessions?k.lessons.find(x=>x.id===planned):courseNext(k);
 if(planned===null)return '';
 return '<div class="path-session"><div class="k">Guided '+c+' course</div><p class="mu">'+esc(l?l.title:'Exam practice and weak-area revision')+'</p>'+courseLink(c,l?.id||(k.mocks.length?'mocks':'revision'),'Open course session')+'</div>';
}

function renderCourse(k,focus='overview'){
 const c=k.subject,{lesson,test,mock}=courseFocus(k,focus);
 const page=lesson?'chapters':mock||test||focus==='mocks'?'assessments':focus;
 const pages={
   overview:()=>courseOverview(k),
   chapters:()=>lesson?courseLesson(k,lesson):courseChapters(k),
   bank:()=>courseBank(k),
   assessments:()=>mock?courseMock(k,mock):test?courseTest(k,test):focus==='mocks'?courseMocks(k)||noTests:(k.tests.length?courseTests(k):'')+courseMocks(k)||noTests,
   revision:()=>courseRevision(k),
   resources:()=>renderSubjectLibrary(c)+courseResources(k),
   notes:()=>subjectNotes.renderSubjectNotes(c),
   progress:()=>courseRecords(k)
 };
 const banner=draftOpen(c)?`<div class="course-draft glass" role="status"><span><b>Draft course.</b> Only you can see it, on this computer. Nothing you do here is saved.</span><button data-a="closeDraft" data-v="${c}">Close draft</button></div>`:'';
 return banner+subjectShell(c,page,pages,page==='overview'?courseLink(c,'chapters','Browse chapters'):courseLink(c,'overview','Course overview'));
}

let courseTimer;
function mountCourse(k,focus='overview'){
 clearInterval(courseTimer);
 const c=k.subject,{lesson:l,mock:m,test}=courseFocus(k,focus),root=document.querySelector('.course-page');
 if(!root)return;
 const patch=(map,id,p)=>{const s=courseState(c);courseSave(c,{[map]:{...s[map],[id]:{...s[map][id],...p}}})};
 const lessonPatch=p=>patch('lessons',l.id,p),mockPatch=p=>patch('mocks',m.id,p),testPatch=p=>patch('tests',test.key,p);
 const mockRecord=()=>courseState(c).mocks[m.id]||{};
 if(focus==='bank'&&$('#course-bank-list')){
  const f=courseFilter(c);
  renderCourseBank(k);
  $('#course-kind').onchange=e=>{f.type=e.target.value;renderCourseBank(k)};
  $('#course-unit').onchange=e=>{f.unit=e.target.value;renderCourseBank(k)};
  $('#course-search').oninput=e=>{f.q=e.target.value;renderCourseBank(k)};
 }
 if(l){
  const written=$('#course-written'),draft=root.querySelector('[data-course-draft]'),quiz=$('#course-quiz');
  if(written)written.onchange=e=>{lessonPatch({written:e.target.checked});render()};
  if(draft)draft.oninput=e=>lessonPatch({draft:e.target.value});
  if(quiz)quiz.onsubmit=e=>{
   e.preventDefault();
   const f=new FormData(e.target),answers=Object.fromEntries(l.quiz.map(t=>[t.id,+f.get('q'+t.id)])),score=l.quiz.filter(t=>answers[t.id]===t.quiz.correct).length;
   lessonPatch({answers,score});render();toast(score+'/'+l.quiz.length+' correct');
  };
  // A missing thumbnail falls back to the plain cover instead of a broken image.
  for(const img of root.querySelectorAll('.course-poster img,.course-preview')){
   const missing=()=>{img.closest('.course-poster')?.classList.remove('course-poster');img.remove()};
   img.addEventListener('error',missing,{once:true});
   if(img.complete&&!img.naturalWidth&&img.getClientRects().length)missing();
  }
  // Confirm access and prepare the video while the pointer is on its way to Play, so it starts sooner.
  const warm=e=>{const b=e.target.closest?.('[data-course-clip]');if(b)warmMedia(k,l.clips[b.dataset.courseClip])};
  root.onpointerover=warm;root.onfocusin=warm;
 }
 if(test&&$('#course-test-form'))$('#course-test-form').onsubmit=e=>{
  e.preventDefault();
  const f=new FormData(e.target),marks=test.questions.map((_,i)=>+f.get('score'+i)),score=marks.reduce((a,b)=>a+b,0);
  testPatch({marks,score,date:courseDate()});render();toast('Mastery result saved');
 };
 if(m){
  const r=mockRecord();
  if(r.started&&!r.submitted){
   const tick=()=>{const remaining=Math.max(0,Math.ceil((r.started+m.minutes*60000-Date.now())/1000));if($('#course-timer'))$('#course-timer').textContent=clockTime(remaining);if(!remaining)clearInterval(courseTimer)};
   tick();courseTimer=setInterval(tick,1000);
  }
  const form=$('#course-mock-form');
  if(form)form.onsubmit=e=>{
   e.preventDefault();
   const r=mockRecord(),chosen=g=>g.questions.filter(q=>r.selected?.[q.id]);
   if(!r.submitted){
    if(m.groups.some(g=>chosen(g).length!==g.choose)){toast('Choose exactly the required number in each group.');return}
    mockPatch({submitted:true,submittedAt:Date.now()});
   }else{
    const f=new FormData(form),scoredGroups=m.groups.filter(g=>!g.ungraded);
    const marks=Object.fromEntries(scoredGroups.flatMap(chosen).map(q=>[q.id,+(f.get('m'+q.id)||0)]));
    mockPatch({marks,final:Object.values(marks).reduce((a,b)=>a+b,0)});
   }
   render();toast(r.submitted?'Mock score saved':'Answers submitted');
  };
 }
 const attempt=extra=>{mockPatch({started:Date.now(),selected:{},drafts:{},submitted:false,final:null,...extra});render()};
 const selectLessonTab=(tab,focusTab=false)=>{
  root.querySelectorAll('[data-ltab]').forEach(x=>{
   const active=x.dataset.ltab===tab;
   x.setAttribute('aria-selected',String(active));
   x.setAttribute('tabindex',active?'0':'-1');
   if(active&&focusTab)x.focus();
  });
  root.querySelectorAll('[data-ltab-panel]').forEach(p=>{p.hidden=p.dataset.ltabPanel!==tab});
 };
 const tablist=root.querySelector('.lesson-tabs');
 if(tablist){
  tablist.onkeydown=e=>{
   const tabs=[...tablist.querySelectorAll('[data-ltab]')];
   const cur=tabs.indexOf(e.target.closest('[data-ltab]'));
   if(cur<0)return;
   let next=-1;
   if(e.key==='ArrowRight')next=(cur+1)%tabs.length;
   else if(e.key==='ArrowLeft')next=(cur-1+tabs.length)%tabs.length;
   else if(e.key==='Home')next=0;
   else if(e.key==='End')next=tabs.length-1;
   if(next>=0){e.preventDefault();selectLessonTab(tabs[next].dataset.ltab,true);}
  };
 }
 root.onclick=e=>{
  const b=e.target.closest('button');
  if(!b)return;
  if(b.hasAttribute('data-ltab')){
   selectLessonTab(b.dataset.ltab,false);
   return;
  }
  if(b.hasAttribute('data-quiz-start')&&test){
   testPatch({started:true,submitted:false,index:0,answers:{},score:null});render();return;
  }
  if(b.hasAttribute('data-quiz-jump')&&test){
   testPatch({index:Number(b.dataset.quizJump)});render();return;
  }
  if(b.hasAttribute('data-quiz-submit')&&test){
   const r=courseState(c).tests[test.key]||{},ans=r.answers||{};
   const score=test.questions.filter(q=>ans[q.id]===q.correct).length;
   const doSubmit=()=>{testPatch({submitted:true,score,date:courseDate()});render();toast('Assessment submitted: '+score+'/'+test.questions.length)};
   const un=test.questions.filter(q=>ans[q.id]===undefined).length;
   if(un>0)ask(`<h3>Submit assessment?</h3><p class="mu">${un} question(s) are unanswered. Submit anyway?</p>`,'Submit',doSubmit);
   else doSubmit();
   return;
  }
  if(b.hasAttribute('data-course-clip')){
   const index=Number(b.dataset.courseClip);
   playCourseClip(k,l,index,b.dataset.restart==='true');
   highlightSegment(k,l,index);
   if($('#course-player').getBoundingClientRect().top<0)$('#course-player').scrollIntoView({block:'center'});
   return;
  }
  if(b.hasAttribute('data-course-finish')){
   const r=courseState(c).lessons[l.id];
   if(lessonReady(l,r)&&!r?.completed){
    lessonPatch({completed:true,completedDate:courseDate()});
    render();
    const unit=k.units[l.unit-1];
    if(unit.lessons.every(x=>lessonDone(k,x)))showCheckpoint('Chapter '+l.unit+' complete',unit.title,unit.lessons.length+' lessons completed · Revision scheduled');
    else toast('Lesson complete · revision scheduled');
   }
  }
  if(b.hasAttribute('data-course-start'))attempt();
  if(b.hasAttribute('data-course-retry'))ask('<h3>Retake this mock?</h3><p>This replaces the current attempt and its score.</p>','Retake',()=>attempt({marks:{}}));
 };
 root.onchange=e=>{
  const t=e.target,d=t.dataset;
  if(d.lpMcq&&l){
   const cur=courseState(c).lessons[l.id]?.mcqAnswers||{};
   const next={...cur,[d.lpMcq]:Number(t.value)};
   lessonPatch({mcqAnswers:next});
   const panel=root.querySelector('[data-ltab-panel="practice"]');
   if(panel)panel.innerHTML=renderLessonPractice(lessonMcqs(k,l),next);
   return;
  }
  if(d.quizPick&&test){
   const cur=courseState(c).tests[test.key]?.answers||{};
   testPatch({answers:{...cur,[d.quizPick]:Number(t.value)}});
   render();return;
  }
  if(d.courseBank){
   courseSave(c,{bank:{...courseState(c).bank,[d.courseBank]:t.checked}});
   const list=$('#course-bank-list');
   $('#course-bank-count').textContent=list.querySelectorAll('.course-question-card').length+' questions · '+list.querySelectorAll('[data-course-bank]:checked').length+' solved';
  }
  if(d.courseRevision){courseSave(c,{revision:{...courseState(c).revision,[d.courseRevision]:t.checked}});render()}
  if(d.courseMockChoice){
   const g=m.groups[+d.group],selected={...mockRecord().selected,[d.courseMockChoice]:t.checked};
   if(g.questions.filter(q=>selected[q.id]).length>g.choose){t.checked=false;toast('Maximum '+g.choose+' questions in this group');return}
   mockPatch({selected});render();
  }
 };
 root.oninput=e=>{
  const d=e.target.dataset;
  if(d.courseMockDraft)mockPatch({drafts:{...mockRecord().drafts,[d.courseMockDraft]:e.target.value}});
  if(d.courseTestDraft!==undefined)testPatch({drafts:{...courseState(c).tests[test.key]?.drafts,[d.courseTestDraft]:e.target.value}});
 };
}

// Moving between Learn, Practise and Recall switches sections in place, so a playing video keeps going.
function courseLessonStep(address){
 const [page,c,id,step='learn']=String(address||'').split('/'),k=page==='subjects'&&courseView(c),lesson=k&&k.lessons.find(l=>l.id===id);
 return lesson&&lessonSteps(lesson).some(([key])=>key===step)?{id:c+'/'+id,step}:null;
}
function showLessonStep(step){
 const root=document.querySelector('.course-page');
 if(!root)return;
 root.querySelectorAll('[data-course-step]:not(button)').forEach(el=>{el.hidden=el.dataset.courseStep!==step});
 root.querySelectorAll('button[data-course-step]').forEach(b=>{
  if(b.dataset.courseStep===step)b.setAttribute('aria-current','step');
  else b.removeAttribute('aria-current');
 });
}
