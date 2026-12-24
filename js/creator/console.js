/* Owner tools. The database checks the owner role again on every request made here. */
const CONSOLE_TABS=[['overview','Overview'],['students','Students'],['studio','Course Studio'],['notes','Notes Manager'],['diagnostics','Diagnostics']];
const CONSOLE_REPO_URL='https://github.com/Eiladri/CSBS-5th-sem';
const CONSOLE_DEPLOY_URL='https://vercel.com/design-your-life1/csbs-5th-sem/deployments';

function renderConsole(tab='overview'){
 if(!account.isOwner)return '';
 const active=CONSOLE_TABS.some(([k])=>k===tab)?tab:'overview';
 const tabs=`<nav class="console-tabs" aria-label="Creator Console sections">${CONSOLE_TABS.map(([k,label])=>`<button data-go="console/${k}" ${active===k?'aria-current="page"':''}>${label}</button>`).join('')}</nav>`;
 let body='';
 if(active==='overview')body=renderConsoleOverview();
 else if(active==='students')body=renderConsoleStudents();
 else if(active==='studio')body=renderConsoleStudio();
 else if(active==='notes')body=typeof subjectNotes!=='undefined'?subjectNotes.renderManager():'';
 else body=renderConsoleDiagnostics();
 return head('Creator console','Manage courses, PDF notes, student access, and media diagnostics.')+tabs+body;
}

function renderConsoleOverview(){
 const courses=THEORY.map(c=>({c,k:courseView(c)||loadedCourses.get(c)}));
 const totalChapters=courses.reduce((s,{k})=>s+(k?.units?.length||0),0);
 const allLessons=courses.flatMap(({k})=>k?.lessons||[]);
 const available=allLessons.filter(l=>l.clips?.length>0).length;
 const pending=allLessons.length-available;
 return `<div class="console-kpis">
  <div class="glass console-kpi"><span class="k">Subjects</span><b>${THEORY.length}</b></div>
  <div class="glass console-kpi"><span class="k">Chapters</span><b>${totalChapters}</b></div>
  <div class="glass console-kpi"><span class="k">Lessons ready</span><b>${available} / ${allLessons.length}</b></div>
  <div class="glass console-kpi"><span class="k">Pending videos</span><b>${pending}</b></div>
  <div class="glass console-kpi"><span class="k">Approved students</span><b id="ov-students">…</b></div>
 </div>
 <div class="glass student-section"><h3>Quick actions</h3>
  <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:flex-start;">
   <button class="cta" data-go="console/studio">Open Course Studio</button>
   <button class="btn" data-go="console/notes">Manage notes</button>
   <button class="btn" data-go="console/students">Manage students</button>
   <button class="btn" data-go="console/diagnostics">Run diagnostics</button>
   <button class="btn" data-a="previewStudent">Preview as student</button>
  </div>
 </div>
 <section class="glass student-section"><h3>Subject readiness</h3>${courses.map(({c,k})=>{
  const ls=k?.lessons||[],ready=ls.filter(l=>l.clips?.length>0).length;
  return `<div class="ready-row">${tag(c)}<div><strong>${esc(k?.title||S[c]?.[0]||c)}</strong><small class="mu">${k?`${k.units.length} chapters · ${ready}/${ls.length} lessons with video`:'Not loaded'}</small></div><button class="btn" data-go="console/studio/${c}">Edit</button></div>`;
 }).join('')}</section>
 <section class="glass student-section console-dev-section" aria-labelledby="console-dev-heading">
  <h3 id="console-dev-heading">Development</h3>
  <p class="mu console-dev-sub">Manage source code and deployments.</p>
  <div class="console-dev-grid">
   <a class="console-dev-card" href="${CONSOLE_REPO_URL}" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository — Source code, branches and pull requests (opens in a new tab)">
    <span class="console-dev-icon" aria-hidden="true"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg></span>
    <span class="console-dev-body">
     <strong>GitHub Repository</strong>
     <small class="mu">Source code, branches and pull requests.</small>
     <span class="console-dev-cta">Open repository <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg></span>
    </span>
   </a>
   <a class="console-dev-card" href="${CONSOLE_DEPLOY_URL}" target="_blank" rel="noopener noreferrer" aria-label="Vercel Deployments — Production builds and preview deployments (opens in a new tab)">
    <span class="console-dev-icon" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L24 22H0L12 2z"/></svg></span>
    <span class="console-dev-body">
     <strong>Vercel Deployments</strong>
     <small class="mu">Production builds and preview deployments.</small>
     <span class="console-dev-cta">View deployments <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"/><path d="M8 7h9v9"/></svg></span>
    </span>
   </a>
  </div>
 </section>`;
}

