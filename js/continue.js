// The last study page is separate from course completion and individual video bookmarks.
function studyContext(){
 const [page,id,focus]=route.split('/');
 if(page==='bank'&&THEORY.includes(id))return {id,path:route};
 if(page==='subjects'&&Object.hasOwn(S,id))return {id,path:route,focus};
 if(page==='dsa'){
  const day=$('.dsa-strip [aria-current]')?.dataset.go;
  if(day)return {id:'dsa',path:day};
 }
 if(page==='labs')return {id:'labs',path:page};
 if(page==='library'&&$('#library-subject')){
  const subject=$('#library-subject').value;
  if(THEORY.includes(subject))return {id:subject,path:'library/'+subject};
 }
 if(page==='bank'&&Object.hasOwn(S,filter))return {id:filter,path:page};
 return null;
}

const studyNodes=selector=>Array.from(document.querySelectorAll('#main '+selector));
let lastResource=null,lastTask=null;
function trackTask(event){
 const card=event.target.closest('#main .subject-item,#main .path-step,#main .dsa-step,#main .cn-question-card,#main .library-card');
 if(!card)return;
 const title=card.querySelector('strong,h3,b,p')?.textContent.trim();
 lastTask={route,title:title?.slice(0,110),anchor:card.querySelector('[data-item]')?.dataset.item};
 lastResource=null;
}
document.addEventListener('input',trackTask,true);
document.addEventListener('click',event=>{
 trackTask(event);
 const link=event.target.closest('#main a[href]');
 if(!link||link.hasAttribute('download'))return;
 if(route==='resources'||route==='library'&&!studyContext()){
  const card=link.closest('.glass');
  const id=card?.querySelector('.tag,.library-panel-head .k')?.textContent.trim();
  if(id&&Object.hasOwn(S,id)){
   st.learning[id]={path:route,resource:link.getAttribute('href'),
    title:link.closest('.library-card')?.querySelector('h3')?.textContent||card.querySelector('h3')?.textContent,
    library:route==='library'?{...librarySearchState.all}:null,scroll:scrollY,
    open:studyNodes('details').flatMap((item,i)=>item.open?[i]:[])};
   st.learning.last=id;
   save();
  }
  return;
 }
 if((route.startsWith('bank/')&&route!=='bank/general')||!studyContext())return;
 lastResource={route,href:link.getAttribute('href')};
 rememberStudy();
},true);

function rememberStudy(){
 if(!account.ready)return;
 const context=studyContext();
 if(!context)return;
 const {id,path,focus}=context;
 const old=st.learning[id];
 const hub=path.startsWith('subjects/')&&(!focus||focus==='overview');
 const task=lastTask?.route===route?lastTask:null;
 const resource=lastResource?.route===route?lastResource.href:null;
 // Returning through the subject landing page shouldn't erase the deeper bookmark.
 if(hub&&old?.path&&!resource&&!task){
  st.learning.last=id;
  save();
  return;
 }
 activeClip?.save();
 const details=studyNodes('details');
 const record={
  path,scroll:Math.round(scrollY),updated:Date.now(),
  open:details.flatMap((item,i)=>item.open?[i]:[]),
  pages:studyNodes('.card-pages select').map(el=>el.selectedIndex),
  resource:resource||(!task&&old?.path===path?old.resource:null),
  title:task?.title,anchor:task?.anchor
 };
 if(CoursePlayer.getActiveClip()&&CoursePlayer.getActiveClip().courseId===id)record.clip=CoursePlayer.getActiveClip().index;
 if(focus==='bank'&&CourseRegistry.getCourse(id))record.filters={...CoursePractice.getFilters(id)};
 if(path==='bank')record.search=query;
 if(path.startsWith('library/'))record.library={...librarySearchState[route.split('/')[1]||'all']};
 if(path.startsWith('subjects/')&&focus){
  // Retain unfinished recall selections and self-assessment marks without grading them.
  record.answers=studyNodes('form input[name]').filter(el=>el.type==='number'||el.checked)
   .map(el=>[el.name,el.value]);
 }
 const expanded=details.find(el=>el.open&&el.classList.contains('path-unit'));
 if(expanded)record.unit=expanded.querySelector('summary strong')?.textContent;
 st.learning[id]=record;
 st.learning.last=id;
 save();
}
window.addEventListener('pagehide',rememberStudy);
document.addEventListener('visibilitychange',()=>{if(document.hidden)rememberStudy()});

