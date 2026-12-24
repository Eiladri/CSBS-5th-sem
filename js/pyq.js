// Workbook IDs are stable within each subject. Keep drafts separate from course exercises.
let pyqTimer;
const pyqRows=c=>PYQ_DATA[c]?.questions||[];
const pyqState=c=>mapObj(st.pyq[c]);
const pyqRecord=(c,q)=>mapObj(pyqState(c).records?.[q.id]);
const pyqButton=(c,mode,label)=>`<button data-go="bank/${c}${mode?'/'+mode:''}">${esc(label)} →</button>`;
function defaultPyqSubject(){
 return [st.learning.last,nextExam()?.id,...publishedCourses().map(k=>k.subject),...THEORY].find(c=>THEORY.includes(c)&&pyqRows(c).length);
}
function practiceTabs(activeCode){
 const tested=publishedCourses().filter(k=>k.tests.length||k.mocks.length);
 return `<div class="practice-tabs" role="navigation" aria-label="Practice and tests">
 <button data-go="bank" ${!activeCode?'aria-current="page"':''}>All subjects</button>
 ${tested.map(k=>`<button data-go="subjects/${k.subject}/assessments" ${activeCode===k.subject?'aria-current="page"':''}>${k.subject} tests${k.mocks.length?' &amp; mocks':''}</button>`).join('')}</div>`;
}
function practiceHub(){
 return head('Practice & tests','Subject-specific assessments, mock exams and verified previous-year questions.')+
 `<div class="practice-hub-grid">${THEORY.map(c=>{
  const k=courseView(c)||courseOf(c);
  const tests=k?.tests?.length||0,mocks=k?.mocks?.length||0,pyqs=pyqRows(c).length;
  const hasAssess=tests>0||mocks>0;
  const hasIntegrated=!!(k&&k.lessons?.some(l=>l.clips?.length));
  const showPyq=pyqs>0&&(hasAssess||hasIntegrated);
  const meta=[tests?tests+' test'+(tests===1?'':'s'):'',mocks?mocks+' mock'+(mocks===1?'':'s'):'',showPyq?pyqs+' PYQs':''].filter(Boolean).join(' · ')||'Assessments not configured yet';
  const actions=[
   hasAssess?`<button class="cta" data-go="subjects/${c}/assessments">Open tests →</button>`:'',
   showPyq?`<button class="${hasAssess?'btn':'cta'}" data-go="bank/${c}">PYQs</button>`:''
  ].filter(Boolean).join('');
  return `<section class="glass practice-box" style="--subject:${S[c][2]}">
   <div class="practice-box-head">${tag(c)}<strong>${esc(S[c][0])}</strong></div>
   <p class="mu practice-box-meta">${meta}</p>
   <div class="practice-box-actions">${actions||`<span class="mu practice-pending-label">Pending subject setup</span>`}</div>
  </section>`;
 }).join('')}</div>`;
}
function pyqExam(e){
 if(!e)return '';
 const k=courseView(e.id)||courseOf(e.id);
 const hasAssess=!!(k&&(k.tests?.length||k.mocks?.length));
 const hasIntegrated=!!(k&&k.lessons?.some(l=>l.clips?.length));
 if(pyqRows(e.id).length&&(hasAssess||hasIntegrated))return pyqButton(e.id,'revision','Practice '+e.id+' PYQs');
 if(hasAssess)return `<button class="btn" data-go="subjects/${e.id}/assessments">Open ${e.id} tests →</button>`;
 return '';
}
function pyqMetric(c,manual,solved){
 const rows=pyqRows(c).filter(q=>q.count);
 return measured([...manual,...rows].map(q=>q.id),{...solved,...Object.fromEntries(rows.map(q=>[q.id,pyqRecord(c,q).rating==='Confident']))});
}
function pyqStrip(c,page){
 if(page==='resources')return '';
 const rows=pyqRows(c),part=route.split('/')[2];
 if(!rows.length)return page==='bank'?pyqButton(c,'','PYQs pending'):'';
 const lesson=courseView(c)?.lessons.find(l=>l.id===part);
 if(lesson)return rows.some(q=>q.lesson===lesson.pyq)?pyqButton(c,'l'+lesson.pyq,'Lesson PYQs'):rows.some(q=>q.unit===lesson.unit)?pyqButton(c,'u'+lesson.unit,'Chapter PYQs'):'';
 if(page==='assessments'&&part!=='assessments')return '';
 const solved=rows.filter(q=>pyqRecord(c,q).rating==='Confident').length;
 const exam=pyqState(c).exam;
 return `<div class="pq-strip glass"><b>PYQs · ${solved}/${rows.length} confident</b>
 ${page==='assessments'||page==='progress'?pyqButton(c,'test',exam?(exam.done?'Review test':'Resume test'):'Timed practice') : ''}
 ${page==='revision'||page==='overview'?pyqButton(c,'revision','Revise PYQs'):''}
 ${pyqButton(c,'','Question bank')}</div>`;
}
function pyqTask(c,i,j){
 if(c==='DB'&&i<10)return pyqButton(c,'l'+(i+1),'Chapter PYQs');
 const units={BS:[[1],[2],[3],[4],[5],[6],[7]],SE:[[1],[2,7],[2],[2],[3],[4],[5],[6],[6,7]],ERP:[[1,3],[2],[4,5],[6],[7,8,9],[10],[11]]};
 return (units[c]?.[j]||[]).map(n=>pyqButton(c,'u'+n,'Unit '+n+' PYQs')).join(' ');
}
function pyqDescription(c,mode='all'){
 const p=pyqState(c);
 return mode==='test'?'Timed practice':pyqRows(c).find(q=>q.id===p.views?.[mode]?.id)?.topic||'Question bank';
}
const pqSelect=(key,values,value,title)=>`<select aria-label="${title}" data-pq-field="${key}">${values.map(([id,label])=>`<option value="${esc(id)}" ${String(id)===String(value)?'selected':''}>${esc(label)}</option>`).join('')}</select>`;
const pqAction=(action,label,cls='',extra='')=>`<button class="${cls}" data-pq="${esc(action)}" ${extra}>${label}</button>`;
const pqIcon=(path,fill=false)=>`<svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="${fill?'currentColor':'none'}" aria-hidden="true"><path d="${path}"/></svg>`;
const pqBookmark=saved=>pqIcon('M5 4Q5 3 6 3H18Q19 3 19 4V21L12 16L5 21Z',saved);
const pqTitle=q=>({'CN-U1-001':'OSI reference model','CN-U1-002':'TCP/IP vs OSI'}[q.id]||q.topic);
const pqMarks=q=>q.marks.match(/\b\d{1,2}\b/g)||[];
function pyqPage(c,mode='all'){
 const rows=pyqRows(c);
 const header=`<div class="pq-top"><div><div class="k">Practice bank</div><h2>${mode==='test'?'PYQ-based tests':'Previous year questions'}</h2></div>
 <div class="row">${pqSelect('subject',THEORY.map(id=>[id,S[id][0]]),c,'Subject')}${rows.length&&mode!=='test'?pyqButton(c,'test','Timed practice'):''}${mode==='all'?'':pyqButton(c,'','All PYQs')}</div></div>`;
 let body;
 if(!rows.length)body=`<div class="glass"><h3>Papers pending</h3><p>Previous year questions haven’t been added for ${esc(S[c][0])} yet.</p><button data-go="subjects/${c}/bank">Open practice exercises →</button></div>`;
 else if(mode==='test')body=pqTest(c);
 else body=pqBrowse(c,mode);
 return `<section id="pq">${header}${body}</section>`;
}
function pqView(c,mode){
 return {tab:mode==='revision'?'Revision':'All questions',search:'',unit:/^u\d+$/.test(mode)?mode.slice(1):'',marks:'',...mapObj(pyqState(c).views?.[mode])};
}
function pqList(c,mode,v){
 const score=q=>{const r=pyqRecord(c,q);return (r.rating==='Needs revision'?100:r.rating==='Partly confident'?80:!r.rating?40:0)+(r.saved?15:0)+q.count*2};
 const rows=pyqRows(c).filter(q=>{
  const r=pyqRecord(c,q);
  if(/^l\d+$/.test(mode)&&q.lesson!==+mode.slice(1))return false;
  if(v.unit&&q.unit!==+v.unit||v.marks&&!pqMarks(q).includes(v.marks))return false;
  if(v.tab==='Most repeated'&&q.count<2||v.tab==='Saved'&&!r.saved||v.tab==='To revise'&&(!r.rating||r.rating==='Confident'))return false;
  return [q.id,q.text,q.topic,pqTitle(q),q.years].join(' ').toLowerCase().includes(v.search.trim().toLowerCase());
 });
 if(v.tab==='Revision')rows.sort((a,b)=>score(b)-score(a));
 if(v.tab==='Most repeated')rows.sort((a,b)=>b.count-a.count);
 return rows;
}
function pqBrowse(c,mode){
 const all=pyqRows(c),v=pqView(c,mode),rows=pqList(c,mode,v);
 const i=Math.max(0,rows.findIndex(q=>q.id===v.id)),page=Math.floor(i/4),q=rows[i];
 const records=all.map(q=>pyqRecord(c,q));
 const statsMeta=[`Total: <b>${all.length}</b>`,`Solved: <b>${records.filter(r=>r.rating==='Confident').length}</b>`,`To revise: <b>${records.filter(r=>r.rating&&r.rating!=='Confident').length}</b>`,`Saved: <b>${records.filter(r=>r.saved).length}</b>`].join('<span class="meta-sep" aria-hidden="true">·</span>');
 const options=(values,label)=>[['',label],...[...new Set(values)].sort((a,b)=>a-b).map(n=>[n,n+' '+label.toLowerCase()])];
 const tabs=['All questions','Most repeated','To revise','Saved','Revision'];
 const lesson=mode.startsWith('l')?all.find(x=>x.lesson===+mode.slice(1)):null;
 return `<div class="home-meta-strip pq-meta-strip" aria-label="PYQ summary">${statsMeta}</div>
 <div class="pq-tools"><div class="row">${tabs.map(t=>pqAction('tab:'+t,t,t===v.tab?'chosen':'')).join('')}</div>
 <div class="row"><input type="search" data-pq-field="search" aria-label="Search questions" placeholder="Search questions…" value="${esc(v.search)}">
 ${lesson?'<b>Chapter selection</b>':pqSelect('unit',options(all.map(x=>x.unit),'Unit'),v.unit,'Unit')}
 ${pqSelect('marks',options(all.flatMap(pqMarks),'Marks'),v.marks,'Marks')}</div></div>
 ${v.tab==='Revision'?'<small class="mu">Weak answers first, then unattempted and repeated questions. Saved questions get extra priority.</small>':''}
 ${q?`<div class="pq-body"><div class="pq-list">${rows.slice(page*4,page*4+4).map(x=>{
 const r=pyqRecord(c,x);
 return `<div class="pq-item ${x===q?'selected':''}">${pqAction('pick:'+x.id,`<strong>${esc(pqTitle(x))}</strong><small>Unit ${x.unit} · ${esc(x.id)} ${r.rating==='Confident'?'✓':r.rating?'↻':''}</small>`)}${pqAction('save:'+x.id,pqBookmark(r.saved),'','aria-label="Bookmark '+x.id+'" aria-pressed="'+!!r.saved+'"')}</div>`;
 }).join('')}<div class="pq-pages">${pqAction('pick:'+rows[(page-1)*4]?.id,'‹','',page?'aria-label="Previous page"':'disabled')} ${page+1} / ${Math.ceil(rows.length/4)} · ${rows.length} questions ${pqAction('pick:'+rows[(page+1)*4]?.id,'›','',rows[(page+1)*4]?'aria-label="Next page"':'disabled')}</div></div>
 ${pqDetail(c,q,v,rows,i)}</div>`:`<div class="glass">No matching questions. ${pqAction('reset','Clear filters')}</div>`}`;
}
function pqDetail(c,q,v,rows,i){
 const r=pyqRecord(c,q),k=courseOf(c),l=pyqLesson(k,q);
 const clip=l&&pyqClipIndex(k,q);
 const mapped=!k&&['BS','ERP','SE'].includes(c)&&pathUnits(c)[0]?.id==='planned';
 const destination=l?.id||(!k&&c==='DB'?pathUnits(c)[q.lesson-1]?.id:null)||'chapters';
 const label=l?.title||(!k&&c==='DB'?pathUnits(c)[q.lesson-1]?.title:null)||'Chapters';
 const priority=!q.count?(/gap|not yet/i.test(q.status)?'Syllabus gap':'Provisional'):q.count>=3?'Frequently repeated':q.count>=2&&pqMarks(q).some(m=>+m>=5)?'High priority':'Standard';
 return `<article class="glass pq-detail"><div class="pq-top"><div class="k">Unit ${q.unit} · ${esc(q.topic)}</div>${pqAction('save:'+q.id,pqBookmark(r.saved),'','aria-label="Save question" aria-pressed="'+!!r.saved+'"')}</div>
 <h3>${esc(q.text)}</h3>
 <div class="mu">${priority} · ${q.count} confirmed · ${esc(q.marks)} ${/^\d+( \/ \d+)*$/.test(q.marks)?'marks':''}</div>
 <details><summary>${q.count?'Related papers':'Evidence'} · View sources</summary>
 <p>${esc([q.years,q.status,q.note].filter(Boolean).join(' · '))}</p>
 ${q.refs.map(id=>{const s=PYQ_DATA[c].sources[id];return `<p>${safeUrl(s.url)?ext(s.url,id+' ↗','btn'):id} ${esc(s.label+' · '+s.status)}</p>`}).join('')}</details>
 ${v.writing?`<textarea data-pq-answer="${q.id}" aria-label="Your answer" placeholder="Write your answer here. Saved automatically.">${esc(r.answer)}</textarea>
 <div class="row">${['Needs revision','Partly confident','Confident'].map(t=>pqAction('rate:'+t,t,r.rating===t?'cta':'')).join('')}</div>`:
 `<button class="pq-study" ${mapped?'data-pq="topic"':`data-go="subjects/${c}/${destination}"`}>▷ &nbsp; Study topic · ${esc(label)} →</button>${l?.clips[clip]?pqAction('clip','▶ Play segment '+(clip+1)):''}`}
 <div class="row">${pqAction('write',v.writing?'Close answer':r.answer?'Continue answer →':'Practice question →','cta')}${!v.writing?pqAction('rate:Needs revision',r.rating==='Needs revision'?'Remove revision mark':'Mark for revision'):''}
 ${pqAction('pick:'+rows[i-1]?.id,'‹','',i?'aria-label="Previous question"':'disabled')}${pqAction('pick:'+rows[i+1]?.id,'›','',rows[i+1]?'aria-label="Next question"':'disabled')}</div></article>`;
}