function renderConsoleStudents(){
 return `<div class="console-grid"><section class="glass student-section"><h3>Classmates</h3>
  <p class="mu">Enter the Google address a classmate signs in with. No email is sent, so share the site link yourself.</p>
  <form id="invite-form" class="invite-form"><input id="invite-email" type="email" required maxlength="254" autocomplete="off" aria-label="Classmate’s Google email" placeholder="classmate@gmail.com"><button class="cta">Approve</button></form>
  <div id="roster" aria-live="polite"><p class="mu">Loading the list…</p></div></section>
  <div><section class="glass student-section"><h3>Student preview</h3><p class="mu">Opens the student site as a new classmate would see it. Your own progress is not touched.</p><button class="cta" data-a="previewStudent">Preview as student</button></section></div></div>`;
}

function renderConsoleDiagnostics(){
 const courses=THEORY.map(c=>({c,k:courseView(c)||loadedCourses.get(c)}));
 return `<section class="glass student-section" style="margin-bottom:16px;"><h3>Curriculum &amp; provider status</h3>
  ${courses.map(({c,k})=>{
   const ls=k?.lessons||[],ready=ls.filter(l=>l.clips?.length>0).length,pend=ls.length-ready;
   const providers=Object.values(k?.media||{}).map(m=>m.provider||(m.local?'private-stream/local':'private-stream')).join(', ')||'none';
   return `<div class="ready-row">${tag(c)}<div><strong>${esc(k?.title||c)}</strong><small class="mu">${k?`${k.units.length} chapters · ${ready} ready, ${pend} pending · provider: ${esc(providers)}`:'Missing course data'}</small></div></div>`;
  }).join('')}
 </section>${mediaPanel()}`;
}