function currentStudy(id=st.learning.last){
 const item=st.learning[id];
 if(item&&typeof item.path==='string'&&(
  (Object.hasOwn(S,id)&&(item.path.split('/')[1]===id&&/^bank\/[A-Z]+(?:\/[a-z0-9]+)?$/.test(item.path)||['bank','resources','library','library/'+id].includes(item.path)||
   (item.path.split('/')[1]===id&&/^subjects\/[A-Z]+(?:\/[\w-]+){0,2}$/.test(item.path))))||
  (id==='dsa'&&/^dsa\/[1-7]$/.test(item.path))||(id==='labs'&&item.path==='labs')
 ))return {...item,id};
 // Fall back to the most recently played segment across any accessible guided course.
 if(id){
  const course=CourseRegistry.getCourse(id);
  if(course&&CourseRegistry.isCourseAccessible(id)){
   const recent=CourseProgress.getLatestClip(course);
   if(recent)return {id,path:CourseNavigation.coursePath(id,recent.lesson.id),clip:recent.index};
  }
  return null;
 }
 const anyRecent=CourseEngine.latestCourseActivity();
 if(anyRecent)return {id:anyRecent.id,path:anyRecent.path,clip:anyRecent.clip};
 return null;
}

function subjectBookmark(id){
 const item=currentStudy(id);
 const hub='subjects/'+id;
 if(item&&(item.resource||![hub,hub+'/overview'].includes(item.path)))return item;
 const course=CourseRegistry.getCourse(id);
 if(course&&CourseRegistry.isCourseAccessible(id)){
  const recent=CourseProgress.getLatestClip(course);
  if(recent)return {id,path:CourseNavigation.coursePath(id,recent.lesson.id),clip:recent.index};
 }else{
  const data=subjectData(id);
  if(Number.isFinite(data.resume)&&resumeUrl(data.primary.url,data.resume)){
   return {id,path:hub,title:data.primary.title};
  }
 }
 return null;
}

function continueCard(){
 const item=currentStudy();
 if(!item)return `<section class="glass featured-course">
  <button class="course-art" data-go="subjects"><span class="reading-art">${workspaceIcon('library')} My subjects</span></button>
  <div><div class="k">Continue learning</div><h3>Choose a subject</h3><p class="mu">Your last study activity will appear here.</p>
  <button class="cta" data-go="subjects">Browse subjects →</button></div></section>`;
 const {id,clip}=item;
 const {title,detail,lesson,segment,direct,name,color,course}=studyDescription(item);
 const poster=course&&lesson?.clips?.length?CourseRegistry.getClipPoster(course,lesson,segment?clip:0):'';
 const showImg=poster&&(course?.status==='published'||lesson?.clips?.[segment?clip:0]?.thumbnail);
 const art=showImg?`<img src="${poster}" alt="">`:
  `<span class="reading-art study-art">${workspaceIcon(id==='labs'?'labs':THEORY.includes(id)||id==='dsa'?id:'labs')}${esc(id.toUpperCase())}</span>`;
 return `<section class="glass featured-course" style="--study-color:${color}">
  <button class="course-art" data-a="continueStudy" aria-label="Resume ${esc(name)}">${art}</button>
  <div><div class="k">Continue learning · ${esc(name)}</div><h3>${esc(title)}</h3>
   <p class="mu">${esc(detail)}</p><button class="cta" data-a="continueStudy">${segment?'Resume video →':direct?'Resume resource ↗':'Continue →'}</button></div></section>`;
}

