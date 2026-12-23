/* Real pages in a real browser, with the sample accounts from tests/preview.cjs.
   Needs Playwright:  npm install --no-save playwright && npx playwright install chromium */
const assert=require('node:assert/strict');
const preview=require('./preview.cjs');
const launch=()=>process.env.BROWSER_MODULE?require(process.env.BROWSER_MODULE)():require('playwright').chromium.launch({executablePath:process.env.CHROMIUM||undefined,args:['--no-sandbox']});
(async()=>{
 const server=await preview(0,'127.0.0.1');let browser;
 try{
  browser=await launch();
  const page=await browser.newPage({viewport:{width:1360,height:900}}),errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  await page.route(/^https:/,r=>r.abort());
  await page.goto('http://127.0.0.1:'+server.address().port+'/',{waitUntil:'domcontentloaded'});
  const main=page.locator('#main'),text=()=>main.innerText(),run=f=>page.evaluate(f);
  const go=r=>page.evaluate(x=>go(x),r);
  const status=t=>page.waitForFunction(x=>document.querySelector('#sync-status').textContent.includes(x),t);
  const as=async id=>{await page.evaluate(i=>mock.switch(i),id);await page.waitForFunction(()=>account.ready)};

  // Signed out: nothing is shown. Sign in through the same button people use.
  await page.locator('#auth-login').waitFor();
  assert.equal(await main.textContent(),'');
  await page.click('#auth-login');await page.click('[data-mock=rohan]');
  await page.locator('#profile-name').waitFor();
  assert.equal(await page.locator('#profile-name').inputValue(),'Rohan Das');
  await page.click('[data-ok]');

  // First visit: student navigation with CSBS - 5th sem branding, no backlog, nothing already ticked.
  assert.deepEqual(await page.locator('#nav button').allTextContents(),['Overview','Exam routine','Subjects','Study library','Practicals','Practice & tests','Revision','My progress','Resources','Settings']);
  assert.equal(await page.locator('#brand-title').textContent(),'CSBS - 5th sem');
  assert.match(await text(),/Rohan/);assert.match(await text(),/0 of \d+ lessons and topics/);
  assert.equal(await run(()=>revisionQueue().length),0);
  assert.equal(await page.locator('#tools *').count(),0);

  // Creator pages and tools stay closed, by address or by a forged button.
  for(const r of ['console','dsa']){await go(r);assert.match(await text(),/Good (morning|afternoon|evening)/,r)}
  await go('settings');assert.equal(await page.locator('#file').count(),0);assert.equal(await page.locator('[data-a=reset]').count(),0);
  await go('subjects/DB');assert.match(await text(),/Guided course pending/);assert.doesNotMatch(await text(),/\bdraft\b/i);
  await run(()=>{const b=document.createElement('button');b.dataset.a='reset';document.querySelector('#main').append(b);b.click()});
  assert.equal(await page.locator('#dlg[open]').count(),0);
  assert.equal(await run(()=>account.invite('friend@example.test').then(()=>'allowed',e=>e.code)),'42501');
  assert.equal(await run(()=>account.roster().then(()=>'allowed',e=>e.code)),'42501');

  // Progress saves, survives a reload and feeds the revision queue.
  await run(()=>{updateSubject('DB',{lecture:{ch1:true},completed:{ch1:isoDay(istDay()-2*DAY)}})});await status('All changes saved');
  await page.reload({waitUntil:'domcontentloaded'});await page.waitForFunction(()=>account.ready);
  await go('revision');assert.match(await text(),/Due now · 1/);
  await page.click('[data-review]');assert.match(await text(),/Day 3 review/);await status('All changes saved');

  // Offline changes are reported, kept and sent later.
  await run(()=>{mock.offline=true;st.notes.offline='kept';save()});await status('Not saved yet');
  await run(()=>{mock.offline=false});await page.click('#sync-retry');await status('All changes saved');

  // Another student gets their own records on their own overview.
  await as('asha');
  assert.equal(await run(()=>st.notes.offline),undefined);
  assert.match(await text(),/Asha/);assert.equal(await run(()=>route),'home');

  // Owner: approve, reject a duplicate, remove, then preview without touching own progress.
  await as('owner');await page.locator('#profile-name').waitFor();await page.click('[data-ok]');
  await run(()=>{st.notes.mine='real';save()});await status('All changes saved');
  await go('console');await page.getByText('asha@example.test').waitFor();
  await page.fill('#invite-email','New@Example.test');await page.click('#invite-form button');
  await page.locator('.member-row',{hasText:'new@example.test'}).waitFor();
  await page.fill('#invite-email','new@example.test');await page.click('#invite-form button');
  await page.getByText('already approved').waitFor();
  await page.click('[data-revoke="new@example.test"]');await page.click('[data-ok]');
  await page.locator('.member-row',{hasText:'new@example.test'}).waitFor({state:'detached'});
  await page.click('[data-a=previewStudent]');await page.locator('#preview-bar').waitFor();
  assert.equal(await page.locator('#nav button').count(),10);
  assert.equal(await page.locator('#brand-title').textContent(),'CSBS - 5th sem');
  await run(()=>{st.notes.mine='changed in preview';save()});await page.waitForTimeout(1700);
  assert.equal(await run(()=>mock.db.rows.owner.state.notes.mine),'real');
  await page.click('#preview-exit');
  assert.equal(await run(()=>st.notes.mine),'real');assert.equal(await page.locator('#nav button').count(),12);
  assert.equal(await page.locator('#brand-title').textContent(),'Mission 9+');

  // Removed while signed in: closed at the next save. Never invited: never opened.
  await as('rohan');await run(()=>{mock.db.members=mock.db.members.filter(m=>m.email!=='rohan@example.test');st.notes.late='x';save()});
  await page.getByText('Your access was removed').waitFor();assert.equal(await main.textContent(),'');
  await page.evaluate(()=>mock.switch('guest'));await page.getByText('not on the invitation list').waitFor();
  assert.equal(await main.textContent(),'');

  // No sideways scrolling on a phone.
  await page.setViewportSize({width:375,height:800});await as('asha');
  for(const r of ['home','exams','subjects','subjects/CN','subjects/DB','library','labs','bank','revision','progress','resources','settings']){await go(r);assert.ok(await run(()=>document.documentElement.scrollWidth<=innerWidth),r+' is too wide on a phone')}
  assert.deepEqual(errors,[]);
  console.log('PASS: sign-in, student modules, closed creator tools, saving and reload, revision queue, offline retry, separate accounts, access management, student preview, removal, invitation gate, phone layout');
 }finally{await browser?.close();server.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
