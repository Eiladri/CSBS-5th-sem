/* Owner tools. The database checks the owner role again on every request made here. */
function renderConsole(){
 return head('Creator console','Decide who can use Mission 9+ and see what students see.')+
 `<div class="console-grid"><section class="glass student-section"><h3>Classmates</h3>
  <p class="mu">Enter the Google address a classmate signs in with. No email is sent, so share the site link yourself.</p>
  <form id="invite-form" class="invite-form"><input id="invite-email" type="email" required maxlength="254" autocomplete="off" aria-label="Classmate’s Google email" placeholder="classmate@gmail.com"><button class="cta">Approve</button></form>
  <div id="roster" aria-live="polite"><p class="mu">Loading the list…</p></div></section>
 <div><section class="glass student-section"><h3>Student preview</h3><p class="mu">Opens the student site as a new classmate would see it. Your own progress is not touched.</p><button class="cta" data-a="previewStudent">Preview as student</button></section>
 <section class="glass student-section"><h3>Course readiness</h3>${THEORY.map(c=>{const s=courseEntry(c)?.status||'coming-soon',stateLabel={published:'Published',draft:'Draft (local only)',archived:'Archived','coming-soon':'Coming soon'}[s]||s;return `<div class="ready-row">${tag(c)}<div><strong>${courseStatus(c)[0]}</strong><small class="mu">${esc(stateLabel)} · ${plural(studyTasks(c).length,courseOf(c)?'lesson':subjectData(c).chapters.length?'chapter':'topic')} · ${pyqRows(c).length?plural(pyqRows(c).length,'previous-year question'):'no previous-year questions'}</small></div>${s==='draft'&&onLocalhost()?`<button data-a="openDraft" data-v="${c}">Open draft</button>`:''}</div>`}).join('')}
  ${COURSE_REGISTRY.some(x=>x.status==='draft')&&!onLocalhost()?`<p class="mu">Draft courses (${COURSE_REGISTRY.filter(x=>x.status==='draft').map(x=>x.subject).join(', ')}) are not on this site. Start Mission 9+ on your computer to open them.</p>`:''}</section>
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
}