// Timed work uses separate answers. A fixed deadline survives reload and navigation.
function pqStart(c,kind){
 const unit=+$('#pq-unit').value;
 const pool=pyqRows(c).filter(q=>q.count&&(kind!=='unit'||q.unit===unit));
 for(let i=pool.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [pool[i],pool[j]]=[pool[j],pool[i]];
 }
 const full=kind==='full',minutes=full?180:kind==='unit'?30:10;
 const marks=full?[...Array(10).fill(1),5,5,5,15,15,15]:Array(Math.min(pool.length,kind==='unit'?6:3)).fill(5);
 const items=marks.map(mark=>{
  const index=pool.findIndex(q=>pqMarks(q).includes(String(mark)));
  const [q]=pool.splice(index<0?0:index,1);
  return {id:q.id,mark};
 });
 return {items,minutes,deadline:Date.now()+minutes*60000,index:0,answers:{},scores:{},title:full?'Full mock':kind==='unit'?'Unit '+unit+' test':'Quick practice'};
}
function pqTest(c){
 const {exam:e,history=[]}=pyqState(c);
 const units=[...new Set(pyqRows(c).filter(q=>q.count).map(q=>q.unit))].sort((a,b)=>a-b);
 if(!e)return `<div class="glass pq-detail"><h3>Choose a timed session</h3>
 <p>Generated from sourced question families. Marks are assigned for practice. Self-assess after submitting. The clock continues while you’re away.</p>
 <div class="row">${pqAction('start:quick','Quick practice · 10 min')}</div>
 <div class="row"><select aria-label="Test unit" id="pq-unit">${units.map(n=>`<option value="${n}">Unit ${n}</option>`).join('')}</select>${pqAction('start:unit','Chapter test · 30 min')}</div>
 <div class="row">${pqAction('start:full','Full mock · 3 hours','cta')} 70 marks · 10 × 1, 3 × 5, 3 × 15</div>
 ${history.slice(-5).reverse().map((h,i)=>pqAction('review:'+(history.length-i-1),esc(h.title)+' · '+esc(h.score)+'/'+esc(h.total)+' · Review')).join('')}</div>`;
 if(!e.done&&Date.now()>=e.deadline){e.done=true;save()}
 if(!e.done)pyqTimer=setInterval(()=>{
  if(Date.now()>=e.deadline){e.done=true;save();pqRefresh()}
  else if($('#pq-time'))$('#pq-time').textContent=clockTime(Math.ceil((e.deadline-Date.now())/1000));
 },500);
 const item=e.items[e.index],q=pyqRows(c).find(x=>x.id===item.id);
 const total=e.items.reduce((s,t)=>s+t.mark,0),score=e.items.reduce((s,t)=>s+(e.scores[t.id]||0),0);
 const answered=e.items.filter(t=>e.answers[t.id]?.trim()).length;
 return `<div class="glass pq-detail"><div class="pq-top"><b>${esc(e.title)} · <span id="pq-count">${answered}</span>/${e.items.length} answered</b>
 ${e.done?`<b>Self-assessed · ${score}/${total}</b>`:`<b id="pq-time">${clockTime(Math.ceil((e.deadline-Date.now())/1000))}</b>`}</div>
 <div class="row">${e.items.map((x,i)=>pqAction('index:'+i,(i+1)+(e.answers[x.id]?.trim()?' ✓':''),i===e.index?'cta':'')).join('')}</div>
 <div class="k">Question ${e.index+1} · ${item.mark===1?'1 mark · Answer one key point only':item.mark===5?'5 marks · Give a concise explanation':'15 marks · Develop a full answer with examples'}</div><h3>${esc(q.text)}</h3>
 <textarea data-pq-test aria-label="Test answer" ${e.done?'readonly':''} placeholder="Write your answer…">${esc(e.answers[q.id])}</textarea>
 <div class="row">${e.done?`<label>Self-score <select data-pq-field="score">${Array.from({length:item.mark+1},(_,n)=>`<option ${e.scores[q.id]===n?'selected':''}>${n}</option>`).join('')}</select> / ${item.mark}</label>${pqAction('weak','Add to revision')}`:''}
 ${e.index?pqAction('index:'+(e.index-1),'Previous'):''}${e.index<e.items.length-1?pqAction('index:'+(e.index+1),'Next →','cta'):''}
 ${e.done?pqAction('archive','Save result & new test'):pqAction('submit','Submit test')}</div></div>`;
}
function pqRefresh(){
 clearInterval(pyqTimer);
 const [,c,mode]=route.split('/');
 $('#pq').outerHTML=pyqPage(c,mode);
}
function pqHandle(action,value){
 const [,c,mode='all']=route.split('/');
 const p=pyqState(c),e=p.exam;
 const commit=()=>{st.pyq[c]=p;if(['answer','rate','submit','score'].includes(action))markStudyDay();save()};
 const finish=()=>{commit();pqRefresh()};
 if(action==='subject')return go('bank/'+value+(mode==='test'?'/test':''));
 const record=id=>{p.records??={};return p.records[id]??={}};
 if(mode==='test'){
  if(action==='review'&&!e)p.exam=p.history.splice(+value,1)[0];
  else if(action==='start'&&!e)p.exam=pqStart(c,value);
  else if(!e)return;
  else if(!e.done&&Date.now()>=e.deadline)e.done=true;
  else if(action==='index')e.index=+value;
  else if(action==='answer'&&!e.done){e.answers[e.items[e.index].id]=value;
   $('#pq-count').textContent=e.items.filter(x=>e.answers[x.id]?.trim()).length;
   $('#pq [data-pq^="index:"].cta').textContent=(e.index+1)+(value.trim()?' ✓':'');
   return commit()}
  else if(action==='submit'&&!e.done)return ask('<h3>Submit this test?</h3><p>Answers will be locked for self-assessment.</p>','Submit',()=>{e.done=true;finish()});
  else if(action==='score'&&e.done)e.scores[e.items[e.index].id]=+value;
  else if(action==='weak'&&e.done){record(e.items[e.index].id).rating='Needs revision';toast('Added to revision')}
  else if(action==='archive'&&e.done){
   p.history??=[];
   p.history.push({...e,score:e.items.reduce((s,x)=>s+(e.scores[x.id]||0),0),total:e.items.reduce((s,x)=>s+x.mark,0)});
   delete p.exam;
  }
  return finish();
 }
 const v=pqView(c,mode),list=pqList(c,mode,v),q=list.find(x=>x.id===v.id)||list[0];
 v.id=q?.id;
 if(action==='topic'){
  go('subjects/'+c+'/planned');
  const link=document.querySelector('.path-step [data-go="bank/'+c+'/u'+q.unit+'"]');
  const step=link?.closest('.path-step');
  if(step){
   const select=step.parentElement.previousElementSibling?.querySelector('select');
   if(step.hidden&&select){
    select.selectedIndex=Math.floor([...step.parentElement.children].indexOf(step)/(matchMedia('(max-width:660px)').matches?3:4));
    select.dispatchEvent(new Event('change'));
   }
   step.scrollIntoView({block:'center'});
   link.focus({preventScroll:true});
  }
  return;
 }
 if(action==='clip'&&courseOf(c)){
  const k=courseOf(c),index=pyqClipIndex(k,q);
  go(coursePath(c,pyqLesson(k,q).id));
  document.querySelector('.course-clips [data-course-clip="'+index+'"]')?.click();
  $('#course-player')?.scrollIntoView({block:'center'});
  return;
 }
 if(action==='reset')Object.assign(v,{unit:'',marks:'',search:'',tab:'All questions',id:null,writing:false});
 if(['tab','unit','marks','search'].includes(action))Object.assign(v,{[action]:value,id:null,writing:false});
 if(action==='pick')v.id=value;
 if(action==='save')record(value).saved=!record(value).saved;
 if(action==='write')v.writing=!v.writing;
 if(action==='rate'){
  const r=record(q.id);
  r.rating=r.rating===value?'':value;
 }
 if(action==='answer')record(q.id).answer=value;
 const next=pqList(c,mode,v);
 v.id=next.find(x=>x.id===v.id)?.id||next[0]?.id;
 p.views??={};p.views[mode]=v;
 commit();
 if(action!=='answer')pqRefresh();
}
document.addEventListener('click',event=>{
 const b=event.target.closest('#pq [data-pq]');
 if(b)pqHandle(...b.dataset.pq.split(':'));
});
document.addEventListener('change',({target:t})=>{
 if(t.matches('#pq select[data-pq-field]'))pqHandle(t.dataset.pqField,t.value);
});
document.addEventListener('input',({target:t})=>{
 if(t.matches('#pq textarea'))pqHandle('answer',t.value);
 if(t.matches('#pq input[type=search]')){
  const pos=t.selectionStart;
  pqHandle('search',t.value);
  const input=$('#pq input[type=search]');
  input.focus({preventScroll:true});input.setSelectionRange(pos,pos);
 }
});
