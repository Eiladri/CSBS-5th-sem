const assert=require('node:assert');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {readCourse}=require('../../tools/courses/validate.cjs');

const ROOT=path.resolve(__dirname,'../..');
const db=readCourse(fs.readFileSync(path.join(ROOT,'data/courses/DB.js'),'utf8'),'data/courses/DB.js');
const jsonExport=JSON.parse(fs.readFileSync(path.join(ROOT,'docs/academic/DBMS-COURSE.json'),'utf8'));
assert.deepStrictEqual(db,jsonExport,'DBMS-COURSE.json must match data/courses/DB.js exactly');

// 1. Structure: 6 chapters, 28 lessons, 38 non-overlapping segments, valid media assets & durations
assert.strictEqual(db.version,'1.5.0','Expected DBMS course version 1.5.0');
assert.strictEqual(db.units.length,6);
const lessons=db.units.flatMap(u=>u.lessons);
assert.strictEqual(lessons.length,28);
const allClips=lessons.flatMap(l=>l.clips);
assert.strictEqual(allClips.length,38,'Expected 38 verified segments (22 rk1 + 16 supplements)');
const intervalsByAsset={};
for(const l of lessons){
 assert.ok(l.clips.length>=1,`Lesson ${l.id} has no clips`);
 for(const c of l.clips){
  const m=db.media[c.asset];
  assert.ok(m,`Missing media asset ${c.asset} on ${c.id}`);
  assert.strictEqual(m.provider,'youtube',`Expected youtube provider on ${c.asset}`);
  assert.ok(Number.isInteger(m.duration)&&m.duration>0,`Missing real duration on ${c.asset}`);
  assert.ok(c.start>=0&&c.end>c.start&&c.end<=m.duration,`Out-of-bounds clip ${c.id}: ${c.start}-${c.end} vs ${m.duration}`);
  (intervalsByAsset[c.asset]??=[]).push([c.start,c.end,c.id]);
 }
}
for(const [asset,ivs] of Object.entries(intervalsByAsset)){
 ivs.sort((a,b)=>a[0]-b[0]);
 for(let i=1;i<ivs.length;i++){
  assert.ok(ivs[i][0]>=ivs[i-1][1],`Overlapping clip on ${asset}: ${ivs[i-1][2]} vs ${ivs[i][2]}`);
 }
}

// 2. Primary lecture remapping (v1.5.0): 15 core lessons mapped to Riti Kumari (rk1)
const byLid=Object.fromEntries(lessons.map(l=>[l.id,l]));
const rkExpected=['db-l01','db-l02','db-l03','db-l04','db-l07','db-l09','db-l10','db-l11','db-l14','db-l15','db-l17','db-l18','db-l19','db-l21','db-l27'];
for(const id of rkExpected){
 assert.ok(byLid[id].clips.every(c=>c.asset==='rk1'),`${id} must be mapped to primary lecture rk1`);
}
for(const id of ['db-l01','db-l08','db-l20']){
 assert.strictEqual(byLid[id].topics[0].coverage,'core',`${id} must be core covered`);
}
assert.strictEqual(byLid['db-l01'].clips.length,3);
assert.strictEqual(byLid['db-l20'].clips.length,2);
assert.strictEqual(byLid['db-l28'].clips.length,3);
assert.strictEqual(Object.keys(db.media).length,13,'Expected 13 active media assets (8 redundant sources removed)');

// 3. Topic-based MCQ audit: 82 institutional (71 validated, 11 excluded) + 16 practice = 98 total
assert.strictEqual(db.questions.length,98,'Expected 98 total MCQs (82 institutional + 16 practice)');
const inst=db.questions.filter(q=>q.sourceCategory==='institutional-mcq');
const prac=db.questions.filter(q=>q.sourceCategory==='practice-mcq');
assert.strictEqual(inst.length,82,'Expected 82 unique institutional MCQs');
assert.strictEqual(prac.length,16,'Expected 16 original practice MCQs');
const valInst=inst.filter(q=>q.verified===true);
const exclInst=inst.filter(q=>q.verified!==true);
assert.strictEqual(valInst.length,71,'Expected 71 independently validated institutional keys');
assert.strictEqual(exclInst.length,11,'Expected 11 flagged/missing institutional keys excluded');
const byId=Object.fromEntries(db.questions.map(q=>[q.id,q]));

// Ensure OCR spillover fixes applied
assert.strictEqual(byId['db-mcq-044'].options[0],'Zero');
assert.strictEqual(byId['db-mcq-063'].options[3],'Transaction Execution');

// Ensure all 11 suspect/ambiguous/missing institutional keys are excluded from auto-scoring
for(const badId of ['db-mcq-016','db-mcq-029','db-mcq-031','db-mcq-032','db-mcq-038','db-mcq-040','db-mcq-041','db-mcq-042','db-mcq-047','db-mcq-078','db-mcq-081']){
 assert.strictEqual(byId[badId].verified,false,`${badId} must be excluded from auto-scoring`);
}

