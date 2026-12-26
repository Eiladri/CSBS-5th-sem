/* Owner tools. The database checks the owner role again on every request made here. */
const CONSOLE_TABS=[['overview','Overview'],['students','Students'],['studio','Course Studio'],['import','Import CSV'],['notes','Notes Manager'],['diagnostics','Diagnostics']];
const CONSOLE_REPO_URL='https://github.com/Eiladri/CSBS-5th-sem';
const CONSOLE_DEPLOY_URL='https://vercel.com/design-your-life1/csbs-5th-sem/deployments';

function consoleCsvDeps(){
 return {
  THEORY:typeof THEORY!=='undefined'?THEORY:undefined,
  S:typeof S!=='undefined'?S:undefined,
  account:typeof account!=='undefined'?account:undefined,
  courseView:typeof courseView==='function'?courseView:undefined,
  loadedCourses:typeof loadedCourses!=='undefined'?loadedCourses:undefined,
  esc:typeof esc==='function'?esc:undefined,
  ask:typeof ask==='function'?ask:undefined,
  extractYouTubeId:typeof extractYouTubeId==='function'?extractYouTubeId:undefined
 };
}

function renderConsole(tab='overview',param=''){
 if(!account.isOwner)return '';
 const active=CONSOLE_TABS.some(([k])=>k===tab)?tab:'overview';
 const tabs=`<nav class="console-tabs" aria-label="Creator Console sections">${CONSOLE_TABS.map(([k,label])=>`<button data-go="console/${k}" ${active===k?'aria-current="page"':''}>${label}</button>`).join('')}</nav>`;
 let body='';
 if(active==='overview')body=renderConsoleOverview();
 else if(active==='students')body=renderConsoleStudents();
 else if(active==='studio')body=renderConsoleStudio();
 else if(active==='import')body=typeof csvImporter!=='undefined'?csvImporter.renderPanel(param,consoleCsvDeps()):'';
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
 const kpiStrip=[
  `Subjects: <b>${THEORY.length}</b>`,
  `Chapters: <b>${totalChapters}</b>`,
  `Lessons ready: <b>${available}/${allLessons.length}</b>`,
  `Pending videos: <b>${pending}</b>`,
  `Students: <b id="ov-students">…</b>`
 ].join('<span class="meta-sep" aria-hidden="true">·</span>');
 return `<section class="glass student-section console-readiness"><h3>Subject readiness</h3>${courses.map(({c,k})=>{
  const ls=k?.lessons||[],ready=ls.filter(l=>l.clips?.length>0).length;
  return `<div class="ready-row">${tag(c)}<div><strong>${esc(k?.title||S[c]?.[0]||c)}</strong><small class="mu">${k?`${k.units.length} chapters · ${ready}/${ls.length} lessons with video`:'Not loaded'}</small></div><button class="btn" data-go="console/studio/${c}">Edit</button></div>`;
 }).join('')}</section>
 <div class="home-meta-strip console-meta-strip" aria-label="Workspace summary">${kpiStrip}</div>
 <div class="console-quick-row">
  <button class="cta" data-go="console/studio">Open Course Studio</button>
  <button class="btn" data-go="console/import">Import Course CSV</button>
  <button class="btn" data-a="previewStudent">Preview as student</button>
 </div>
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
 return `<section class="glass student-section"><h3>Classmates</h3>
  <p class="mu">Enter the Google address a classmate signs in with. No email is sent, so share the site link yourself.</p>
  <form id="invite-form" class="invite-form"><input id="invite-email" type="email" required maxlength="254" autocomplete="off" aria-label="Classmate’s Google email" placeholder="classmate@gmail.com"><button class="cta">Approve</button></form>
  <div id="roster" aria-live="polite"><p class="mu">Loading the list…</p></div>
  <div class="console-preview-row"><div><strong>Student preview</strong><p class="mu">Opens the student site as a new classmate would see it. Your own progress is not touched.</p></div><button class="btn" data-a="previewStudent">Preview as student</button></div>
 </section>`;
}

function renderConsoleDiagnostics(){
 const courses=THEORY.map(c=>({c,k:courseView(c)||loadedCourses.get(c)}));
 return `<section class="glass student-section console-diag-status"><h3>Curriculum &amp; provider status</h3>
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
    <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap;"><span id="cs-dirty" class="mu"></span><button type="button" class="btn" id="cs-import-csv-btn" data-go="console/import">Import Course CSV</button></div>
   </div>
   <details style="margin-bottom:12px;"><summary class="mu">Publishing workflow</summary><p class="mu" style="margin-top:6px;">Configure → Validate → Preview → Export JSON/CSV or Export full course JSON → <code>node tools/courses/import.cjs &lt;file&gt; --dry-run</code> → Commit &amp; deploy. Browser exports do not modify deployed files or publish anything.</p></details>
   <div class="studio-meta" id="cs-meta">
    <label>Lesson title <input id="cs-lesson-title-input" type="text" placeholder="Lesson title"></label>
    <label>Learning objectives <textarea id="cs-objectives" rows="3" placeholder="What should the student be able to explain or do after this lesson?"></textarea></label>
   </div>
   <div id="cs-cn-guard" class="mu" style="display:none;padding:10px;border:1px solid var(--line);border-radius:10px;margin-bottom:12px;">CN uses private-stream HTML5 playback. YouTube segment edits are disabled for CN to protect existing student progress. Curriculum order and lesson title/objective edits apply only to the Studio draft until exported and imported.</div>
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
   </div>
   <div class="studio-actions">
    <div id="cs-pub-status" class="studio-pub-status" aria-live="polite"></div>
    <div id="cs-pub-meta" class="mu studio-pub-meta"></div>
    <div class="row studio-action-row">
     <button type="button" class="btn" id="cs-save-draft" disabled>Save Draft</button>
     <button type="button" class="btn" id="cs-validate">Validate</button>
     <button type="button" class="cta" id="cs-publish" disabled>Publish Changes</button>
     <button type="button" class="btn" id="cs-history-btn" disabled>Version History</button>
     <button type="button" class="btn" id="cs-export-full" disabled>Export full course JSON</button>
     <button type="button" class="btn" id="cs-preview-btn" disabled>Preview in player</button>
     <button type="button" class="btn" id="cs-export-json" disabled>Export JSON</button>
    </div>
    <details class="studio-export-fold"><summary class="mu">Export options (CSV / Batch)</summary>
     <div class="row studio-action-row">
      <button type="button" class="btn" id="cs-export-csv" disabled>Export CSV</button>
      <button type="button" class="btn" id="cs-export-batch" disabled>Export batch JSON</button>
     </div>
    </details>
   </div>
   <div id="cs-history" class="studio-history" hidden></div>
   <div id="cs-output" aria-live="polite"></div>
   <div id="cs-preview-wrap" style="display:none;">
    <div class="k" style="margin-bottom:6px;">EMBEDDED PREVIEW (DOES NOT SAVE STUDENT PROGRESS)</div>
    <div class="studio-preview-box"><div id="cs-yt-mount" style="width:100%;height:100%;"></div></div>
   </div>
  </section>
  <div id="cs-lesson-menu" class="studio-lesson-menu" role="menu" aria-label="Lesson actions" hidden>
   <button type="button" role="menuitem" data-menu-action="up">Move up</button>
   <button type="button" role="menuitem" data-menu-action="down">Move down</button>
   <button type="button" role="menuitem" class="studio-menu-delete" data-menu-action="delete">Delete lesson</button>
  </div>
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
 if(active==='import'&&typeof csvImporter!=='undefined')csvImporter.mountPanel(param,consoleCsvDeps());
 if(active==='notes'&&typeof subjectNotes!=='undefined')subjectNotes.mountManager();
}

