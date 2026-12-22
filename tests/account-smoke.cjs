// Mocked SDK test: real DOM, application logic and account transitions, no live Supabase.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const mock=String.raw`
(() => {
 let current=null, callback, rows=new Map(), allowed=new Set(['student-a','student-b']);
 const users={ 'student-a':{id:'student-a',email:'a@example.test',user_metadata:{name:'Student A'}}, 'student-b':{id:'student-b',email:'b@example.test',user_metadata:{name:'Student B'}}, outsider:{id:'outsider',email:'outside@example.test',user_metadata:{name:'Outside'}} };
 window.testSwitch=id=>{current=users[id]||null;callback(current?'SIGNED_IN':'SIGNED_OUT',current?{user:current}:null)};
 window.testRows=rows;window.testFail=false;
 window.supabase={createClient:()=>({
  auth:{
   onAuthStateChange:cb=>{callback=cb;setTimeout(()=>cb('INITIAL_SESSION',null),0)},
   getUser:async()=>({data:{user:current},error:null}),
   getSession:async()=>({data:{session:current?{user:current}:null},error:null}),
   signInWithOAuth:async()=>({error:null}),
   signOut:async()=>{window.testSwitch(null);return {error:null}}
  },
  from:table=>{
   let action='select',payload,filters={};
   const run=async()=>{
    if(window.testFail&&action==='update')return {data:null,error:{message:'offline'}};
    if(table==='mission9_members')return {data:current&&allowed.has(current.id)?[{email:current.email}]:[],error:null};
    const uid=current?.id;
    if(!uid||!allowed.has(uid)||filters.user_id&&filters.user_id!==uid)return {data:null,error:null};
    if(action==='insert'){if(payload.user_id!==uid)return {error:{code:'403'}};if(rows.has(uid))return {error:{code:'23505'}};rows.set(uid,structuredClone(payload));return {error:null}}
    if(action==='update'){let row=rows.get(uid);if(!row||row.revision!==filters.revision)return {data:null,error:null};Object.assign(row,structuredClone(payload));return {data:{revision:row.revision},error:null}}
    return {data:rows.has(uid)?structuredClone(rows.get(uid)):null,error:null};
   };
   const q={select(){return q},eq(k,v){filters[k]=v;return q},limit(){return q},maybeSingle(){return run()},insert(v){action='insert';payload=v;return q},update(v){action='update';payload=v;return q},then(resolve,reject){return run().then(resolve,reject)}};return q
  }
 })};
})();
`;
(async()=>{
 const server=http.createServer((req,res)=>{
  const p=path.resolve(root,'.'+new URL(req.url,'http://local').pathname);
  const actual=p===root?path.join(p,'index.html'):p;
  if(!actual.startsWith(root+path.sep)||!fs.existsSync(actual)||fs.statSync(actual).isDirectory()){res.writeHead(404);return res.end()}
  res.setHeader('Content-Type',actual.endsWith('.js')?'application/javascript':actual.endsWith('.css')?'text/css':actual.endsWith('.html')?'text/html':'application/octet-stream');
  fs.createReadStream(actual).pipe(res);
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
  const page=await browser.newPage({viewport:{width:1400,height:900}});
  const errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.route('**/*',async route=>{
   const u=route.request().url();
   if(u.includes('cdn.jsdelivr.net'))return route.fulfill({contentType:'application/javascript',body:mock});
   if(u.endsWith('/js/account-config.js'))return route.fulfill({contentType:'application/javascript',body:"window.MISSION9_CONFIG={url:'https://example.supabase.co',publishableKey:'sb_publishable_mock_test'};"});
   if(!u.startsWith(url))return route.abort();
   return route.continue();
  });
  await page.goto(url);
  await page.locator('#auth-login').waitFor({state:'visible'});
  assert.equal(await page.locator('#main').textContent(),'');
  // Seed the old global key; it must never be read by this app.
  await page.evaluate(()=>localStorage.setItem('mission9.v1',JSON.stringify({notes:{secret:'legacy owner only'},subjects:{DB:{lecture:{ch1:true}}}})));
  await page.evaluate(()=>testSwitch('student-a'));
  await page.locator('#profile-name').waitFor();
  assert.equal(await page.locator('#profile-name').inputValue(),'Student A');
  await page.locator('#profile-name').fill('Owner Test');
  await page.locator('#profile-college').fill('Test College');
  await page.getByRole('button',{name:'Save profile',exact:true}).click();
  assert.match(await page.locator('.who').textContent(),/Owner Test/);
  assert.equal(await page.evaluate(()=>lectureStat('DB').done),0);
  assert.deepEqual(await page.evaluate(()=>st.notes),{});
  await page.evaluate(()=>{st.notes.secret='private alpha';st.done['d0-0']=true;st.subjects.DB={lecture:{ch1:true}};save();});
  await page.waitForFunction(()=>document.querySelector('#sync-status').textContent==='All changes saved');
  assert.equal(await page.evaluate(()=>testRows.get('student-a').state.notes.secret),'private alpha');
  await page.evaluate(()=>testSwitch('student-b'));
  await page.locator('#profile-name').waitFor();
  assert.equal(await page.locator('#profile-name').inputValue(),'Student B');
  await page.getByRole('button',{name:'Save profile',exact:true}).click();
  assert.match(await page.locator('.who').textContent(),/Student B/);
  assert.deepEqual(await page.evaluate(()=>st.notes),{});
  assert.equal(await page.evaluate(()=>lectureStat('DB').done),0);
  await page.waitForFunction(()=>document.querySelector('#sync-status').textContent==='All changes saved');
  await page.evaluate(()=>testSwitch('student-a'));
  await page.waitForFunction(()=>document.querySelector('.who')?.textContent.includes('Owner Test'));
  assert.equal(await page.evaluate(()=>st.notes.secret),'private alpha');
  assert.equal(await page.evaluate(()=>lectureStat('DB').done),1);
  const originalProfile=await page.evaluate(()=>st.profile.name);
  // Old user backup can be restored, profile cannot be injected.
  await page.evaluate(()=>go('settings'));
  const data={done:{},notes:{legacy:'owner backup'},lab:{},extra:{},hours:{},edits:{},subjects:{DB:{lecture:{ch1:true,ch2:true}}},profile:{name:'Wrong name'}};
  await page.locator('#file').setInputFiles({name:'legacy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify({version:1,data}))});
  await page.getByRole('button',{name:'Restore my progress'}).click();
  assert.equal(await page.evaluate(()=>st.profile.name),originalProfile);
  assert.equal(await page.evaluate(()=>lectureStat('DB').done),2);
  await page.waitForFunction(()=>document.querySelector('#sync-status').textContent==='All changes saved');
  // Simulated network failure is visibly unsaved, then retry succeeds.
  await page.evaluate(()=>{window.testFail=true;st.notes.retry='pending';save()});
  await page.waitForFunction(()=>document.querySelector('#sync-status').dataset.error==='true');
  await page.evaluate(()=>window.testFail=false);
  await page.locator('#sync-retry').click();
  await page.waitForFunction(()=>document.querySelector('#sync-status').textContent==='All changes saved');
  // Review original course pages and mobile layout.
  await page.evaluate(()=>go('subjects/CN'));
  assert.match(await page.locator('#main').textContent(),/Course curriculum/);
  await page.setViewportSize({width:390,height:844});
  await page.evaluate(()=>go('home'));
  await page.screenshot({path:'/tmp/mission9-account-mobile.png',fullPage:false});
  await page.setViewportSize({width:1400,height:900});
  await page.screenshot({path:'/tmp/mission9-account-desktop.png',fullPage:false});
  // A revision conflict cannot overwrite newer data.
  await page.evaluate(()=>{testRows.get('student-a').revision++;st.notes.conflict='should not overwrite';save()});
  await page.waitForFunction(()=>document.querySelector('#sync-status').textContent.includes('conflict'));
  assert.equal(await page.evaluate(()=>testRows.get('student-a').state.notes.conflict),undefined);
  await page.evaluate(()=>testSwitch('outsider'));
  await page.waitForFunction(()=>document.querySelector('#auth-message').textContent.includes('invitation list'));
  assert.equal(await page.locator('#main').textContent(),'');
  await page.evaluate(()=>testSwitch(null));
  assert.equal(await page.locator('#main').textContent(),'');
  assert.equal(await page.locator('#auth-login').isVisible(),true);
  assert.deepEqual(errors,[]);
  console.log('PASS: login gate, private local key ignored, fresh DBMS seed, profile setup, two-account isolation in mocked API, restore identity isolation, save/retry, CN rendering, conflict detection, allowlist gate, and sign-out clearing.');
 }finally{await browser?.close();server.close();}
})().catch(e=>{console.error(e);process.exitCode=1});
