/* Owner tools. The database checks the owner role again on every request made here. */
function renderConsole(){
 return head('Creator console','Decide who can use Mission 9+ and see what students see.')+
 `<div class="console-grid"><section class="glass student-section"><h3>Classmates</h3>
  <p class="mu">Enter the Google address a classmate signs in with. No email is sent, so share the site link yourself.</p>
  <form id="invite-form" class="invite-form"><input id="invite-email" type="email" required maxlength="254" autocomplete="off" aria-label="Classmate’s Google email" placeholder="classmate@gmail.com"><button class="cta">Approve</button></form>
  <div id="roster" aria-live="polite"><p class="mu">Loading the list…</p></div></section>
 <div><section class="glass student-section"><h3>Student preview</h3><p class="mu">Opens the student site as a new classmate would see it. Your own progress is not touched.</p><button class="cta" data-a="previewStudent">Preview as student</button></section>
 <section class="glass student-section"><h3>Course readiness</h3>${THEORY.map(c=>{const s=courseEntry(c)?.status||'coming-soon',stateLabel={published:'Published',draft:'Draft (local only)',archived:'Archived','coming-soon':'Coming soon'}[s]||s;return `<div class="ready-row">${tag(c)}<div><strong>${courseStatus(c)[0]}</strong><small class="mu">${esc(stateLabel)} · ${plural(studyTasks(c).length,courseOf(c)?'lesson':subjectData(c).chapters.length?'chapter':'topic')} · ${pyqRows(c).length?plural(pyqRows(c).length,'previous-year question'):'no previous-year questions'}</small></div>${s==='draft'?`<button data-a="openDraft" data-v="${c}">Open draft</button>`:''}</div>`}).join('')}
  ${COURSE_REGISTRY.some(x=>x.status==='draft')?`<p class="mu">Draft courses (${COURSE_REGISTRY.filter(x=>x.status==='draft').map(x=>x.subject).join(', ')}) are never exposed to students. Use <b>Open draft</b> or Course Studio below to preview.</p>`:''}</section>
 ${mediaPanel()}</div></div>
 <section class="glass student-section" id="course-studio"><h3>Course studio</h3>
  <p class="mu">Configure, validate, preview, and export any of the seven subjects without writing frontend code.</p>
  <div class="course-studio-grid">
   <label>Subject<select id="studio-subject">${THEORY.map(c=>`<option value="${c}">${c} · ${esc(S[c][0])}</option>`).join('')}</select></label>
   <label>Publication status<select id="studio-status"><option value="coming-soon">coming-soon</option><option value="draft">draft</option><option value="published">published</option><option value="archived">archived</option></select></label>
   <label>Course title<input id="studio-title" maxlength="120"></label>
   <label>Course code<input id="studio-code" maxlength="40" placeholder="e.g. PCC-CSBS 502"></label>
   <label>Source / Educator<input id="studio-source" maxlength="120"></label>
   <label>Video provider<select id="studio-provider"><option value="drive">Google Drive (/api/video)</option><option value="youtube">YouTube embed</option><option value="direct">Direct MP4 URL</option></select></label>
   <label>YouTube ID or MP4 URL<input id="studio-ref" placeholder="11-char YouTube ID or https://..."></label>
   <label>Video duration (sec)<input id="studio-duration" type="number" min="1" step="1" placeholder="Optional"></label>
  </div>
  <label class="studio-json-label">Units, lessons, topics, timestamps, resources &amp; assessments (JSON)
   <textarea id="studio-json" rows="10" spellcheck="false"></textarea>
  </label>
  <div class="row">
   <button type="button" id="studio-validate">Validate course</button>
   <button type="button" class="cta" id="studio-preview">Preview draft</button>
   <button type="button" id="studio-export">↓ Export course .js</button>
  </div>
  <div id="studio-output" class="mu" role="status"></div>
 </section>`;
}
function validateCourseDraft(def){
 const errors=[],idPat=/^[a-z0-9]+(-[a-z0-9]+)*$/,seen=new Set();
 const add=(w,m)=>errors.push(w+': '+m);
 if(!def||typeof def!=='object'||Array.isArray(def))return ['course: must be an object'];
 if(def.schema!==1)add('schema','must be 1');
 for(const k of ['id','subject','version','title','source'])if(typeof def[k]!=='string'||!def[k].trim())add('course.'+k,'is missing');
 if(!Array.isArray(def.units)||!def.units.length)add('units','needs at least one unit');
 const media=def.media&&typeof def.media==='object'?def.media:{};
 for(const [k,m] of Object.entries(media)){
  if(['file','fileId','driveId','drive'].some(b=>m?.[b]!==undefined))add('media.'+k,'must not contain Drive file IDs');
 }
 let lessonCount=0;
 (def.units||[]).forEach((u,ui)=>{
  const uw='units['+ui+']';
  if(!idPat.test(u?.id||''))add(uw+'.id','invalid id');
  else if(seen.has('u:'+u.id))add(uw+'.id','duplicate unit id "'+u.id+'"');
  else seen.add('u:'+u.id);
  (u?.lessons||[]).forEach((l,li)=>{
   lessonCount++;
   const lw='lesson '+(l?.id||uw+'#'+li);
   if(!idPat.test(l?.id||''))add(lw+'.id','invalid id');
   else if(seen.has('l:'+l.id))add(lw+'.id','duplicate lesson id "'+l.id+'"');
   else seen.add('l:'+l.id);
   if(!l?.title?.trim())add(lw+'.title','is missing');
   (l?.clips||[]).forEach((cl,ci)=>{
    const cw='segment '+(cl?.id||lw+'#'+ci);
    if(!idPat.test(cl?.id||''))add(cw+'.id','invalid id');
    else if(seen.has('c:'+cl.id))add(cw+'.id','duplicate segment id "'+cl.id+'"');
    else seen.add('c:'+cl.id);
    if(!(Number.isFinite(cl?.start)&&cl.start>=0))add(cw+'.start','must be >= 0');
    if(!(Number.isFinite(cl?.end)&&cl.end>cl.start))add(cw+'.end','must be > start');
   });
  });
 });
 if(!lessonCount)add('units','need at least one lesson');
 return errors;
}
function mountCourseStudio(){
 const sel=$('#studio-subject');
 if(!sel||!account.isOwner)return;
 const status=$('#studio-status'),title=$('#studio-title'),code=$('#studio-code'),source=$('#studio-source');
 const provider=$('#studio-provider'),ref=$('#studio-ref'),duration=$('#studio-duration'),jsonEl=$('#studio-json'),out=$('#studio-output');
 function loadSubject(c){
  const k=loadedCourses.get(c)||buildSubjectCourse(c,false),entry=courseEntry(c);
  status.value=entry?.status||'coming-soon';
  title.value=k.title||S[c][0];
  code.value=k.code||'';
  source.value=k.source||'';
  const m=k.media?.[k.video]||Object.values(k.media||{})[0];
  const src=(k.sources||[]).find(s=>s.id===m?.source)||k.sources?.[0];
  provider.value=m?.url?'direct':m?.provider==='youtube'||src?.kind==='youtube'?'youtube':'drive';
  ref.value=m?.url||src?.ref||'';
  duration.value=m?.duration||'';
  jsonEl.value=JSON.stringify({units:k.units,resources:k.resources||{},questions:k.questions||[],mocks:k.mocks||[]},null,2);
  out.textContent='';
 }
 function buildDraftDef(){
  const c=sel.value,parsed=JSON.parse(jsonEl.value),assetId=c.toLowerCase()+'-lecture',srcId=c.toLowerCase()+'-primary';
  const mediaEntry={title:title.value.trim()||S[c][0],source:srcId};
  if(Number(duration.value)>0)mediaEntry.duration=Number(duration.value);
  const sources=[];
  if(provider.value==='youtube'&&ref.value.trim()){
   sources.push({id:srcId,kind:'youtube',ref:ref.value.trim(),title:source.value.trim()||S[c][0]});
   mediaEntry.provider='youtube';
  }else if(provider.value==='direct'&&ref.value.trim()){
   mediaEntry.url=ref.value.trim();
  }else{
   mediaEntry.provider='drive';
  }
  return {
   schema:1,id:c.toLowerCase(),subject:c,version:'0.1.0',
   title:title.value.trim()||S[c][0],code:code.value.trim()||undefined,source:source.value.trim()||S[c][0],
   sources,media:{[assetId]:mediaEntry},video:assetId,
   resources:parsed.resources||{},units:parsed.units||[],questions:parsed.questions||[],mocks:parsed.mocks||[]
  };
 }
 sel.onchange=()=>loadSubject(sel.value);
 $('#studio-validate').onclick=()=>{
  try{
   const errs=validateCourseDraft(buildDraftDef());
   out.textContent=errs.length?'Validation errors: '+errs.join(' · '):'✓ Valid course configuration ('+sel.value+', status: '+status.value+').';
  }catch(e){out.textContent='JSON error: '+e.message}
 };
 $('#studio-preview').onclick=()=>{
  try{
   const def=buildDraftDef(),errs=validateCourseDraft(def);
   if(errs.length){out.textContent='Fix before previewing: '+errs[0];return}
   loadedCourses.set(def.subject,buildCourse(def));
   draftStates.set(def.subject,{});
   go('subjects/'+def.subject);
  }catch(e){out.textContent='JSON error: '+e.message}
 };
 $('#studio-export').onclick=()=>{
  try{
   const def=buildDraftDef(),errs=validateCourseDraft(def);
   if(errs.length){out.textContent='Fix before exporting: '+errs[0];return}
   const text='/* '+def.title+' ('+status.value+') */\ndefineCourse('+JSON.stringify(def,null,1)+');\n';
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text]));a.download=def.subject+'.js';a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),1000);
   out.textContent=`Exported ${def.subject}.js. Registry entry: {subject:'${def.subject}',status:'${status.value}',file:'data/courses/${def.subject}.js'}`;
  }catch(e){out.textContent='JSON error: '+e.message}
 };
 loadSubject(sel.value);
}
async function mountConsole(){
 mountCourseStudio();
 const box=$('#roster'),form=$('#invite-form'),live=()=>box.isConnected&&account.isOwner;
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
}
