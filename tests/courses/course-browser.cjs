/* Course engine in a real browser: node tests/courses/course-browser.cjs [screenshot folder]
   Uses the sample accounts, the real /api/video handler and the generated videos in tests/fixtures.
   Needs Playwright:  npm install --no-save playwright && npx playwright install chromium */
const assert=require('node:assert/strict'),path=require('node:path');
const preview=require('../preview.cjs'),shots=process.argv[2];
const launch=()=>process.env.BROWSER_MODULE?require(process.env.BROWSER_MODULE)():require('playwright').chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox','--autoplay-policy=no-user-gesture-required']});
let n=0;
(async()=>{
 const server=await preview(0,'127.0.0.1',{publish:{SE:'tests/fixtures/SE.js'}}),origin='http://127.0.0.1:'+server.address().port;let browser;
 try{
  browser=await launch();
  const open=async(viewport={width:1366,height:768})=>{
   const context=await browser.newContext({viewport}),page=await context.newPage(),errors=[],requests=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('request',r=>{if(r.url().includes('/api/video'))requests.push(r.method()+' '+r.url().split('/api/video')[1])});
   await page.route(/^https:/,r=>r.abort());
   await page.goto(origin,{waitUntil:'domcontentloaded'});
   await page.waitForFunction(()=>window.mock);
   const as=async id=>{await page.evaluate(i=>mock.switch(i),id);await page.waitForFunction(()=>account.ready);await page.waitForTimeout(150);if(await page.locator('#dlg[open]').count())await page.click('#dlg [data-ok]')};
   return {page,errors,requests,as,run:(f,a)=>page.evaluate(f,a),go:r=>page.evaluate(x=>go(x),r),text:()=>page.locator('#main').innerText(),
    playing:id=>page.waitForFunction(i=>activeClip?.clip===i&&!activeClip.video.paused&&activeClip.video.readyState>2&&!activeClip.video.seeking,id,{timeout:15000}),
    time:()=>page.evaluate(()=>activeClip.video.currentTime)};
  };
  const ok=async(name,fn)=>{await fn();n++;console.log('  ok  '+name)};
  const t=await open(),{page,run,go,text,playing,time,as,requests}=t;
  await as('rohan');

  await ok('CN plays from the private service at the lesson time, with every control',async()=>{
   await go('subjects/CN/cn-l03');
   const [clip]=await run(()=>courseOf('CN').lessons[2].clips);
   await page.locator('.course-clips button').first().click();await playing(clip.id);
   assert.ok(await time()>=clip.start&&await time()<clip.start+10);
   assert.equal(requests[0],'POST ');
   assert.deepEqual([...new Set(requests.filter(r=>r.startsWith('GET')))],['GET ?asset=cn-lecture&part=2922-3291'],'only this lesson is asked for');
   await page.locator('.course-forward').click();await page.waitForFunction(s=>activeClip.video.currentTime>=s+9,clip.start);
   await page.keyboard.press('ArrowLeft');await page.waitForFunction(s=>activeClip.video.currentTime<s+9,clip.start);
   await page.keyboard.press('Space');assert.ok(await run(()=>activeClip.video.paused));
   await page.locator('.course-local select').selectOption('1.5');assert.equal(await run(()=>activeClip.video.playbackRate),1.5);
   await page.locator('.course-sound').click();assert.ok(await run(()=>activeClip.video.muted));
   await page.locator('.course-position').evaluate(e=>{e.value=60;e.dispatchEvent(new Event('input'))});
   await page.waitForFunction(s=>Math.abs(activeClip.video.currentTime-s-60)<2,clip.start);
   await page.locator('.course-full').click();await page.waitForFunction(()=>document.fullscreenElement);await page.keyboard.press('f');await page.waitForFunction(()=>!document.fullscreenElement);
  });
  await ok('the place is kept after a reload and offered by Continue learning',async()=>{
   await go('home');await page.waitForFunction(()=>document.querySelector('#sync-status').textContent.includes('All changes saved'));
   await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>account.ready);
   await page.locator('[data-a=continueStudy]').first().click();
   await playing('cn-l03-0');
   const [clip]=await run(()=>courseOf('CN').lessons[2].clips);
   assert.ok(Math.abs(await time()-clip.start-60)<5);
   assert.equal(await run(()=>st.subjects.CN.courseV2.lessons['cn-l03']?.completed),undefined);
  });
  await ok('leaving the lesson stops the video and its timers',async()=>{
   await run(()=>{window.old=activeClip.video});await go('home');
   assert.deepEqual(await run(()=>[old.paused,old.hasAttribute('src'),activeClip]),[true,false,null]);
  });

  await ok('a segment moves to a different file in the same player, with no overlap',async()=>{
   await go('subjects/SE/se-l01');requests.length=0;
   await page.locator('.course-clips button').first().click();await playing('se-l01-0');
   await run(()=>{window.first=activeClip.video;window.sounds=[];const load=first.load;first.load=function(){sounds.push(this.paused&&!this.hasAttribute('src'));load.call(this)}});
   assert.ok(await time()>=100);
   await playing('se-l01-1');
   assert.ok(await run(()=>activeClip.video===first&&document.querySelectorAll('video').length===1),'the same element is reused');
   assert.ok(await time()<5,'an extracted clip starts at 0');
   assert.equal(await run(()=>sounds[0]),true,'the first file was silent before the second opened');
   assert.ok(requests.includes('HEAD ?asset=se-short&part=0-'+await run(()=>Math.ceil(courseOf('SE').lessons[0].clips[1].end))),'the next file was woken first');
   assert.equal(requests.filter(r=>r==='POST ').length<=1,true,'access is confirmed once');
   const p=await run(()=>st.subjects.SE.courseV2.playback);
   assert.equal(p['se-l01-0'].watched,true);assert.ok(!p['se-l01-1'].watched);
  });
  await ok('quick changes leave exactly one video playing: the last one chosen',async()=>{
   for(const i of [0,1,0,1,0])await page.locator('.course-clips button').nth(i).click({noWaitAfter:true});
   await playing('se-l01-0');assert.equal(await run(()=>document.querySelectorAll('video').length),1);assert.ok(await time()>=100);
   await page.locator('[data-level=Lesson][data-step="1"]').click();await playing('se-l02-0');
   assert.ok(await time()>=200);
   assert.equal(await page.locator('[data-level=Lesson][data-step="1"]').getAttribute('title'),'Next lesson · Unpublished video');
  });
  await ok('an unpublished video gives a plain message and Retry, and a direct request is refused',async()=>{
   await go('subjects/SE/se-l04');await page.locator('.course-clips button').first().click();
   await page.locator('.course-cover button',{hasText:'Retry'}).waitFor();
   assert.equal(await run(()=>fetch('/api/video?asset=se-draft').then(r=>r.status)),404);
   assert.equal(await run(()=>fetch('/api/video?asset=db-lecture').then(r=>r.status)),404);
   assert.equal(await run(()=>fetch('/api/video?asset=se-short',{headers:{range:'bytes=0-9'}}).then(r=>r.status)),206);
  });
  await ok('a lost connection offers Retry and continues from the same place',async()=>{
   await go('subjects/SE/se-l02');await page.locator('.course-clips button').first().click();await playing('se-l02-0');
   await run(()=>{activeClip.video.currentTime=230});await page.waitForFunction(()=>activeClip.video.currentTime>=230&&!activeClip.video.seeking);await go('subjects/SE');await go('subjects/SE/se-l02');
   await page.route('**/api/video**',r=>r.abort());await run(()=>resetMedia());
   await page.locator('.course-cover [data-course-clip]').click();await page.getByText('Connection failed').waitFor();
   await page.unroute('**/api/video**');await page.locator('.course-cover button').click();await playing('se-l02-0');
   assert.ok(await time()>=229);
  });
  await ok('a file that cannot be cut still plays whole, from the same place',async()=>{
   await go('subjects/SE');await page.route('**/api/video?*part=*',r=>r.fulfill({status:422,body:''}));await run(()=>resetMedia());
   await go('subjects/SE/se-l02');requests.length=0;await page.locator('.course-cover [data-course-clip]').click();await playing('se-l02-0');
   assert.ok(await time()>=229);assert.ok(requests.includes('GET ?asset=se-long'),requests.join());
   await page.unroute('**/api/video?*part=*');await run(()=>resetMedia());
  });
  await ok('a slow connection is not a stall while data still arrives; silence is',async()=>{
   await go('subjects/SE');await go('subjects/SE/se-l02');await page.route('**/api/video?*',()=>{}); // Never answers.
   // The stall watchdog compares performance.now() against a 30-second limit on a 3-second interval,
   // so run the clock 40x faster and tick the interval every 50 ms: 30 s of the real limit pass in ~0.75 s.
   await run(()=>{const realNow=performance.now.bind(performance),t0=realNow();window.__realNow=realNow;
    Object.defineProperty(performance,'now',{configurable:true,value:()=>t0+(realNow()-t0)*40});
    window.__realSetInterval=window.setInterval;window.setInterval=(f,ms,...a)=>window.__realSetInterval(f,ms>=3000?50:ms,...a)});
   await page.locator('.course-cover [data-course-clip]').click();await page.waitForFunction(()=>activeClip?.video.hasAttribute('src'));
   await run(async()=>{for(let i=0;i<8;i++){activeClip.video.dispatchEvent(new Event('progress'));await new Promise(r=>setTimeout(r,200))}});
   assert.ok(await run(()=>!!activeClip),'still loading after three limits');
   await page.getByText('The lecture stalled').waitFor({timeout:3000});
   await run(()=>{Object.defineProperty(performance,'now',{configurable:true,value:window.__realNow});
    window.setInterval=window.__realSetInterval});
   await page.unroute('**/api/video?*');await page.locator('.course-cover button').click();await playing('se-l02-0');
  });

  await ok('sections without data are left out; reading-only and video-only lessons work',async()=>{
   await go('subjects/SE/se-l02');assert.equal(await page.locator('.lesson-steps').count(),0);assert.doesNotMatch(await text(),/exam practice|closed-book recall/i);
   await go('subjects/SE/se-l03');assert.match(await text(),/Read pages 3 and 4/);assert.equal(await page.locator('.course-clips').count(),0);
   assert.ok(await page.locator('[data-course-finish]').isEnabled());
   await go('subjects/SE/se-l01');assert.equal(await page.locator('.lesson-steps button').count(),3);
  });
  await ok('watching is not mastery: a lesson needs practice and recall; tests score separately',async()=>{
   assert.ok(await page.locator('[data-course-finish]').isDisabled());
   assert.equal(await run(()=>courseProgress(courseOf('SE')).done),0);
   await go('subjects/SE/se-l01/write');await page.locator('#course-written').check();
   await go('subjects/SE/se-l01/recall');
   await page.locator('#course-quiz input[value="0"]').check();await page.locator('#course-quiz button').click();
   assert.ok(await page.locator('[data-course-finish]').isDisabled());
   await page.locator('#course-quiz input[value="1"]').check();await page.locator('#course-quiz button').click();
   await page.locator('[data-course-finish]').click();
   const p=await run(()=>({p:courseProgress(courseOf('SE')),m:mastery('SE'),cn:courseProgress(courseOf('CN')).done}));
   assert.equal(p.p.done,1);assert.equal(p.p.label,'1/3 syllabus topics');assert.equal(p.m.p,0);assert.equal(p.cn,0);
   await go('subjects/SE/test-1');const marks=page.locator('#course-test-form input[type=number]');
   await marks.nth(0).fill('4');await marks.nth(1).fill('3');await page.locator('#course-test-form button[type=submit]').click();
   assert.equal(await run(()=>mastery('SE').p),70);assert.ok(await run(()=>weakAreas().some(w=>w.c==='SE'&&w.test)));
  });
  await ok('mock, question bank, revision, progress and syllabus pages work for the second course',async()=>{
   await go('subjects/SE/se-mock-1');await page.locator('[data-course-start]').click();
   await page.locator('[data-course-mock-choice]').first().check();await page.locator('#course-mock-form button[type=submit]').click();
   await page.locator('#course-mock-form input[type=number]').fill('4');await page.locator('#course-mock-form button[type=submit]').click();
   assert.equal(await run(()=>st.subjects.SE.courseV2.mocks['se-mock-1'].final),4);
   await go('subjects/SE/bank');assert.equal(await page.locator('.course-question-card').count(),3);
   await go('subjects/SE/revision');assert.match(await text(),/Two files in one lesson/);
   await go('subjects/SE/resources');assert.match(await text(),/Not taught in this course/);
   await go('subjects/SE/progress');assert.match(await text(),/segments played/);
  });
  await ok('subjects without a course keep their own pages',async()=>{
   for(const c of ['DB','ML','BS','ERP','CO']){await go('subjects/'+c);assert.equal(await page.locator('.course-page').count(),0,c);assert.equal(await run(x=>courseOf(x),c),null)}
  });
  await ok('students cannot open the draft, by button or by address',async()=>{
   await run(()=>openDraft('DB'));assert.equal(await run(()=>courseView('DB')),null);
   await go('subjects/DB/db-l01');assert.doesNotMatch(await text(),/Draft course/);assert.equal(requests.some(r=>r.includes('db-lecture')&&r.startsWith('POST')),false);
  });
  await ok('progress belongs to one account and one subject, and survives a course update',async()=>{
   await page.waitForFunction(()=>document.querySelector('#sync-status').textContent.includes('All changes saved'));
   await as('asha');
   assert.equal(await run(()=>st.subjects.SE?.courseV2),undefined);assert.equal(await run(()=>courseProgress(courseOf('CN')).done),4);
   await as('rohan');assert.equal(await run(()=>courseProgress(courseOf('SE')).done),1);
   const after=await run(()=>{
    const def=JSON.parse(JSON.stringify(loadedCourses.get('SE')));def.units[0].lessons.unshift({id:'se-l00',title:'New first lesson',clips:[],notice:'New'});
    defineCourse(def);const k=courseOf('SE');return {done:lessonDone(k,k.lessons.find(l=>l.id==='se-l01')),n:courseProgress(k).done,next:courseNext(k).id};
   });
   assert.deepEqual(after,{done:true,n:1,next:'se-l00'});
  });
  await ok('a place moves with the original lecture when a full video becomes a clip',async()=>{
   const at=await run(()=>{const k={subject:'SE'};courseSave('SE',{playback:{x:{start:500,end:900,at:640,src:640,updated:1}}});return [clipPosition(k,{id:'x',start:500,end:900}),clipPosition(k,{id:'x',start:0,end:400,sourceStart:500}),clipPosition(k,{id:'x',start:700,end:900})]});
   assert.deepEqual(at,[640,140,700]);
  });
  await ok('a broken or archived course never takes the site down or loses progress',async()=>{
   const r=await run(()=>{const e=COURSE_REGISTRY.find(x=>x.subject==='SE'),saved=JSON.stringify(st.subjects.SE.courseV2);e.status='archived';go('subjects/SE');const gone=!document.querySelector('.course-page')&&!courseOf('SE');console.error=()=>{};defineCourse({subject:'ML',units:null});return {gone,kept:JSON.stringify(st.subjects.SE.courseV2)===saved,ml:courseOf('ML')}});
   assert.deepEqual(r,{gone:true,kept:true,ml:null});
  });
  assert.deepEqual(t.errors,[]);

  const o=await open({width:1440,height:900});await o.as('owner');
  await ok('the owner previews the DBMS draft in the shared engine, and nothing is saved',async()=>{
   await o.go('console');
   await o.page.locator('#media-check').click();
   await o.page.waitForFunction(()=>[...document.querySelectorAll('[data-media]')].every(e=>/^[✓✕]/.test(e.textContent)));
   assert.match(await o.page.locator('[data-media="CN/cn-lecture"]').innerText(),/^✓ 0 MB · access \d+ ms · video \d+ ms · quick start ready in \d+ ms$/);
   assert.match(await o.page.locator('[data-media="SE/se-draft"]').innerText(),/^✕.*students cannot play/);
   if(shots)await o.page.screenshot({path:path.join(shots,'console.png'),fullPage:true});
   const before=await o.run(()=>JSON.stringify(st.subjects.DB||null));
   await o.page.locator('[data-a=openDraft]').click();await o.page.getByText('Draft course.').waitFor();
   assert.equal(await o.page.locator('.course-page').count(),1);assert.match(await o.text(),/0\/37 syllabus topics/);
   if(shots)await o.page.screenshot({path:path.join(shots,'db-overview.png'),fullPage:true});
   await o.go('subjects/DB/resources');if(shots)await o.page.screenshot({path:path.join(shots,'db-resources.png'),fullPage:true});
   await o.go('subjects/DB/db-l01');
   // The owner's own copy is not in Git. A missing file must be explained.
   await o.page.locator('.course-clips button').first().click();await o.page.getByText('assets/videos/db.mp4 is missing').waitFor();
   await o.run(()=>{for(const m of Object.values(loadedCourses.get('DB').media))delete m.local});
   await o.page.locator('.course-clips button').first().click();await o.playing('db-l01-0');
   assert.ok(await o.time()>=140);
   if(shots)await o.page.screenshot({path:path.join(shots,'db-lesson.png'),fullPage:true});
   await o.go('subjects/DB/db-l01/write');await o.page.locator('#course-written').check();await o.page.locator('[data-course-finish]').click();
   assert.equal(await o.run(()=>courseProgress(courseView('DB')).done),1);
   assert.equal(await o.run(()=>JSON.stringify(st.subjects.DB||null)),before,'nothing is saved');
   await o.page.locator('[data-a=closeDraft]').click();assert.equal(await o.page.locator('.course-page').count(),0);
   assert.deepEqual(o.errors,[]);
  });

  await ok('a backup holding two courses restores both, and seven finished courses fit the save limit',async()=>{
   const r=await o.run(async()=>{
    const full=c=>{const k=courseOf(c);return {lessons:Object.fromEntries(k.lessons.map(l=>[l.id,{written:true,score:l.quiz.length,answers:{},completed:true,completedDate:'2026-12-20',draft:'x'.repeat(400)}])),
     tests:{},revision:Object.fromEntries(k.lessons.flatMap(l=>[1,3,7].map(n=>[l.id+'-'+n,true]))),bank:Object.fromEntries(courseBankItems(k).map(q=>[q.id,true])),mocks:{},
     playback:Object.fromEntries(k.lessons.flatMap(l=>l.clips.map(x=>[x.id,{start:x.start,end:x.end,at:x.start+5,src:x.start+5,watched:true,updated:Date.now()}])))}};
    const data=JSON.parse(JSON.stringify(st));data.subjects={...data.subjects,CN:{courseV2:full('CN')},SE:{courseV2:full('SE')}};
    await account.restore(new File([JSON.stringify({version:1,data})],'backup.json'));document.querySelector('#dlg[open] [data-ok]')?.click();
    await new Promise(x=>setTimeout(x,100));
    return {cn:courseProgress(courseOf('CN')).done,se:courseProgress(courseOf('SE')).done,seven:JSON.stringify(full('CN')).length*7};
   });
   assert.equal(r.cn,21);assert.equal(r.se,4);assert.ok(r.seven<900000/4,'seven courses: '+r.seven);
  });
  await ok('no page is wider than the screen at the four required sizes',async()=>{
   for(const viewport of [{width:1440,height:900},{width:1366,height:768},{width:768,height:1024},{width:390,height:844}]){
    const v=await open(viewport);await v.as('asha');
    for(const r of ['home','subjects','subjects/CN','subjects/CN/chapters','subjects/CN/cn-l03','subjects/CN/test-1','subjects/CN/mocks','subjects/CN/bank','subjects/CN/resources','subjects/SE','subjects/SE/se-l01','subjects/SE/resources','revision','progress']){
     await v.go(r);
     if(r.endsWith('l01')||r.endsWith('l03')){await v.page.locator('.course-clips button').first().click();await v.page.waitForFunction(()=>activeClip?.video.readyState>1)}
     const over=await v.run(()=>document.documentElement.scrollWidth-innerWidth);
     assert.ok(over<=0,viewport.width+' '+r+' is '+over+' px too wide');
     if(shots&&/cn-l03|se-l01$|SE$/.test(r))await v.page.screenshot({path:path.join(shots,viewport.width+'-'+r.replaceAll('/','-')+'.png')});
    }
    assert.deepEqual(v.errors,[]);await v.page.context().close();
   }
  });
  console.log('PASS: '+n+' course browser checks');
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error('FAIL after '+n+' checks\n',e);process.exitCode=1});
