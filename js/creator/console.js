/* Owner tools. The database checks the owner role again on every request made here. */
function renderConsole(){
 return head('Creator console','Decide who can use Mission 9+ and see what students see.')+
 `<div class="console-grid"><section class="glass student-section"><h3>Classmates</h3>
  <p class="mu">Enter the Google address a classmate signs in with. No email is sent, so share the site link yourself.</p>
  <form id="invite-form" class="invite-form"><input id="invite-email" type="email" required maxlength="254" autocomplete="off" aria-label="Classmate’s Google email" placeholder="classmate@gmail.com"><button class="cta">Approve</button></form>
  <div id="roster" aria-live="polite"><p class="mu">Loading the list…</p></div></section>
 <div><section class="glass student-section"><h3>Student preview</h3><p class="mu">Opens the student site as a new classmate would see it. Your own progress is not touched.</p><button class="cta" data-a="previewStudent">Preview as student</button></section>
 <section class="glass student-section"><h3>Course readiness</h3>${THEORY.map(c=>`<div class="ready-row">${tag(c)}<div><strong>${courseStatus(c)[0]}</strong><small class="mu">${plural(studyTasks(c).length,courseOf(c)?'lesson':subjectData(c).chapters.length?'chapter':'topic')} · ${pyqRows(c).length?plural(pyqRows(c).length,'previous-year question'):'no previous-year questions'}</small></div>${courseEntry(c).status==='draft'&&onLocalhost()?`<button data-a="openDraft" data-v="${c}">Open draft</button>`:''}</div>`).join('')}
  ${COURSE_REGISTRY.some(x=>x.status==='draft')&&!onLocalhost()?`<p class="mu">Draft courses (${COURSE_REGISTRY.filter(x=>x.status==='draft').map(x=>x.subject).join(', ')}) are not on this site. Start Mission 9+ on your computer to open them.</p>`:''}</section>
 ${courseStudioPanel()}
 ${mediaPanel()}</div></div>`;
}
async function mountConsole(){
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
 mountCourseStudio();
}

function courseStudioPanel(){
 return `<section class="glass student-section" id="course-studio"><h3>Course Studio (Owner)</h3>
  <p class="mu">Select an existing chapter and lesson, paste a YouTube URL and segment timestamps, then validate and export JSON or CSV for <code>node tools/courses/import.cjs</code>.</p>
  <div style="display:grid;gap:10px;margin-top:10px;">
   <label>Subject <select id="cs-subject">${THEORY.map(c=>`<option value="${c}">${c} — ${esc(S[c]?.[0]||c)}</option>`).join('')}</select></label>
   <label>Chapter <select id="cs-unit"></select></label>
   <label>Lesson <select id="cs-lesson"></select></label>
   <label>YouTube URL <input id="cs-yt" type="url" placeholder="https://www.youtube.com/watch?v=..."></label>
   <label>Segments (one per line: <code>start - end | Title</code>, e.g. <code>00:05:00 - 00:12:30 | Segment title</code>)
    <textarea id="cs-segments" rows="5" placeholder="00:05:00 - 00:12:30 | Segment title&#10;00:12:30 - 00:24:10 | Next segment title"></textarea>
   </label>
   <div style="display:flex;gap:8px;flex-wrap:wrap;">
    <button type="button" class="cta" id="cs-validate">Validate &amp; Preview</button>
    <button type="button" class="btn" id="cs-export-json" disabled>Export JSON</button>
    <button type="button" class="btn" id="cs-export-csv" disabled>Export CSV</button>
   </div>
   <div id="cs-output" aria-live="polite"></div>
  </div>
 </section>`;
}