function studyDescription(item){
 const {id,path,clip}=item;
 const [page,code,focus,step]=path.split('/');
 const [name,,color]=S[id]||[id==='dsa'?'DSA · Java':'Practicals',0,'#ffb08a'];
 const course=THEORY.includes(id)&&CourseRegistry.isCourseAccessible(id)?CourseRegistry.getCourse(id):null;
 const lesson=course?CourseRegistry.getLessonById(course,focus):null;
 const segment=Number.isInteger(clip)&&lesson?.clips?.[clip];
 const section=subjectPages.find(([key])=>key===focus)?.[1];
 let title=section||name,detail='Subject overview';
 if(page==='dsa'){title=DSA_WEEK[+code-1].topic;detail='Day '+code+' · '+dsaCount(+code)+'/5 stages'}
 else if(page==='labs'){detail='Practical checklists'}
 else if(page==='bank'){title=code?'Previous year questions':'General Practice';detail=code?pyqDescription(id,focus):item.search||name}
 else if(page==='library'){title='Study library';detail=item.library?.search||name}
 else if(page==='resources'){title='Resources';detail=name}
 else if(lesson&&course){
  const unitNum=CourseRegistry.getUnitNumber(course,lesson);
  title=lesson.title;
  detail='Chapter '+unitNum+' · '+({write:'Exam practice',recall:'Closed-book recall'}[step]||'Learn');
  if(segment)detail='Segment '+(clip+1)+' · '+CourseProgress.formatClock(Math.floor(CourseProgress.getClipPosition(id,lesson.id,clip,segment)-(segment.start||0)));
 }else if(course){
  const unitMatch=typeof focus==='string'?focus.match(/^test-(\d+)$/):null;
  const mock=CourseRegistry.getMockById(course,focus);
  const unit=unitMatch?CourseRegistry.getUnitByNumber(course,+unitMatch[1]):null;
  title=mock?.title||(unit?unit.title+' mastery test':focus==='mocks'?'Mock exams':item.unit||section||name);
  detail=item.filters?.q||name+' · '+(section||'Guided course');
 }else if(THEORY.includes(id)){
  const data=subjectData(id),unit=pathUnits(id,data).find(u=>u.id===focus);
  const hub=!focus||focus==='overview';
  title=item.unit||unit?.title||(hub?pathNext(id,data)?.t.title||name:section||name);
  detail=hub&&Number.isFinite(data.resume)?'Saved lecture time · '+timeLabel(data.resume):unit?'Chapters':section||'Subject overview';
  if(title===detail)detail='Return to your saved position';
 }
 if(item.title&&!segment){detail=section||title;title=item.title}
 const primary=page==='subjects'&&THEORY.includes(id)&&!course&&(!focus||focus==='overview')?subjectData(id):null;
 const savedURL=Number.isFinite(primary?.resume)&&resumeUrl(primary.primary.url,primary.resume);
 const direct=item.resource||savedURL;
 if(savedURL&&!item.resource)detail='Saved lecture time · '+timeLabel(primary.resume);
 return {title,detail,lesson,segment,direct,name,color,course};
}

function continueStudy(subject){
 const item=subject?subjectBookmark(subject):currentStudy();
 if(!item)return go('subjects');
 const {id,path}=item;
 if(path==='bank'){filter=id;query=typeof item.search==='string'?item.search:''}
 if(path===`subjects/${id}/bank`&&item.filters&&CourseRegistry.getCourse(id)){
  CoursePractice.setFilters(id,item.filters);
 }
 if(path==='library/'+id&&item.library)librarySearchState[id]={...item.library,subject:id};
 if(path==='library'&&item.library)librarySearchState.all={...item.library,subject:'all'};
 // Older exercise bookmarks use the original bank key.
 go(path==='bank'?'bank/general':path);
 // Restore through existing pagination handlers so counts and buttons stay consistent.
 studyNodes('.card-pages select').forEach((el,i)=>{
  const page=item.pages?.[i];
  if(Number.isInteger(page)&&el.options[page]){
   el.selectedIndex=page;
   el.dispatchEvent(new Event('change'));
  }
 });
 if(Array.isArray(item.open))studyNodes('details').forEach((el,i)=>el.open=item.open.includes(i));
 if(Array.isArray(item.answers))for(const el of studyNodes('form input[name]')){
  const answer=item.answers.find(a=>Array.isArray(a)&&a[0]===el.name);
  if(!answer)continue;
  if(el.type==='radio')el.checked=el.value===answer[1];
  if(el.type==='number')el.value=answer[1];
 }
 const button=studyNodes('.course-clips button,.cn-clips button')[item.clip];
 if(button&&Number.isInteger(item.clip)){
  button.click();
  (document.getElementById('course-player')||document.getElementById('cn-player'))?.scrollIntoView({block:'center',behavior:'instant'});
  return;
 }
 const primary=THEORY.includes(id)&&!CourseRegistry.hasPublishedCourse(id)&&(path==='subjects/'+id||path==='subjects/'+id+'/overview')?subjectData(id):null;
 const href=item.resource||(Number.isFinite(primary?.resume)&&resumeUrl(primary.primary.url,primary.resume));
 // Open only a link still present on the restored page, never a URL supplied by a backup.
 const link=href&&studyNodes('a[href]').find(a=>a.getAttribute('href')===href&&a.target==='_blank'&&!a.hasAttribute('download'));
 const anchor=item.anchor&&studyNodes('[data-item]').find(el=>el.dataset.item===item.anchor&&el.getClientRects().length);
 if(link&&link.getClientRects().length){
  link.focus({preventScroll:true});
  link.scrollIntoView({block:'center',behavior:'instant'});
  link.click();
 }else if(anchor){
  anchor.focus({preventScroll:true});
  if(Number.isFinite(item.scroll))scrollTo({top:item.scroll,behavior:'instant'});
  const rect=anchor.getBoundingClientRect();
  if(rect.top<0||rect.bottom>innerHeight)anchor.scrollIntoView({block:'center',behavior:'instant'});
 }else if(Number.isFinite(item.scroll))scrollTo({top:item.scroll,behavior:'instant'});
}
