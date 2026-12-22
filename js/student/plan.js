/* Answers "What should I study next?" from exam dates and recorded progress only.
   There is no fixed timetable, so a student who starts late is never shown a backlog. */
const REVIEW_DAYS=[1,3,7];
const isoDay=ms=>new Date(ms).toISOString().slice(0,10);
const examOf=c=>THEORY_EXAMS.find(e=>e.id===c);
const examDay=c=>examOf(c)?Date.parse(examOf(c).date):null;
const daysToExam=c=>examOf(c)?(examDay(c)-istDay())/DAY:null;
const examOver=c=>!!examOf(c)&&Date.now()>=examOf(c).end;
const markStudyDay=()=>{st.days[cnDate()]=true};

// Say plainly how complete each course is.
function courseStatus(c){
 if(c==='CN')return ['Full course','Lessons, notes, tests and mock exams'];
 if(subjectData(c).chapters.length)return ['Video chapters','Lecture chapters and exercises. No mastery tests yet.'];
 return ['Topic list','Topics, exercises and one main resource. Lessons are not ready yet.'];
}
function studyTasks(c){
 if(c==='CN')return CN_COURSE.lessons.map(l=>({title:l.title,where:'Chapter '+l.unit,go:cnPath(l.id),done:cnDone(l)}));
 const d=subjectData(c);
 return pathUnits(c,d).flatMap(u=>u.tasks.map(t=>({title:t.title,where:u.title===t.title?'':u.title,go:'subjects/'+c+'/'+u.id,done:pathDone(d,t)})));
}
function completion(c){
 const t=studyTasks(c),done=t.filter(x=>x.done).length;
 return {done,total:t.length,p:t.length?Math.round(done/t.length*100):0};
}
// Mastery needs evidence: test marks in CN, topics shown without help elsewhere.
function mastery(c){
 if(c==='CN'){
  const scores=CN_UNITS.map((_,i)=>cnState().tests[i+1]?.score);
  return {p:Math.round(scores.reduce((s,x)=>s+(Number.isFinite(x)?x:0),0)/(CN_UNITS.length*20)*100),label:scores.filter(x=>x>=17).length+'/'+CN_UNITS.length+' tests passed'};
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
 if(!examOver('CN')){
  const p=cnState();
  for(const l of CN_COURSE.lessons.filter(cnDone))add('CN',l.id,l.title,cnPath(l.id),p.lessons[l.id].completedDate,p.revision);
 }
 for(const c of THEORY.filter(c=>c!=='CN'&&!examOver(c))){
  const d=subjectData(c);
  for(const ch of chapterList(c).filter(x=>d.lecture[x.id]))add(c,ch.id,ch.title,'subjects/'+c+'/revision',mapObj(d.completed)[ch.id],d.revision);
 }
 return out.sort((a,b)=>a.due-b.due);
}
function weakAreas(){
 const out=[];
 if(!examOver('CN')){
  const p=cnState();
  CN_UNITS.forEach((u,i)=>{const s=p.tests[i+1]?.score;if(Number.isFinite(s)&&s<17)out.push({c:'CN',title:u+' mastery test',note:s+'/20 · pass mark 17',go:cnPath('test-'+(i+1)),test:true})});
  CN_MOCKS.forEach(m=>{const s=p.mocks[m.id]?.final;if(Number.isFinite(s)&&s<60)out.push({c:'CN',title:m.title,note:s+'/70 · aim for 60',go:cnPath(m.id),test:true})});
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
