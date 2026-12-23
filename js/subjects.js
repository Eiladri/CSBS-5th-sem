/* Universal subject UI. No subject-specific layout branches. */
const LAB_FOR={DB:'SQL',CN:'CL',SE:'SL'};
const safeUrl=x=>{try{const u=new URL(x);return ['http:','https:'].includes(u.protocol)?u.href:''}catch{return ''}};
const mapObj=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const subjectData=c=>{const seed=SUBJECTS[c],local=mapObj(st.subjects[c]); const merged={...seed,...local};return {...merged,primary:merged.primary||{title:RES[c][0],url:RES[c][1]},lecture:{...seed.lecture,...mapObj(local.lecture)},mastery:mapObj(local.mastery),revision:mapObj(local.revision),solved:mapObj(local.solved),practice:mapObj(local.practice),notes:local.notes||'',pathProgress:{...mapObj(seed.pathProgress),...mapObj(local.pathProgress)}};};
const updateSubject=(c,patch)=>{
 if(!THEORY.includes(c))return;
 markStudyDay();
 st.subjects[c]={...mapObj(st.subjects[c]),...patch};
 if(!CourseRegistry.hasPublishedCourse(c)&&Object.hasOwn(patch,'resume')){
  st.learning[c]={path:'subjects/'+c,updated:Date.now()};
  st.learning.last=c;
  lastTask=null;
  lastResource=null;
 }
 save();
};
const timeLabel=n=>Number.isFinite(n)?[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map((v,i)=>i?String(v).padStart(2,'0'):v).join(':').replace(/^0:/,''):'Not set';
const resumeUrl=(url,seconds)=>{try{const u=new URL(url);if(Number.isFinite(seconds)&&/^(www\.)?(youtube\.com|youtu\.be)$/.test(u.hostname))u.searchParams.set('t',Math.floor(seconds)+'s');return safeUrl(u.href)}catch{return ''}};
const plannedTopics=c=>all().filter(s=>s.c===c);
const chapterList=c=>{const d=subjectData(c);return d.chapters.length?d.chapters:plannedTopics(c).map(s=>({id:s.id,title:s.topic,topics:'Study topic · not a confirmed lecture chapter',seconds:null}));};
const measured=(ids,values)=>{const known=ids.filter(i=>Object.prototype.hasOwnProperty.call(values,i)).length,done=ids.filter(i=>values[i]===true).length;return {p:known&&ids.length?Math.round(done/ids.length*100):null,done,total:ids.length,label:known?`${done}/${ids.length}`:'Unconfirmed'};};
function lectureStat(c){const course=CourseRegistry.getCourse(c);if(course&&CourseRegistry.hasPublishedCourse(c))return CourseProgress.getCourseProgress(course);const d=subjectData(c),list=chapterList(c);const m=measured(list.map(x=>x.id),d.lecture);return {...m,label:m.p===null?'Unconfirmed':`${m.p}% · ${m.label}`};}
const subjectMetrics=c=>{const d=subjectData(c),chapters=chapterList(c),topics=plannedTopics(c),verified=d.questions.filter(q=>q.type==='pyq'&&safeUrl(q.source));return [['Lecture coverage',lectureStat(c),d.chapters.length?'Video chapters':'Topic checklist'],['Mastery',measured(topics.map(x=>x.id),d.mastery),'Topics independently demonstrated'],['PYQ readiness',pyqMetric(c,verified,d.solved),'Sourced questions only'],['Revision readiness',measured(chapters.flatMap(ch=>[1,3,7].map(n=>`${ch.id}-${n}`)),d.revision),'1 / 3 / 7-day checkpoints']];};
const metricCard=([title,m,note],c)=>`<div class="glass subject-metric"><div class="k">${esc(title)}</div><div class="big">${m.p===null?'—':m.p+'%'}</div><div class="mu">${esc(m.label)} · ${esc(note)}</div>${m.p===null?'':bar(m.p,S[c][2])}</div>`;
const subcheck=(c,field,id,label,checked)=>`<label class="ck subject-check"><input type="checkbox" data-subject-field="${field}" data-subject="${c}" data-item="${esc(id)}" ${checked?'checked':''}><span>${esc(label)}</span></label>`;
function updateSubjectField(t){
 const {subject:c,subjectField:f,item:id}=t.dataset;
 if(!THEORY.includes(c)||!['lecture','mastery','revision','solved','practice','pathProgress'].includes(f))return;
 const d=subjectData(c);
 const patch={[f]:{...d[f],[id]:t.checked}};
 // The revision queue counts 1, 3 and 7 days from this date.
 if(f==='lecture'){
  patch.completed={...mapObj(d.completed)};
  if(t.checked)patch.completed[id]=CourseProgress.courseDate();else delete patch.completed[id];
 }
 updateSubject(c,patch);
 render();
 Array.from(document.querySelectorAll('[data-subject-field]')).find(e=>e.dataset.subject===c&&e.dataset.subjectField===f&&e.dataset.item===id)?.focus({preventScroll:true});
 if(t.checked&&(f==='lecture'||f==='pathProgress')){
  const after=subjectData(c);
  const completed=pathUnits(c,d).find(unit=>unit.tasks.some(task=>!pathDone(d,task))&&unit.tasks.every(task=>pathDone(after,task)));
  if(completed)showCheckpoint('Learning unit complete',completed.title,S[c][0]);
 }
}
function showCheckpoint(heading,title,note,parent=document.body){
 document.querySelector('.study-checkpoint')?.remove();
 const banner=document.createElement('div');
 banner.className='study-checkpoint '+(parent===document.body?'milestone':'now-playing');
 banner.setAttribute('role','status');
 const mark=parent===document.body?'M10 20l7 7 14-15':'M16 12l12 8-12 8z';
 banner.innerHTML=`<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="${mark}"/></svg>
  <div><div class="k">${esc(heading)}</div><strong>${esc(title)}</strong>${note?`<small>${esc(note)}</small>`:''}</div>`;
 parent.append(banner);
 setTimeout(()=>banner.remove(),parent===document.body?4200:3200);
}
const section=(title,desc,body)=>`<section class="glass subject-section"><h3>${esc(title)}</h3><p class="mu">${esc(desc)}</p>${body}</section>`;
function renderSubjects(c,focus){
 const useUniversal=c&&CourseRegistry.hasPublishedCourse(c);
 const inDraftView=c&&account.isOwner&&CourseRegistry.getCourse(c)?.status==='draft'&&(focus==='preview'||CourseNavigation.resolveFocus(CourseRegistry.getCourse(c),focus).lesson);
 if(useUniversal)return CourseEngine.renderCourse(c,focus);
 if(inDraftView)return CourseEngine.renderCourse(c,focus==='preview'?'overview':focus);
 if(!S[c])return head('Subjects','Seven theory subjects. One consistent preparation system.')+`<div class="g g3 subject-catalog">${THEORY.map(id=>{const m=lectureStat(id),d=subjectData(id),pub=CourseRegistry.hasPublishedCourse(id),course=CourseRegistry.getCourse(id),stats=pub?CourseRegistry.getCourseStats(course):null;return `<button class="glass hv subject-tile" data-go="subjects/${id}"><div>${tag(id)} <span class="mu">${S[id][1]} credits</span></div><h3>${S[id][0]}</h3><div class="big">${m.p===null?'—':m.p+'%'}</div><p class="mu">${pub&&stats?.topics?"Syllabus progress":"Lecture coverage"} · ${m.label}</p>${m.p===null?'':bar(m.p,S[id][2])}${pub?`<p class="path-overview">Guided course · ${m.done}/${m.total} lessons</p>`:d.learningPath?.length?`<p class="path-overview">Learning path · ${pathStat(d,pathUnits(id,d)).done}/${pathStat(d,pathUnits(id,d)).total} tasks</p>`:account.isOwner&&course?.status==='draft'?`<p class="path-overview">Draft course ready for owner preview</p>`:''}</button>`}).join('')}</div><br><button data-go="labs">Open practical preparation →</button>`;
 if(!THEORY.includes(c)){
  return head(S[c][0],'Lab topics and exercises')+link(c)+`<div class="card-set lab-topics">${plannedTopics(c).map(s=>`<article class="glass"><h3>${esc(s.topic)}</h3><p class="mu">${esc(s.practice)}</p></article>`).join('')}</div><button data-go="labs">Practical checklist</button>`;
 }
 const d=subjectData(c),ch=chapterList(c),topics=plannedTopics(c),m=lectureStat(c),lab=LAB_FOR[c],next=ch.find(x=>!d.lecture[x.id]),url=resumeUrl(d.primary.url,d.resume??next?.seconds);
 const resource=r=>`<div class="row subject-resource"><span>${esc(r.title)}</span>${safeUrl(r.url)?ext(safeUrl(r.url),'Open ↗','btn'):'<span class="mu">Link missing</span>'}</div>`;
 const qrows=d.questions.map(q=>`<div class="subject-item"><div class="k">${q.type==='pyq'&&safeUrl(q.source)?'Verified PYQ · '+esc(q.year||'year not recorded'):'Practice · not a verified PYQ'}</div><p>${esc(q.text)}</p>${safeUrl(q.source)?ext(safeUrl(q.source),'Source ↗'):''}${subcheck(c,'solved',q.id,'Solved independently',d.solved[q.id])}</div>`).join('');
 const page=pathUnits(c,d).some(u=>u.id===focus)?'chapters':focus;
 const metrics=()=>`<div class="g g4">${subjectMetrics(c).map(x=>metricCard(x,c)).join('')}</div>`;
 const nextTask=pathNext(c,d);
 const pages={
   overview:()=>subjectNext(c,nextTask?.u.id||'revision',nextTask?.t.title||'Review your chapters',
     nextTask?.u.title||'Complete your revision checkpoints.')+metrics()+(account.isOwner?grid(nextActions(),resume()):resume()),
   chapters:()=>renderLearningPath(c,d,focus)+tracker(),
   bank:()=>topicChecklist('practice')+questions(),
   assessments:()=>topicChecklist('mastery'),
   revision:()=>revision(),
   resources:()=>renderSubjectLibrary(c)+resources(),
   progress:()=>metrics()+(account.isOwner?grid(activity(),practicals())+transfer():practicals())
 };
 const draftBtn=account.isOwner&&CourseRegistry.getCourse(c)?.status==='draft'?` <button class="cta" data-go="subjects/${c}/preview">Preview draft course</button>`:'';
 return subjectShell(c,page,pages,(account.isOwner?`<button data-a="subjectEdit" data-v="${c}">Update study progress</button>`:'')+draftBtn);
 function resume(){return section('Continue studying','Primary resource and resume point.',`<div class="subject-item"><h3>${esc(d.primary.title)}</h3><p class="mu">${d.resume===null?'Resume point unconfirmed':`Resume · ${timeLabel(d.resume)}`} ${next?' · Next: '+esc(next.title):''}</p>${url?ext(url,'Continue ↗','btn'):''}</div>`);}
 function resources(){return section('Learning resources','Primary and supplementary sources.',[d.primary,...d.supplementary].map(resource).join(''));}
 function tracker(){return section('Syllabus & chapter tracker',d.chapters.length?'Resource chapters; not a claim of complete MAKAUT syllabus alignment.':'Study topics grouped by exercise.',ch.map((x,i)=>`<div class="subject-item"><div class="row"><strong>${i+1}. ${esc(x.title)}</strong>${Number.isFinite(x.seconds)?`<span class="mu">${timeLabel(x.seconds)}</span>`:''}</div><p class="mu">${esc(x.topics)}</p>${subcheck(c,'lecture',x.id,'Lecture covered',d.lecture[x.id])}${Number.isFinite(x.seconds)&&resumeUrl(d.primary.url,x.seconds)?ext(resumeUrl(d.primary.url,x.seconds),'Open chapter ↗'):''}${libraryChapterLink(c,x.id)}</div>`).join(''));}
 function topicChecklist(field){
   const mastery=field==='mastery';
   return section(mastery?'Mastery check':'Practice exercises',
     mastery?'Check each topic after you can explain it or solve it independently.':'Complete each exercise before checking it off.',
     topics.map(s=>`<div class="subject-item"><strong>${esc(s.topic)}</strong><p class="mu">${esc(s.practice)}</p>
      ${subcheck(c,field,s.id,mastery?'Can explain or solve independently':'Practice completed',d[field][s.id])}</div>`).join(''));
 }
 function questions(){return section('Previous-year questions','Only sourced, explicitly verified MAKAUT questions count toward PYQ readiness.',`${qrows||`<p class="mu">${pyqRows(c).length?'Previous-year questions for this subject are in the practice bank.':'No verified questions added to this subject yet.'}</p>`}${account.isOwner?`<button data-a="subjectQuestion" data-v="${c}">Add question</button>`:''}<button data-go="bank">Practice bank</button>`);}
 function revision(){return section('Revision tracker','Check after completing each active-recall checkpoint. Days are relative to your study date; not auto-completed.',ch.map(x=>`<div class="subject-item"><strong>${esc(x.title)}</strong><div class="revision-row">${[1,3,7].map(n=>subcheck(c,'revision',`${x.id}-${n}`,`Day ${n}`,d.revision[`${x.id}-${n}`])).join('')}</div></div>`).join(''));}
 function practicals(){return section('Practical preparation',lab?'Shared lab checklist; changes are reflected in Practicals.':'No separate laboratory component for this subject.',lab?LABS[lab].split('|').map((x,n)=>`<label class="ck"><input type="checkbox" data-k="lab" data-id="${lab+n}" ${st.lab[lab+n]?'checked':''}><span>${esc(x)}</span></label>`).join('')+'<button data-go="labs">All practicals</button>':'<p class="mu">Not applicable.</p>');}
 function activity(){return section('Study activity','Confirmed reports, notes and blockers.',`<div class="subject-activity">${d.activity.slice().reverse().map(a=>`<div class="subject-item"><div class="k">${esc(a.date)}</div><p>${esc(a.note)}</p></div>`).join('')||'<p class="mu">No activity reported.</p>'}</div><p>${esc(d.notes)}</p><button data-a="subjectLog" data-v="${c}">Log study session</button>`);}
 function nextActions(){return section('Next actions','Prioritized next steps. Update as you progress.',`<p>${esc(d.next||'No next action confirmed. Choose a topic in Chapters.')}</p><button data-a="subjectEdit" data-v="${c}">Edit next action</button>`);}
 function transfer(){return section('Subject data','Export a subject or apply a JSON progress update without changing other subjects.',`<button data-a="subjectExport" data-v="${c}">Export subject JSON</button> <button data-a="subjectPatch" data-v="${c}">Apply subject update</button>`);}
}
function editSubject(c){const d=subjectData(c);ask(`<h3>Update ${esc(S[c][0])}</h3><label>Primary resource title<input id="srtitle" value="${esc(d.primary.title)}"></label><label>Resource URL<input id="srurl" type="url" value="${esc(d.primary.url)}"></label><label>Resume position (seconds; blank = unconfirmed)<input id="srtime" type="number" min="0" step="1" value="${d.resume??''}"></label><label>Next action<textarea id="srnext">${esc(d.next)}</textarea></label><label>Notes / blockers<textarea id="srnotes">${esc(d.notes)}</textarea></label>`, 'Save update',()=>{const title=$('#srtitle').value.trim(),url=safeUrl($('#srurl').value),raw=$('#srtime').value,n=raw===''?null:Number(raw);if(!title||!url||(n!==null&&(!Number.isInteger(n)||n<0))){toast('Enter a title, HTTP(S) URL and valid resume seconds.');return false;}if(url!==safeUrl(d.primary.url)&&d.chapters.length){toast('Changing chapter-based resources requires a subject JSON update with matching chapters.');return false;}updateSubject(c,{primary:{title,url},resume:n,next:$('#srnext').value,notes:$('#srnotes').value});render();toast('Subject updated');});}
function logSubject(c){const d=subjectData(c);ask(`<h3>Log study session</h3><label>Date<input type="date" id="sldate" value="${new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date())}"></label><label>What did you cover? Notes or blockers<textarea id="slnote"></textarea></label>`,'Save log',()=>{const date=$('#sldate').value,note=$('#slnote').value.trim();if(!date||!note){toast('Enter date and activity.');return false;}updateSubject(c,{activity:[...d.activity,{date,note}]});render();toast('Study session logged');});}
function addQuestion(c){const d=subjectData(c);ask(`<h3>Add a question</h3><label>Question<textarea id="qtext"></textarea></label><label>Type<select id="qtype"><option value="practice">Practice</option><option value="pyq">MAKAUT PYQ (source verified by you)</option></select></label><label>Year<input id="qyear"></label><label>Source URL<input id="qsource" type="url"></label>`,'Add question',()=>{const text=$('#qtext').value.trim(),type=$('#qtype').value,source=safeUrl($('#qsource').value),year=$('#qyear').value.trim();if(!text||(type==='pyq'&&(!source||!year))){toast('A verified PYQ needs a source and year.');return false;}updateSubject(c,{questions:[...d.questions,{id:'q-'+Date.now(),text,type,year,source}]});render();toast('Question saved');});}
const exportSubject=c=>download(`mission9-${c.toLowerCase()}.json`,JSON.stringify({subject:c,patch:subjectData(c)},null,2));
function validatePatch(p){const str=x=>typeof x==='string', arr=(x,f)=>Array.isArray(x)&&x.every(f),res=r=>r&&str(r.title)&&!!safeUrl(r.url),bools=x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.values(x).every(v=>typeof v==='boolean'),sec=x=>x===null||Number.isInteger(x)&&x>=0, validators={primary:res,supplementary:x=>arr(x,res),chapters:x=>arr(x,q=>q&&str(q.id)&&str(q.title)&&str(q.topics)&&sec(q.seconds))&&new Set(x.map(q=>q.id)).size===x.length,lecture:bools,mastery:bools,revision:bools,solved:bools,practice:bools,pathProgress:bools,completed:x=>x&&typeof x==='object'&&!Array.isArray(x)&&Object.values(x).every(v=>/^\d{4}-\d{2}-\d{2}$/.test(v)&&Number.isFinite(Date.parse(v))),learningPath:validateLearningPath,resume:sec,next:str,notes:str,activity:x=>arr(x,a=>a&&str(a.date)&&str(a.note)),questions:x=>arr(x,q=>q&&str(q.id)&&str(q.text)&&['practice','pyq'].includes(q.type)&&(q.type!=='pyq'||!!safeUrl(q.source)&&str(q.year)&&q.year.trim()))&&new Set(x.map(q=>q.id)).size===x.length};return p&&typeof p==='object'&&!Array.isArray(p)&&Object.entries(p).every(([k,v])=>Object.hasOwn(validators,k)&&validators[k](v));}
function importSubject(c){ask(`<h3>Apply progress update · ${esc(c)}</h3><p class="mu">Paste a JSON object with subject and patch fields. Only this subject is changed. Existing map entries are merged; supplied arrays replace their existing lists.</p><textarea id="spatch" rows="10" placeholder='{"subject":"${c}","patch":{"next":"Your next action"}}'></textarea>`,'Apply update',()=>{try{const j=JSON.parse($('#spatch').value),p=j.patch;if(j.subject!==c||!validatePatch(p))throw Error();const d=subjectData(c);for(const f of ['lecture','mastery','revision','solved','practice','pathProgress','completed'])if(p[f])p[f]={...d[f],...p[f]};if(p.primary&&safeUrl(p.primary.url)!==safeUrl(d.primary.url)&&d.chapters.length&&!Object.hasOwn(p,'chapters'))throw Error();updateSubject(c,p);render();toast('Subject update applied');}catch{toast('Invalid update or mismatched subject. No changes saved.');return false;}});}

const subjectPages=[
 ['overview','Overview'],['chapters','Chapters'],['bank','Practice'],
 ['assessments','Assessments'],['revision','Revision'],['resources','Resources'],['progress','Progress']
];
function grid(...items){return `<div class="g g2 subject-grid">${items.join('')}</div>`;}
function subjectNext(c,target,title,detail){
 const bookmark=subjectBookmark(c);
 const saved=bookmark&&studyDescription(bookmark);
 if(saved)({title,detail}=saved);
 const action=saved?`data-a="continueStudy" data-v="${c}"`:`data-go="subjects/${c}/${esc(target)}"`;
 return `<section class="glass subject-next"><div><div class="k">${saved?'Where you left off':'Up next'}</div>
 <h3>${esc(title)}</h3><p class="mu">${esc(detail)}</p></div>
 <button class="cta" ${action}>Continue learning ${saved?.direct?'↗':'→'}</button></section>`;
}
function subjectShell(c,page,pages,action='',options={}){
 const hideTabs=new Set(options.hideTabs||[]);
 const visiblePages=subjectPages.filter(([id])=>!hideTabs.has(id));
 const active=visiblePages.some(([id])=>id===page)?page:'overview';
 const tabs=visiblePages.map(([id,label])=>`<button data-go="subjects/${c}/${id}" ${active===id?'aria-current="page"':''}>${label}</button>`).join('');
 const meta=options.course||CourseRegistry.getCourseMeta(c);
 const codeLabel=meta?.paperCode||c;
 const targetLabel=meta?.targetLabel||(meta?.status==='draft'?'Draft preview':'');
 const isCourse=Boolean(options.course);
 return `<div class="subject-shell ${isCourse?'course-shell cn-course':''}" ${isCourse?`data-course-id="${esc(c)}"`:''}>
 <div class="subject-heading"><div><div class="k">MAKAUT · Semester 05 · ${esc(codeLabel)}</div>
 <h2>${esc(S[c][0])}</h2><div class="mu">${S[c][1]} credits${targetLabel?' · '+esc(targetLabel):''}</div></div>${action}</div>
 ${subjectExam(c)}
 <div class="subject-tabs" role="navigation" aria-label="Subject sections">${tabs}</div>
 <div class="subject-content ${isCourse?'course-content cn-content':''}">${pyqStrip(c,active)}${pages[active]()}</div></div>`;
}
