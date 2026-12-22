/* Account-layer integration test with mocked DOM and Supabase; no real network. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const path=require('node:path'); process.chdir(path.resolve(__dirname,'..'));
const node=()=>({hidden:true,open:false,innerHTML:'',textContent:'',dataset:{},replaceChildren(){this.innerHTML=this.textContent=''},setAttribute(){},close(){this.open=false}});
const nodes=new Map(),get=id=>nodes.get(id)||nodes.set(id,node()).get(id);
const rows=new Map(), approved=new Set(['a','b']);
let session=null,listener,fail=false,dialog;
const client={auth:{getUser:async()=>({data:{user:session?.user}}),getSession:async()=>({data:{session}}),onAuthStateChange:fn=>{listener=fn;fn('INITIAL_SESSION',null)},signOut:async()=>{session=null;listener('SIGNED_OUT',null);return {}}},from:table=>{
 let action='select',payload,filters={};
 const run=async()=>{
  if(table==='mission9_members')return {data:approved.has(session?.user.id)?[{email:'x'}]:[]};
  const uid=session?.user.id;
  if(!approved.has(uid)||filters.user_id&&filters.user_id!==uid)return {data:null};
  if(action==='insert'){if(payload.user_id!==uid)return {error:{code:'403'}};if(rows.has(uid))return {error:{code:'23505'}};rows.set(uid,structuredClone(payload));return {}}
  if(action==='update'){if(fail)return {error:{code:'offline'}};const r=rows.get(uid);if(r.revision!==filters.revision)return {data:null};Object.assign(r,structuredClone(payload));return {data:{revision:r.revision}}}
  return {data:rows.has(uid)?structuredClone(rows.get(uid)):null};
 };
 const q={select(){return q},eq(k,v){filters[k]=v;return q},limit(){return q},maybeSingle(){return run()},insert(v){action='insert';payload=v;return q},update(v){action='update';payload=v;return q},then(resolve,reject){return run().then(resolve,reject)}};return q
}};
const context=vm.createContext({console,URL,TextEncoder,setTimeout,clearTimeout,setInterval,clearInterval,atob,confirm:()=>true,
  window:{MISSION9_CONFIG:{url:'https://example.supabase.co',publishableKey:'sb_publishable_test'},supabase:{createClient:()=>client}},
  location:{protocol:'http:',origin:'http://localhost',pathname:'/'},document:{getElementById:get,querySelector:sel=>get(sel.slice(1)),querySelectorAll:()=>[],addEventListener(){}},addEventListener(){},scrollTo(){},
  fakeAsk:(html,label,fn)=>dialog={html,label,fn},fakeRead:()=>{},fakeRender:()=>{},localStorage:{getItem(){throw Error('Unexpected legacy localStorage read!')}}});
const run=s=>vm.runInContext(s,context);
for(const f of ['data/schedule.js','data/dsa.js','data/subjects/index.js',...['DB','CN','SE','ML','BS','ERP','CO'].map(c=>'data/subjects/'+c+'.js'),'data/study-library/registry.js','js/study-library.js','js/subjects.js','js/learning-path.js','data/cn-course.js','data/cn-practice.js','data/cn-mocks.js','js/cn-course.js','js/app.js','js/account.js'])run(fs.readFileSync(f,'utf8'));
run('ask=fakeAsk;read=fakeRead;render=fakeRender');
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const until=async f=>{for(let i=0;i<100;i++){if(f())return;await wait(20)}throw Error('timeout')};
const login=id=>{session={user:{id,user_metadata:{name:'Student '+id}}};listener('SIGNED_IN',session)};
(async()=>{
 await run('account.start()');
 assert.equal(get('auth-login').hidden,false);
 login('a');await until(()=>run('account.ready'));
 assert.equal(run('account.profile().name'),'Student a');
 assert.equal(run('lectureStat("DB").done'),0);
 assert.match(run('V.home()'),/Student a/);
 assert.equal(dialog.label,'Save profile');
 run('st.profile={name:"Owner",college:"Test College",target:"9+",completed:true};st.notes.secret="private alpha";st.subjects.DB={lecture:{ch1:true}};save()');
 await until(()=>get('sync-status').textContent==='All changes saved');
 assert.equal(rows.get('a').state.notes.secret,'private alpha');
 login('b');await until(()=>run('account.ready')&&run('account.profile().name')==='Student b');
 assert.equal(run('st.notes.secret'),undefined);assert.equal(run('lectureStat("DB").done'),0);
 login('a');await until(()=>run('account.ready')&&run('account.profile().name')==='Owner');
 assert.equal(run('st.notes.secret'),'private alpha');
 assert.equal(run('lectureStat("DB").done'),1);
 const data={done:{},notes:{legacy:'owner backup'},lab:{},extra:{},hours:{},edits:{},subjects:{DB:{lecture:{ch1:true,ch2:true}}},profile:{name:'Wrong name'}};
 await run('account.restore')({size:500,text:async()=>JSON.stringify({version:1,data})});
 assert.equal(dialog.label,'Restore my progress');dialog.fn();
 assert.equal(run('account.profile().name'),'Owner');assert.equal(run('lectureStat("DB").done'),2);
 await until(()=>get('sync-status').textContent==='All changes saved');
 fail=true;run('st.notes.retry="pending";save()');await until(()=>get('sync-status').dataset.error==='true');
 fail=false;await get('sync-retry').onclick();assert.equal(rows.get('a').state.notes.retry,'pending');
 rows.get('a').revision++;run('st.notes.conflict="no overwrite";save()');await until(()=>get('sync-status').textContent.includes('conflict'));assert.equal(rows.get('a').state.notes.conflict,undefined);
 login('outsider');await until(()=>get('auth-message').textContent.includes('invitation list'));assert.equal(run('account.ready'),false);assert.equal(run('st.notes.legacy'),undefined);
 listener('SIGNED_OUT',null);assert.equal(get('auth-login').hidden,false);
 console.log('PASS: auth gate, private legacy key ignored, blank DBMS, dynamic profile, two-account mocked isolation, restore identity isolation, retry, conflict guard, invitation gate, cleared sign-out state');
})().catch(e=>{console.error(e);process.exitCode=1});
