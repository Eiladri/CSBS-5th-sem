/* The video endpoint against stand-ins for Supabase and Google Drive:  node tests/courses/video-api.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),Module=require('node:module'),{Writable}=require('node:stream');
const load=Module._load;
Module._load=function(name,...rest){return name==='google-auth-library'?{GoogleAuth:class{async getAccessToken(){return 'drive-token'}}}:load.call(this,name,...rest)};
const video=require('../../api/video.js'),cn=require('../../api/cn.js');
let role='student',drive,calls=[];
global.fetch=async(url,options)=>{
 calls.push({url,options});
 if(url.includes('supabase.co/')){
  if(role==='expired')return new Response('',{status:401});
  if(role==='down')throw Error('offline');
  // Like the real policy: the owner sees classmates too, in no particular order unless one is asked for.
  return Response.json(role==='owner'&&!url.includes('order=role.asc')?[{role:'student'},{role}]:role?[{role}]:[]);
 }
 return drive(url,options);
};
const size=20_000_000;
const file=(url,{headers})=>{
 const [,a,b]=headers.Range.match(/bytes=(\d+)-(\d+)/).map(Number);
 if(a>=size)return new Response('',{status:416,headers:{'Content-Range':'bytes */'+size}});
 const end=Math.min(b,size-1);
 return new Response(new Uint8Array(end-a+1),{status:206,headers:{'Content-Range':`bytes ${a}-${end}/${size}`,'Content-Type':'video/mp4'}});
};
async function request(handler,method,url,headers={}){
 const res=Object.assign(new Writable({write(chunk,e,done){this.bytes=(this.bytes||0)+chunk.length;this.data=Buffer.concat([this.data||Buffer.alloc(0),chunk]);done()}}),{headers:{},
  setHeader(k,v){this.headers[k]=v},status(n){this.code=n;return this},writeHead(n,h){this.code=n;this.headersSent=true;Object.assign(this.headers,h)}});
 const end=res.end;res.end=function(data){this.message=data;return Buffer.isBuffer(data)?end.call(this,data):end.call(this)};
 calls=[];
 await handler({method,url,headers},res);
 return res;
}
const cookie='__Secure-m9video=abc.def',get=(asset,extra={},method='GET')=>request(video,method,'/api/video?asset='+asset,{cookie,range:'bytes=0-',...extra});
const driveCalls=()=>calls.filter(c=>c.url.includes('googleapis'));
const memberCalls=()=>calls.filter(c=>c.url.includes('supabase.co/'));
let n=0;const ok=async(name,fn)=>{require('../../api/_lib/video.js').clearMemberCache();drive=file;role='student';await fn();n++;console.log('  ok  '+name)};
(async()=>{
 Object.assign(process.env,{GOOGLE_SERVICE_ACCOUNT_JSON:'{}',SUPABASE_PUBLISHABLE_KEY:'key',CN_DRIVE_FILE_ID:'cn-file',
  MEDIA_REGISTRY_JSON:JSON.stringify({'db-lecture':{file:'db-file',status:'published'},'db-draft':{file:'draft-file',status:'draft'},'no-status':{file:'x'},'bad-file':{file:'../secret',status:'published'}})});

 await ok('signed-out, expired and removed accounts are refused',async()=>{
  assert.equal((await request(video,'GET','/api/video?asset=cn-lecture')).code,401);
  role='expired';assert.equal((await get('cn-lecture')).code,401);
  role=null;assert.equal((await get('cn-lecture')).code,403);assert.equal(driveCalls().length,0);
 });
 await ok('a session sets a short, script-proof cookie for this endpoint only',async()=>{
  const r=await request(video,'POST','/api/video',{authorization:'Bearer abc.def'});
  assert.equal(r.code,204);
  for(const part of ['__Secure-m9video=abc.def','Max-Age=300','Path=/api/video','HttpOnly','Secure','SameSite=Strict'])assert.ok(r.headers['Set-Cookie'].includes(part),part);
  assert.match((await request(video,'DELETE','/api/video')).headers['Set-Cookie'],/Max-Age=0/);
 });
 await ok('each asset opens its own file; CN uses the older setting',async()=>{
  assert.equal((await get('db-lecture')).code,206);assert.ok(driveCalls()[0].url.includes('/files/db-file?'));
  assert.equal((await get('cn-lecture')).code,206);assert.ok(driveCalls()[0].url.includes('/files/cn-file?'));
  assert.equal((await request(cn,'GET','/api/cn?asset=db-draft',{cookie:'__Secure-m9cn=abc',range:'bytes=0-'})).code,206);
  assert.ok(driveCalls()[0].url.includes('/files/cn-file?'),'the older address opens only the CN lecture');
 });
 await ok('students cannot open or detect drafts; the owner can',async()=>{
  const draft=await get('db-draft'),missing=await get('nothing-here');
  assert.deepEqual([draft.code,draft.message],[404,missing.message]);assert.equal(missing.code,404);assert.equal(driveCalls().length,0);
  assert.equal((await get('no-status')).code,404);
  role='owner';const r=await get('db-draft',{cookie:'__Secure-m9video=owner.tok'});
  assert.equal(r.code,206);assert.equal(r.headers['X-Media-Status'],'draft');
 });
 await ok('Drive IDs, addresses and paths from the browser are never used',async()=>{
  for(const bad of ['db-file','cn-file'])assert.equal((await get(bad)).code,404,bad);
  for(const bad of ['..%2Fetc','https:%2F%2Fevil.test','DB-Lecture','','a&asset=cn-lecture','__proto__'])assert.equal((await get(bad)).code,400,bad);
  assert.equal((await get('constructor')).code,404);assert.equal((await get('bad-file')).code,404);
  assert.equal((await get('cn-lecture&file=other')).code,206);assert.ok(driveCalls()[0].url.includes('/files/cn-file?'));
 });
 await ok('ranges stream in 12 MiB chunks, honor bytes=0-0, and respect VIDEO_CHUNK_BYTES',async()=>{
  const chunk=12*1024*1024;
  let r=await get('db-lecture');
  assert.equal(r.headers['Content-Range'],`bytes 0-${chunk-1}/${size}`);assert.equal(r.headers['Content-Length'],chunk);assert.equal(r.bytes,chunk);
  assert.equal(r.headers['Vary'],'Cookie, Origin');
  assert.equal(r.headers['Cache-Control'],'private, no-store');
  // Regression check: explicit end byte 0 must return 1 byte, NOT a full chunk!
  r=await get('db-lecture',{range:'bytes=0-0'});
  assert.equal(r.bytes,1);assert.equal(r.headers['Content-Range'],`bytes 0-0/${size}`);
  r=await get('db-lecture',{range:`bytes=${size-10}-`});assert.equal(r.bytes,10);assert.equal(r.headers['Content-Range'],`bytes ${size-10}-${size-1}/${size}`);
  assert.equal((await get('db-lecture',{range:'bytes=0-1'})).bytes,2);
  for(const range of ['bytes=5-2','bytes=0-1,4-5','items=0-1','bytes=99999999999999999999-'])assert.equal((await get('db-lecture',{range})).code,416,range);
  r=await get('db-lecture',{range:'bytes='+size+'-'});assert.equal(r.code,416);assert.equal(r.headers['Content-Range'],'bytes */'+size);
  process.env.VIDEO_CHUNK_BYTES=String(4*1024*1024);
  r=await get('db-lecture');assert.equal(r.bytes,4*1024*1024);
  delete process.env.VIDEO_CHUNK_BYTES;
 });
 await ok('membership cache avoids redundant Supabase checks while POST/DELETE enforce revocation',async()=>{
  let r=await get('db-lecture');
  assert.equal(memberCalls().length,1);assert.match(r.headers['Server-Timing'],/desc=live/);
  r=await get('db-lecture',{range:'bytes=100-199'});
  assert.equal(memberCalls().length,0);assert.match(r.headers['Server-Timing'],/desc=cache/);
  // Distinct tokens stay strictly isolated (owner vs student).
  role='owner';r=await get('db-draft',{cookie:'__Secure-m9video=other.tok'});
  assert.equal(r.code,206);assert.equal(memberCalls().length,1);
  // Revoked student fails immediately on POST renewal and cache is evicted.
  role=null;
  assert.equal((await request(video,'POST','/api/video',{authorization:'Bearer abc.def'})).code,403);
  assert.equal((await get('db-lecture')).code,403);
  // DELETE sign-out evicts immediately.
  role='student';await get('db-lecture');
  await request(video,'DELETE','/api/video',{cookie});
  role=null;assert.equal((await get('db-lecture')).code,403);
 });
 await ok('HEAD reports the full size without downloading',async()=>{
  const r=await get('db-lecture',{range:undefined},'HEAD');
  assert.equal(r.code,200);assert.equal(r.headers['Content-Length'],String(size));assert.equal(r.bytes,undefined);
  assert.equal(driveCalls()[0].options.headers.Range,'bytes=0-0');assert.match(r.headers['Server-Timing'],/^member;dur=\d+;desc=(?:live|cache), drive;dur=\d+$/);
 });
 await ok('failures are plain and reveal nothing',async()=>{
  for(const [status,expected] of [[404,404],[403,403],[429,429],[500,502],[200,502]]){
   drive=()=>new Response('secret upstream detail',{status});
   const r=await get('db-lecture');assert.equal(r.code,expected);assert.doesNotMatch(String(r.message),/secret|db-file/);
  }
  drive=()=>{throw Error('db-file unreachable')};assert.deepEqual((r=>[r.code,r.message])(await get('db-lecture')),[502,'Video service unavailable']);
  role='down';assert.equal((await get('db-lecture')).code,502);
  assert.equal((await get('cn-lecture',{'sec-fetch-site':'cross-site'})).code,403);
  assert.equal((await request(video,'PUT','/api/video')).code,405);
 });
 await ok('leaving the page cancels the Drive download',async()=>{
  let cancelled=false,signal;
  drive=(url,options)=>{signal=options.signal;return new Response(new ReadableStream({pull(c){c.enqueue(new Uint8Array(1024))},cancel(){cancelled=true}}),{status:206,headers:{'Content-Range':`bytes 0-${12*1024*1024-1}/${size}`}})};
  const res=Object.assign(new Writable({write(chunk,e,done){this.destroy();done()}}),{headers:{},setHeader(){},status(c){this.code=c;return this},writeHead(){this.headersSent=true}});
  await video({method:'GET',url:'/api/video?asset=db-lecture',headers:{cookie,range:'bytes=0-'}},res);
  await new Promise(r=>setTimeout(r,20));
  assert.ok(cancelled);assert.ok(signal.aborted);
 });
 const real=fs.readFileSync(path.join(__dirname,'../fixtures/frames.mp4')),movie=(bytes=real)=>(url,{headers})=>{
  const [,a,b]=headers.Range.match(/bytes=(\d+)-(\d+)/).map(Number),end=Math.min(b,bytes.length-1);
  return new Response(bytes.subarray(a,end+1),{status:206,headers:{'Content-Range':`bytes ${a}-${end}/${bytes.length}`,'Content-Type':'video/mp4'}});
 };
 await ok('a part is a small file of its own, the same bytes in any pieces',async()=>{
  drive=movie();const all=await get('db-lecture&part=33-41');
  assert.equal(all.code,206);const size=+all.headers['Content-Range'].split('/')[1];
  assert.ok(size<real.length/2);assert.equal(all.data.length,size);assert.equal(all.headers['Content-Length'],size);
  assert.equal((await get('db-lecture&part=33-41',{range:undefined},'HEAD')).headers['Content-Length'],String(size));
  const pieces=[];
  for(let at=0;at<size;at+=1777){const r=await get('db-lecture&part=33-41',{range:`bytes=${at}-${at+1776}`});assert.equal(r.code,206);assert.ok(driveCalls().length<2,'the index is read once');pieces.push(r.data)}
  assert.ok(Buffer.concat(pieces).equals(all.data));
  assert.equal((await get('db-lecture&part=33-41',{range:'bytes=0-0'})).bytes,1,'bytes=0-0 on part returns 1 byte');
  assert.equal((await get('db-lecture&part=33-41',{range:'bytes='+size+'-'})).code,416);
 });
 await ok('parts pass the same checks as whole files',async()=>{
  drive=movie();
  for(const part of ['','5','9-3','-1-5','1.5-3','0-9999999','a-b'])assert.equal((await get('db-lecture&part='+part)).code,400,part);
  assert.equal((await get('db-draft&part=0-9')).code,404);
  role=null;assert.equal((await get('db-lecture&part=33-41',{cookie:'__Secure-m9video=revoked.tok'})).code,403);assert.equal(driveCalls().length,0);
 });
 await ok('a file without a usable index says so, and a replaced file is read again',async()=>{
  process.env.MEDIA_REGISTRY_JSON=process.env.MEDIA_REGISTRY_JSON.replace('db-file','new-file');
  assert.equal((await get('db-lecture&part=0-9')).code,422);
  drive=()=>new Response('',{status:403});assert.equal((await get('db-lecture&part=0-9')).code,403);
  drive=movie();assert.equal((await get('db-lecture&part=0-9')).code,206,'a failure is not remembered');
  drive=movie(Buffer.concat([real,Buffer.from([0,0,0,8,102,114,101,101])]));
  assert.equal((await get('db-lecture&part=0-9')).code,502);assert.equal((await get('db-lecture&part=0-9')).code,206);
 });
 await ok('a broken registry never stops CN; missing settings are reported',async()=>{
  const log=console.error;let said='';console.error=m=>said+=m;
  process.env.MEDIA_REGISTRY_JSON='{"db-lecture":{"file":"db-file"';
  assert.equal((await get('cn-lecture')).code,206);assert.equal((await get('db-lecture')).code,404);
  console.error=log;assert.match(said,/not a valid JSON/);assert.doesNotMatch(said,/db-file/);
  process.env.MEDIA_REGISTRY_JSON='{"cn-lecture":{"file":"new-cn","status":"published"}}';
  await get('cn-lecture');assert.ok(driveCalls()[0].url.includes('/files/new-cn?'));
  delete process.env.MEDIA_REGISTRY_JSON;delete process.env.CN_DRIVE_FILE_ID;assert.equal((await get('cn-lecture')).code,503);
 });
 console.log('PASS: '+n+' video endpoint checks');
})().catch(e=>{console.error('FAIL',e);process.exitCode=1});
