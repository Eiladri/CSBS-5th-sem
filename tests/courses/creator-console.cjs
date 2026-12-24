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

console.log('PASS: Creator Console 4-tab rendering & owner-only guard checks');