function renderConsoleStudio(){
 return `<div class="studio-shell" id="course-studio">
  <aside class="glass student-section"><h3>Curriculum</h3>
   <label style="display:block;margin-bottom:8px;">Subject <select id="cs-subject" style="width:100%;">${THEORY.map(c=>`<option value="${c}">${c} — ${esc(S[c]?.[0]||c)}</option>`).join('')}</select></label>
   <input id="cs-search" type="search" placeholder="Search lessons…" aria-label="Search lessons" style="width:100%;margin-bottom:10px;">
   <div id="cs-tree" class="studio-tree"></div>
  </aside>
  <section class="glass student-section" id="cs-editor">
   <div class="row" style="align-items:center;margin-bottom:8px;">
    <div><div class="k" id="cs-crumb">Select a lesson</div><h3 id="cs-lesson-title" style="margin:2px 0 0;">Course Studio</h3></div>
    <span id="cs-dirty" class="mu"></span>
   </div>
   <details style="margin-bottom:12px;"><summary class="mu">Publishing workflow</summary><p class="mu" style="margin-top:6px;">Configure → Validate → Preview → Export JSON/CSV → <code>node tools/courses/import.cjs &lt;file&gt; --dry-run</code> → Commit &amp; deploy. Browser exports do not modify deployed files.</p></details>
   <div id="cs-cn-guard" class="mu" style="display:none;padding:10px;border:1px solid var(--line);border-radius:10px;margin-bottom:12px;">CN uses private-stream HTML5 playback. YouTube edits are disabled for CN to protect existing student progress.</div>
   <div id="cs-form-area" style="display:grid;gap:12px;">
    <label>YouTube Video URL <input id="cs-yt" type="url" style="width:100%;" placeholder="https://www.youtube.com/watch?v=..."></label>
    <div>
     <div class="row" style="margin-bottom:6px;"><strong>Segments</strong><button type="button" class="btn" id="cs-add-seg">+ Add segment</button></div>
     <div id="cs-seg-list" style="display:grid;gap:8px;"></div>
    </div>
    <details><summary>Bulk paste timestamps (<code>HH:MM:SS - HH:MM:SS | Segment title</code>)</summary>
     <textarea id="cs-bulk" rows="4" placeholder="00:05:00 - 00:12:30 | Segment title&#10;00:12:30 - 00:24:10 | Next segment title" style="margin-top:8px;"></textarea>
     <button type="button" class="btn" id="cs-apply-bulk" style="margin-top:6px;">Parse &amp; load segments</button>
    </details>
    <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:flex-start;">
     <button type="button" class="cta" id="cs-validate">Validate</button>
     <button type="button" class="btn" id="cs-preview-btn" disabled>Preview in player</button>
     <button type="button" class="btn" id="cs-export-json" disabled>Export JSON</button>
     <button type="button" class="btn" id="cs-export-csv" disabled>Export CSV</button>
     <button type="button" class="btn" id="cs-export-batch" disabled>Export batch JSON</button>
    </div>
    <div id="cs-output" aria-live="polite"></div>
    <div id="cs-preview-wrap" style="display:none;">
     <div class="k" style="margin-bottom:6px;">EMBEDDED PREVIEW (DOES NOT SAVE STUDENT PROGRESS)</div>
     <div class="studio-preview-box"><div id="cs-yt-mount" style="width:100%;height:100%;"></div></div>
    </div>
   </div>
  </section>
 </div>`;
}

async function mountConsole(tab='overview',param=''){
 if(!account.isOwner)return;
 const active=CONSOLE_TABS.some(([k])=>k===tab)?tab:'overview';
 if(active==='overview'){
  try{
   const rows=await account.roster();
   const el=$('#ov-students');
   if(el)el.textContent=String(rows.filter(r=>r.role==='student').length);
  }catch{const el=$('#ov-students');if(el)el.textContent='—';}
  return;
 }
 if(active==='students'){
  const box=$('#roster'),form=$('#invite-form'),live=()=>box?.isConnected&&account.isOwner;
  const when=t=>t?new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}).format(new Date(t)):'';
  async function load(){
   try{
    const rows=await account.roster();
    if(!live())return;
    const students=rows.filter(r=>r.role==='student');
    box.innerHTML=`<p class="mu">${students.length?plural(students.length,'classmate')+' approved · '+students.filter(r=>r.joined).length+' signed in':'No classmates approved yet.'}</p>`+
     students.map(r=>`<div class="member-row"><div><strong>${esc(r.email)}</strong><small class="mu">${r.last_saved?'Last saved '+when(r.last_saved):r.joined?'Signed in, nothing saved yet':'Not signed in yet'}</small></div><button data-revoke="${esc(r.email)}">Remove</button></div>`).join('');
   }catch{if(live()){box.innerHTML='<p>The list could not be loaded.</p><button data-roster-retry>Try again</button>'}}
  }
  form.onsubmit=async e=>{
   e.preventDefault();
   const input=$('#invite-email'),button=form.querySelector('button'),email=input.value.trim().toLowerCase();
   button.disabled=true;
   try{await account.invite(email);if(!live())return;input.value='';toast(email+' approved');await load()}
   catch(err){if(live())toast(err?.code==='23505'?'That address is already approved.':'Not approved. Check the address and your connection.')}
   finally{button.disabled=false}
  };
  box.onclick=e=>{
   if(e.target.closest('[data-roster-retry]'))return load();
   const email=e.target.closest('[data-revoke]')?.dataset.revoke;
   if(email)ask(`<h3>Remove ${esc(email)}?</h3><p class="mu">They lose access straight away. Their progress is kept and returns if you approve them again.</p>`,'Remove access',()=>{
    account.revoke(email).then(()=>toast('Access removed'),()=>toast('Not removed. Try again.')).then(()=>{if(live())load()});
   });
  };
  load();
  return;
 }
 if(active==='studio')mountCourseStudio(param);
 if(active==='notes'&&typeof subjectNotes!=='undefined')subjectNotes.mountManager();
}

