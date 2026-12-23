/* Course engine: course lookup, saved state and progress. Nothing here is specific to a subject.
   Course files call defineCourse(). The rest of the site asks courseOf(subject), which only ever
   returns a published course, or courseView(subject), which also returns a draft the owner opened. */
const loadedCourses=new Map();
const courseEntry=c=>COURSE_REGISTRY.find(x=>x.subject===c);

// Adds what is derived from the data (order, numbers, totals) so authors never type a count.
function buildCourse(def){
 const k={...def,media:def.media||{},resources:def.resources||{},questions:def.questions||[],mocks:def.mocks||[]};
 k.units=def.units.map((u,i)=>{
  const number=i+1;
  const lessons=(u.lessons||[]).map(l=>{
   const clips=l.clips||[],seconds=clips.reduce((s,x)=>s+x.end-x.start,0);
   return {...l,unit:number,clips,topics:l.topics||[],resources:l.resources||[],
    quiz:(l.topics||[]).filter(t=>t.quiz),minutes:l.minutes??(seconds?Math.ceil(seconds/60):null)};
  });
  const test=u.test&&{...u.test,key:u.test.key??u.test.id,unit:number,unitTitle:u.title,total:u.test.questions.reduce((s,q)=>s+q.marks,0)};
  return {...u,number,lessons,test,resources:u.resources||[]};
 });
 k.lessons=k.units.flatMap(u=>u.lessons);
 k.lessons.forEach((l,i)=>{l.pyq??=i+1});
 k.tests=k.units.map(u=>u.test).filter(Boolean);
 k.mocks=k.mocks.map(m=>({...m,total:m.groups.reduce((s,g)=>s+g.choose*g.marks,0)}));
 return k;
}
// A broken course file must not take the site down: the subject keeps its ordinary pages.
function defineCourse(def){
 try{
  const k=buildCourse(def);
  if(def.schema!==1||!k.lessons.length||!courseEntry(k.subject))throw Error('Unsupported schema, no lessons, or not in the registry');
  loadedCourses.set(k.subject,k);
 }catch(e){console.error('Course '+def?.subject+' was not loaded: '+e.message)}
}
const courseOf=c=>courseEntry(c)?.status==='published'?loadedCourses.get(c)||null:null;
const publishedCourses=()=>COURSE_REGISTRY.map(x=>courseOf(x.subject)).filter(Boolean);

/* Draft preview. Files in drafts/ are not deployed, so on deployed previews the owner can still
   preview a draft configured in Creator Console or from verified subject chapters.
   Progress made in a draft lives in memory and is thrown away. */
const draftStates=new Map();
const onLocalhost=()=>['localhost','127.0.0.1'].includes(location.hostname);
const draftOpen=c=>draftStates.has(c)&&account.isOwner&&!account.previewing;
const courseView=c=>draftOpen(c)?loadedCourses.get(c):courseOf(c);
function buildSubjectCourse(c,stub=false){
 const d=subjectData(c),meta=S[c]||[c,0,'#94c0e8'],entry=courseEntry(c);
 const chapters=d.chapters||[];
 const primaryUrl=d.primary?.url||RES[c]?.[1]||'';
 const ytId=primaryUrl.match(/(?:v=|youtu\.be\/)([\w-]{11})/)?.[1]||'';
 const sources=ytId?[{id:c.toLowerCase()+'-primary',kind:'youtube',ref:ytId,title:d.primary?.title||RES[c]?.[0]||meta[0]}]:[];
 const media=ytId?{[c.toLowerCase()+'-lecture']:{title:d.primary?.title||meta[0],source:sources[0].id,provider:'youtube'}}:{};
 const units=chapters.length?[{
  id:c.toLowerCase()+'-u1',title:meta[0]+' · Verified lecture chapters',
  lessons:chapters.map((ch,i)=>({
   id:c.toLowerCase()+'-l'+String(i+1).padStart(2,'0'),
   title:ch.title,pyq:i+1,
   topics:ch.topics?ch.topics.split(/;\s*/).filter(Boolean).map((t,j)=>({id:`${c.toLowerCase()}-l${i+1}-t${j+1}`,title:t})):[],
   clips:ytId&&Number.isFinite(ch.seconds)?[{id:`${c.toLowerCase()}-l${i+1}-0`,start:ch.seconds,end:chapters[i+1]?.seconds??(ch.seconds+1800)}]:[],
   notice:ytId?undefined:'Lecture chapters listed for reference.'
  }))
 }]:[];
 return buildCourse({
  schema:1,id:c.toLowerCase(),subject:c,version:'0.1.0',title:meta[0],
  source:d.primary?.title||RES[c]?.[0]||'Course configuration',
  sources,media,video:ytId?c.toLowerCase()+'-lecture':undefined,
  units,isStub:stub,status:entry?.status||'coming-soon'
 });
}
function courseShellFor(c){
 const active=courseView(c);
 if(active)return active;
 if(!THEORY.includes(c))return null;
 return buildSubjectCourse(c,true);
}
async function openDraft(c){
 const entry=courseEntry(c);
 if(!account.isOwner||account.previewing||entry?.status!=='draft')return;
 if(!loadedCourses.has(c)&&onLocalhost())await new Promise(done=>{
  const script=document.createElement('script');
  script.src=entry.file;script.onload=script.onerror=done;
  document.head.append(script);
 });
 if(!loadedCourses.has(c)&&subjectData(c).chapters?.length){
  loadedCourses.set(c,buildSubjectCourse(c,false));
 }
 if(!loadedCourses.has(c))return toast('The draft could not be loaded. Configure it in Creator console or check '+entry.file+'.');
 draftStates.set(c,{});
 go('subjects/'+c);
}
function closeDraft(c){
 draftStates.delete(c);
 if(route==='subjects/'+c)render(true);else go('subjects/'+c);
}

