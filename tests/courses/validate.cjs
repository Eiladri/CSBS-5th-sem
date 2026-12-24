/* Course data, the validator, the spreadsheet importer and the templates:  node tests/courses/validate.cjs */
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const v=require('../../tools/courses/validate.cjs'),imp=require('../../tools/courses/import.cjs');
const root=path.resolve(__dirname,'../..'),read=f=>fs.readFileSync(path.join(root,f),'utf8');
const errors=x=>x.filter(e=>e.level==='error').map(e=>e.where+': '+e.message);
let n=0;const ok=(name,fn)=>{fn();n++;console.log('  ok  '+name)};

ok('every registered course, the drafts and the site settings are valid',()=>assert.deepEqual(v.validateSite(),[]));
ok('published CN IDs have not been renamed or removed',()=>{
 const k=v.readCourse(read('data/courses/CN.js')),ls=k.units.flatMap(u=>u.lessons),old=JSON.parse(read('tests/fixtures/cn-published-ids.json'));
 const now={units:k.units.map(u=>u.id),lessons:ls.map(l=>l.id),segments:ls.flatMap(l=>(l.clips||[]).map(c=>c.id)),topics:ls.flatMap(l=>l.topics.map(t=>t.id)),tests:k.units.map(u=>u.test.key),mocks:k.mocks.map(m=>m.id),questions:k.questions.map(q=>q.id)};
 for(const kind in old)assert.deepEqual(old[kind].filter(x=>!now[kind].includes(x)),[],kind);
});
ok('the DBMS draft matches the times on the DBMS page and is not claimed as full coverage',()=>{
 const k=v.readCourse(read('drafts/courses/DB.js')),ls=k.units.flatMap(u=>u.lessons).sort((a,b)=>a.pyq-b.pyq);
 const s={SUBJECTS:{}};require('node:vm').runInNewContext(read('data/subjects/DB.js'),s);
 assert.deepEqual(ls.map(l=>[l.title,l.clips[0].start]),Array.from(s.SUBJECTS.DB.chapters,c=>[c.title,c.seconds]));
 ls.forEach((l,i)=>assert.equal(l.clips[0].end,ls[i+1]?.clips[0].start??20010));
 assert.ok(k.syllabus.items.filter(x=>!x.lessons.length).length>=20);
 assert.equal(v.readConst('data/courses/registry.js','COURSE_REGISTRY').find(x=>x.subject==='DB').status,'published');
});
ok('templates are valid',()=>{
 for(const f of ['full-course.js','video-only.js'])assert.deepEqual(errors(v.validateFile('templates/course/'+f)),[],f);
 for(const m of Object.values(JSON.parse(read('templates/course/media-registry.example.json'))))assert.ok(m.file&&['draft','published'].includes(m.status));
 assert.deepEqual(read('templates/course/manifest.csv').split(/\r?\n/)[0].split(','),imp.COLUMNS);
});
ok('each kind of mistake is reported with its record and field',()=>{
 const cases=[
  [k=>{k.schema=2},'schema: must be 1'],
  [k=>{delete k.title},'course.title: is missing'],
  [k=>{k.units[0].lessons[1].id='ml-l01'},'lesson ml-l01.id: "ml-l01" is already used by lesson ml-l01'],
  [k=>{k.units[0].lessons[0].id='ML L01'},'lesson ML L01.id: "ML L01" may use only small letters, numbers and single hyphens'],
  [k=>{k.units[0].lessons[0].id='progress'},'lesson progress.id: is the name of a course page'],
  [k=>{k.units[0].lessons[0].clips[0].end=100},'segment ml-l01-0.end: must be later than start (120)'],
  [k=>{k.units[0].lessons[0].clips[0].end=9999},'segment ml-l01-0.end: 9999 s is after the end of "ml-lecture" (3600 s)'],
  [k=>{k.units[0].lessons[0].clips[0].start='2:00'},'segment ml-l01-0.start: must be a number of seconds, 0 or more'],
  [k=>{k.units[0].lessons[0].clips[1].sourceEnd=1300},'segment ml-l01-1.sourceEnd: the original part and the playback part differ in length by more than 2 seconds'],
  [k=>{k.units[0].lessons[0].clips[1].asset='gone'},'segment ml-l01-1.asset: "gone" is not in media'],
  [k=>{k.units[0].lessons[0].clips[0].thumb='assets/no.jpg'},'segment ml-l01-0.thumb: file not found: assets/no.jpg'],
  [k=>{k.units[0].lessons[0].topics[0].clips=['nope']},'topic ml-l01-t1.clips: "nope" is not a segment of this lesson'],
  [k=>{k.units[0].lessons[0].topics[0].quiz.correct=2},'topic ml-l01-t1.quiz.correct: must be the position of an answer, counting from 0'],
  [k=>{k.units[0].lessons[0].resources[0].page=99},'lesson ml-l01.resources[0].page: page 99 is outside "book" (40 pages)'],
  [k=>{k.units[0].lessons[1].resources[0].to='x'},'lesson ml-l02.resources[0].to: "x" is not in resources'],
  [k=>{k.units[0].lessons[1]={id:'ml-l02',title:'Empty'}},'lesson ml-l02: has no video, no resource and no notice, so there is nothing to study'],
  [k=>{k.units[0].test.pass=11},'test test-1.pass: must be between 1 and the total marks (10)'],
  [k=>{k.questions[0].kind='related'},'question ml-q-1.source: is needed for a past question'],
  [k=>{k.questions[0].unit=4},'question ml-q-1.unit: must be a unit number from 1 to 1'],
  [k=>{k.mocks[0].groups[0].choose=3},'mock ml-mock-1.groups[0].choose: must be between 1 and the number of questions (2)'],
  [k=>{k.syllabus.items[0].lessons=['x']},'syllabus.items[0].lessons: "x" is not a lesson'],
  [k=>{k.sources[0].educator='x'},'sources[0].educator: "x" is not in educators'],
  [k=>{k.media['ml-lecture'].file='1AbC'},'media.ml-lecture.file: must not be in a course file. Drive file IDs belong in MEDIA_REGISTRY_JSON on the server'],
  [k=>{k.units='none'},'units: must be a list']
 ];
 for(const [change,expected] of cases){
  const k=v.readCourse(read('templates/course/full-course.js'));change(k);
  assert.ok(errors(v.validateCourse(k,{exists:x=>!x.includes('no.jpg')})).includes(expected),expected+'\n got '+errors(v.validateCourse(k,{exists:x=>!x.includes('no.jpg')})).join('\n     '));
 }
 assert.match(errors(v.validateFile('README.md'))[0],/cannot be read/);
});
ok('the example spreadsheet becomes a valid course, from Excel in either style',()=>{
 const text=read('templates/course/manifest.csv'),{def}=imp.importCsv(text);
 const noted=JSON.stringify(def);
 assert.deepEqual(errors(v.validateCourse(def)),[]);
 const l=def.units[0].lessons[0];
 assert.deepEqual(l.clips.map(c=>[c.start,c.end,c.sourceStart]),[[120,720,undefined],[0,300,900]]);
 assert.equal(l.practice.prompt,'Explain topic one, with a diagram.');assert.equal(def.sources[0].ref,'AAAAAAAAAAA');assert.equal(def.sources.length,1);
 assert.equal(def.units[1].lessons[0].clips,undefined);
 assert.equal(JSON.stringify(imp.importCsv('\uFEFF'+text.replace(/\n/g,'\r\n')).def),noted,'Windows line endings and byte mark');
 const semicolons=imp.parseCsv(text).map(r=>r.cells.map(c=>/[;"\n]/.test(c)?'"'+c.replaceAll('"','""')+'"':c).join(';')).join('\r\n');
 assert.equal(JSON.stringify(imp.importCsv(semicolons).def),noted,'semicolons');
 assert.equal(JSON.stringify(v.readCourse(imp.courseFile(def,'x.csv'))),noted,'the written file reads back the same');
});
ok('spreadsheet mistakes name the row and column',()=>{
 const text=read('templates/course/manifest.csv'),bad=(a,b,expected)=>assert.throws(()=>imp.importCsv(text.replace(a,b)),e=>e.message.includes(expected)||assert.fail(e.message));
 bad('00:12:00','12.5.1','Row 2, source_end: "12.5.1" is not a time');
 bad('ml,ML,,2','ml,ML,,3','unit 2 is missing');
 bad('ml,ML,,2','ml,DB,,2','One sheet holds one course');
 bad(',2,Extracted',',1,Extracted','Row 3, segment_number: lesson ml-l01 already has segment 1');
 bad('educator,source_start','teacher,source_start','Unknown columns: teacher');
 bad('lesson_title,','','Missing columns: lesson_title');
 assert.match(imp.importCsv(text.replace(/draft\n$/,'published\n')).notes.join(),/always drafts/);
 assert.equal(imp.seconds('1:02:03'),3723);assert.equal(imp.seconds('2:03'),123);assert.equal(imp.seconds('95.5'),95.5);
});
console.log('PASS: '+n+' course data checks');
