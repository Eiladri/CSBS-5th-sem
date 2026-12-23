/* The work of the "all subjects" branch in a real browser: the seven subjects through the engine,
   the video providers, the DBMS embedded lecture, Course Studio and who may use each of them.
   Needs Playwright:  npm install --no-save playwright && npx playwright install chromium
   Usage: node tests/courses/all-subjects.cjs [screenshot folder] */
const assert=require('node:assert/strict'),path=require('node:path');
const preview=require('../preview.cjs'),shots=process.argv[2];
const {chromium}=require('playwright');
let n=0;
(async()=>{
 const server=await preview(0,'127.0.0.1'),origin='http://127.0.0.1:'+server.address().port;let browser;
 try{
  browser=await chromium.launch({args:['--no-sandbox']});
  const open=async(viewport={width:1366,height:768})=>{
   const context=await browser.newContext({viewport}),page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.route(/^https:/,r=>r.abort());
   await page.goto(origin,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>window.mock);
   const as=async id=>{await page.evaluate(i=>mock.switch(i),id);await page.waitForFunction(()=>account.ready);await page.waitForTimeout(150);if(await page.locator('#dlg[open]').count())await page.click('#dlg [data-ok]')};
   return {page,errors,as,run:(f,a)=>page.evaluate(f,a),go:r=>page.evaluate(x=>go(x),r),text:()=>page.locator('#main').innerText()};
  };
  const ok=async(name,fn)=>{await fn();n++;console.log('  ok  '+name)};

  // ---------------------------------------------------------------- student
  const s=await open();const {page:sPage,run:sRun,go:sGo,text:sText,as:sAs}=s;
  await sAs('rohan');

  await ok('all seven subjects open through the engine without an error',async()=>{
   for(const c of ['DB','CN','SE','ML','BS','ERP','CO']){
    await sGo('subjects/'+c);
    const r=await sRun(c=>({t:document.querySelector('#main').innerText.trim().length,shell:!!courseOf(c)||!!document.querySelector('.course-page')}));
    assert.ok(r.t>40,c+' printed a page');
   }
   assert.deepEqual(s.errors,[]);
  });
  await ok('the engine builds what each subject has: chapters for DB and CN, an empty shell for the rest',async()=>{
   const r=await sRun(()=>Object.fromEntries(THEORY.map(c=>{const k=buildSubjectCourse(c,true);
    return [c,{lessons:k.lessons.length,sources:(k.sources||[]).map(x=>x.kind+':'+x.ref),status:k.status,published:!!courseOf(c)}]})));
   assert.equal(r.DB.lessons,10);assert.deepEqual(r.DB.sources,['youtube:YRnjGeQbsHQ']);assert.equal(r.DB.status,'draft');assert.equal(r.DB.published,false);
   assert.equal(r.CN.lessons,5);assert.deepEqual(r.CN.sources,['youtube:q3Z3Qa1UNBA']);assert.equal(r.CN.published,true);
   for(const c of ['SE','ML','BS','ERP','CO'])assert.deepEqual(r[c],{lessons:0,sources:[],status:'coming-soon',published:false},c);
  });
  await ok('a student cannot reach Course Studio or open the draft',async()=>{
   await sGo('console');assert.equal(await sPage.locator('#course-studio').count(),0);
   const r=await sRun(()=>({studio:typeof mountCourseStudio,opened:(openDraft('DB'),courseView('DB')),v:courseView('DB')}));
   assert.equal(r.v,null);
   await sGo('subjects/DB');assert.match(await sText(),/Chapters|chapters|Topics/);assert.equal(await sPage.locator('.course-page').count(),0);
  });

  // ---------------------------------------------------------------- owner
  const o=await open({width:1440,height:900});await o.as('owner');
  await ok('the provider abstraction picks the right source for each kind of video',async()=>{
   const r=await o.run(()=>{
    const clip={id:'c',start:10,end:50};
    const k=(m,s)=>({subject:'DB',video:'v',media:{v:m},sources:s||[],lessons:[{clips:[clip]}]});
    const driveK=k({provider:'drive'});
    const yt=k({provider:'youtube',source:'s'},[{id:'s',kind:'youtube',ref:'YRnjGeQbsHQ'}]);
    const off=k({provider:'youtube',source:'s'},[{id:'s',kind:'youtube',ref:'bad ref'}]);
    return {
     local:mediaSource(k({local:'db.mp4'}),clip),
     direct:mediaSource(k({url:'https://example.test/a.mp4'}),clip),
     youtube:mediaSource(yt,clip),
     drive:mediaSource(driveK,clip).mode,
     off:mediaSource(off,clip).provider,
     embed:mediaEmbedFallback(yt,clip)
    };
   });
   assert.equal(r.local.provider,'local');assert.equal(r.direct.provider,'direct');
   assert.equal(r.youtube.provider,'youtube');
   assert.equal(r.youtube.url,'https://www.youtube-nocookie.com/embed/YRnjGeQbsHQ?rel=0&modestbranding=1&autoplay=1&start=10&end=50');
   assert.match(r.drive,/private stream/);assert.equal(r.off,'unavailable');assert.equal(r.embed.provider,'youtube');
  });
  await ok('the DBMS draft plays embedded when the Drive stream is not available',async()=>{
   await o.go('console');await o.page.locator('[data-a=openDraft]').click();await o.page.getByText('Draft course.').waitFor();
   await o.run(()=>{for(const m of Object.values(loadedCourses.get('DB').media))delete m.local});
   // The access session still works; only the Drive file itself is gone (404), as it is for a draft
   // nobody put on Drive. The player should then fall back to the embedded lecture.
   await o.page.route('**/api/video?*',r=>r.request().method()==='GET'?r.fulfill({status:404,body:''}):r.continue());
   await o.go('subjects/DB/db-l01');
   await o.page.locator('.course-clips button').first().click();
   const frame=o.page.locator('#course-player iframe');
   await frame.waitFor({timeout:10000});
   const src=await frame.getAttribute('src');
   assert.match(src,/^https:\/\/www\.youtube-nocookie\.com\/embed\/YRnjGeQbsHQ\?/);
   assert.equal(await o.run(()=>activeClip.video),null);
   assert.equal(await o.run(()=>activeClip.clip),'db-l01-0');
   assert.match(await o.text(),/Playing embedded segment/);
   if(shots){await o.page.screenshot({path:path.join(shots,'dbms-embedded.png')});}
   await o.page.unroute('**/api/video?*');
  });
  await ok('Course Studio loads any of the seven subjects, validates, previews and exports',async()=>{
   await o.go('console');
   const studio=o.page.locator('#course-studio');await studio.waitFor();
   const opts=await o.page.locator('#studio-subject option').allTextContents();
   assert.deepEqual(opts.map(x=>x.split(' ')[0]),['DB','CN','SE','ML','BS','ERP','CO']);
   await o.page.selectOption('#studio-subject','ML');
   await o.page.selectOption('#studio-status','draft');
   await o.page.fill('#studio-title','Machine Learning');
   await o.page.selectOption('#studio-provider','youtube');
   await o.page.fill('#studio-ref','dQw4w9WgXcQ');
   await o.page.fill('#studio-json',JSON.stringify({units:[{id:'ml-u1',title:'Unit 1',lessons:[{id:'ml-l01',title:'Regression',clips:[{id:'ml-l01-0',start:0,end:600}],topics:[{id:'ml-l01-t1',title:'Linear regression'}]}]}]}));
   await o.page.click('#studio-validate');
   assert.match(await o.page.locator('#studio-output').innerText(),/✓ Valid course configuration \(ML/);
   if(shots)await o.page.screenshot({path:path.join(shots,'creator-course-studio.png'),fullPage:true});
   // a broken course is refused before anything is previewed
   await o.page.fill('#studio-json','{"units":[]}');
   await o.page.click('#studio-validate');
   assert.match(await o.page.locator('#studio-output').innerText(),/Validation errors/);
   await o.page.fill('#studio-json',JSON.stringify({units:[{id:'ml-u1',title:'Unit 1',lessons:[{id:'ml-l01',title:'Regression',clips:[{id:'ml-l01-0',start:0,end:600}],topics:[{id:'ml-l01-t1',title:'Linear regression'}]}]}]}));
   await o.page.click('#studio-preview');
   await o.page.waitForFunction(()=>!!courseView('ML'));
   assert.equal(await o.page.locator('.course-page').count(),1);
   assert.match(await o.text(),/Machine Learning/);
   if(shots)await o.page.screenshot({path:path.join(shots,'studio-preview-ml.png'),fullPage:true});
   await o.go('console');await o.page.selectOption('#studio-subject','ML');
   await o.page.fill('#studio-title','Machine Learning');
   await o.page.fill('#studio-json',JSON.stringify({units:[{id:'ml-u1',title:'Unit 1',lessons:[{id:'ml-l01',title:'Regression',clips:[{id:'ml-l01-0',start:0,end:600}],topics:[{id:'ml-l01-t1',title:'Linear regression'}]}]}]}));
   await o.page.locator('#studio-export').click();
   assert.match(await o.page.locator('#studio-output').innerText(),/Exported ML\.js/);
  });
  await ok('a published draft is visible to the owner everywhere and still hidden from students',async()=>{
   const r=await o.run(()=>({ml:!!courseView('ML'),db:!!courseView('DB')}));
   assert.deepEqual(r,{ml:true,db:true});
   assert.equal(await sRun(()=>courseView('ML')),null);
  });
  assert.deepEqual(o.errors,[]);
  console.log('PASS: '+n+' all-subject checks');
 }finally{if(browser)await browser.close();server.close()}
})().catch(e=>{console.error('FAIL',e.message);process.exitCode=1});
