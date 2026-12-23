/* Account-layer integration test with mocked DOM and Supabase; no real network. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'); process.chdir(path.resolve(__dirname,'..'));
const node=()=>({hidden:true,remove(){},open:false,innerHTML:'',textContent:'',dataset:{},classList:{add(){},remove(){}},appendChild(){},querySelectorAll:()=>[],replaceChildren(){this.innerHTML=this.textContent=''},setAttribute(){},close(){this.open=false}});
const nodes=new Map(),get=id=>nodes.get(id)||nodes.set(id,node()).get(id);
const rows=new Map(), approved=new Set(['a','b','owner']);
let session=null,listener,fail=false,dialog;
const client={auth:{getUser:async()=>({data:{user:session?.user}}),getSession:async()=>({data:{session}}),onAuthStateChange:fn=>{listener=fn;fn('INITIAL_SESSION',null)},signOut:async()=>{session=null;listener('SIGNED_OUT',null);return {}}},from:table=>{
 let action='select',payload,filters={};
 const run=async()=>{
  if(table==='mission9_members')return {data:approved.has(session?.user.id)?{email:filters.email,role:session.user.id==='owner'?'owner':'student'}:null};
  const uid=session?.user.id;
  if(!approved.has(uid)||filters.user_id&&filters.user_id!==uid)return {data:null};
  if(action==='insert'){if(payload.user_id!==uid)return {error:{code:'403'}};if(rows.has(uid))return {error:{code:'23505'}};rows.set(uid,structuredClone(payload));return {}}
  if(action==='update'){if(fail)return {error:{code:'offline'}};const r=rows.get(uid);if(r.revision!==filters.revision)return {data:null};Object.assign(r,structuredClone(payload));return {data:{revision:r.revision}}}
  return {data:rows.has(uid)?structuredClone(rows.get(uid)):null};
 };
 const q={select(){return q},eq(k,v){filters[k]=v;return q},limit(){return q},maybeSingle(){return run()},insert(v){action='insert';payload=v;return q},update(v){action='update';payload=v;return q},then(resolve,reject){return run().then(resolve,reject)}};return q
}};
const context=vm.createContext({console,URL,TextEncoder,setTimeout,clearTimeout,setInterval,clearInterval,atob,confirm:()=>true,
  window:{addEventListener(){},MISSION9_CONFIG:{url:'https://example.supabase.co',publishableKey:'sb_publishable_test'},supabase:{createClient:()=>client}},
  history:{state:null,replaceState(){},pushState(){}},navigator:{onLine:true},matchMedia:()=>({matches:false}),Intl,location:{hash:'',protocol:'http:',origin:'http://localhost',pathname:'/'},document:{body:node(),getElementById:get,createElement:node,querySelector:sel=>get(sel.slice(1)),querySelectorAll:()=>[],addEventListener(){}},addEventListener(){},scrollTo(){},
  fakeAsk:(html,label,fn)=>dialog={html,label,fn},fakeRead:()=>{},fakeRender:()=>{},fakeTools:()=>{},localStorage:{getItem(){throw Error('Unexpected legacy localStorage read!')}}});
const run=s=>vm.runInContext(s,context);
for(const f of ['data/schedule.js','data/dsa.js','data/subjects/index.js',...['DB','CN','SE','ML','BS','ERP','CO'].map(c=>'data/subjects/'+c+'.js'),'data/study-library/registry.js','js/study-library.js','js/subjects.js','js/learning-path.js','data/courses/registry.js','js/courses/registry.js','data/courses/CN.js','js/courses/render.js','js/courses/media.js','js/courses/player.js','js/layout.js','data/exams.js','js/exams.js','js/continue.js','js/overview.js','js/student/plan.js','js/student/pages.js','js/creator/console.js','js/app.js','data/pyq.js','js/pyq.js','js/account.js'])run(fs.readFileSync(f,'utf8'));
run('ask=fakeAsk;read=fakeRead;render=fakeRender;var renderTools=fakeTools');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const until=async f=>{for(let i=0;i<100;i++){if(f())return;await wait(20)}throw Error('timeout')};
const login=id=>{session={user:{id,email:id+'@example.test',user_metadata:{name:'Student '+id}}};listener('SIGNED_IN',session)};
(async()=>{
 await run('account.start()');
 assert.equal(get('auth-login').hidden,false);
 login('a');await until(()=>run('account.ready'));
 assert.equal(run('account.profile().name'),'Student a');
 assert.equal(run('lectureStat("DB").done'),0);
 assert.match(run('V.home()'),/Good \w+, Student/);
 assert.equal(dialog.label,'Save profile');
 run('st.profile={name:"Owner",college:"Test College",target:"9+",completed:true};st.notes.secret="private alpha";st.subjects.DB={lecture:{ch1:true}};save()');
 await until(()=>get('sync-status').textContent==='All changes saved');
 assert.equal(rows.get('a').state.notes.secret,'private alpha');
 login('b');await until(()=>run('account.ready')&&run('account.profile().name')==='Student b');
 assert.equal(run('st.notes.secret'),undefined);assert.equal(run('lectureStat("DB").done'),0);
 login('a');await until(()=>run('account.ready')&&run('account.profile().name')==='Owner');
 assert.equal(run('st.notes.secret'),'private alpha');
 assert.equal(run('lectureStat("DB").done'),1);
 // A student cannot restore files or open the owner's pages, even by calling them directly.
 assert.equal(run('account.isOwner'),false);assert.equal(run('allowed("console")||allowed("dsa")'),false);
 assert.equal(run('allowed("settings")&&allowed("exams")&&allowed("labs")&&allowed("resources")'),true);
 assert.doesNotMatch(run('V.settings()'),/id="file"|data-a="reset"/);
 assert.match(run('V.settings()'),/data-a="editProfile"/);
 assert.match(run('courseStatus("DB")[0]'),/Guided course pending/);
 assert.doesNotMatch(run('courseStatus("DB").join(" ")'),/\bdraft\b/i);
 dialog=null;await run('account.restore')({size:10,text:async()=>'{}'});assert.equal(dialog,null);
 await run('account.preview')(true);assert.equal(run('account.previewing'),false);
 login('owner');await until(()=>run('account.ready')&&run('account.isOwner'));
 assert.match(run('V.settings()'),/id="file"/);assert.match(run('V.settings()'),/data-a="reset"/);
 run('st.profile={name:"Owner",target:"9+",completed:true};save()');
 const data={done:{},notes:{legacy:'owner backup'},lab:{},extra:{},hours:{},edits:{},subjects:{DB:{lecture:{ch1:true,ch2:true}},CN:{courseV2:{lessons:{},playback:{'x-0':{start:0,end:9,at:4}}}}},learning:{last:'CN'},pyq:{CN:{records:{[run('pyqRows("CN")[0].id')]:{rating:'Confident',answer:'kept'}}}},profile:{name:'Wrong name'}};
 await run('account.restore')({size:500,text:async()=>JSON.stringify({version:1,data})});
 assert.equal(dialog.label,'Restore my progress');dialog.fn();
 assert.equal(run('account.profile().name'),'Owner');assert.equal(run('lectureStat("DB").done'),2);assert.equal(run('pyqRecord("CN",pyqRows("CN")[0]).answer'),'kept');
 dialog=null;await run('account.restore')({size:500,text:async()=>JSON.stringify({version:1,data:{...data,pyq:{CN:{records:{fake:{}}}}}})});assert.equal(dialog,null);
 await until(()=>get('sync-status').textContent==='All changes saved');
 fail=true;run('st.notes.retry="pending";save()');await until(()=>get('sync-status').dataset.error==='true');
 fail=false;await get('sync-retry').onclick();assert.equal(rows.get('owner').state.notes.retry,'pending');
 rows.get('owner').revision++;run('st.notes.conflict="no overwrite";save()');await until(()=>get('sync-status').textContent.includes('another device'));assert.equal(rows.get('owner').state.notes.conflict,undefined);
 login('outsider');await until(()=>get('auth-message').textContent.includes('invitation list'));assert.equal(run('account.ready'),false);assert.equal(run('st.notes.legacy'),undefined);
 listener('SIGNED_OUT',null);assert.equal(get('auth-login').hidden,false);
 // Someone removed while signed in loses access at the next save.
 login('b');await until(()=>run('account.ready'));approved.delete('b');run('st.notes.x="late";save()');
 await until(()=>get('auth-message').textContent.includes('access was removed'));assert.equal(run('account.ready'),false);assert.equal(rows.get('b').state.notes.x,undefined);
 console.log('PASS: login gate, two accounts kept apart, student and owner roles, owner-only restore, new-format backup, save retry, conflict guard, invitation gate, removal while signed in, sign-out');
})().catch(e=>{console.error(e);process.exitCode=1});
