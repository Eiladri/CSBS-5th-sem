const examDateFormat=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',weekday:'short',day:'numeric',month:'short'});
const examTime='10 AM – 1 PM IST';
const nextExam=(now=Date.now())=>THEORY_EXAMS.find(e=>now<e.end);
const examDate=e=>examDateFormat.format(e.start);
const examName=e=>S[e.id][0];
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
 if(!e)return '<div class="exam-next"><strong>Theory exams finished</strong><small>All six papers are over</small></div>'+examCountdown();
 const title=examState(e).live?'Exam in progress':'Next exam';
 return `<div class="exam-next"><div class="k">${title}</div><strong>${esc(examName(e))}</strong>
 <small>${examDate(e)} · ${examTime}</small>${examHint(e)}</div>${examCountdown()}`;
}
function examChip(){
 const e=nextExam();
 if(!e)return `<span class="exam-chip" data-go="exams"><span>Theory exams finished</span><span class="mu">· All six papers over</span></span>`;
 const s=examState(e),title=s.live?'In progress':'Next exam';
 return `<button class="exam-chip" data-go="exams" title="View full exam routine">
  <span class="exam-chip-dot" style="background:${s.color}" aria-hidden="true"></span>
  <span><b>${title}:</b> ${esc(e.id==='DB'?'DBMS':examName(e))} · ${examDate(e)} · <span style="color:${s.color}">${s.text}</span></span>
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
let examMinute,previousExam=nextExam(),wasLive=previousExam&&Date.now()>=previousExam.start;
function refreshExams(){
 const minute=Math.floor(Date.now()/60000);
 if(examMinute===minute)return;
 examMinute=minute;
 const current=nextExam();
 const live=current&&Date.now()>=current.start;
 const changed=current!==previousExam;
 if(changed&&!current)showCheckpoint('Semester 05','Theory exams finished','All six papers are over.');
 previousExam=current;
 const banner=$('[data-exams=banner]'),strip=$('[data-exams=strip]'),table=$('[data-exams=table]'),paper=$('[data-paper]');
 const focused=document.activeElement;
 if(banner)banner.innerHTML=examBanner();
 if(strip&&(changed||istDay()!==lastDay||live!==wasLive)){
  strip.innerHTML=examStrip();
  revealNextExam();
 }
 wasLive=live;
 if(table)table.innerHTML=examTable();
 if(paper)paper.outerHTML=subjectExam(paper.dataset.paper);
 if(!focused.isConnected&&focused.dataset.go)document.querySelector('[data-exams] [data-go="'+focused.dataset.go+'"], [data-paper] [data-go="'+focused.dataset.go+'"]')?.focus({preventScroll:true});
 lastDay=istDay();
}
