const assert=require('node:assert');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');

const ROOT=path.resolve(__dirname,'../..');
const code=fs.readFileSync(path.join(ROOT,'js/creator/console.js'),'utf8');

const ctx={
 THEORY:['DB','CN','SE','ML','BS','ERP','CO'],
 S:{DB:['Database Management Systems'],CN:['Computer Networks'],SE:['Software Engineering'],ML:['Machine Learning'],BS:['Business Strategy'],ERP:['E-Commerce & ERP'],CO:['Constitution of India']},
 loadedCourses:new Map(),
 courseView:()=>null,
 account:{isOwner:true,roster:async()=>[]},
 esc:s=>String(s||''),
 tag:c=>`<span>${c}</span>`,
 head:(t,s)=>`<h1>${t}</h1><p>${s}</p>`,
 mediaPanel:()=>'<section id="media-panel"></section>',
 plural:(n,w)=>`${n} ${w}`
};
vm.runInNewContext(code,ctx,{filename:'console.js'});

// 1. Owner-only guard
ctx.account.isOwner=false;
assert.strictEqual(ctx.renderConsole('overview'),'');
assert.strictEqual(ctx.renderConsole('studio'),'');

// 2. Owner renders all 4 sections
ctx.account.isOwner=true;
for(const tab of ['overview','students','studio','diagnostics']){
 const html=ctx.renderConsole(tab);
 assert.ok(html.includes('Creator console'),`Missing header for ${tab}`);
 assert.ok(html.includes(`data-go="console/${tab}" aria-current="page"`),`Active tab ${tab} not marked`);
}
assert.ok(ctx.renderConsole('studio').includes('id="course-studio"'));
assert.ok(ctx.renderConsole('students').includes('id="invite-form"'));
assert.ok(ctx.renderConsole('diagnostics').includes('id="media-panel"'));

// 3. Development shortcuts (GitHub + Vercel) on Overview for owner only
const ovHtml=ctx.renderConsole('overview');
assert.ok(ovHtml.includes('id="console-dev-heading"'));
assert.ok(ovHtml.includes('Manage source code and deployments.'));
assert.ok(ovHtml.includes('href="https://github.com/Eiladri/CSBS-5th-sem" target="_blank" rel="noopener noreferrer"'));
assert.ok(ovHtml.includes('Open repository'));
assert.ok(ovHtml.includes('href="https://vercel.com/design-your-life1/csbs-5th-sem/deployments" target="_blank" rel="noopener noreferrer"'));
assert.ok(ovHtml.includes('View deployments'));

ctx.account.isOwner=false;
const studentHtml=ctx.renderConsole('overview');
assert.strictEqual(studentHtml,'');
assert.ok(!studentHtml.includes('github.com/Eiladri/CSBS-5th-sem'));
assert.ok(!studentHtml.includes('vercel.com/design-your-life1/csbs-5th-sem/deployments'));

console.log('PASS: Creator Console rendering, Development CTAs & owner-only guard checks');
