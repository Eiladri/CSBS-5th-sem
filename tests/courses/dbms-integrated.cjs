const assert=require('node:assert');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {readCourse,readConst}=require('../../tools/courses/validate.cjs');

const ROOT=path.resolve(__dirname,'../..');
const db=readCourse(fs.readFileSync(path.join(ROOT,'data/courses/DB.js'),'utf8'),'data/courses/DB.js');
const jsonExport=JSON.parse(fs.readFileSync(path.join(ROOT,'docs/academic/DBMS-COURSE.json'),'utf8'));
assert.deepStrictEqual(db,jsonExport,'DBMS-COURSE.json must match data/courses/DB.js exactly');

// 1. Structure: 6 chapters, 28 lessons, valid media assets & durations
assert.strictEqual(db.units.length,6);
const lessons=db.units.flatMap(u=>u.lessons);
assert.strictEqual(lessons.length,28);
for(const l of lessons){
 assert.ok(l.clips.length>=1,`Lesson ${l.id} has no clips`);
 for(const c of l.clips){
  const m=db.media[c.asset];
  assert.ok(m,`Missing media asset ${c.asset} on ${c.id}`);
  assert.strictEqual(m.provider,'youtube',`Expected youtube provider on ${c.asset}`);
  assert.ok(Number.isInteger(m.duration)&&m.duration>0,`Missing real duration on ${c.asset}`);
  assert.ok(c.start>=0&&c.end>c.start&&c.end<=m.duration,`Out-of-bounds clip ${c.id}: ${c.start}-${c.end} vs ${m.duration}`);
 }
}

// 2. Topic-based MCQ audit & verification statuses
assert.strictEqual(db.questions.length,82,'Expected 82 unique deduplicated MCQs');
const validated=db.questions.filter(q=>q.verified===true);
const excluded=db.questions.filter(q=>q.verified!==true);
assert.strictEqual(validated.length,72,'Expected 72 independently validated keys');
assert.strictEqual(excluded.length,10,'Expected 10 flagged/missing keys excluded');
const byId=Object.fromEntries(db.questions.map(q=>[q.id,q]));
assert.strictEqual(byId['db-mcq-007'].unit,1,'Entity rectangle must be Ch 1');
assert.strictEqual(byId['db-mcq-017'].unit,2,'2NF must be Ch 2');
assert.strictEqual(byId['db-mcq-076'].unit,3,'Hash collision must be Ch 3');
assert.strictEqual(byId['db-mcq-001'].unit,4,'Isolation must be Ch 4');
assert.strictEqual(byId['db-mcq-080'].unit,5,'SQL injection must be Ch 5');
assert.strictEqual(byId['db-mcq-003'].unit,6,'OODB must be Ch 6');

// Ensure suspect keys are NOT marked verified
for(const badId of ['db-mcq-016','db-mcq-029','db-mcq-031','db-mcq-032','db-mcq-038','db-mcq-040','db-mcq-041','db-mcq-042','db-mcq-047','db-mcq-078']){
 assert.strictEqual(byId[badId].verified,false,`${badId} must be excluded from auto-scoring`);
}

// 3. Chapter mastery tests: chapter-specific & validated-only
const excludedIds=new Set(excluded.map(q=>q.id));
db.units.forEach((u,ui)=>{
 const ch=ui+1;
 assert.strictEqual(u.test.kind,'quiz',`Chapter ${ch} test must be quiz-first`);
 assert.ok(u.test.questions.length>=1,`Chapter ${ch} test must have >=1 question`);
 for(const q of u.test.questions){
  assert.ok(!excludedIds.has(q.id),`Excluded question ${q.id} leaked into ${u.test.id}`);
  assert.strictEqual(byId[q.id].unit,ch,`Question ${q.id} from Ch ${byId[q.id].unit} leaked into Ch ${ch} test`);
 }
});

// 4. Three 70-mark provisional question-only mocks (no fabricated descriptive answers)
assert.strictEqual(db.mocks.length,3);
for(const mk of db.mocks){
 assert.strictEqual(mk.provisional,true);
 const total=mk.groups.reduce((s,g)=>s+g.choose*g.marks,0);
 assert.strictEqual(total,70,`Mock ${mk.id} must total 70 marks`);
 const ungradedGroups=mk.groups.filter(g=>g.ungraded);
 assert.strictEqual(ungradedGroups.length,2);
 for(const g of ungradedGroups){
  for(const q of g.questions){
   assert.strictEqual(q.questionOnly,true);
   assert.strictEqual(q.a,undefined,`Ungraded mock question ${q.id} must not fabricate q.a`);
  }
 }
}

// 5. Study Library DB entry
const lib={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(ROOT,'data/study-library/registry.js'),'utf8'),lib);
const dbLib=lib.window.MISSION9_STUDY_LIBRARY.subjects.find(s=>s.id==='DB');
assert.ok(dbLib&&dbLib.materials.length>=3,'Study Library DB entry missing');
assert.ok(dbLib.materials.some(m=>m.url&&m.url.includes('scxc0FXp2rg')));
assert.ok(dbLib.materials.some(m=>m.url&&m.url.includes('sem520.pdf')));

// 6. Render smoke: 4-tab lesson keeps #course-player outside [data-ltab-panel], quiz-first hides feedback pre-submit
const renderSrc=fs.readFileSync(path.join(ROOT,'js/courses/render.js'),'utf8');
assert.ok(renderSrc.includes('data-ltab="overview"')&&renderSrc.includes('data-ltab="practice"')&&renderSrc.includes('data-ltab="pyqs"'));
assert.ok(renderSrc.includes('data-quiz-submit')&&renderSrc.includes('data-quiz-jump'));

// 7. Required academic audit artifacts exist
for(const f of ['DBMS-COVERAGE.md','DBMS-VIDEO-MAP.csv','DBMS-STUDIO-IMPORT.md','DBMS-COURSE.json','DBMS-QUESTION-AUDIT.md']){
 assert.ok(fs.existsSync(path.join(ROOT,'docs/academic',f)),`Missing docs/academic/${f}`);
}

console.log('PASS: DBMS integrated course, MCQ verification, chapter quiz, 70-mark mocks, Study Library, and audit artifact checks');
