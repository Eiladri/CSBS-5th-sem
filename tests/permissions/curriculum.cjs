/* Universal curriculum publishing: runs every migration on an in-process Postgres (PGlite)
   and attacks the draft/publish/rollback RPCs and RLS policies as each kind of user.
   Usage: npm install --no-save @electric-sql/pglite && node tests/permissions/curriculum.cjs */
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { PGlite } = require('@electric-sql/pglite');
const dir = path.resolve(__dirname, '../../supabase/migrations');
const ids = { owner: '00000000-0000-4000-8000-000000000001', asha: '00000000-0000-4000-8000-000000000002',
  outsider: '00000000-0000-4000-8000-000000000004', faker: '00000000-0000-4000-8000-000000000005' };
const mail = { owner: 'owner@example.test', asha: 'asha@example.test', outsider: 'outsider@example.test', faker: 'owner@example.test' };

const lesson = (id, title, extra = {}) => ({ id, title, notice: 'Video resource pending.', topics: [{ id: id + '-t1', title, objective: '' }], clips: [], ...extra });
const clip = (id, asset, start, end, extra = {}) => ({ id, title: id, asset, start, end, ...extra });
const course = (subject, lessons, extra = {}) => ({
  schema: 1, id: subject.toLowerCase(), subject, title: subject + ' course',
  units: [{ title: 'Chapter 1', lessons }], ...extra
});
const bsV1 = () => course('BS', [
  lesson('bs-l01', 'Intro', { clips: [clip('bs-l01-0', 'bs-yt-abcdefghijk', 0, 120)], notice: undefined }),
  lesson('bs-l02', 'Schools of Thought')
], { media: { 'bs-yt-abcdefghijk': { title: 'Intro', source: 'bs-yt-abcdefghijk', provider: 'youtube' } },
     sources: [{ id: 'bs-yt-abcdefghijk', kind: 'youtube', ref: 'abcdefghijk', title: 'Intro' }] });