function mountCourseStudio(){
 const root=$('#course-studio');
 if(!root||!account.isOwner)return;
 const subSel=$('#cs-subject'),unitSel=$('#cs-unit'),lesSel=$('#cs-lesson');
 const out=$('#cs-output'),btnJson=$('#cs-export-json'),btnCsv=$('#cs-export-csv');
 const getCourse=c=>courseView(c)||loadedCourses.get(c);
 function fillUnits(){
  const k=getCourse(subSel.value);
  unitSel.innerHTML=k?k.units.map(u=>`<option value="${u.number}">Ch ${u.number} — ${esc(u.title)}</option>`).join(''):'<option value="1">Ch 1 — Unit 1</option>';
  fillLessons();
 }
 function fillLessons(){
  const k=getCourse(subSel.value),u=k?.units.find(x=>String(x.number)===unitSel.value);
  lesSel.innerHTML=u?u.lessons.map(l=>`<option value="${esc(l.id)}">${esc(l.title)}</option>`).join(''):'<option value="">Lesson 1</option>';
 }
 subSel.onchange=fillUnits;
 unitSel.onchange=fillLessons;
 fillUnits();

 const parseTime=v=>{
  const s=String(v||'').trim();
  if(/^\d+(\.\d+)?$/.test(s))return Number(s);
  const m=s.match(/^(?:(\d+):)?([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/);
  return m?Number(m[1]||0)*3600+Number(m[2])*60+Number(m[3]):NaN;
 };
 let lastPayload=null;
 $('#cs-validate').onclick=()=>{
  const subject=subSel.value,chapter=Number(unitSel.value),lessonId=lesSel.value;
  const ytUrl=$('#cs-yt').value.trim(),ytId=extractYouTubeId(ytUrl);
  const lines=$('#cs-segments').value.split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
  const errors=[];
  if(!ytId)errors.push('Invalid YouTube URL or video ID.');
  if(!lines.length)errors.push('Add at least one segment line.');
  const segments=[];
  lines.forEach((line,i)=>{
   const parts=line.split('|');
   const range=(parts[0]||'').split(/\s*[-–]\s*/);
   const title=(parts[1]||`Segment ${i+1}`).trim();
   const start=parseTime(range[0]),end=parseTime(range[1]);
   if(Number.isNaN(start)||start<0)errors.push(`Line ${i+1}: invalid start time.`);
   if(Number.isNaN(end)||end<=start)errors.push(`Line ${i+1}: end time must be greater than start time.`);
   segments.push({title,start:range[0].trim(),end:range[1]?.trim()||'',startSec:start,endSec:end});
  });
  if(errors.length){
   lastPayload=null;btnJson.disabled=true;btnCsv.disabled=true;
   out.innerHTML=`<p class="mu" style="color:var(--bad,#e5534b);">${errors.map(esc).join('<br>')}</p>`;
   return;
  }
  lastPayload={subject,chapter,lesson:lessonId,videoUrl:`https://www.youtube.com/watch?v=${ytId}`,videoId:ytId,segments:segments.map(({title,start,end})=>({title,start,end}))};
  btnJson.disabled=false;btnCsv.disabled=false;
  out.innerHTML=`<p class="mu">✓ Validated ${segments.length} segments for ${esc(subject)} Ch ${chapter} (${esc(lessonId)}). Ready to export.</p>`;
 };
 const saveFile=(name,content,type)=>{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([content],{type}));
  a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 };
 btnJson.onclick=()=>{if(lastPayload)saveFile(`${lastPayload.subject}-${lastPayload.lesson}.json`,JSON.stringify(lastPayload,null,2),'application/json')};
 btnCsv.onclick=()=>{
  if(!lastPayload)return;
  const k=getCourse(lastPayload.subject),u=k?.units.find(x=>x.number===lastPayload.chapter),l=u?.lessons.find(x=>x.id===lastPayload.lesson);
  const rows=[['course_id','subject','course_title','unit_number','unit_title','lesson_id','lesson_title','segment_number','segment_title','asset_id','source_type','source_ref','source_title','playback_start','playback_end'].join(',')];
  lastPayload.segments.forEach((seg,i)=>{
   rows.push([k?.id||lastPayload.subject.toLowerCase(),lastPayload.subject,`"${k?.title||lastPayload.subject}"`,lastPayload.chapter,`"${u?.title||'Unit '+lastPayload.chapter}"`,lastPayload.lesson,`"${l?.title||lastPayload.lesson}"`,i+1,`"${seg.title}"`,`${lastPayload.subject.toLowerCase()}-yt-${lastPayload.videoId}`,'youtube',lastPayload.videoId,`"${l?.title||seg.title}"`,seg.start,seg.end].join(','));
  });
  saveFile(`${lastPayload.subject}-${lastPayload.lesson}.csv`,rows.join('\n'),'text/csv');
 };
}
