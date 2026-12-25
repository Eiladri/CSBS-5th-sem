const EXAM_DAY_MS=864e5;
const IST_OFFSET_MS=330*60000;
const examDateFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',day:'numeric',month:'short'});
const examIstDayFormat=new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Kolkata',year:'numeric',month:'2-digit',day:'2-digit'});
const examTime='10 AM – 1 PM IST';

// Convert any timestamp to UTC midnight of its Asia/Kolkata calendar date (Safari-safe, timezone-independent).
function istCalendarDay(ms=Date.now()){
 const parts=examIstDayFormat.formatToParts(new Date(ms));
 const y=Number(parts.find(p=>p.type==='year')?.value);
 const m=Number(parts.find(p=>p.type==='month')?.value);
 const d=Number(parts.find(p=>p.type==='day')?.value);
 if(!Number.isFinite(y)||!Number.isFinite(m)||!Number.isFinite(d))return NaN;
 return Date.UTC(y,m-1,d);
}
function parseIstDateTime(dateStr,hour,minute=0){
 if(typeof dateStr!=='string')return NaN;
 const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
 if(!match)return NaN;
 const y=Number(match[1]),m=Number(match[2]),d=Number(match[3]);
 const check=new Date(Date.UTC(y,m-1,d));
 if(check.getUTCFullYear()!==y||check.getUTCMonth()!==m-1||check.getUTCDate()!==d)return NaN;
 return Date.UTC(y,m-1,d,hour,minute,0,0)-IST_OFFSET_MS;
}
function scheduledTheoryExams(exams=typeof THEORY_EXAMS!=='undefined'?THEORY_EXAMS:[]){
 if(!Array.isArray(exams))return [];
 const allowedTheory=typeof THEORY!=='undefined'&&Array.isArray(THEORY)?new Set(THEORY):null;
 const valid=[];
 for(const e of exams){
  if(!e||typeof e!=='object'||typeof e.id!=='string'||!e.id.trim())continue;
  if(allowedTheory&&!allowedTheory.has(e.id))continue;
  const fallbackStart=parseIstDateTime(e.date,10,0);
  const fallbackEnd=parseIstDateTime(e.date,13,0);
  const hasValidDate=Number.isFinite(fallbackStart)&&Number.isFinite(fallbackEnd);
  if(!hasValidDate)continue;
  const start=Number.isFinite(e.start)?e.start:fallbackStart;
  const end=Number.isFinite(e.end)?e.end:fallbackEnd;
  if(!Number.isFinite(start)||!Number.isFinite(end)||end<=start)continue;
  valid.push({...e,start,end});
 }
 return valid.sort((a,b)=>a.start-b.start||a.end-b.end);
}
// Shared selection utility consumed by both the circular countdown and the horizontal Next Exam chip.
function selectTheoryExam(now=Date.now(),exams){
 const list=scheduledTheoryExams(exams);
 if(!list.length){
  return {
   state:'unavailable',
   exam:null,
   daysLeft:null,
   live:false,
   value:'—',
   unit:'',
   label:'Exam schedule unavailable',
   chipText:'Exam schedule unavailable',
   color:'var(--mu)',
   accent:'var(--mu)',
   percent:0
  };
 }
 const exam=list.find(e=>now<e.end)||null;
 if(!exam){
  return {
   state:'completed',
   exam:null,
   daysLeft:0,
   live:false,
   value:'✓',
   unit:'',
   label:'Theory exams completed',
   chipText:'Theory exams completed',
   color:'var(--ok)',
   accent:'var(--ok)',
   percent:100
  };
 }
 const nowDay=istCalendarDay(now);
 const examDayMs=istCalendarDay(exam.start);
 const daysLeft=Math.max(0,Math.round((examDayMs-nowDay)/EXAM_DAY_MS));
 const accent=(typeof S!=='undefined'&&S[exam.id]?.[2])||'var(--b)';
 const color=daysLeft===0?accent:daysLeft>7?'var(--m)':daysLeft>=3?'#ffc36f':'#ff9285';
 if(daysLeft===0){
  return {
   state:'today',
   exam,
   daysLeft:0,
   live:now>=exam.start,
   value:'TODAY',
   unit:'',
   label:'TODAY',
   chipText:'TODAY',
   color,
   accent,
   percent:100
  };
 }
 const unit=daysLeft===1?'DAY LEFT':'DAYS LEFT';
 const chipText=daysLeft===1?'1 day left':daysLeft+' days left';
 // Deterministic baseline matching the original ring calculation (days * 4, clamped 4..100).
 const percent=Math.min(100,Math.max(4,daysLeft*4));
 return {
  state:'upcoming',
  exam,
  daysLeft,
  live:false,
  value:String(daysLeft),
  unit,
  label:chipText,
  chipText,
  color,
  accent,
  percent
 };
}
const nextExam=(now=Date.now())=>{
 const selected=selectTheoryExam(now).exam;
 if(!selected)return undefined;
 return THEORY_EXAMS.find(e=>e.id===selected.id&&e.date===selected.date&&e.paper===selected.paper)||selected;
};
const examDate=e=>examDateFormat.format(e.start);
const examName=e=>S[e.id]?.[0]||e.id;
function examState(e,now=Date.now()){
 if(!e||now>=e.end)return {value:'✓',unit:'Finished',text:'Finished',color:'var(--m)',percent:100};
 const live=now>=e.start;
 const days=Math.floor(e.start/DAY+5.5/24)-Math.floor(now/DAY+5.5/24);
 const color=days>7?'var(--m)':days>=3?'#ffc36f':'#ff9285';
 if(days===0){
  const minutes=Math.ceil(((live?e.end:e.start)-now)/60000);
  const value=Math.floor(minutes/60)+':'+String(minutes%60).padStart(2,'0');
  return {value,unit:live?'Left':'To start',text:(live?'In progress · ':'Starts in ')+value,live,color,percent:100*minutes/(live?180:600)};
 }
 const unit=days===1?'Day left':'Days left';
 return {value:days,unit,text:days+' '+unit.toLowerCase(),color,percent:Math.min(100,days*4)};
}
function examCountdownRing(sel,extraClass=''){
 const {state,value,unit,color,percent}=sel;
 const isDone=state==='completed';
 const isUnavailable=state==='unavailable';
 const isToday=state==='today';
 const ringColor=isDone?'var(--ok)':isUnavailable?'rgba(142,153,168,.45)':color;
 const trackStroke=isDone?'rgba(52,211,153,.2)':isUnavailable?'rgba(255,255,255,.1)':'#ffba9526';
 const tickStroke=isDone?'rgba(52,211,153,.35)':isUnavailable?'rgba(255,255,255,.16)':'#ffd4bd62';
 const center=isDone
  ?`<svg class="exam-countdown-check" viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`
  :isToday
   ?`<b class="exam-countdown-today">TODAY</b>`
   :isUnavailable
    ?`<b class="exam-countdown-na">—</b>`
    :`<b>${esc(value)}</b><span>${esc(unit)}</span>`;
 const arc=percent>0
  ?`<g transform="rotate(-90 64 64)">
    <circle class="days-arc" cx="64" cy="64" r="53" stroke="currentColor" stroke-width="5" pathLength="100" stroke-linecap="round" stroke-dasharray="${percent} 100"/>
    ${!isDone&&!isUnavailable?`<circle cx="117" cy="64" r="4" fill="#fff0e5" transform="rotate(${percent*3.6} 64 64)"/>`:''}
   </g>`:'';
 const orbit=state==='upcoming'||state==='today'
  ?`<g class="days-orbit"><circle cx="64" cy="3" r="2.6" fill="currentColor"/></g>`:'';
 return `<div class="exam-countdown ${extraClass} is-${state}" role="img" style="color:${ringColor}" aria-label="${esc(sel.label)}" title="${esc(sel.label)}">
  <svg viewBox="0 0 128 128" aria-hidden="true" fill="none">
   <circle cx="64" cy="64" r="61" stroke="${tickStroke}" pathLength="120" stroke-dasharray=".45 1.55" stroke-width="3"/>
   <circle cx="64" cy="64" r="53" stroke="${trackStroke}" stroke-width="5"/>
   ${arc}
   ${orbit}
  </svg>
  <div class="exam-countdown-center">${center}</div>
 </div>`;
}
function examCountdownCard(now=Date.now()){
 const sel=selectTheoryExam(now);
 const e=sel.exam;
 if(sel.state==='unavailable'){
  return `<section class="glass exam-hero-card is-unavailable" data-exams="countdown" style="--subject:var(--mu);--countdown-color:var(--mu)" aria-label="Exam schedule unavailable">
   ${examCountdownRing(sel,'exam-countdown--hero')}
   <div class="exam-hero-meta">
    <div class="k exam-hero-k">Theory schedule</div>
    <h3 class="exam-hero-subject">Exam schedule unavailable</h3>
    <p class="exam-hero-datetime">No scheduled theory dates found</p>
    <button class="exam-hero-link" type="button" data-go="exams">Exam routine <span aria-hidden="true">→</span></button>
   </div>
  </section>`;
 }
 if(sel.state==='completed'){
  return `<section class="glass exam-hero-card is-completed" data-exams="countdown" style="--subject:var(--ok);--countdown-color:var(--ok)" aria-label="Theory exams completed">
   ${examCountdownRing(sel,'exam-countdown--hero')}
   <div class="exam-hero-meta">
    <div class="k exam-hero-k">Theory schedule</div>
    <h3 class="exam-hero-subject">Theory exams completed</h3>
    <p class="exam-hero-datetime">All scheduled theory papers ended</p>
    <button class="exam-hero-link" type="button" data-go="exams">Exam routine <span aria-hidden="true">→</span></button>
   </div>
  </section>`;
 }
 const heading=sel.state==='today'?'Exam today':'Next theory exam';
 const ariaLabel=`${heading}: ${examName(e)}, ${examDate(e)}, ${examTime}, ${sel.label}`;
 return `<section class="glass exam-hero-card is-${sel.state}" data-exams="countdown" style="--subject:${sel.accent};--countdown-color:${sel.color}" aria-label="${esc(ariaLabel)}">
  ${examCountdownRing(sel,'exam-countdown--hero')}
  <div class="exam-hero-meta">
   <div class="exam-hero-top">${tag(e.id)}<span class="k exam-hero-k">${heading}</span></div>
   <h3 class="exam-hero-subject">${esc(examName(e))}</h3>
   <p class="exam-hero-datetime"><span>${examDate(e)}</span><span aria-hidden="true"> · </span><span>${examTime}</span></p>
   <button class="exam-hero-link" type="button" data-go="exams">Exam routine <span aria-hidden="true">→</span></button>
  </div>
 </section>`;
}
function examHint(e,now=Date.now()){
 if(!e||now>=e.start||e.start-now>2*DAY)return '';
 const morning=examState(e,now).unit==='To start';
 const k=courseOf(e.id);
 const review=morning&&k?.revisionSheet?resourceLink(k,{...k.revisionSheet,label:'Rapid revision ↗'}):
  `<button data-go="subjects/${e.id}/revision">${morning?'Rapid revision':'Revision'}</button>`;
 const test=k?.mocks.length?courseLink(e.id,'mocks','Mock exams'):`<button data-go="subjects/${e.id}/assessments">Self-check</button>`;
 return `<div class="exam-actions">${review}${morning?'':test}</div>`;
}
function examBanner(){
 const e=nextExam();
 if(!e)return '<div class="exam-next"><strong>Theory exams completed</strong><small>All scheduled papers are over</small></div>'+examCountdown();
 const title=examState(e).live?'Exam in progress':'Next exam';
 return `<div class="exam-next"><div class="k">${title}</div><strong>${esc(examName(e))}</strong>
 <small>${examDate(e)} · ${examTime}</small>${examHint(e)}</div>${examCountdown()}`;
}
function examChip(now=Date.now()){
 const sel=selectTheoryExam(now);
 if(sel.state==='unavailable'){
  return `<button class="exam-chip is-unavailable" type="button" data-go="exams" title="View full exam routine">
   <span class="exam-chip-dot" style="background:var(--mu)" aria-hidden="true"></span>
   <span>Exam schedule unavailable</span>
   <span class="exam-chip-link">Full routine →</span>
  </button>`;
 }
 if(sel.state==='completed'){
  return `<button class="exam-chip is-completed" type="button" data-go="exams" title="View full exam routine">
   <span class="exam-chip-dot" style="background:var(--ok)" aria-hidden="true"></span>
   <span>Theory exams completed</span>
   <span class="exam-chip-link">Full routine →</span>
  </button>`;
 }
 const e=sel.exam;
 const title=sel.state==='today'?'Exam today':'Next exam';
 return `<button class="exam-chip" type="button" data-go="exams" title="View full exam routine">
  <span class="exam-chip-dot" style="background:${sel.color}" aria-hidden="true"></span>
  <span><b>${title}:</b> ${esc(e.id==='DB'?'DBMS':examName(e))} · ${examDate(e)} · <span style="color:${sel.color}">${sel.chipText}</span></span>
  <span class="exam-chip-link">Full routine →</span>
 </button>`;
}
function examStrip(){
 const next=nextExam();
 return `<div class="routine-caption"><b>Exam routine</b>${pyqExam(next)}<button data-go="exams">Full routine →</button></div>
 <div class="exam-strip">${THEORY_EXAMS.map(e=>{
  const s=examState(e),active=e===next;
  return `<button class="exam-card ${active?'upcoming':''}" style="--subject:${S[e.id][2]}" data-go="subjects/${e.id}" title="${esc(examName(e))} · ${examTime}" aria-label="${esc(examName(e))}, ${examDate(e)}, ${s.text}">
   <span>${examDate(e)}</span><strong>${e.id==='DB'?'DBMS':e.id}</strong>
   <small>${active?(s.live?'In progress':'● Next'):s.value==='✓'?'✓ Finished':s.text}</small>
  </button>`;
 }).join('')}</div>`;
}
function subjectExam(id){
 const e=THEORY_EXAMS.find(item=>item.id===id);
 if(!e)return '';
 const s=examState(e);
 return `<div class="subject-exam" data-paper="${e.id}"><span>${examDate(e)} 2027 · ${examTime} · Paper ${e.paper}</span>
 <b style="color:${s.color}">${s.text}</b>${examHint(e)}</div>`;
}
function examTable(){
 return `<div class="exam-table glass">${THEORY_EXAMS.map((e,i)=>{
  const gap=i?(e.start-THEORY_EXAMS[i-1].start)/DAY-1:null;
  const s=examState(e);
  return `<button class="paper-row" data-go="subjects/${e.id}">
   <span class="paper-date">${examDate(e)}</span>
   <span class="paper-title">${tag(e.id)}<strong>${esc(examName(e))}</strong></span>
   <span>Paper ${e.paper}</span><span>${gap===null?'First paper':gap===0?'No gap':gap+' day gap'}</span>
   <b style="color:${s.color}">${s.value==='✓'?'✓ ':''}${s.text}</b><span aria-hidden="true">→</span>
  </button>`;
 }).join('')}</div>`;
}
function renderExams(){
 return `<div class="routine-top"><div><div class="k">Semester 05 · January 2027</div><h2>Exam routine</h2>
 <p>All theory papers · ${examTime}</p></div><button class="cta" data-a="calendar">↓ Add to calendar</button></div>
 ${pyqExam(nextExam())}<div data-exams="table">${examTable()}</div>
 <div class="routine-foot"><small class="mu">Gaps count full days between papers. Constitution of India has no date in this routine.</small>
 <a href="assets/exam-routine-2027.png" target="_blank" rel="noopener">Original routine ↗</a></div>
 <p class="mu">17 Jan · Practical revision &nbsp; / &nbsp; 18–20 Jan · Practical examinations</p>`;
}
function examCalendar(){
 const stamp=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const created=stamp(Date.now());
 const events=THEORY_EXAMS.flatMap(e=>['BEGIN:VEVENT','UID:mission9-'+e.date+'-'+e.paper+'@mission9.local',
  'DTSTAMP:'+created,'DTSTART:'+stamp(e.start),'DTEND:'+stamp(e.end),
  'SUMMARY:'+examName(e)+' - '+e.paper,'DESCRIPTION:MAKAUT CSBS Semester 05 - Paper '+e.paper,'END:VEVENT']);
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//CSBS - 5th Sem//Exam Routine//EN','CALSCALE:GREGORIAN',...events,'END:VCALENDAR',''].join('\r\n');
}