// 4. Chapter mastery tests: chapter-specific, validated-only, Ch 5 & Ch 6 expanded to 10
const excludedIds=new Set(exclInst.map(q=>q.id));
db.units.forEach((u,ui)=>{
 const ch=ui+1;
 assert.strictEqual(u.test.kind,'quiz',`Chapter ${ch} test must be quiz-first`);
 if(ch===5||ch===6)assert.ok(u.test.questions.length>=10,`Chapter ${ch} must have >=10 validated MCQs`);
 for(const q of u.test.questions){
  assert.ok(!excludedIds.has(q.id),`Excluded question ${q.id} leaked into ${u.test.id}`);
  assert.strictEqual(byId[q.id].unit,ch,`Question ${q.id} from Ch ${byId[q.id].unit} leaked into Ch ${ch} test`);
 }
});

// 5. Three 70-mark provisional question-only mocks (no fabricated descriptive answers)
assert.strictEqual(db.mocks.length,3);
for(const mk of db.mocks){
 assert.strictEqual(mk.provisional,true);
 const total=mk.groups.reduce((s,g)=>s+g.choose*g.marks,0);
 assert.strictEqual(total,70,`Mock ${mk.id} must total 70 marks`);
 for(const g of mk.groups.filter(x=>x.ungraded)){
  for(const q of g.questions){
   assert.strictEqual(q.questionOnly,true);
   assert.strictEqual(q.a,undefined,`Ungraded mock question ${q.id} must not fabricate q.a`);
  }
 }
}

// 6. Study Library & 4-tab UI checks
const lib={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(ROOT,'data/study-library/registry.js'),'utf8'),lib);
const dbLib=lib.window.MISSION9_STUDY_LIBRARY.subjects.find(s=>s.id==='DB');
assert.ok(dbLib&&dbLib.materials.length>=3);
const renderSrc=fs.readFileSync(path.join(ROOT,'js/courses/render.js'),'utf8');
assert.ok(renderSrc.includes('data-ltab="overview"')&&renderSrc.includes('data-ltab="practice"')&&renderSrc.includes('data-ltab="pyqs"'));
assert.ok(renderSrc.includes('data-quiz-submit')&&renderSrc.includes('data-quiz-jump'));

for(const f of ['DBMS-COVERAGE.md','DBMS-VIDEO-MAP.csv','DBMS-STUDIO-IMPORT.md','DBMS-COURSE.json','DBMS-QUESTION-AUDIT.md']){
 assert.ok(fs.existsSync(path.join(ROOT,'docs/academic',f)),`Missing docs/academic/${f}`);
}

// 7. Resource synchronization: Riti Kumari primary in subjects/DB.js & schedule.js; kg1 restricted to 3 supplements; no stale notes
const subjCtx={SUBJECTS:{}};
vm.runInNewContext(fs.readFileSync(path.join(ROOT,'data/subjects/DB.js'),'utf8'),subjCtx);
const sdb=subjCtx.SUBJECTS.DB;
assert.strictEqual(sdb.primary.url,'https://www.youtube.com/watch?v=scxc0FXp2rg','data/subjects/DB.js primary must be Riti Kumari');
assert.ok(!JSON.stringify(sdb).includes('PLmXKhU9FNesR1rSES7oLdJaNFgmuj0SYV'),'Obsolete KG playlist must be removed from data/subjects/DB.js');
assert.deepStrictEqual(Array.from(sdb.chapters,ch=>ch.id),db.units.map(u=>u.id),'data/subjects/DB.js must match 6 official chapters');
const schedSrc=fs.readFileSync(path.join(ROOT,'data/schedule.js'),'utf8');
assert.ok(schedSrc.includes("DB: ['Riti Kumari · Complete DBMS in one shot', 'https://www.youtube.com/watch?v=scxc0FXp2rg']"),'data/schedule.js RES.DB must point to Riti Kumari');
const kgLessons=lessons.filter(l=>l.clips.some(c=>c.asset==='kg1')).map(l=>l.id).sort();
assert.deepStrictEqual(kgLessons,['db-l05','db-l06','db-l20'],'kg1 must only appear in db-l05, db-l06, db-l20');
for(const id of rkExpected){
 for(const t of byLid[id].topics){
  assert.ok(!/KG1|KG2|NS1|NS2|Gate Smashers|CodeLucky/i.test(t.notes||''),`Stale note on ${id}: ${t.notes}`);
  assert.ok(/Riti Kumari/i.test(t.notes||''),`Missing Riti Kumari attribution in note on ${id}`);
 }
}
assert.ok(!/Telusko/i.test(byLid['db-l08'].topics[0].notes||''),'Stale Telusko reference on db-l08');

console.log('PASS: DBMS v1.5.0 Riti Kumari remapping (15 lessons, 38 non-overlapping clips), resource sync, 98 MCQs (71+16 validated, 11 excluded), chapter quizzes, 70-mark mocks, Study Library & audit docs');
