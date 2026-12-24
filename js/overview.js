function workspaceIcon(key){
 const paths={
  DB:'M4 6C4 1 20 1 20 6S4 11 4 6ZM4 6V18C4 23 20 23 20 18V6M4 12C4 17 20 17 20 12',
  CN:'M9 3H15V9H9ZM3 16H9V22H3ZM15 16H21V22H15ZM12 9V12M6 16V12H18V16',
  SE:'M7 6L1 12L7 18M17 6L23 12L17 18M14 3L10 21',
  ML:'M9 3V6M15 3V6M9 18V21M15 18V21M3 9H6M3 15H6M18 9H21M18 15H21M6 6H18V18H6ZM10 10H14V14H10Z',
  BS:'M3 20H21M5 16V12M11 16V9M17 16V6M4 8L11 4L14 6L21 1',
  ERP:'M3 7H21L20 21H4ZM8 10V6A4 4 0 0 1 16 6V10',
  CO:'M2 8L12 2L22 8ZM5 11V17M10 11V17M14 11V17M19 11V17M3 20H21',
  dsa:'M9 3H6V10L3 12L6 14V21H9M15 3H18V10L21 12L18 14V21H15',
  library:'M3 4V20M7 4V20M11 7V20M15 5L21 19',
  labs:'M8 3H16M10 3V10L4 19Q3 21 6 21H18Q21 21 20 19L14 10V3M8 14H16',
  bank:'M5 4H19V21H5ZM9 2H15V6H9ZM9 13L11 15L16 10'
 };
 return `<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
}

function examCountdown(){
 const {value,unit,text,color,percent:remaining}=examState(nextExam());
 return `<div class="exam-countdown" role="img" style="color:${color}" aria-label="${text}" title="${text}">
  <svg viewBox="0 0 128 128" aria-hidden="true" fill="none">
   <circle cx="64" cy="64" r="61" stroke="#ffd4bd62" pathLength="120" stroke-dasharray=".45 1.55" stroke-width="3"/>
   <circle cx="64" cy="64" r="53" stroke="#ffba9526" stroke-width="5"/>
   <g transform="rotate(-90 64 64)">
    <circle class="days-arc" cx="64" cy="64" r="53" stroke="currentColor" stroke-width="5" pathLength="100" stroke-linecap="round" stroke-dasharray="${remaining} 100"/>
    <circle cx="117" cy="64" r="4" fill="#fff0e5" transform="rotate(${remaining*3.6} 64 64)"/>
   </g>
   <g class="days-orbit"><circle cx="64" cy="3" r="2.6" fill="currentColor"/></g>
  </svg>
  <div><b>${value}</b><span>${unit}</span></div>
 </div>`;
}

function subjectRow(id){
 const [name,credits,color]=id==='dsa'?['DSA · Java',null,'#ffb08a']:S[id];
 const isDsa=id==='dsa';
 const d=isDsa?null:completion(id);
 const meta=isDsa?'Personal practice · 7-day plan':`${d.done}/${d.total} done · ${d.p}%${credits!==null?' · '+credits+' cr':''}`;
 return `<button class="subject-row-item" style="--subject:${color}" data-go="${isDsa?'dsa':'subjects/'+id}">
  <span class="subject-symbol">${workspaceIcon(id)}</span>
  <span class="subject-row-body"><strong>${esc(name)}</strong><small class="mu">${meta}</small></span>
  ${d?`<span class="subject-row-bar">${bar(d.p,color)}</span>`:''}
  <span class="subject-row-arrow" aria-hidden="true">→</span>
 </button>`;
}

function renderOverview(){
 const p=account.profile();
 return `<div class="home-shell">
  <div class="home-top-line">
   <div class="home-greeting">
    <div class="face account-avatar home-avatar" role="img" aria-label="Your profile photo">${account.avatar()}</div>
    <div><h1>Exam workspace</h1><p class="mu">${esc(p.name)}${p.college?' · '+esc(p.college):' · CSBS Semester 05'}</p></div>
   </div>
   <div class="home-exam-slot">${examChip()}</div>
  </div>
  <div class="home-primary">${continueCard()}</div>
  <section class="glass home-subjects-list">
   <div class="home-list-head"><h2>My subjects</h2><button class="text-link" data-go="subjects">All subjects →</button></div>
   <div class="subject-rows">${THEORY.map(subjectRow).join('')}</div>
  </section>
  <section class="glass home-subjects-list home-personal-group">
   <div class="home-list-head"><span class="k">Personal module</span></div>
   <div class="subject-rows">${subjectRow('dsa')}</div>
  </section>
 </div>`;
}