function mountCourseStudio(initialSubject=''){
 const root=$('#course-studio');
 if(!root||!account.isOwner)return;
 const subSel=$('#cs-subject'),tree=$('#cs-tree'),ytInput=$('#cs-yt'),segList=$('#cs-seg-list');
 if(initialSubject&&THEORY.includes(initialSubject))subSel.value=initialSubject;
 const out=$('#cs-output'),dirtyEl=$('#cs-dirty'),cnGuard=$('#cs-cn-guard'),formArea=$('#cs-form-area');
 const btnVal=$('#cs-validate'),btnPrev=$('#cs-preview-btn'),btnJson=$('#cs-export-json'),btnCsv=$('#cs-export-csv'),btnBatch=$('#cs-export-batch');
 const getCourse=c=>courseView(c)||loadedCourses.get(c);
 const parseTime=v=>{
  const s=String(v||'').trim();
  if(/^\d+(\.\d+)?$/.test(s))return Number(s);
  const m=s.match(/^(?:(\d+):)?([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/);
  return m?Number(m[1]||0)*3600+Number(m[2])*60+Number(m[3]):NaN;
 };
 let state={subject:subSel.value,chapter:1,lessonId:'',segments:[],dirty:false,validated:null,batch:new Map(),previewYt:null};

 function markDirty(v=true){state.dirty=v;dirtyEl.textContent=v?'Unsaved draft changes':'';}
 function renderTree(){
  const k=getCourse(state.subject);
  if(!k){tree.innerHTML='<p class="mu">No course loaded.</p>';return;}
  if(!state.lessonId||!k.lessons.some(l=>l.id===state.lessonId)){
   state.chapter=k.units[0]?.number||1;
   state.lessonId=k.units[0]?.lessons[0]?.id||'';
   loadLesson(state.chapter,state.lessonId,true);
  }
  const q=($('#cs-search')?.value||'').trim().toLowerCase();
  tree.innerHTML=k.units.map(u=>{
   const ls=u.lessons.filter(l=>!q||l.title.toLowerCase().includes(q)||l.id.toLowerCase().includes(q));
   if(q&&!ls.length)return '';
   return `<details ${u.number===state.chapter||q?'open':''}><summary><strong>Ch ${u.number}</strong> · ${esc(u.title)}</summary>
   <div style="display:grid;gap:4px;margin-top:6px;">${ls.map(l=>{
    const has=l.clips?.length>0||state.batch.has(l.id);
    return `<button type="button" class="studio-lesson-btn" data-ch="${u.number}" data-lid="${esc(l.id)}" aria-current="${l.id===state.lessonId?'true':'false'}"><span>${esc(l.title)}</span><small class="mu">${has?'Ready':'Pending'}</small></button>`;
   }).join('')}</div></details>`;
  }).join('')||'<p class="mu">No matching lessons.</p>';
 }
 function loadLesson(ch,lid,force=false){
  if(!force&&state.dirty&&!confirm('Discard unsaved changes for the current lesson?'))return;
  state.chapter=ch;state.lessonId=lid;state.validated=null;markDirty(false);
  btnPrev.disabled=true;btnJson.disabled=true;btnCsv.disabled=true;out.innerHTML='';
  $('#cs-preview-wrap').style.display='none';
  try{state.previewYt?.destroy?.()}catch{} state.previewYt=null;
  const k=getCourse(state.subject),l=k?.lessons.find(x=>x.id===lid);
  $('#cs-crumb').textContent=`${state.subject} · Chapter ${ch} · ${lid}`;
  $('#cs-lesson-title').textContent=l?.title||lid;
  const isCn=state.subject==='CN';
  cnGuard.style.display=isCn?'block':'none';
  formArea.style.display=isCn?'none':'grid';
  if(isCn)return;
  const saved=state.batch.get(lid);
  if(saved){
   ytInput.value=saved.videoUrl;
   state.segments=saved.segments.map(s=>({...s}));
  }else{
   const firstClip=l?.clips?.[0];
   const src=firstClip&&mediaSource(k,firstClip);
   ytInput.value=src?.provider==='youtube'?src.url:'';
   state.segments=(l?.clips||[]).map(c=>({title:c.title||l.title,start:clockTime(c.start),end:clockTime(c.end)}));
   if(!state.segments.length)state.segments.push({title:l?.title||'Segment 1',start:'00:00:00',end:'00:05:00'});
  }
  renderSegments();
  renderTree();
 }
 function renderSegments(){
  segList.innerHTML=state.segments.map((s,i)=>{
   const st=parseTime(s.start),en=parseTime(s.end),dur=!Number.isNaN(st)&&!Number.isNaN(en)&&en>st?clockTime(Math.round(en-st)):'—';
   return `<div class="studio-seg-row" data-idx="${i}">
    <input type="text" data-f="title" value="${esc(s.title)}" placeholder="Segment title" aria-label="Segment title">
    <input type="text" data-f="start" value="${esc(s.start)}" placeholder="00:00:00" aria-label="Start time">
    <input type="text" data-f="end" value="${esc(s.end)}" placeholder="00:05:00" aria-label="End time">
    <small class="mu">${dur}</small>
    <button type="button" class="btn" data-mv="-1" ${i===0?'disabled':''} aria-label="Move up">↑</button>
    <button type="button" class="btn" data-rm aria-label="Remove">✕</button>
   </div>`;
  }).join('');
 }

 subSel.onchange=()=>{state.subject=subSel.value;state.lessonId='';renderTree();};
 if($('#cs-search'))$('#cs-search').oninput=()=>renderTree();
 tree.onclick=e=>{
  const b=e.target.closest('[data-lid]');
  if(b)loadLesson(Number(b.dataset.ch),b.dataset.lid);
 };
 ytInput.oninput=()=>markDirty(true);
 segList.oninput=e=>{
  const row=e.target.closest('.studio-seg-row'),f=e.target.dataset.f;
  if(!row||!f)return;
  state.segments[Number(row.dataset.idx)][f]=e.target.value;
  markDirty(true);
 };
 segList.onclick=e=>{
  const row=e.target.closest('.studio-seg-row');
  if(!row)return;
  const idx=Number(row.dataset.idx);
  if(e.target.closest('[data-rm]')){state.segments.splice(idx,1);markDirty(true);renderSegments();}
  else if(e.target.closest('[data-mv]')){
   const dir=Number(e.target.closest('[data-mv]').dataset.mv),ni=idx+dir;
   if(ni>=0&&ni<state.segments.length){[state.segments[idx],state.segments[ni]]=[state.segments[ni],state.segments[idx]];markDirty(true);renderSegments();}
  }
 };
 $('#cs-add-seg').onclick=()=>{state.segments.push({title:`Segment ${state.segments.length+1}`,start:'00:00:00',end:'00:05:00'});markDirty(true);renderSegments();};
 $('#cs-apply-bulk').onclick=()=>{
  const lines=$('#cs-bulk').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(!lines.length)return;
  state.segments=lines.map((line,i)=>{
   const parts=line.split('|'),range=(parts[0]||'').split(/\s*[-–]\s*/);
   return {title:(parts[1]||`Segment ${i+1}`).trim(),start:(range[0]||'').trim(),end:(range[1]||'').trim()};
  });
  markDirty(true);renderSegments();
 };
 btnVal.onclick=()=>{
  const ytId=extractYouTubeId(ytInput.value.trim()),errors=[];
  if(!ytId)errors.push('Invalid YouTube URL or video ID.');
  if(!state.segments.length)errors.push('Add at least one segment.');
  const clean=state.segments.map((s,i)=>{
   const st=parseTime(s.start),en=parseTime(s.end);
   if(!s.title.trim())errors.push(`Segment ${i+1}: title is required.`);
   if(Number.isNaN(st)||st<0)errors.push(`Segment ${i+1}: invalid start time.`);
   if(Number.isNaN(en)||en<=st)errors.push(`Segment ${i+1}: end time must be greater than start time.`);
   return {title:s.title.trim(),start:s.start.trim(),end:s.end.trim(),startSec:st,endSec:en};
  });
  if(errors.length){
   state.validated=null;btnPrev.disabled=true;btnJson.disabled=true;btnCsv.disabled=true;
   out.innerHTML=`<p class="mu" style="color:var(--bad,#e5534b);">${errors.map(esc).join('<br>')}</p>`;
   return;
  }
  const payload={subject:state.subject,chapter:state.chapter,lesson:state.lessonId,videoUrl:`https://www.youtube.com/watch?v=${ytId}`,videoId:ytId,segments:clean.map(({title,start,end})=>({title,start,end})),preview:{startSec:clean[0].startSec,endSec:clean[0].endSec}};
  state.validated=payload;
  state.batch.set(state.lessonId,payload);
  markDirty(false);
  btnPrev.disabled=false;btnJson.disabled=false;btnCsv.disabled=false;btnBatch.disabled=false;
  out.innerHTML=`<p class="mu">✓ Validated ${clean.length} segment(s) for ${esc(state.lessonId)} (${esc(ytId)}).</p>`;
  renderTree();
 };
 btnPrev.onclick=()=>{
  if(!state.validated)return;
  $('#cs-preview-wrap').style.display='block';
  try{state.previewYt?.destroy?.()}catch{}
  loadYouTubeAPI().then(YT=>{
   state.previewYt=new YT.Player('cs-yt-mount',{videoId:state.validated.videoId,playerVars:{start:Math.floor(state.validated.preview.startSec),end:Math.ceil(state.validated.preview.endSec),rel:0,modestbranding:1,playsinline:1}});
  }).catch(()=>{out.innerHTML='<p class="mu">Could not load YouTube preview.</p>';});
 };
 const saveFile=(name,content,type)=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type}));
  a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 };
 btnJson.onclick=()=>{if(state.validated){const {preview,...p}=state.validated;saveFile(`${p.subject}-${p.lesson}.json`,JSON.stringify(p,null,2),'application/json');}};
 btnBatch.onclick=()=>{if(state.batch.size){const list=[...state.batch.values()].map(({preview,...p})=>p);saveFile(`${state.subject}-batch.json`,JSON.stringify(list,null,2),'application/json');}};
 btnCsv.onclick=()=>{
  if(!state.validated)return;
  const p=state.validated,k=getCourse(p.subject),u=k?.units.find(x=>x.number===p.chapter),l=u?.lessons.find(x=>x.id===p.lesson);
  const rows=[['course_id','subject','course_title','unit_number','unit_title','lesson_id','lesson_title','segment_number','segment_title','asset_id','source_type','source_ref','source_title','playback_start','playback_end'].join(',')];
  p.segments.forEach((seg,i)=>rows.push([k?.id||p.subject.toLowerCase(),p.subject,`"${k?.title||p.subject}"`,p.chapter,`"${u?.title||'Unit '+p.chapter}"`,p.lesson,`"${l?.title||p.lesson}"`,i+1,`"${seg.title}"`,`${p.subject.toLowerCase()}-yt-${p.videoId}`,'youtube',p.videoId,`"${l?.title||seg.title}"`,seg.start,seg.end].join(',')));
  saveFile(`${p.subject}-${p.lesson}.csv`,rows.join('\n'),'text/csv');
 };
 renderTree();
}
