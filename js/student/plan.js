/* Answers "What should I study next?" from exam dates and recorded progress only.
   There is no fixed timetable, so a student who starts late is never shown a backlog. */
const REVIEW_DAYS=[1,3,7];
const isoDay=ms=>new Date(ms).toISOString().slice(0,10);
const examOf=c=>THEORY_EXAMS.find(e=>e.id===c);
const examDay=c=>examOf(c)?Date.parse(examOf(c).date):null;
const daysToExam=c=>examOf(c)?(examDay(c)-istDay())/DAY:null;
const examOver=c=>!!examOf(c)&&Date.now()>=examOf(c).end;
const markStudyDay=()=>{st.days[courseDate()]=true};

// Say plainly how complete each course is without exposing internal draft state to students.
function courseStatus(c){
 const k=courseOf(c),entry=courseEntry(c);
 if(k)return k.tests.length&&k.mocks.length?['Full course','Lessons, notes, tests and mock exams']:['Guided course','Lessons'+(k.tests.length?' and tests':'')+'. '+(k.tests.length?'No mock exams yet.':'No mastery tests yet.')];
 if(entry?.status==='archived')return ['Course unavailable','This guided course is currently unavailable. Existing study materials remain accessible below.'];
 if(subjectData(c).chapters.length)return ['Guided course pending','Guided course is not published yet. Verified lecture chapters, resources and available PYQs remain accessible below.'];
 return ['Course coming soon','Guided course is not published yet. Existing syllabus topics, resources and available PYQs remain accessible below.'];
}
function studyTasks(c){
 const k=courseOf(c);
 if(k)return k.lessons.map(l=>({title:l.title,where:'Chapter '+l.unit,go:coursePath(c,l.id),done:lessonDone(k,l)}));
 const d=subjectData(c);
 return pathUnits(c,d).flatMap(u=>u.tasks.map(t=>({title:t.title,where:u.title===t.title?'':u.title,go:'subjects/'+c+'/'+u.id,done:pathDone(d,t)})));
}
function completion(c){
 const t=studyTasks(c),done=t.filter(x=>x.done).length;
 return {done,total:t.length,p:t.length?Math.round(done/t.length*100):0};
}
// Mastery needs evidence: test marks in a course with tests, topics shown without help elsewhere.
function mastery(c){
 const k=courseOf(c);
 if(k?.tests.length){
  const marks=k.tests.reduce((s,t)=>s+(testScore(k,t)||0),0),total=k.tests.reduce((s,t)=>s+t.total,0);
  return {p:Math.round(marks/total*100),label:k.tests.filter(t=>testPassed(k,t)).length+'/'+k.tests.length+' tests passed'};
 }
 const topics=plannedTopics(c),done=topics.filter(t=>subjectData(c).mastery[t.id]).length;
 return {p:topics.length?Math.round(done/topics.length*100):0,label:done+'/'+topics.length+' topics without help'};
}
// Closer exam, more credits and more work left all raise a subject. Undated papers come last.
function rankedSubjects(){
 return THEORY.filter(c=>!examOver(c)).map(c=>{
  const left=1-completion(c).p/100,days=daysToExam(c);
  return {c,score:days===null?0:left*S[c][1]/Math.max(.5,days)};
 }).sort((a,b)=>b.score-a.score).map(x=>x.c);
}
/* One outstanding review per finished lesson: 1, 3, then 7 days after it was finished.
   A review that would land on or after the exam is dropped. */
function revisionQueue(){
 const out=[];
 const add=(c,item,title,go,date,ticks)=>{
  for(const n of REVIEW_DAYS){
   if(ticks[item+'-'+n])continue;
   // Older records have no date, so their next review is due now.
   const due=date?Date.parse(date)+n*DAY:istDay();
   if(!examOf(c)||due<examDay(c))out.push({c,id:item+'-'+n,n,title,go,due,late:due<=istDay()});
   return;
  }
 };
 for(const k of publishedCourses().filter(k=>!examOver(k.subject))){
  const c=k.subject,p=courseState(c);
  for(const l of k.lessons.filter(l=>lessonDone(k,l)))add(c,l.id,l.title,coursePath(c,l.id),p.lessons[l.id].completedDate,p.revision);
 }
 for(const c of THEORY.filter(c=>!courseOf(c)&&!examOver(c))){
  const d=subjectData(c);
  for(const ch of chapterList(c).filter(x=>d.lecture[x.id]))add(c,ch.id,ch.title,'subjects/'+c+'/revision',mapObj(d.completed)[ch.id],d.revision);
 }
 return out.sort((a,b)=>a.due-b.due);
}
function weakAreas(){
 const out=[];
 for(const k of publishedCourses().filter(k=>!examOver(k.subject))){
  const c=k.subject;
  for(const t of k.tests){const s=testScore(k,t);if(Number.isFinite(s)&&s<t.pass)out.push({c,title:t.title,note:s+'/'+t.total+' · pass mark '+t.pass,go:coursePath(c,t.id),test:true})}
  for(const m of k.mocks){const s=mockScore(k,m);if(Number.isFinite(s)&&s<m.pass)out.push({c,title:m.title,note:s+'/'+m.total+' · aim for '+m.pass,go:coursePath(c,m.id),test:true})}
 }
 for(const c of THEORY.filter(c=>!examOver(c))){
  const n=pyqRows(c).filter(q=>pyqRecord(c,q).rating==='Needs revision').length;
  if(n)out.push({c,title:'Previous-year questions you marked weak',note:n+(n===1?' question':' questions'),go:'bank/'+c+'/revision'});
 }
 return out;
}
function todaySessions(limit=4){
 const out=[],used=new Set(),add=x=>{if(out.length<limit&&!used.has(x.key||x.c)){used.add(x.key||x.c);out.push(x)}};
 const soon=THEORY.find(c=>!examOver(c)&&[0,1].includes(daysToExam(c)));
 if(soon)add({c:soon,kind:daysToExam(soon)?'Exam tomorrow':'Exam today',title:'Revise '+S[soon][0],go:pyqRows(soon).length?'bank/'+soon+'/revision':'subjects/'+soon+'/revision'});
 const due=revisionQueue().filter(r=>r.late);
 if(due.length)add({key:'revision',c:due[0].c,kind:'Revision',title:due.length===1?due[0].title:due.length+' reviews due',go:'revision'});
 const failed=weakAreas().find(w=>w.test);
 if(failed)add({key:'retry',c:failed.c,kind:'Try again',title:failed.title,note:failed.note,go:failed.go});
 const open=rankedSubjects().map(c=>({c,t:studyTasks(c).find(t=>!t.done)})).filter(x=>x.t);
 for(const {c,t} of open)add({c,kind:'Next in '+(c==='DB'?'DBMS':c),title:t.title,note:t.where,go:t.go});
 if(!out.length&&nextExam())add({c:nextExam().id,kind:'Practice',title:'Previous-year questions',go:'bank'});
 return out;
}
// Smallest steady daily load that finishes every subject the day before its paper.
function dailyPace(){
 let sum=0,pace=0;
 for(const e of THEORY_EXAMS.filter(e=>!examOver(e.id))){
  sum+=studyTasks(e.id).filter(t=>!t.done).length;
  pace=Math.max(pace,sum/Math.max(1,daysToExam(e.id)));
 }
 return Math.ceil(pace);
}
