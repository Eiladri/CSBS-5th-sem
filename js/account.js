/* Account-specific workspace. The database, not the UI, enforces ownership.
   No legacy browser progress is loaded automatically, and cloud study data is held in memory. */
const account = (() => {
  let client, user, ready = false, revision = 0, epoch = 0, loading = false;
  let changed = 0, synced = 0, timer, inFlight, blocked = false;
  let firstChange = 0, role = '', kept = null; // 'kept' holds the owner's real progress while previewing as a student.
  const signInText = 'Sign in with your approved Google account.';
  const $id = id => document.getElementById(id);
  const limit = 900000; // Leave room below the database's 1 MiB JSON limit.
  const gate = (message, {login=false, logout=false, retry=false}={}) => {
    $id('auth-message').textContent = message;
    $id('auth-gate').hidden = false;
    $id('app-sidebar').hidden = $id('app-workspace').hidden = true;
    $id('auth-login').hidden = !login;
    $id('auth-logout').hidden = !logout;
    $id('auth-retry').hidden = !retry;
  };
  const status = (message, error=false) => {
    $id('sync-status').textContent = message;
    $id('sync-status').dataset.error = String(error);
    $id('sync-retry').hidden = !error || blocked;
  };
  const textValue = (v, max) => typeof v === 'string' ? v.trim().slice(0,max) : '';
  function photoUrl(value) {
    if(typeof value !== 'string') return '';
    if(value.length <= 440000 && /^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(value)) return value;
    try { const u = new URL(value); return u.protocol==='https:' && (u.hostname==='googleusercontent.com'||u.hostname.endsWith('.googleusercontent.com')) ? u.href : ''; }
    catch { return ''; }
  }
  function profile() {
    const p=st.profile||{}, meta=user?.user_metadata||{};
    return {email:textValue(user?.email,254),name:textValue(p.name,80)||textValue(meta.full_name||meta.name,80)||'Student',
      college:textValue(p.college,100),target:textValue(p.target,12)||'9+',
      photo:photoUrl(p.photo)||photoUrl(meta.avatar_url||meta.picture)};
  }
  function avatar() {
    const p=profile(),initials=p.name.split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join('').toUpperCase();
    return p.photo?'<img alt="" referrerpolicy="no-referrer" src="'+esc(p.photo)+'">':esc(initials||'S');
  }
  function bindAvatars() {
    $id('brand-avatar').innerHTML=avatar()+'<b>9+</b>';
    $id('brand-avatar').setAttribute('aria-label',profile().name);
    document.querySelectorAll('.account-avatar img,.em img').forEach(img=>img.addEventListener('error',()=>{
      img.replaceWith(document.createTextNode(profile().name.split(/\s+/).slice(0,2).map(s=>Array.from(s)[0]).join('').toUpperCase()));
    },{once:true}));
  }
  async function videoSession(assetId='',signal){
    const {data}=await client.auth.getSession();
    if(!ready||!data.session||data.session.user.id!==user?.id)throw Error('Session expired');
    const url=assetId?'/api/video?asset='+encodeURIComponent(assetId):'/api/video';
    return fetch(url,{method:'POST',headers:{Authorization:'Bearer '+data.session.access_token},signal});
  }
  function clear() {
    if(user && location.protocol==='https:'){
      fetch('/api/video',{method:'DELETE',keepalive:true}).catch(()=>{});
      fetch('/api/cn',{method:'DELETE',keepalive:true}).catch(()=>{});
    }
    if(user)history.replaceState({r:'home',d:0},'','#home'); // The next account starts on its own overview.
    ++epoch; ready=false;loading=false; user=null; role=''; kept=null; clearTimeout(timer);
    inFlight=null; changed=synced=0;revision=0;blocked=false;st=clean();open.clear();
    pathExpanded.clear(); collectionPages.clear(); for(const k of Object.keys(librarySearchState))delete librarySearchState[k];
    lastResource=null;lastTask=null;clearInterval(pyqTimer);CoursePlayer.close();CourseAssessments.clearTimer();CoursePractice.resetFilters();route='home';
    document.querySelector('.study-checkpoint')?.remove();$id('tools').replaceChildren();$id('preview-bar').hidden=true;
    query='';filter='ALL';
    $id('app-sidebar').hidden=$id('app-workspace').hidden=true;
    $id('main').replaceChildren(); $id('nav').replaceChildren(); $id('brand-avatar').innerHTML='<b>9+</b>';
    const dialog=$id('dlg');if(dialog.open)dialog.close();dialog.replaceChildren();
  }
  async function load(session, force=false) {
    const next=session?.user;
    if(!next){ clear();gate(signInText,{login:true});return; }
    if(!force && user?.id===next.id && (loading||ready))return;
    clear(); user=next; loading=true; const token=epoch;
    gate('Loading your workspace…',{logout:true});
    try {
      // The Auth server verifies the account; the database checks cohort and ownership.
      const verified=await client.auth.getUser();
      if(token!==epoch)return;
      if(verified.error||verified.data.user?.id!==next.id)throw Error('Session could not be verified.');
      user=verified.data.user;
      const membership=await client.from('mission9_members').select('email,role').eq('email',textValue(user.email,254).toLowerCase()).maybeSingle();
      if(token!==epoch)return;
      if(membership.error)throw Error('Could not check student access.');
      if(!membership.data){gate(textValue(user.email,254)+' is not on the invitation list. Ask the course owner to approve this Google account, then try again.',{logout:true,retry:true});return;}
      role=membership.data.role==='owner'?'owner':'student';
      const find=()=>client.from('mission9_workspaces').select('state,revision').eq('user_id',next.id).maybeSingle();
      let result=await find();
      if(token!==epoch)return;
      if(result.error)throw Error('Could not load your progress.');
      if(!result.data){
        const ins=await client.from('mission9_workspaces').insert({user_id:next.id,state:clean(),revision:0});
        if(token!==epoch)return;
        // A simultaneous first login may have inserted the row already.
        if(ins.error && ins.error.code!=='23505')throw Error('Could not create your workspace.');
        result=await find();
      }
      if(token!==epoch)return;
      if(result.error||!result.data)throw Error('Workspace not found after initialization.');
      st=clean(result.data.state); revision=Number(result.data.revision);
      if(!Number.isSafeInteger(revision))throw Error('Invalid workspace revision.');
      ready=true;
      $id('auth-gate').hidden=true;$id('app-sidebar').hidden=$id('app-workspace').hidden=false;
      status('All changes saved');renderTools();read();bindAvatars();
      if(!st.profile.completed)editProfile(true);
    }catch(e){if(token===epoch){ready=false;gate('Unable to open your workspace. '+e.message,{retry:true,logout:true});}}
    finally{if(token===epoch)loading=false;}
  }
  function queue(){
    if(!ready||kept)return; // Nothing done in student preview is saved.
    if(changed===synced)firstChange=Date.now();
    changed++;clearTimeout(timer);
    if(blocked){status(conflictText,true);return;}
    if(navigator.onLine===false){status(offlineText,true);return;}
    status('Saving changes…');
    // One write per 1.5 s at most, even while a video reports its position every second.
    timer=setTimeout(flush,Math.max(0,1500-(Date.now()-firstChange)));
  }
  const conflictText='This workspace was changed on another device. Download a copy, then reload the page.';
  const offlineText='You are offline. Changes are waiting; keep this tab open.';
  async function flush(){
    clearTimeout(timer);
    if(!ready||blocked)return false;
    if(inFlight)return inFlight;
    const token=epoch, uid=user.id;
    const run=async()=>{
      while(token===epoch&&synced<changed){
        const seq=changed, snapshot=JSON.stringify(st);
        if(new TextEncoder().encode(snapshot).length>limit){status('Workspace is too large to save. Download a copy, then shorten drafts or remove your photo.',true);return false;}
        try {
          const {data,error}=await client.from('mission9_workspaces')
            .update({state:JSON.parse(snapshot),revision:revision+1})
            .eq('user_id',uid).eq('revision',revision).select('revision').maybeSingle();
          if(token!==epoch)return false;
          if(error)throw error;
          if(!data){
            // No row updated: either access was removed or another device saved first.
            const member=await client.from('mission9_members').select('email').eq('email',textValue(user.email,254).toLowerCase()).maybeSingle();
            if(token!==epoch)return false;
            if(member.error)throw member.error;
            if(!member.data){clear();gate('Your access was removed. Your saved progress is kept and returns if the course owner approves you again.',{logout:true,retry:true});return false;}
            blocked=true;status(conflictText,true);return false;
          }
          revision=Number(data.revision);synced=seq;
        }catch{if(token===epoch){status(navigator.onLine===false?offlineText:'Not saved yet. Trying again soon; keep this tab open.',true);clearTimeout(timer);timer=setTimeout(flush,15000);}return false;}
      }
      if(token!==epoch)return false;
      status('All changes saved');return true;
    };
    const task=run();inFlight=task;
    try{return await task;}finally{if(inFlight===task)inFlight=null;}
  }
  async function signOut(){
    if(!client)return;
    if(ready&&changed!==synced){
      if(!await flush()&&!confirm('Some changes are not saved. Sign out anyway and lose them?'))return;
    }
    try{
      const {error}=await client.auth.signOut({scope:'local'});
      if(error)throw error;
      clear();gate('Signed out. Sign in to open your own workspace.',{login:true});
    }catch{if(ready)status('Sign-out failed. Try again.',true);else gate('Sign-out failed. Try again.',{logout:true,retry:true});}
  }
  function editProfile(first=false){
    if(!ready||kept)return;
    const p=profile(), token=epoch;
    ask('<h3>'+(first?'Set up your student profile':'My profile')+'</h3><p class="mu">Only you can see this profile.</p><div class="account-profile-form"><label>Name<input id="profile-name" maxlength="80" value="'+esc(p.name)+'"></label><label>College (optional)<input id="profile-college" maxlength="100" placeholder="Your college" value="'+esc(p.college)+'"></label><label>SGPA target<input id="profile-target" maxlength="12" value="'+esc(p.target)+'"></label><label>Personal photo (optional)<input type="file" id="profile-photo" accept="image/png,image/jpeg,image/webp"><span class="mu">PNG, JPEG or WebP, up to 300 KB. Leave blank to retain your current photo or Google avatar.</span></label><label><span><input type="checkbox" id="profile-clear-photo"> Use Google avatar instead of uploaded photo</span></label></div>','Save profile',()=>{
      const name=textValue($id('profile-name').value,80),college=textValue($id('profile-college').value,100),target=textValue($id('profile-target').value,12),file=$id('profile-photo').files[0],remove=$id('profile-clear-photo').checked;
      if(!name||!target||!/^(?:[0-9](?:\.\d{1,2})?\+?|10(?:\.0{1,2})?)$/.test(target)){toast('Enter a name and a target from 0 to 10 (e.g. 9+).');return false;}
      if(file&&(!['image/png','image/jpeg','image/webp'].includes(file.type)||file.size>300000)){toast('Choose a PNG, JPEG or WebP file up to 300 KB.');return false;}
      const commit=photo=>{
        if(token!==epoch||!ready)return;
        st.profile={name,college,target,photo,completed:true};save();render();bindAvatars();
      };
      if(file){const reader=new FileReader();reader.onload=()=>{const photo=photoUrl(reader.result);if(!photo){toast('Invalid profile image.');return;}commit(photo);};reader.onerror=()=>toast('Photo could not be read.');reader.readAsDataURL(file);}
      else commit(remove?'':photoUrl(st.profile.photo));
    });
  }
  // Reject malformed legacy backup content, keep identity separate, and don't trust imported files as code.
  function validatedBackup(j){
    if(j?.version!==1||!obj(j.data)||!['done','notes','lab','extra','hours','edits'].every(k=>obj(j.data[k])))throw Error('Invalid backup');
    if(j.data.subjects!==undefined&&!obj(j.data.subjects))throw Error('Invalid subject map');
    const data=clean(j.data);data.profile={};
    const values=(m,test)=>Object.values(m).every(test);
    const bool=v=>typeof v==='boolean', str=v=>typeof v==='string';
    if(!['done','lab','extra'].every(k=>values(data[k],bool))||!values(data.notes,str)||
       !values(data.hours,v=>v===''||(typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=24))||
       !values(data.edits,v=>obj(v)&&str(v.topic)&&str(v.practice)&&typeof v.mins==='number'&&v.mins>=5&&v.mins<=600))throw Error('Invalid backup fields');
    for(const [code,p] of Object.entries(data.subjects)){
      if(!THEORY.includes(code)||!obj(p))throw Error('Invalid subject');
      const {courseV2,...rest}=p;
      if(!validatePatch(rest))throw Error('Invalid subject update');
      if(courseV2!==undefined){
        const allowedKeys=['lessons','tests','revision','bank','mocks','playback','watched','bookmarks','notes','contentVersion','lastLesson','lastAccessed','updatedAt'];
        if(!THEORY.includes(code)||!obj(courseV2)||!Object.entries(courseV2).every(([k,v])=>{
          if(!allowedKeys.includes(k))return false;
          if(['contentVersion','lastLesson'].includes(k))return str(v);
          if(['lastAccessed','updatedAt'].includes(k))return Number.isFinite(v);
          return obj(v);
        }))throw Error('Invalid guided course records');
        for(const lesson of Object.values(courseV2.lessons||{})){
          if(!obj(lesson)|| (lesson.completed && (typeof lesson.completedDate!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(lesson.completedDate)||!Number.isFinite(Date.parse(lesson.completedDate)))))throw Error('Invalid lesson date');
        }
      }
    }
    if(!values(data.days,bool)||!Object.keys(data.days).every(k=>/^\d{4}-\d{2}-\d{2}$/.test(k)))throw Error('Invalid study days');
    // These newer maps hold bookmarks and question answers. Keep only records of known subjects.
    for(const [k,v] of Object.entries(data.learning))if(k==='last'?!str(v):!obj(v))throw Error('Invalid bookmarks');
    for(const [code,v] of Object.entries(data.pyq)){
      if(!THEORY.includes(code)||!obj(v))throw Error('Invalid question records');
      const ids=new Set(pyqRows(code).map(q=>q.id));
      for(const [id,r] of Object.entries(v.records||{}))
        if(!ids.has(id)||!obj(r)||r.answer!==undefined&&!str(r.answer)||r.rating&&!['Needs revision','Partly confident','Confident'].includes(r.rating))throw Error('Invalid question record');
      const e=v.exam;
      if(e!==undefined&&!(obj(e)&&Array.isArray(e.items)&&e.items.length&&e.items.every(t=>obj(t)&&ids.has(t.id)&&Number.isFinite(t.mark))&&
        Number.isInteger(e.index)&&e.items[e.index]&&Number.isFinite(e.deadline)&&obj(e.answers)&&obj(e.scores)))throw Error('Invalid timed test');
      if(v.history!==undefined&&!(Array.isArray(v.history)&&v.history.every(obj)))throw Error('Invalid test history');
    }
    return data;
  }
  async function restore(file){
    const token=epoch;
    try{
      if(!ready||kept||role!=='owner'||file.size>limit)throw Error();
      const data=validatedBackup(JSON.parse(await file.text()));
      if(token!==epoch||!ready)return;
      ask('<h3>Restore your backup?</h3><p>This replaces this account’s study progress. It does not import any profile or share data with other students.</p>','Restore my progress',()=>{
        if(token!==epoch||!ready)return false;
        st={...data,profile:st.profile};save();render();toast('Backup restored');
      });
    }catch{toast('Invalid backup. Only restore your own trusted Mission 9+ export.');}
  }
  /* Interface only. A student who forced this on would still be refused by the database. */
  async function preview(on){
    if(!ready||role!=='owner'||on===!!kept)return;
    if(on){
      rememberStudy();
      if(changed!==synced&&!await flush()||changed!==synced){toast('Save your changes before opening the preview.');return;}
      kept=st;st={...clean(),profile:kept.profile};
    }else{st=kept;kept=null;}
    lastResource=null;lastTask=null;query='';filter='ALL';
    $id('preview-bar').hidden=!kept;$id('account-bar').hidden=!!kept;
    renderTools();route='home';history.replaceState({r:route,d:0},'','#home');render(true);
  }
  // Owner requests. Row-level security refuses them for anyone else.
  async function roster(){const {data,error}=await client.rpc('mission9_roster');if(error)throw error;return data;}
  async function invite(email){const {error}=await client.from('mission9_members').insert({email});if(error)throw error;}
  async function revoke(email){const {data,error}=await client.from('mission9_members').delete().eq('email',email).select('email');if(error)throw error;if(!data?.length)throw Error('Not removed');}
  async function start(){
    $id('auth-logout').onclick=$id('account-logout').onclick=signOut;
    $id('profile-edit').onclick=()=>editProfile();
    $id('sync-retry').onclick=flush;
    $id('preview-exit').onclick=()=>preview(false);
    addEventListener('online',()=>{if(ready&&changed!==synced)flush();});
    addEventListener('offline',()=>{if(ready&&changed!==synced)status(offlineText,true);});
    addEventListener('beforeunload',e=>{if(ready&&synced!==changed){e.preventDefault();e.returnValue='';}});
    try{
      const c=window.MISSION9_CONFIG||{},url=new URL(c.url);
      if(url.protocol!=='https:'||!c.publishableKey||(!c.publishableKey.startsWith('sb_publishable_')&&!/^eyJ/.test(c.publishableKey)))throw Error();
      // Accept only publishable key or legacy anon key. Never supply a privileged key.
      if(/^eyJ/.test(c.publishableKey)){const payload=JSON.parse(atob(c.publishableKey.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));if(payload.role!=='anon')throw Error();}
      if(location.protocol==='file:')throw Error();
      client=window.supabase.createClient(c.url,c.publishableKey,{auth:{flowType:'pkce',persistSession:true,autoRefreshToken:true,detectSessionInUrl:true}});
    }catch{gate('Sign-in is not set up for this copy of the site.');return;}
    $id('auth-login').onclick=async()=>{
      $id('auth-login').disabled=true;
      try{
        const redirectTo=location.origin+location.pathname;
        const {error}=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo,queryParams:{prompt:'select_account'}}});
        if(error)throw error;
      }catch{gate('Google sign-in could not start. Please try again.',{login:true});$id('auth-login').disabled=false;}
    };
    $id('auth-retry').onclick=async()=>{const {data,error}=await client.auth.getSession();if(error)gate('Session check failed. Try again.',{retry:true,logout:true});else load(data.session,true);};
    // Do not await Auth or database operations inside the auth-state callback.
    client.auth.onAuthStateChange((event,session)=>{
      if(event==='SIGNED_OUT'||!session){clear();gate(signInText,{login:true});return;}
      if(user&&user.id!==session.user.id){clear();gate('Switching accounts…');}
      setTimeout(()=>load(session),0);
    });
  }
  return {videoSession,get ready(){return ready},get isOwner(){return role==='owner'&&!kept},get previewing(){return !!kept},profile,avatar,bindAvatars,start,queue,restore,preview,roster,invite,revoke};
})();