/* Dynamic curriculum draft helpers (pure; used by mountCourseStudio and unit tests).
   A draft is a deep clone of the built course for one subject. Mutating it never touches the
   published loadedCourses object or any saved student progress (keyed by stable lesson IDs). */
function studioCloneCourse(k){return k?JSON.parse(JSON.stringify(k)):null}
function studioSyncCourse(k){
 if(!k||!Array.isArray(k.units))return k;
 k.units.forEach((u,ui)=>{
  u.number=ui+1;
  if(!Array.isArray(u.lessons))u.lessons=[];
  u.lessons.forEach(l=>{l.unit=u.number;if(!Array.isArray(l.clips))l.clips=[];if(!Array.isArray(l.topics))l.topics=[];if(!Array.isArray(l.resources))l.resources=[]});
 });
 k.lessons=k.units.flatMap(u=>u.lessons);
 return k;
}
function studioFindLesson(k,id){
 if(!k||!Array.isArray(k.units))return null;
 for(const unit of k.units){const index=(unit.lessons||[]).findIndex(l=>l.id===id);if(index>=0)return{unit,index,lesson:unit.lessons[index]}}
 return null;
}
function studioLessonIdPrefix(k){
 const raw=String(k?.id||k?.subject||'course').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');
 return raw||'course';
}
function studioNextLessonId(k,usedIds,reservedIds){
 const prefix=studioLessonIdPrefix(k)+'-l';
 const taken=new Set([...(usedIds||[]),...(reservedIds||[]),...((k?.lessons)||[]).map(l=>l.id)]);
 let max=0;
 for(const id of taken){const s=String(id);if(!s.startsWith(prefix))continue;const rest=s.slice(prefix.length);if(/^\d+$/.test(rest))max=Math.max(max,Number(rest))}
 let candidate='';
 do{max++;candidate=prefix+String(max).padStart(2,'0')}while(taken.has(candidate));
 return candidate;
}
function studioAddLesson(k,unitNumber,usedIds,reservedIds){
 const unit=(k?.units||[]).find(u=>u.number===unitNumber);
 if(!unit)return null;
 const id=studioNextLessonId(k,usedIds,reservedIds);
 usedIds?.add?.(id);
 const num=Number(id.slice(studioLessonIdPrefix(k).length+2))||1;
 const title=`New lesson ${num}`;
 const maxPyq=Math.max(0,...(k.lessons||[]).map(l=>Number(l.pyq)||0));
 const lesson={id,title,topics:[{id:`${id}-t1`,title,objective:''}],clips:[],resources:[],notice:'Video resource pending. Add a video or resource, or replace this notice in the course file.',pyq:maxPyq+1};
 unit.lessons.push(lesson);
 studioSyncCourse(k);
 return lesson;
}
function studioDependents(k,lesson,pyqRowsList){
 const dependents=[],segmentIds=new Set((lesson?.clips||[]).map(c=>c.id));
 (k?.questions||[]).filter(q=>q.lessonId===lesson?.id).forEach(q=>dependents.push(`Question ${q.id} is linked to this lesson`));
 (k?.syllabus?.items||[]).forEach((item,i)=>{if((item.lessons||[]).includes(lesson?.id))dependents.push(`Syllabus item "${item.title||i+1}" includes this lesson`)});
 (k?.sessions||[]).forEach((x,i)=>{if(x===lesson?.id)dependents.push(`Session plan entry ${i+1} uses this lesson`)});
 Object.entries(k?.pyqClips||{}).forEach(([q,clip])=>{if(segmentIds.has(clip))dependents.push(`PYQ ${q} plays segment ${clip} from this lesson`)});
 (pyqRowsList||[]).filter(q=>q.lesson===lesson?.pyq).forEach(q=>dependents.push(`PYQ ${q.id} is mapped to this lesson number`));
 return dependents;
}
function studioDeleteLesson(k,id,pyqRowsList){
 const found=studioFindLesson(k,id);
 if(!found)return null;
 const dependents=studioDependents(k,found.lesson,pyqRowsList);
 const segmentIds=(found.lesson.clips||[]).map(c=>c.id);
 const [lesson]=found.unit.lessons.splice(found.index,1);
 studioSyncCourse(k);
 const remaining=found.unit.lessons;
 const selected=remaining[Math.min(found.index,remaining.length-1)]||null;
 return{lesson,unit:found.unit,index:found.index,dependents,segmentIds,selectedId:selected?.id||'',selectedChapter:found.unit.number};
}
function studioMoveLesson(k,id,dir){
 const found=studioFindLesson(k,id);
 if(!found)return false;
 const ni=found.index+dir;
 if(ni<0||ni>=found.unit.lessons.length)return false;
 const [lesson]=found.unit.lessons.splice(found.index,1);
 found.unit.lessons.splice(ni,0,lesson);
 studioSyncCourse(k);
 return true;
}
function studioDraftIssues(k,pyqRowsList){
 const issues=[];
 if(!k||!Array.isArray(k.units))return['No course is loaded for this subject.'];
 const lessons=k.lessons||k.units.flatMap(u=>u.lessons||[]);
 const lessonIds=new Set(),segmentIds=new Set(),topicIds=new Set();
 const lessonIdRe=/^[a-z0-9]+(-[a-z0-9]+)*$/;
 for(const l of lessons){
  if(!lessonIdRe.test(l.id||''))issues.push(`Lesson "${l.id||'?'}" has an invalid ID.`);
  if(lessonIds.has(l.id))issues.push(`Lesson ID ${l.id} is used more than once.`);else lessonIds.add(l.id);
  if(!String(l.title||'').trim())issues.push(`Lesson ${l.id}: title is required.`);
  if(!(l.clips||[]).length&&!(l.resources||[]).length&&!(l.topics||[]).some(t=>t?.resources?.length)&&!String(l.notice||'').trim())issues.push(`Lesson ${l.id}: has no video, resource or notice, so there is nothing to study.`);
  for(const c of l.clips||[]){if(segmentIds.has(c.id))issues.push(`Segment ID ${c.id} is used more than once.`);else segmentIds.add(c.id)}
  for(const t of l.topics||[]){if(t?.id){if(topicIds.has(t.id))issues.push(`Topic ID ${t.id} is used more than once.`);else topicIds.add(t.id)}}
 }
 (k.questions||[]).forEach(q=>{if(q.lessonId&&!lessonIds.has(q.lessonId))issues.push(`Question ${q.id}: linked lesson "${q.lessonId}" is not in the draft curriculum.`)});
 (k.syllabus?.items||[]).forEach((item,i)=>{(item.lessons||[]).forEach(id=>{if(!lessonIds.has(id))issues.push(`Syllabus item "${item.title||i+1}": lesson "${id}" is not in the draft curriculum.`)})});
 (k.sessions||[]).forEach((x,i)=>{if(x!==null&&x!==undefined&&!lessonIds.has(x))issues.push(`Session plan entry ${i+1}: lesson "${x}" is not in the draft curriculum.`)});
 Object.entries(k.pyqClips||{}).forEach(([q,clip])=>{if(!segmentIds.has(clip))issues.push(`PYQ ${q}: segment "${clip}" is not in the draft curriculum.`)});
 const pyqNums=new Set(lessons.map(l=>l.pyq).filter(n=>Number.isInteger(n)));
 const orphanPyq=new Map();
 (pyqRowsList||[]).forEach(q=>{if(q.lesson&&!pyqNums.has(q.lesson))orphanPyq.set(q.lesson,(orphanPyq.get(q.lesson)||0)+1)});
 orphanPyq.forEach((count,n)=>issues.push(`PYQ data: ${count} question(s) mapped to missing lesson number ${n}. Resolve in data/pyq.js or restore a lesson with that number.`));
 return issues;
}
function studioApplyLessonMetadata(k,id,title,objective){
 const found=studioFindLesson(k,id);
 if(!found)return null;
 const lesson=found.lesson,text=String(title||'').trim();
 if(text)lesson.title=text;
 if(!Array.isArray(lesson.topics)||!lesson.topics.length)lesson.topics=[{id:`${id}-t1`,title:lesson.title,objective:String(objective||'')}];
 else{
  if(lesson.topics.length===1&&text)lesson.topics[0].title=text;
  if(objective!==undefined)lesson.topics[0].objective=String(objective||'');
 }
 if(!(lesson.clips||[]).length&&!(lesson.resources||[]).length&&!String(lesson.notice||'').trim())lesson.notice='Video resource pending. Add a video or resource, or replace this notice in the course file.';
 studioSyncCourse(k);
 return lesson;
}
function studioApplyLessonVideo(k,id,ytId,segments,title){
 const found=studioFindLesson(k,id);
 if(!found)return null;
 const lesson=found.lesson,base=String(k.id||k.subject||'course').toLowerCase();
 /* Course IDs must be lowercase-hyphenated (validator), but YouTube IDs are case-sensitive:
    slug the ID for asset/source keys and keep the original-case ref for playback. */
 const slugId=String(ytId).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'')||'video';
 let srcId=`${base}-yt-${slugId}`,suffix=1;
 const existingSrc=(k.sources||[]).find(s=>s.id===srcId);
 if(existingSrc&&existingSrc.ref!==ytId){do{suffix++;srcId=`${base}-yt-${slugId}-${suffix}`}while((k.sources||[]).some(s=>s.id===srcId&&s.ref!==ytId))}
 const assetId=srcId;
 k.sources=k.sources||[];
 if(!k.sources.some(s=>s.id===srcId))k.sources.push({id:srcId,kind:'youtube',ref:ytId,title:title||lesson.title});
 k.media=k.media||{};
 if(!k.media[assetId])k.media[assetId]={title:title||lesson.title,source:srcId,provider:'youtube'};
 lesson.clips=(segments||[]).map((s,i)=>({id:`${id}-${i}`,title:s.title,asset:assetId,start:s.startSec,end:s.endSec}));
 delete lesson.notice;
 studioSyncCourse(k);
 return{assetId,sourceId:srcId};
}
function studioCleanExportDef(k){
 const def=studioCloneCourse(k);
 if(!def)return def;
 studioSyncCourse(def);
 delete def.lessons;
 delete def.tests;
 let globalIndex=0;
 def.units.forEach(u=>{
  delete u.number;
  (u.lessons||[]).forEach(l=>{
   const pos=globalIndex++;
   delete l.unit;
   delete l.quiz;
   const secs=(l.clips||[]).reduce((s,c)=>s+(Number.isFinite(c.end)&&Number.isFinite(c.start)?c.end-c.start:0),0);
   if(l.minutes==null||(secs>0&&l.minutes===Math.ceil(secs/60)))delete l.minutes;
   if(l.pyq===pos+1)delete l.pyq;
  });
  if(u.test){delete u.test.unit;delete u.test.unitTitle;delete u.test.total;if(u.test.key===u.test.id)delete u.test.key}
 });
 (def.mocks||[]).forEach(m=>delete m.total);
 return def;
}
function studioDefMaps(def){
 const lessons=new Map(),segments=new Map();
 for(const u of def?.units||[])for(const l of u?.lessons||[]){
  lessons.set(l.id,l);
  for(const c of l?.clips||[])segments.set(c.id,{lessonId:l.id,clip:c});
 }
 return{lessons,segments};
}
/* Structural diff between the live published course and the Studio draft, on cleaned
   definitions so derived fields (unit numbers, quiz, minutes) never register as changes.
   Reordering alone produces no modifications: lesson/segment identity is by stable ID. */
