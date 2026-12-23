/* Runs the real migration on an in-process Postgres and attacks it as each kind of user.
   Usage: npm install --no-save @electric-sql/pglite && node tests/permissions/rls.cjs */
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {PGlite}=require('@electric-sql/pglite');
const dir=path.resolve(__dirname,'../../supabase/migrations');
const ids={owner:'00000000-0000-4000-8000-000000000001',asha:'00000000-0000-4000-8000-000000000002',
 rahul:'00000000-0000-4000-8000-000000000003',outsider:'00000000-0000-4000-8000-000000000004',faker:'00000000-0000-4000-8000-000000000005'};
const mail={owner:'owner@example.test',asha:'asha@example.test',rahul:'rahul@example.test',outsider:'outsider@example.test',faker:'owner@example.test'};
let passed=0;
(async()=>{
 const db=new PGlite();
 // Minimal stand-in for what Supabase provides, including its permissive default grants.
 await db.exec(`create role anon nologin;create role authenticated nologin;create schema auth;
  create table auth.users(id uuid primary key,email text);
  create table auth.identities(user_id uuid references auth.users(id) on delete cascade,provider text,identity_data jsonb);
  create function auth.jwt() returns jsonb language sql stable as $$select nullif(current_setting('request.jwt.claims',true),'')::jsonb$$;
  create function auth.uid() returns uuid language sql stable as $$select (auth.jwt()->>'sub')::uuid$$;
  grant usage on schema auth,public to anon,authenticated;grant execute on all functions in schema auth to anon,authenticated;
  alter default privileges in schema public grant all on tables to anon,authenticated;
  alter default privileges in schema public grant execute on functions to anon,authenticated;
  create table public.profiles(id uuid primary key,role text);insert into public.profiles values('${ids.asha}','student');`);
 for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.sql')).sort())await db.exec(fs.readFileSync(path.join(dir,f),'utf8'));
 for(const [k,id] of Object.entries(ids)){
  await db.query('insert into auth.users values($1,$2)',[id,mail[k]]);
  // "faker" registered the owner's address with a password instead of Google.
  await db.query('insert into auth.identities values($1,$2,$3)',[id,k==='faker'?'email':'google',{email:k==='rahul'?'Rahul@Example.test':mail[k]}]);
 }
 await db.exec(`insert into public.mission9_members(email,role) values('${mail.owner}','owner'),('${mail.asha}','student'),('${mail.rahul}','student')`);
 const as=async(who,sql,params=[])=>{
  await db.query("select set_config('request.jwt.claims',$1,false)",[who==='anon'?'':JSON.stringify({sub:ids[who],email:mail[who]})]);
  await db.exec('set role '+(who==='anon'?'anon':'authenticated'));
  try{return (await db.query(sql,params))}finally{await db.exec('reset role')}
 };
 const ok=async(name,fn)=>{await fn();passed++;console.log('  ok  '+name)};
 const denied=(who,sql,p)=>assert.rejects(as(who,sql,p),/permission denied|row-level security|Owner access/);
 const add=`insert into mission9_workspaces(user_id,state,revision) values($1,$2,0)`;

 await ok('each approved account sees only its own role',async()=>{
  assert.deepEqual((await as('asha','select email,role from mission9_members')).rows,[{email:mail.asha,role:'student'}]);
  assert.deepEqual((await as('rahul','select role from mission9_members')).rows,[{role:'student'}]);
  assert.equal((await as('owner','select * from mission9_members')).rows.length,3);
 });
 await ok('unapproved Google account sees nothing and cannot create a workspace',async()=>{
  assert.equal((await as('outsider','select * from mission9_members')).rows.length,0);
  await denied('outsider',add,[ids.outsider,{}]);
 });
 await ok("password signup with the owner's email gets no access",async()=>{
  assert.equal((await as('faker','select * from mission9_members')).rows.length,0);
  await denied('faker','select * from mission9_roster()');await denied('faker',add,[ids.faker,{}]);
 });
 await ok('signed-out visitor is refused everywhere',async()=>{
  for(const q of ['select * from mission9_members','select * from mission9_workspaces','select * from mission9_roster()'])await denied('anon',q);
 });
 await ok('students create only their own workspace',async()=>{
  await as('asha',add,[ids.asha,{notes:{a:'asha private'}}]);await as('rahul',add,[ids.rahul,{notes:{a:'rahul private'}}]);
  await as('owner',add,[ids.owner,{}]);
  await denied('asha',add,[ids.outsider,{}]);
 });
 await ok('students cannot read or change each other',async()=>{
  assert.deepEqual((await as('asha','select user_id from mission9_workspaces')).rows,[{user_id:ids.asha}]);
  assert.equal((await as('asha',"update mission9_workspaces set state='{}' where user_id=$1",[ids.rahul])).affectedRows,0);
  assert.equal((await as('rahul','select state from mission9_workspaces')).rows[0].state.notes.a,'rahul private');
 });
 await ok('owner cannot read student workspaces',async()=>{
  assert.deepEqual((await as('owner','select user_id from mission9_workspaces')).rows,[{user_id:ids.owner}]);
 });
 await ok('students cannot promote themselves or invite others',async()=>{
  await denied('asha',"update mission9_members set role='owner' where email=$1",[mail.asha]);
  await denied('asha',"insert into mission9_members(email) values('friend@example.test')");
  await denied('asha',"insert into mission9_members(email,role) values('friend@example.test','owner')");
  assert.equal((await as('asha','delete from mission9_members where email=$1',[mail.rahul])).affectedRows,0);
  await denied('asha','select * from mission9_roster()');
 });
 await ok('owner cannot create or delete owners from the website',async()=>{
  await denied('owner',"insert into mission9_members(email,role) values('x@example.test','owner')");
  assert.equal((await as('owner','delete from mission9_members where email=$1',[mail.owner])).affectedRows,0);
 });
 await ok('user_id cannot be reassigned; revision guard blocks stale writes',async()=>{
  await denied('asha','update mission9_workspaces set user_id=$1',[ids.outsider]);
  assert.equal((await as('asha',"update mission9_workspaces set state='{\"v\":1}',revision=1 where revision=0")).affectedRows,1);
  assert.equal((await as('asha',"update mission9_workspaces set state='{\"v\":2}',revision=1 where revision=0")).affectedRows,0);
 });
 await ok('roster reports activity without any workspace content',async()=>{
  const r=(await as('owner','select * from mission9_roster()')).rows;
  assert.deepEqual(Object.keys(r[0]),['email','role','added_at','joined','last_saved']);
  assert.equal(r[0].role,'owner');assert.equal(r.filter(x=>x.joined).length,3);
 });
 await ok('owner adds and revokes; revoked access stops at once and progress is kept',async()=>{
  await as('owner',"insert into mission9_members(email) values('new@example.test')");
  assert.equal((await as('owner','select * from mission9_roster()')).rows.find(x=>x.email==='new@example.test').joined,false);
  assert.equal((await as('owner','delete from mission9_members where email=$1',[mail.rahul])).affectedRows,1);
  assert.equal((await as('rahul','select * from mission9_workspaces')).rows.length,0);
  assert.equal((await as('rahul',"update mission9_workspaces set state='{}'")).affectedRows,0);
  await as('owner','insert into mission9_members(email) values($1)',[mail.rahul]);
  assert.equal((await as('rahul','select state from mission9_workspaces')).rows[0].state.notes.a,'rahul private');
 });
 await ok('draft tables are closed to the API',async()=>{
  await denied('asha',"update profiles set role='owner'");await denied('anon','select * from profiles');
 });
 await ok('courses metadata enforces published-only visibility for students and owner-only writes',async()=>{
  await as('owner',"insert into mission9_courses(course_id,subject_id,title,status) values('CN','CN','Computer Networks','published'),('DB','DB','DBMS','draft')");
  assert.equal((await as('asha','select course_id from mission9_courses')).rows.length,1);
  assert.equal((await as('asha','select course_id from mission9_courses')).rows[0].course_id,'CN');
  assert.equal((await as('owner','select course_id from mission9_courses')).rows.length,2);
  assert.equal((await as('asha',"update mission9_courses set status='published' where course_id='DB'")).affectedRows,0);
  assert.equal((await as('owner',"select status from mission9_courses where course_id='DB'")).rows[0].status,'draft');
  await denied('asha',"insert into mission9_courses(course_id,subject_id,title,status) values('FAKE','FAKE','Fake','published')");
  assert.equal((await as('outsider','select * from mission9_courses')).rows.length,0);
  await denied('anon','select * from mission9_courses');
 });
 await ok('protected media asset registry denies all direct browser access',async()=>{
  await denied('anon','select * from mission9_media_assets');
  await denied('outsider','select * from mission9_media_assets');
  await denied('asha','select * from mission9_media_assets');
  await denied('owner','select * from mission9_media_assets');
 });
 console.log('PASS: '+passed+' database permission checks');
})().catch(e=>{console.error('FAIL',e);process.exitCode=1});