// Update only exam UI. Never remount a lesson, timer, or editable form.
function revealNextExam(){
 const card=document.querySelector('.exam-strip .upcoming');
 if(!card)return;
 const strip=card.parentElement;
 strip.scrollLeft+=card.getBoundingClientRect().left-strip.getBoundingClientRect().left-1;
}
function examSelectionKey(sel){
 return `${sel.state}|${sel.exam?sel.exam.id+':'+sel.exam.date:''}|${sel.daysLeft}|${sel.live}`;
}
function nextExamBoundaryMs(now=Date.now()){
 const todayIst=istCalendarDay(now);
 // Next midnight in Asia/Kolkata (UTC epoch ms).
 let next=Number.isFinite(todayIst)?todayIst+EXAM_DAY_MS-IST_OFFSET_MS:now+3600*1000;
 for(const e of scheduledTheoryExams()){
  if(e.start>now&&e.start<next)next=e.start;
  if(e.end>now&&e.end<next)next=e.end;
 }
 // Cap delay at 6h to stay well inside 32-bit timer limits and recover cleanly after sleep.
 return Math.max(100,Math.min(next-now+50,6*3600*1000));
}
let examMinute,examSelectionSig=null,previousExam=nextExam(),wasLive=previousExam&&Date.now()>=previousExam.start;
let examBoundaryTimer=null,examListenersBound=false;
function scheduleExamBoundaryUpdate(now=Date.now()){
 if(typeof setTimeout==='undefined')return;
 if(examBoundaryTimer!==null){clearTimeout(examBoundaryTimer);examBoundaryTimer=null;}
 examBoundaryTimer=setTimeout(()=>{
  examBoundaryTimer=null;
  if(typeof account!=='undefined'&&account.ready)refreshExams(true);
  else scheduleExamBoundaryUpdate();
 },nextExamBoundaryMs(now));
}
function bindExamLifecycleListeners(){
 if(examListenersBound||typeof window==='undefined'||typeof document==='undefined')return;
 examListenersBound=true;
 const syncNow=()=>{
  if(typeof account!=='undefined'&&account.ready)refreshExams(true);
  else scheduleExamBoundaryUpdate();
 };
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow();});
 window.addEventListener('focus',syncNow);
 window.addEventListener('pageshow',syncNow);
 window.addEventListener('pagehide',()=>{
  if(examBoundaryTimer!==null){clearTimeout(examBoundaryTimer);examBoundaryTimer=null;}
 });
}
function refreshExams(force=false){
 const now=Date.now();
 const minute=Math.floor(now/60000);
 const sel=selectTheoryExam(now);
 const sig=examSelectionKey(sel);
 if(!force&&examMinute===minute&&examSelectionSig===sig)return;
 examMinute=minute;
 const sigChanged=examSelectionSig!==null&&examSelectionSig!==sig;
 examSelectionSig=sig;
 const current=sel.exam?nextExam(now):undefined;
 const live=!!(current&&now>=current.start);
 const changed=current!==previousExam;
 if(changed&&sel.state==='completed'&&typeof showCheckpoint==='function')showCheckpoint('Semester 05','Theory exams completed','All scheduled papers are over.');
 previousExam=current;
 const countdown=$('[data-exams=countdown]'),chip=$('[data-exams=chip]');
 const banner=$('[data-exams=banner]'),strip=$('[data-exams=strip]'),table=$('[data-exams=table]'),paper=$('[data-paper]');
 const focused=document.activeElement;
 if(countdown&&(force||sigChanged))countdown.outerHTML=examCountdownCard(now);
 if(chip&&(force||sigChanged))chip.innerHTML=examChip(now);
 if(banner)banner.innerHTML=examBanner();
 if(strip&&(changed||istDay()!==lastDay||live!==wasLive)){
  strip.innerHTML=examStrip();
  revealNextExam();
 }
 wasLive=live;
 if(table)table.innerHTML=examTable();
 if(paper)paper.outerHTML=subjectExam(paper.dataset.paper);
 if(focused&&!focused.isConnected&&focused.dataset?.go)document.querySelector('[data-exams] [data-go="'+focused.dataset.go+'"], [data-paper] [data-go="'+focused.dataset.go+'"]')?.focus({preventScroll:true});
 lastDay=istDay();
 scheduleExamBoundaryUpdate(now);
}
bindExamLifecycleListeners();