let passed = 0;
(async () => {
  const db = new PGlite();
  await db.exec(`create role anon nologin;create role authenticated nologin;create schema auth;
   create table auth.users(id uuid primary key,email text);
   create table auth.identities(user_id uuid references auth.users(id) on delete cascade,provider text,identity_data jsonb);
   create function auth.jwt() returns jsonb language sql stable as $$select nullif(current_setting('request.jwt.claims',true),'')::jsonb$$;
   create function auth.uid() returns uuid language sql stable as $$select (auth.jwt()->>'sub')::uuid$$;
   grant usage on schema auth,public to anon,authenticated;grant execute on all functions in schema auth to anon,authenticated;
   alter default privileges in schema public grant all on tables to anon,authenticated;
   alter default privileges in schema public grant execute on functions to anon,authenticated;
   create table public.profiles(id uuid primary key,role text);insert into public.profiles values('${ids.asha}','student');`);
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.sql')).sort()) await db.exec(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const [k, id] of Object.entries(ids)) {
    await db.query('insert into auth.users values($1,$2)', [id, mail[k]]);
    await db.query('insert into auth.identities values($1,$2,$3)', [id, k === 'faker' ? 'email' : 'google', { email: mail[k] }]);
  }
  await db.exec(`insert into public.mission9_members(email,role) values('${mail.owner}','owner'),('${mail.asha}','student')`);
  await db.query('insert into mission9_workspaces(user_id,state,revision) values($1,$2,0)', [ids.asha, { subjects: { BS: { courseV2: { lessons: { 'bs-l01': { completed: true } } } } } }]);

  const as = async (who, sql, params = []) => {
    await db.query("select set_config('request.jwt.claims',$1,false)", [who === 'anon' ? '' : JSON.stringify({ sub: ids[who], email: mail[who] })]);
    await db.exec('set role ' + (who === 'anon' ? 'anon' : 'authenticated'));
    try { return await db.query(sql, params) } finally { await db.exec('reset role') }
  };
  const ok = async (name, fn) => { await fn(); passed++; console.log('  ok  ' + name) };
  const denied = (who, sql, p) => assert.rejects(as(who, sql, p), /permission denied|row-level security|Owner access/);
  const rpc = (who, fn, params) => as(who, `select ${fn} as result`, params).then(r => r.rows[0].result);
  const save = (who, subject, payload, expected) => rpc(who, 'curriculum_save_draft($1,$2::jsonb,$3)', [subject, JSON.stringify(payload), expected]);
  const publish = (who, subject, expected) => rpc(who, 'curriculum_publish($1,$2)', [subject, expected]);
  const lessonCount = payload => payload.units.flatMap(u => u.lessons).length;

  await ok('signed-out and unapproved accounts are refused everywhere', async () => {
    for (const q of [`select * from curriculum_drafts`, `select * from curriculum_published`, `select * from curriculum_versions`])
      await denied('anon', q);
    assert.equal((await as('outsider', 'select * from curriculum_published')).rows.length, 0);
    await denied('outsider', 'select curriculum_save_draft($1,$2::jsonb,$3)', ['BS', JSON.stringify(bsV1()), 0]);
    await denied('anon', 'select * from public.curriculum_history($1)', ['BS']);
  });

  await ok('students and password impostors cannot draft, publish, roll back or see history', async () => {
    for (const who of ['asha', 'faker']) {
      await denied(who, 'select curriculum_save_draft($1,$2::jsonb,$3)', ['BS', JSON.stringify(bsV1()), 0]);
      await denied(who, 'select curriculum_publish($1,$2)', ['BS', 1]);
      await denied(who, 'select * from public.curriculum_history($1)', ['BS']);
      assert.equal((await as(who, 'select * from curriculum_drafts')).rows.length, 0, who + ' sees no drafts');
      assert.equal((await as(who, 'select * from curriculum_versions')).rows.length, 0, who + ' sees no history');
      await denied(who, "insert into curriculum_drafts(subject,payload) values('BS','{}')");
      await denied(who, "update curriculum_published set payload='{}' where subject='BS'");
    }
  });

  let versionIdV1;
  await ok('owner saves drafts with optimistic revisions; stale writes conflict', async () => {
    assert.equal(await save('owner', 'BS', bsV1(), 0), 1);
    assert.equal(await save('owner', 'BS', bsV1(), 1), 2);
    await assert.rejects(save('owner', 'BS', bsV1(), 1), /revision conflict/);
    await assert.rejects(save('owner', 'BS', bsV1(), 0), /revision conflict/);
    const draft = (await as('owner', 'select revision from curriculum_drafts where subject=$1', ['BS'])).rows[0];
    assert.equal(Number(draft.revision), 2);
  });

  await ok('publication is atomic and becomes the student-visible curriculum', async () => {
    const out = await publish('owner', 'BS', 2);
    assert.equal(Number(out.version), 1); versionIdV1 = out.version_id;
    assert.equal((await as('asha', 'select subject from curriculum_published')).rows.length, 1);
    const pub = (await as('asha', 'select payload,version from curriculum_published where subject=$1', ['BS'])).rows[0];
    assert.equal(Number(pub.version), 1);
    assert.equal(lessonCount(pub.payload), 2);
    assert.equal((await as('asha', 'select * from curriculum_drafts')).rows.length, 0, 'draft stays owner-only after publish');
  });

  await ok('stale publish fails and the previous published version stays active', async () => {
    const v3 = bsV1(); v3.units[0].lessons.push(lesson('bs-l03', 'Added lesson'));
    assert.equal(await save('owner', 'BS', v3, 2), 3);
    await assert.rejects(publish('owner', 'BS', 2), /revision conflict/);
    const pub = (await as('owner', 'select version,payload from curriculum_published where subject=$1', ['BS'])).rows[0];
    assert.equal(Number(pub.version), 1); assert.equal(lessonCount(pub.payload), 2);
    const out = await publish('owner', 'BS', 3);
    assert.equal(Number(out.version), 2);
  });

  await ok('a draft corrupted behind the RPC cannot publish, and published stays intact', async () => {
    const bad = bsV1(); bad.units[0].lessons[0].clips[0].end = 0;
    await db.query("update curriculum_drafts set payload=$1::jsonb, revision=revision+1 where subject='BS'", [JSON.stringify(bad)]);
    await assert.rejects(publish('owner', 'BS', 4), /end later than|end must be later/);
    const pub = (await as('owner', 'select version from curriculum_published where subject=$1', ['BS'])).rows[0];
    assert.equal(Number(pub.version), 2);
  });

  await ok('server validation rejects broken curricula and accepts pending placeholders', async () => {
    const rejects = async (name, mutate, pattern) => {
      const p = bsV1(); mutate(p);
      await assert.rejects(save('owner', 'BS', p, 4), pattern, name);
    };
    await rejects('subject mismatch', p => { p.subject = 'DB' }, /does not match/);
    await rejects('schema', p => { p.schema = 2 }, /schema must be 1/);
    await rejects('duplicate lesson', p => { p.units[0].lessons.push(lesson('bs-l01', 'Dup')) }, /duplicate lesson id/);
    await rejects('duplicate segment', p => { p.units[0].lessons[1].clips = [clip('bs-l01-0', 'bs-yt-abcdefghijk', 0, 30)] }, /duplicate segment id/);
    await rejects('inverted segment', p => { p.units[0].lessons[0].clips = [clip('bs-l01-0', 'bs-yt-abcdefghijk', 120, 60)] }, /end later than its start/);
    await rejects('unknown asset', p => { p.units[0].lessons[0].clips = [clip('bs-l01-0', 'nope-asset', 0, 60)] }, /not in media/);
    await rejects('no title', p => { delete p.units[0].lessons[0].title }, /needs a title/);
    await rejects('nothing to study', p => { p.units[0].lessons[1] = { id: 'bs-l02', title: 'Empty', topics: [{ id: 'bs-l02-t1', title: 'Empty' }] } }, /nothing to study/);
    await rejects('dangling question', p => { p.questions = [{ id: 'q1', lessonId: 'bs-l99' }] }, /references missing lesson/);
    await rejects('dangling pyqClip', p => { p.pyqClips = { 'BS-P1': 'bs-l99-0' } }, /missing segment/);
    await rejects('dangling syllabus', p => { p.syllabus = { items: [{ title: 'S', lessons: ['bs-l99'] }] } }, /references missing lesson/);
    await rejects('dangling session', p => { p.sessions = ['bs-l99'] }, /missing lesson/);
    await rejects('duplicate pyq', p => { p.units[0].lessons[1].pyq = p.units[0].lessons[0].pyq = 7 }, /duplicate pyq/);
    await rejects('bad lesson id', p => { p.units[0].lessons[0].id = 'BS L01!' }, /lesson id .* invalid/);
    const full = bsV1();
    full.units[0].lessons[0].clips = [clip('bs-l01-0', 'bs-yt-abcdefghijk', 30, null, { fullVideo: true })];
    assert.equal(await save('owner', 'BS', full, 4), 5, 'fullVideo clip without end is accepted');
  });

  await ok('history reports versions with counts; rollback creates a new auditable version', async () => {
    const out = await publish('owner', 'BS', 5);
    assert.equal(Number(out.version), 3);
    const hist = (await as('owner', 'select * from public.curriculum_history($1)', ['BS'])).rows;
    assert.deepEqual(hist.map(h => Number(h.version)), [3, 2, 1]);
    assert.equal(Number(hist[0].lesson_count), 2);
    assert.equal(Number(hist[0].segment_count), 1);
    assert.equal(hist[0].publisher_email, mail.owner);
    const rolled = await rpc('owner', 'curriculum_rollback($1,$2::uuid)', ['BS', versionIdV1]);
    assert.equal(Number(rolled.version), 4); assert.equal(Number(rolled.restored_version), 1);
    const pub = (await as('asha', 'select version,payload from curriculum_published where subject=$1', ['BS'])).rows[0];
    assert.equal(Number(pub.version), 4); assert.equal(lessonCount(pub.payload), 2);
    const hist2 = (await as('owner', 'select * from public.curriculum_history($1)', ['BS'])).rows;
    assert.equal(hist2.length, 4);
    assert.match(hist2[0].note, /Rollback to version 1/);
    await assert.rejects(rpc('owner', 'curriculum_rollback($1,$2::uuid)', ['BS', '00000000-0000-4000-8000-000000000099']), /not found/);
    await denied('asha', 'select curriculum_rollback($1,$2::uuid)', ['BS', versionIdV1]);
  });

  await ok('subjects publish independently and student progress is never touched', async () => {
    const dbCourse = course('DB', [lesson('db-l01', 'DB Intro')]);
    assert.equal(await save('owner', 'DB', dbCourse, 0), 1);
    assert.equal(Number((await publish('owner', 'DB', 1)).version), 1);
    const bsPub = (await as('owner', 'select version from curriculum_published where subject=$1', ['BS'])).rows[0];
    assert.equal(Number(bsPub.version), 4, 'BS published version untouched by DB publish');
    const ws = (await as('asha', 'select state,revision from mission9_workspaces where user_id=$1', [ids.asha])).rows[0];
    assert.equal(ws.state.subjects.BS.courseV2.lessons['bs-l01'].completed, true);
    assert.equal(Number(ws.revision), 0);
  });

  console.log('PASS: ' + passed + ' curriculum publishing checks');
})().catch(e => { console.error('FAIL', e); process.exitCode = 1 });