// Saved progress: st.subjects[subject].courseV2. The same six maps are used by every course.
const COURSE_RECORDS=['lessons','tests','revision','bank','mocks','playback'];
function courseState(c){
 const p=mapObj(draftOpen(c)?draftStates.get(c):st.subjects[c]?.courseV2);
 return {...p,...Object.fromEntries(COURSE_RECORDS.map(key=>[key,mapObj(p[key])]))};
}
function courseSave(c,patch){
 const next={...courseState(c),...patch};
 if(draftOpen(c))draftStates.set(c,next);
 else updateSubject(c,{courseV2:next});
}

const courseDate=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata'}).format(new Date());
const clockTime=n=>[Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(v=>String(v).padStart(2,'0')).join(':');
const coursePath=(c,focus='')=>'subjects/'+c+(focus?'/'+focus:'');
const courseLink=(c,focus,label,cls='')=>'<button class="'+cls+'" data-go="'+esc(coursePath(c,focus))+'">'+esc(label)+'</button>';
// A link is {to:<resource id>,page}, {file} for a download, or {url} for another site.
function resourceLink(k,link){
 if(link.url)return safeUrl(link.url)?`<a class="btn" href="${esc(safeUrl(link.url))}" target="_blank" rel="noopener noreferrer">${esc(link.label)}</a>`:'';
 if(link.file)return `<a class="btn" href="${esc(link.file)}" download>${esc(link.label)}</a>`;
 const r=k.resources[link.to];
 if(!r)return '';
 return `<a class="btn" target="_blank" rel="noopener noreferrer" href="${esc((r.file||safeUrl(r.url))+(link.page?'#page='+link.page:''))}">${esc(link.label||r.label+(link.page?' p. '+link.page:''))}</a>`;
}

/* Each measure stays separate: segments played, lessons finished, syllabus covered, tests passed.
   Playing a video changes only the first. */
const lessonDone=(k,l)=>!!courseState(k.subject).lessons[l.id]?.completed;
const lessonReady=(l,r={})=>(!l.practice||!!r.written)&&(!l.quiz.length||r.score===l.quiz.length);
const courseNext=k=>k.lessons.find(l=>!lessonDone(k,l));
function courseProgress(k){
 const finished=k.lessons.filter(l=>lessonDone(k,l)),ids=new Set(finished.map(l=>l.id));
 const count=ls=>ls.reduce((s,l)=>s+l.topics.length,0),items=k.syllabus?.items;
 let covered=count(finished),topics=count(k.lessons),unit=k.syllabus?.aligned?'syllabus topics':'course topics';
 // With an official list, topics the course never teaches stay uncovered.
 if(items){covered=items.filter(x=>x.lessons?.length&&x.lessons.every(id=>ids.has(id))).length;topics=items.length;unit='syllabus topics'}
 else if(!topics){covered=finished.length;topics=k.lessons.length;unit='lessons'}
 return {done:finished.length,total:k.lessons.length,p:Math.round(covered/topics*100),covered,label:covered+'/'+topics+' '+unit};
}
const progressName=k=>k.syllabus?.aligned||k.syllabus?.items?'Syllabus progress':'Course progress';
const testScore=(k,t)=>courseState(k.subject).tests[t.key]?.score;
const testPassed=(k,t)=>testScore(k,t)>=t.pass;
const mockScore=(k,m)=>courseState(k.subject).mocks[m.id]?.final;

/* A saved place is kept by segment ID. If a segment's times change, or a full lecture is later
   replaced by an extracted clip, the place is found again through its time in the original video. */
function clipPosition(k,clip){
 const r=courseState(k.subject).playback[clip.id],{start,end}=clip;
 if(!r||!Number.isFinite(r.at))return start;
 let at=r.at;
 if(r.start!==start||r.end!==end)at=(Number.isFinite(r.src)?r.src:r.at)-(clip.sourceStart??start)+start;
 return at>start&&at<end?at:start;
}
function latestClip(k,lessons=k.lessons.filter(l=>!lessonDone(k,l))){
 const records=courseState(k.subject).playback;
 let recent=null;
 for(const lesson of lessons)lesson.clips.forEach((clip,index)=>{
  const at=clipPosition(k,clip),updated=records[clip.id]?.updated;
  if(at>clip.start&&updated>(recent?.updated||0))recent={k,lesson,index,updated,time:clockTime(Math.floor(at-clip.start))};
 });
 return recent;
}