function studioPublishDiff(oldK,newK){
 const a=studioDefMaps(studioCleanExportDef(oldK)),b=studioDefMaps(studioCleanExportDef(newK));
 const diff=(ma,mb)=>{const added=[],removed=[],modified=[];
  for(const id of mb.keys())if(!ma.has(id))added.push(id);
  for(const id of ma.keys()){if(!mb.has(id))removed.push(id);else if(JSON.stringify(ma.get(id))!==JSON.stringify(mb.get(id)))modified.push(id)}
  return{added,removed,modified}};
 const L=diff(a.lessons,b.lessons),S=diff(a.segments,b.segments);
 return{lessonsAdded:L.added,lessonsRemoved:L.removed,lessonsModified:L.modified,
        segmentsAdded:S.added,segmentsRemoved:S.removed,segmentsModified:S.modified,
        lessonTitles:Object.fromEntries([...b.lessons.entries()].map(([id,l])=>[id,l.title]))};
}

function mountCourseStudio(initialSubject=''){
 const root=$('#course-studio');
 if(!root||!account.isOwner)return;
 const subSel=$('#cs-subject'),tree=$('#cs-tree'),ytInput=$('#cs-yt'),segList=$('#cs-seg-list');
 if(initialSubject&&THEORY.includes(initialSubject))subSel.value=initialSubject;
 const impBtnInit=$('#cs-import-csv-btn');if(impBtnInit)impBtnInit.dataset.go='console/import/'+subSel.value;
 const out=$('#cs-output'),dirtyEl=$('#cs-dirty'),cnGuard=$('#cs-cn-guard'),formArea=$('#cs-form-area');
 const btnVal=$('#cs-validate'),btnPrev=$('#cs-preview-btn'),btnJson=$('#cs-export-json'),btnCsv=$('#cs-export-csv'),btnBatch=$('#cs-export-batch'),btnFull=$('#cs-export-full'),btnSave=$('#cs-save-draft'),btnPublish=$('#cs-publish'),btnHistory=$('#cs-history-btn');
 const getCourse=c=>courseView(c)||loadedCourses.get(c);
 const parseTime=v=>{
  const s=String(v||'').trim();
  if(/^\d+(\.\d+)?$/.test(s))return Number(s);
  const m=s.match(/^(?:(\d+):)?([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/);
  return m?Number(m[1]||0)*3600+Number(m[2])*60+Number(m[3]):NaN;
 };
 /* Per-subject Studio drafts: clones of the built course. Switching subject/lesson keeps them;
    the published loadedCourses object and saved student progress are never mutated here. */
 const drafts=new Map();
 function reservedProgressIds(c){
  const ids=new Set();
  try{
   if(typeof courseState!=='function')return ids;
   const s=courseState(c);
   Object.keys(s.lessons||{}).forEach(id=>ids.add(id));
   Object.keys(s.playback||{}).forEach(id=>ids.add(String(id).replace(/-\d+$/,'')));
   Object.keys(s.revision||{}).forEach(id=>ids.add(String(id).replace(/-(1|3|7)$/,'')));
  }catch{}
  return ids;
 }
 function draftFor(c){
  if(!drafts.has(c)){
   const src=getCourse(c);
   if(!src)return null;
   const course=studioSyncCourse(studioCloneCourse(src));
   drafts.set(c,{course,buffers:new Map(),batch:new Map(),usedIds:new Set(course.lessons.map(l=>l.id)),dirty:false,savedRevision:null,savedJson:null,remoteLoaded:false,loadingRemote:false,remoteLoadFailed:false,lastLoadAttempt:0,publishedVersion:null,publishedAt:null,publishedRevision:null,busy:null,saveFailed:false,publishFailed:false});
  }
  return drafts.get(c);
 }
 const currentDraft=()=>drafts.get(state.subject);
 const draftCourse=()=>currentDraft()?.course||getCourse(state.subject);
 const safePyqRows=()=>{try{return typeof pyqRows==='function'?(pyqRows(state.subject)||[]):[]}catch{return[]}};
 let state={subject:subSel.value,chapter:1,lessonId:'',segments:[],dirty:false,validated:null,validatedJson:null,batch:new Map(),buffers:new Map(),usedIds:new Set(),openChapters:new Set(),noSelection:false,previewYt:null};
 const initialDraft=draftFor(state.subject);
 if(initialDraft){state.batch=initialDraft.batch;state.buffers=initialDraft.buffers;state.usedIds=initialDraft.usedIds}

 function invalidateValidation(){
  if(state.lessonId&&state.batch.has(state.lessonId))state.batch.delete(state.lessonId);
  state.validated=null;state.validatedJson=null;
  btnPrev.disabled=true;btnJson.disabled=true;btnCsv.disabled=true;btnFull.disabled=true;
  btnBatch.disabled=!state.batch.size;
 }
 function markDirty(v=true){
  state.dirty=v;
  const d=currentDraft();if(d)d.dirty=v;
  dirtyEl.textContent=v?'Unsaved draft changes':'';
  if(v)invalidateValidation();
  try{refreshPubUI()}catch{}
 }
 function captureBuffer(){
  const id=state.lessonId;
  if(!id||!draftCourse()?.lessons.some(l=>l.id===id))return;
  const isCn=state.subject==='CN';
  state.buffers.set(id,{
   title:$('#cs-lesson-title-input')?.value||'',
   objective:$('#cs-objectives')?.value||'',
   yt:isCn?'':ytInput.value,
   segments:isCn?[]:state.segments.map(s=>({...s}))
  });
 }
 function syncMetadata(){
  const id=state.lessonId;
  if(!id)return;
  const title=$('#cs-lesson-title-input')?.value||'',objective=$('#cs-objectives')?.value||'';
  studioApplyLessonMetadata(draftCourse(),id,title,objective);
  const h=$('#cs-lesson-title');if(h)h.textContent=title||id;
 }
 function renderTree(){
  closeLessonMenu();
  const k=draftCourse();
  if(!k){tree.innerHTML='<p class="mu">No course loaded.</p>';return;}
  if(!state.lessonId&&!state.noSelection){
   const firstUnit=k.units.find(u=>u.lessons.length)||k.units[0];
   state.chapter=firstUnit?.number||1;
   state.lessonId=firstUnit?.lessons[0]?.id||'';
   loadLesson(state.chapter,state.lessonId,true);
   if(!state.lessonId)return;
  }
  const q=($('#cs-search')?.value||'').trim().toLowerCase();
  tree.innerHTML=k.units.map(u=>{
   const ls=u.lessons.filter(l=>!q||l.title.toLowerCase().includes(q)||l.id.toLowerCase().includes(q));
   if(q&&!ls.length)return '';
   const open=u.number===state.chapter||state.openChapters.has(u.number)||q;
   return `<details data-chapter="${u.number}" ${open?'open':''}><summary><strong>Ch ${u.number}</strong> · ${esc(u.title)}</summary>
   <div class="studio-tree-body">${ls.map(l=>{
    const has=l.clips?.length>0||state.batch.has(l.id);
    return `<div class="studio-lesson-row"><button type="button" class="studio-lesson-btn" data-ch="${u.number}" data-lid="${esc(l.id)}" aria-current="${l.id===state.lessonId?'true':'false'}"><span>${esc(l.title)}</span><small class="mu">${has?'Ready':'Pending'}</small></button><button type="button" class="btn studio-menu-btn" data-lesson-menu="${esc(l.id)}" data-ch="${u.number}" aria-haspopup="menu" aria-expanded="false" aria-label="Actions for lesson ${esc(l.title)}">⋯</button></div>`;
   }).join('')}${!u.lessons.length?'<p class="mu studio-tree-empty">No lessons yet in this chapter.</p>':''}<button type="button" class="btn studio-add-lesson" data-add-lesson="${u.number}">+ Add lesson block</button></div></details>`;
  }).join('')||'<p class="mu">No matching lessons.</p>';
 }
 function loadLesson(ch,lid,force=false){
  if(lid!==state.lessonId)captureBuffer();
  state.chapter=ch;state.lessonId=lid||'';state.noSelection=!lid;
  state.openChapters.add(ch);
  state.validated=null;state.validatedJson=null;markDirty(false);
  btnPrev.disabled=true;btnJson.disabled=true;btnCsv.disabled=true;btnFull.disabled=true;out.innerHTML='';
  $('#cs-preview-wrap').style.display='none';
  try{state.previewYt?.destroy?.()}catch{} state.previewYt=null;
  const k=draftCourse(),l=lid?k?.lessons.find(x=>x.id===lid):null;
  $('#cs-crumb').textContent=lid?`${state.subject} · Chapter ${ch} · ${lid}`:`${state.subject} · Chapter ${ch} · No lessons`;
  $('#cs-lesson-title').textContent=l?.title||(lid||'No lessons in this chapter');
  const titleInput=$('#cs-lesson-title-input'),objInput=$('#cs-objectives');
  if(titleInput){titleInput.value=l?.title||'';titleInput.disabled=!l}
  if(objInput){objInput.value=l?.topics?.[0]?.objective||'';objInput.disabled=!l}
  const isCn=state.subject==='CN';
  cnGuard.style.display=isCn?'block':'none';
  formArea.style.display=(!l||isCn)?'none':'grid';
  if(!l){out.innerHTML='<p class="mu">This chapter has no lessons yet. Use “Add lesson block” in the chapter to create one.</p>';renderTree();return;}
  if(isCn){state.segments=[];ytInput.value='';renderTree();return;}
  const buffer=state.buffers.get(lid),saved=state.batch.get(lid);
  if(buffer){
   ytInput.value=buffer.yt||'';
   state.segments=(buffer.segments||[]).map(s=>({...s}));
   if(!state.segments.length)state.segments.push({title:l.title,start:'00:00:00',end:'00:05:00'});
  }else if(saved){
   ytInput.value=saved.videoUrl;
   state.segments=saved.segments.map(s=>({...s}));
  }else{
   const firstClip=l?.clips?.[0];
   const src=firstClip&&mediaSource(k,firstClip);
   ytInput.value=src?.provider==='youtube'?src.url:'';
   state.segments=(l?.clips||[]).map(c=>({title:c.title||l.title,start:clockTime(c.start),end:clockTime(c.end)}));
   if(!state.segments.length)state.segments.push({title:l.title||'Segment 1',start:'00:00:00',end:'00:05:00'});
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

 subSel.onchange=()=>{
  captureBuffer();
  const prev=currentDraft();if(prev)prev.dirty=state.dirty;
  state.subject=subSel.value;
  const impBtn=$('#cs-import-csv-btn');if(impBtn)impBtn.dataset.go='console/import/'+state.subject;
  const d=draftFor(state.subject);
  if(d){state.batch=d.batch;state.buffers=d.buffers;state.usedIds=d.usedIds}
  state.lessonId='';state.noSelection=false;state.validated=null;state.validatedJson=null;state.openChapters=new Set();state.chapter=1;
  markDirty(!!d?.dirty);
  renderTree();
  ensureRemoteDraft(state.subject);
  refreshPubUI();
 };
 if($('#cs-search'))$('#cs-search').oninput=()=>renderTree();
 tree.addEventListener?.('toggle',e=>{
  const d=e.target?.closest?.('details[data-chapter]');
  if(!d)return;
  const n=Number(d.dataset.chapter);
  if(d.open)state.openChapters.add(n);else state.openChapters.delete(n);
 },true);
 function addLesson(ch){
  captureBuffer();
  const k=draftCourse();
  if(!k)return;
  const lesson=studioAddLesson(k,ch,state.usedIds,reservedProgressIds(state.subject));
  if(!lesson)return;
  state.usedIds.add(lesson.id);
  state.noSelection=false;
  loadLesson(ch,lesson.id,true);
  markDirty(true);
  out.innerHTML=`<p class="mu">Added ${esc(lesson.id)} to the Studio draft. It is not published until the full course JSON is exported, imported and committed.</p>`;
  const ti=$('#cs-lesson-title-input');ti?.focus?.();ti?.select?.();
 }
 function deleteLessonUI(id){
  const k=draftCourse(),found=studioFindLesson(k,id);
  if(!k||!found)return;
  captureBuffer();
  const lesson=found.lesson,dependents=studioDependents(k,lesson,safePyqRows());
  const wasActive=state.lessonId===id;
  const html=`<h3>Delete lesson ${esc(lesson.title)}?</h3><p class="mu">This removes <b>${esc(id)}</b> and its owned draft content (segments, topics and practice in this lesson) from the Studio draft. Shared media assets, published notes, PYQs, assessment questions and student progress records are not deleted.</p>${dependents.length?`<p class="mu">References needing attention after deletion:</p><ul class="mu">${dependents.slice(0,8).map(d=>`<li>${esc(d)}</li>`).join('')}</ul>${dependents.length>8?`<p class="mu">…and ${dependents.length-8} more.</p>`:''}`:'<p class="mu">No dependent references were detected.</p>'}`;
  const doDelete=()=>{
   if(wasActive){state.buffers.delete(id);state.lessonId='';state.noSelection=false}
   const res=studioDeleteLesson(k,id,safePyqRows());
   state.batch.delete(id);state.buffers.delete(id);
   if(state.validated?.lesson===id)state.validated=null;
   if(wasActive){
    if(res.selectedId)loadLesson(res.selectedChapter,res.selectedId,true);
    else loadLesson(res.selectedChapter,'',true);
    markDirty(true);
    out.innerHTML=`<p class="mu">Deleted ${esc(id)} from the Studio draft. ${dependents.length?'Resolve the references listed above in Validate before exporting.':'No dependent references were detected.'}</p>`;
   }else{
    markDirty(true);
    renderTree();
   }
  };
  if(typeof ask==='function')ask(html,'Delete lesson',doDelete);
  else if(confirm(`Delete lesson ${lesson.title} (${id}) from the Studio draft?`))doDelete();
 }
 function moveLessonUI(id,dir){
  captureBuffer();
  const k=draftCourse();
  if(!k||!studioMoveLesson(k,id,dir))return;
  markDirty(true);
  renderTree();
  const found=studioFindLesson(k,id);
  out.innerHTML=`<p class="mu">Moved ${esc(id)} ${dir<0?'up':'down'} within Chapter ${found?.unit.number||''}. Its lesson ID is unchanged; previous/next navigation follows the new order.</p>`;
 }
 /* Contextual lesson menu (⋯): the menu is position:fixed and lives outside the scrolling tree,
    so it can never be clipped by the curriculum scrollport. Actions reuse moveLessonUI/deleteLessonUI. */
 const lessonMenu=$('#cs-lesson-menu');
 let menuTrigger=null;
 function closeLessonMenu(restoreFocus=false){
  if(!lessonMenu)return;
  if(menuTrigger)menuTrigger.setAttribute('aria-expanded','false');
  lessonMenu.hidden=true;lessonMenu.dataset.lid='';
  if(restoreFocus&&menuTrigger)menuTrigger.focus?.();
  menuTrigger=null;
 }
 function positionLessonMenu(){
  if(!lessonMenu||!menuTrigger||lessonMenu.hidden)return;
  const r=menuTrigger.getBoundingClientRect(),mw=lessonMenu.offsetWidth,mh=lessonMenu.offsetHeight;
  const x=Math.max(8,Math.min(r.right-mw,innerWidth-mw-8));
  let y=r.bottom+6;
  if(y+mh>innerHeight-8)y=Math.max(8,r.top-mh-6);
  lessonMenu.style.left=`${Math.round(x)}px`;lessonMenu.style.top=`${Math.round(y)}px`;
 }
 function toggleLessonMenu(trigger){
  if(!lessonMenu||!trigger)return;
  if(menuTrigger===trigger&&!lessonMenu.hidden){closeLessonMenu();return;}
  const lid=trigger.dataset.lessonMenu,found=studioFindLesson(draftCourse(),lid);
  if(!found)return;
  if(menuTrigger)menuTrigger.setAttribute('aria-expanded','false');
  menuTrigger=trigger;lessonMenu.dataset.lid=lid;
  const items={};lessonMenu.querySelectorAll('[data-menu-action]').forEach(b=>items[b.dataset.menuAction]=b);
  if(items.up)items.up.disabled=found.index===0;
  if(items.down)items.down.disabled=found.index===found.unit.lessons.length-1;
  if(items.delete)items.delete.disabled=false;
  trigger.setAttribute('aria-expanded','true');
  lessonMenu.hidden=false;
  positionLessonMenu();
  const first=(items.up&&!items.up.disabled)?items.up:((items.down&&!items.down.disabled)?items.down:items.delete);
  first?.focus?.();
 }
 lessonMenu?.addEventListener?.('click',e=>{
  const item=e.target.closest('[data-menu-action]');
  if(!item||item.disabled)return;
  const lid=lessonMenu.dataset.lid,action=item.dataset.menuAction;
  closeLessonMenu();
  if(action==='up')moveLessonUI(lid,-1);
  else if(action==='down')moveLessonUI(lid,1);
  else if(action==='delete')deleteLessonUI(lid);
 });
 document.addEventListener?.('pointerdown',e=>{
  if(!lessonMenu||lessonMenu.hidden)return;
  if(lessonMenu.contains(e.target)||(menuTrigger&&menuTrigger.contains(e.target)))return;
  closeLessonMenu();
 });
 document.addEventListener?.('keydown',e=>{
  if(e.key==='Escape'&&lessonMenu&&!lessonMenu.hidden)closeLessonMenu(true);
 });
 document.addEventListener?.('focusin',e=>{
  if(!lessonMenu||lessonMenu.hidden)return;
  if(lessonMenu.contains(e.target)||(menuTrigger&&menuTrigger.contains(e.target)))return;
  closeLessonMenu();
 });
 addEventListener?.('resize',()=>closeLessonMenu());
 addEventListener?.('scroll',()=>closeLessonMenu(),true);
 tree.onclick=e=>{
  const menuBtn=e.target.closest('[data-lesson-menu]');
  if(menuBtn){toggleLessonMenu(menuBtn);return;}
  const add=e.target.closest('[data-add-lesson]');
  if(add){addLesson(Number(add.dataset.addLesson));return;}
  const b=e.target.closest('[data-lid]');
  if(b)loadLesson(Number(b.dataset.ch),b.dataset.lid);
 };
 /* Remote publishing: Supabase-backed drafts, atomic publish, version history/rollback.
    The RPCs (supabase/migrations/*_universal_curriculum_publishing.sql) enforce ownership,
    revision checks and structural validation server-side; the browser never writes the tables.
    JSON/CSV/batch export remains as a backup path and publishes nothing by itself. */
 const remoteClientSafe=()=>{try{return typeof account!=='undefined'?account.client:null}catch{return null}};
 const cleanJson=()=>{try{return JSON.stringify(studioCleanExportDef(draftCourse()))}catch{return null}};
 function canPublish(){
  const e=currentDraft();
  if(!e||e.busy||e.savedRevision==null||!state.validatedJson)return false;
  return cleanJson()===state.validatedJson;
 }
 function refreshPubUI(){
  const statusEl=$('#cs-pub-status'),metaEl=$('#cs-pub-meta');
  const e=currentDraft(),client=remoteClientSafe();
  /* A failed draft load must not brick Save/Publish: retry (throttled) until it succeeds. */
  if(client&&e&&!e.remoteLoaded&&!e.loadingRemote&&Date.now()-(e.lastLoadAttempt||0)>15000)ensureRemoteDraft(state.subject);
  if(btnSave)btnSave.disabled=!client||!e||e.savedRevision==null||!!e.busy;
  if(btnHistory)btnHistory.disabled=!client||!e||!e.remoteLoaded||!!e.busy;
  if(btnPublish)btnPublish.disabled=!canPublish();
  if(metaEl)metaEl.textContent=e?((e.publishedVersion?`Published v${e.publishedVersion}${e.publishedAt?' · '+new Date(e.publishedAt).toLocaleString():''}`:'No remote version yet — bundled curriculum is live')+(e.savedRevision!=null?` · Draft revision ${e.savedRevision}`:'')):'';
  if(!statusEl)return;
  let text='';
  if(e?.busy)text=e.busy;
  else if(e?.publishFailed)text='Publication failed — previous version still live';
  else if(e?.saveFailed)text='Save failed — local draft kept, nothing uploaded';
  else if(e?.remoteLoadFailed)text='Saved draft could not be loaded — retrying automatically; your local edits stay in this tab';
  else if(client&&e&&!e.remoteLoaded)text='Loading saved draft…';
  else if(state.dirty)text='Unsaved changes';
  else if(canPublish())text=e.savedJson===state.validatedJson?'Validated — ready to publish':'Validated — Publish will save the draft first';
  else if(state.validatedJson)text='Validated — save the draft, then publish';
  else if(e&&e.publishedRevision!=null&&e.savedRevision!=null&&e.savedRevision>e.publishedRevision)text='Unpublished changes';
  else if(e&&e.savedRevision>0)text='Draft saved';
  else if(e?.publishedVersion)text='Published';
  else text='Bundled curriculum live — edits stay in this browser until saved';
  statusEl.textContent=text;
 }
 function applyRemoteDraft(entry,payload,revision){
  entry.course=studioSyncCourse(studioCloneCourse(payload));
  entry.usedIds=new Set(entry.course.lessons.map(l=>l.id));
  entry.buffers.clear();entry.batch.clear();
  entry.savedRevision=revision;entry.savedJson=JSON.stringify(payload);
  entry.remoteLoaded=true;entry.remoteLoadFailed=false;entry.saveFailed=false;entry.publishFailed=false;
 }
 async function ensureRemoteDraft(subject,force=false){
  const entry=draftFor(subject),client=remoteClientSafe();
  if(!entry||!client||entry.loadingRemote)return;
  if(entry.remoteLoaded&&!force)return;
  entry.loadingRemote=true;entry.lastLoadAttempt=Date.now();
  const pristine=!entry.dirty&&entry.buffers.size===0&&entry.batch.size===0;
  try{
    const [dRes,pRes]=await Promise.all([
      client.from('curriculum_drafts').select('payload,revision,updated_at').eq('subject',subject).maybeSingle(),
      client.from('curriculum_published').select('version,published_at').eq('subject',subject).maybeSingle()
    ]);
    if(pRes.data){entry.publishedVersion=Number(pRes.data.version);entry.publishedAt=pRes.data.published_at}
    if(dRes.error)throw dRes.error;
    entry.remoteLoadFailed=false;
    const shapeOk=p=>!!p&&p.schema===1&&p.subject===subject&&Array.isArray(p.units)&&p.units.some(u=>u.lessons?.length);
    const payload=dRes.data?.payload;
    const payloadOk=!!payload&&(typeof remotePayloadValid==='function'?remotePayloadValid(payload,subject):shapeOk(payload));
    if(dRes.data&&payloadOk){
      if(force||pristine)applyRemoteDraft(entry,payload,Number(dRes.data.revision));
      else{entry.savedRevision=Number(dRes.data.revision);entry.savedJson=JSON.stringify(payload);entry.remoteLoaded=true}
    }else{
      entry.savedRevision=0;entry.savedJson=null;entry.remoteLoaded=true;
    }
    if(state.subject===subject){
      state.usedIds=entry.usedIds;
      if(force||pristine){state.lessonId='';state.noSelection=false;state.validated=null;state.validatedJson=null;markDirty(false);renderTree()}
    }
  }catch{
    /* Keep the local clone and leave remoteLoaded=false so refreshPubUI retries the load
       (throttled); marking it loaded here would strand savedRevision=null and disable
       Save Draft and Publish Changes for the whole session. */
    entry.remoteLoaded=false;entry.remoteLoadFailed=true;
  }finally{
    entry.loadingRemote=false;
    if(state.subject===subject)refreshPubUI();
  }
 }
 async function doSaveDraft(){
  const entry=currentDraft(),client=remoteClientSafe();
  if(!entry||!client||entry.savedRevision==null||entry.busy)return false;
  captureBuffer();syncMetadata();
  entry.busy='Saving…';entry.saveFailed=false;refreshPubUI();
  try{
    const def=studioCleanExportDef(draftCourse());
    const {data,error}=await client.rpc('curriculum_save_draft',{p_subject:state.subject,p_payload:def,p_expected_revision:entry.savedRevision});
    if(error)throw error;
    entry.savedRevision=Number(data);entry.savedJson=JSON.stringify(def);entry.saveFailed=false;
    state.dirty=false;dirtyEl.textContent='';
    out.innerHTML=`<p class="mu">✓ Draft saved (revision ${entry.savedRevision}). Publishing is a separate step.</p>`;
    return true;
  }catch(err){
    entry.saveFailed=true;
    const conflict=err.code==='40001'||/revision conflict/i.test(err.message||'');
    out.innerHTML=`<p style="color:var(--bad,#e5534b);">Save failed: ${esc(err.message||err).slice(0,300)}${conflict?' Another device saved first. Reload the saved draft to continue; the server copy is safe.':''}</p>`+(conflict?'<button type="button" class="btn" id="cs-reload-draft">Reload saved draft</button>':'');
    const reloadBtn=$('#cs-reload-draft');
    if(reloadBtn)reloadBtn.onclick=()=>ask('<h3>Reload saved draft?</h3><p class="mu">Your unsaved edits in this tab will be discarded and the last saved draft loaded instead.</p>','Reload saved draft',()=>{const e2=currentDraft();if(e2){e2.remoteLoaded=false;e2.savedRevision=null;e2.dirty=false;ensureRemoteDraft(state.subject,true);}});
    return false;
  }finally{
    entry.busy=null;refreshPubUI();
  }
 }
 async function doPublish(){
  const entry=currentDraft(),client=remoteClientSafe();
  if(!entry||!client||entry.busy)return;
  if(!state.validatedJson||cleanJson()!==state.validatedJson){out.innerHTML='<p class="mu">Validate the current draft before publishing.</p>';refreshPubUI();return}
  if(entry.savedRevision==null){out.innerHTML='<p class="mu">Saved draft state is not loaded yet.</p>';return}
  if(entry.savedJson!==state.validatedJson){
    const saved=await doSaveDraft();
    if(!saved)return; // failure/conflict already reported by doSaveDraft
  }
  const diff=studioPublishDiff(getCourse(state.subject),draftCourse());
  const lane=ids=>ids.length?ids.map(id=>esc(diff.lessonTitles[id]||id)).join(', '):'none';
  const html=`<h3>Publish ${esc(state.subject)} changes?</h3>
   <p class="mu">Lessons added: <b>${diff.lessonsAdded.length}</b> (${lane(diff.lessonsAdded)})<br>
   Lessons modified: <b>${diff.lessonsModified.length}</b><br>
   Lessons removed: <b>${diff.lessonsRemoved.length}</b> (${lane(diff.lessonsRemoved)})<br>
   Video segments: +${diff.segmentsAdded.length} added · −${diff.segmentsRemoved.length} removed · ${diff.segmentsModified.length} modified<br>
   New published version: <b>v${(entry.publishedVersion||0)+1}</b></p>
   <p class="mu">Students keep all recorded progress for unchanged lessons and segments. New lessons start incomplete; removed lessons leave the active curriculum while historical records are kept. A resume point on a segment whose video was replaced restarts at the segment start.</p>`;
  ask(html,'Publish changes',async()=>{
    entry.busy='Publishing…';entry.publishFailed=false;refreshPubUI();
    try{
      const {data,error}=await client.rpc('curriculum_publish',{p_subject:state.subject,p_expected_revision:entry.savedRevision,p_note:null});
      if(error)throw error;
      entry.publishedVersion=Number(data.version);entry.publishedAt=data.published_at;entry.publishedRevision=entry.savedRevision;entry.publishFailed=false;
      const clean=studioCleanExportDef(draftCourse());
      if(typeof remoteApply==='function')remoteApply(state.subject,clean,entry.publishedVersion);
      else if(typeof defineCourse==='function')defineCourse(clean);
      out.innerHTML=`<p class="mu">✓ Published ${esc(state.subject)} v${entry.publishedVersion}. Students receive it on their next refresh or navigation — no redeploy needed.</p>`;
      if(!$('#cs-history')?.hidden)renderHistory();
    }catch(err){
      entry.publishFailed=true;
      out.innerHTML=`<p style="color:var(--bad,#e5534b);">Publication failed: ${esc(err.message||err).slice(0,300)}. The previously published version is still live.</p>`;
    }finally{entry.busy=null;refreshPubUI()}
  });
 }
 async function renderHistory(){
  const box=$('#cs-history');if(!box)return;
  const client=remoteClientSafe();if(!client)return;
  box.hidden=false;box.innerHTML='<p class="mu">Loading version history…</p>';
  const {data,error}=await client.rpc('curriculum_history',{p_subject:state.subject});
  if(error){box.innerHTML=`<p class="mu">Version history unavailable: ${esc(error.message||error)}</p>`;return}
  const e=currentDraft();
  box.innerHTML='<h4 style="margin:0 0 8px;">Version history — '+esc(state.subject)+'</h4>'+(data?.length?data.map(h=>{
    const when=h.published_at?new Date(h.published_at).toLocaleString():'';
    const active=Number(h.version)===Number(e?.publishedVersion);
    return `<div class="cs-history-row"><strong>v${h.version}</strong><span class="mu">${esc(when)}${h.publisher_email?' · '+esc(h.publisher_email):''} · ${h.lesson_count} lessons · ${h.segment_count} segments${h.note?' · '+esc(h.note):''}</span>${active?'<span class="mu">active</span>':`<button type="button" class="btn" data-restore="${esc(h.version_id)}" data-restore-v="${h.version}">Restore</button>`}</div>`;
  }).join(''):'<p class="mu">No published versions yet — the bundled curriculum is live for this subject.</p>');
 }
 $('#cs-history')?.addEventListener?.('click',e=>{
  const btn=e.target.closest('[data-restore]');if(!btn)return;
  const versionId=btn.dataset.restore,ver=btn.dataset.restoreV,client=remoteClientSafe(),entry=currentDraft();
  if(!client||!entry)return;
  ask(`<h3>Restore ${esc(state.subject)} v${esc(ver)}?</h3><p class="mu">This publishes that curriculum again as a new version (v${(entry.publishedVersion||0)+1}). History is kept and no student progress is changed.</p>`,'Restore version',async()=>{
    entry.busy='Publishing…';refreshPubUI();
    try{
      const {data,error}=await client.rpc('curriculum_rollback',{p_subject:state.subject,p_version_id:versionId,p_note:null});
      if(error)throw error;
      entry.publishedVersion=Number(data.version);
      const {data:pub}=await client.from('curriculum_published').select('payload,published_at').eq('subject',state.subject).maybeSingle();
      entry.publishedAt=pub?.published_at||entry.publishedAt;
      if(pub?.payload){if(typeof remoteApply==='function')remoteApply(state.subject,pub.payload,entry.publishedVersion);else if(typeof defineCourse==='function')defineCourse(pub.payload)}
      out.innerHTML=`<p class="mu">✓ Restored ${esc(state.subject)} v${esc(ver)} as v${entry.publishedVersion}.</p>`;
      renderHistory();
    }catch(err){
      out.innerHTML=`<p style="color:var(--bad,#e5534b);">Restore failed: ${esc(err.message||err).slice(0,300)}. The live version is unchanged.</p>`;
    }finally{entry.busy=null;refreshPubUI()}
  });
 });
 if(btnSave)btnSave.onclick=()=>{doSaveDraft()};
 if(btnPublish)btnPublish.onclick=()=>{doPublish()};
 if(btnHistory)btnHistory.onclick=()=>{
  const box=$('#cs-history');if(!box)return;
  if(box.hidden)renderHistory();else box.hidden=true;
 };
 const titleInput=$('#cs-lesson-title-input'),objInput=$('#cs-objectives');
 titleInput?.addEventListener?.('input',()=>{syncMetadata();captureBuffer();markDirty(true);});
 titleInput?.addEventListener?.('change',()=>renderTree());
 objInput?.addEventListener?.('input',()=>{syncMetadata();captureBuffer();markDirty(true);});
 ytInput.oninput=()=>{captureBuffer();markDirty(true);};
 segList.oninput=e=>{
  const row=e.target.closest('.studio-seg-row'),f=e.target.dataset.f;
  if(!row||!f)return;
  state.segments[Number(row.dataset.idx)][f]=e.target.value;
  captureBuffer();markDirty(true);
 };
 segList.onclick=e=>{
  const row=e.target.closest('.studio-seg-row');
  if(!row)return;
  const idx=Number(row.dataset.idx);
  if(e.target.closest('[data-rm]')){state.segments.splice(idx,1);captureBuffer();markDirty(true);renderSegments();}
  else if(e.target.closest('[data-mv]')){
   const dir=Number(e.target.closest('[data-mv]').dataset.mv),ni=idx+dir;
   if(ni>=0&&ni<state.segments.length){[state.segments[idx],state.segments[ni]]=[state.segments[ni],state.segments[idx]];captureBuffer();markDirty(true);renderSegments();}
  }
 };
 $('#cs-add-seg').onclick=()=>{state.segments.push({title:`Segment ${state.segments.length+1}`,start:'00:00:00',end:'00:05:00'});captureBuffer();markDirty(true);renderSegments();};
 $('#cs-apply-bulk').onclick=()=>{
  const lines=$('#cs-bulk').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  if(!lines.length)return;
  state.segments=lines.map((line,i)=>{
   const parts=line.split('|'),range=(parts[0]||'').split(/\s*[-–]\s*/);
   return {title:(parts[1]||`Segment ${i+1}`).trim(),start:(range[0]||'').trim(),end:(range[1]||'').trim()};
  });
  captureBuffer();markDirty(true);renderSegments();
 };
 btnVal.onclick=()=>{
  if(!state.lessonId){out.innerHTML='<p class="mu">Select or add a lesson first.</p>';return;}
  captureBuffer();syncMetadata();
  const k=draftCourse(),lesson=studioFindLesson(k,state.lessonId)?.lesson;
  if(!lesson){out.innerHTML='<p class="mu">Select or add a lesson first.</p>';return;}
  const errors=[...studioDraftIssues(k,safePyqRows())];
  const title=String($('#cs-lesson-title-input')?.value||lesson.title||'').trim();
  if(!title)errors.push('Lesson title is required.');
  const isCn=state.subject==='CN',ytRaw=isCn?'':ytInput.value.trim();
  const ytId=ytRaw?extractYouTubeId(ytRaw):'';
  let clean=[],payload=null;
  if(!isCn){
   if(ytRaw&&!ytId)errors.push('Invalid YouTube URL or video ID.');
   if(ytId){
    if(!state.segments.length)errors.push('Add at least one segment.');
    clean=state.segments.map((s,i)=>{
     const st=parseTime(s.start),en=parseTime(s.end);
     if(!String(s.title||'').trim())errors.push(`Segment ${i+1}: title is required.`);
     if(Number.isNaN(st)||st<0)errors.push(`Segment ${i+1}: invalid start time.`);
     if(Number.isNaN(en)||en<=st)errors.push(`Segment ${i+1}: end time must be greater than start time.`);
     return {title:String(s.title||'').trim(),start:String(s.start||'').trim(),end:String(s.end||'').trim(),startSec:st,endSec:en};
    });
   }else if((lesson.clips||[]).length){
    errors.push('YouTube URL is required to validate existing video segments.');
   }
  }
  if(errors.length){
   state.validated=null;btnPrev.disabled=true;btnJson.disabled=true;btnCsv.disabled=true;btnFull.disabled=true;
   out.innerHTML=`<p style="color:var(--bad,#e5534b);">${errors.map(esc).join('<br>')}</p>`;
   return;
  }
  if(!isCn&&ytId){
   studioApplyLessonMetadata(k,state.lessonId,title,$('#cs-objectives')?.value||'');
   studioApplyLessonVideo(k,state.lessonId,ytId,clean,title);
   payload={subject:state.subject,chapter:state.chapter,lesson:state.lessonId,videoUrl:`https://www.youtube.com/watch?v=${ytId}`,videoId:ytId,segments:clean.map(({title,start,end})=>({title,start,end})),preview:{startSec:clean[0].startSec,endSec:clean[0].endSec}};
   state.batch.set(state.lessonId,payload);
   btnPrev.disabled=false;btnJson.disabled=false;btnCsv.disabled=false;
  }else{
   studioApplyLessonMetadata(k,state.lessonId,title,$('#cs-objectives')?.value||'');
   payload={subject:state.subject,chapter:state.chapter,lesson:state.lessonId,videoUrl:'',videoId:'',segments:[],preview:null,topicOnly:true,cn:isCn};
   btnPrev.disabled=true;btnJson.disabled=true;btnCsv.disabled=true;
  }
  state.validated=payload;
  state.validatedJson=cleanJson();
  btnFull.disabled=false;
  btnBatch.disabled=!state.batch.size;
  markDirty(false);
  out.innerHTML=!isCn&&ytId
   ?`<p class="mu">✓ Validated ${clean.length} segment(s) for ${esc(state.lessonId)} (${esc(ytId)}). Preview and per-lesson exports are ready; Export full course JSON includes the complete draft curriculum.</p>`
   :`<p class="mu">✓ Validated ${esc(state.lessonId)}${isCn?' (CN private-stream lesson; segment editing stays disabled)':' as a topic/resource lesson with no video'}. Export full course JSON to include it in the complete draft curriculum. This does not publish it.</p>`;
  refreshPubUI();
  renderTree();
 };
 btnPrev.onclick=()=>{
  if(!state.validated?.preview)return;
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
 btnJson.onclick=()=>{if(state.validated?.preview){const {preview,...p}=state.validated;saveFile(`${p.subject}-${p.lesson}.json`,JSON.stringify(p,null,2),'application/json');}};
 btnBatch.onclick=()=>{if(state.batch.size){const list=[...state.batch.values()].map(({preview,...p})=>p);saveFile(`${state.subject}-batch.json`,JSON.stringify(list,null,2),'application/json');}};
 btnFull.onclick=()=>{
  if(!state.validated)return;
  const def=studioCleanExportDef(draftCourse());
  const lessonCount=def.units.flatMap(u=>u.lessons||[]).length;
  saveFile(`${state.subject.toLowerCase()}-course.json`,JSON.stringify(def,null,2),'application/json');
  out.innerHTML=`<p class="mu">Exported complete ${esc(state.subject)} curriculum draft (${def.units.length} chapters, ${lessonCount} lessons) as ${esc(state.subject.toLowerCase())}-course.json. This does not publish it: run <code>node tools/courses/import.cjs ${esc(state.subject.toLowerCase())}-course.json --dry-run</code>, review the draft, then commit and deploy through the existing workflow.</p>`;
 };
 btnCsv.onclick=()=>{
  if(!state.validated)return;
  const p=state.validated,k=draftCourse(),u=k?.units.find(x=>x.number===p.chapter),l=u?.lessons.find(x=>x.id===p.lesson);
  const rows=[['course_id','subject','course_title','unit_number','unit_title','lesson_id','lesson_title','segment_number','segment_title','asset_id','source_type','source_ref','source_title','playback_start','playback_end'].join(',')];
  p.segments.forEach((seg,i)=>rows.push([k?.id||p.subject.toLowerCase(),p.subject,`"${k?.title||p.subject}"`,p.chapter,`"${u?.title||'Unit '+p.chapter}"`,p.lesson,`"${l?.title||p.lesson}"`,i+1,`"${seg.title}"`,`${p.subject.toLowerCase()}-yt-${p.videoId}`,'youtube',p.videoId,`"${l?.title||seg.title}"`,seg.start,seg.end].join(',')));
  saveFile(`${p.subject}-${p.lesson}.csv`,rows.join('\n'),'text/csv');
 };
 renderTree();
 ensureRemoteDraft(state.subject);
 refreshPubUI();
}
