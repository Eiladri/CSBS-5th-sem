const assert=require('node:assert');
const fs=require('node:fs');
const path=require('node:path');
const {readCourse,validateFile}=require('../../tools/courses/validate.cjs');
const {importCanonicalJson}=require('../../tools/courses/import.cjs');

const ROOT=path.resolve(__dirname,'../..');
const EXPECTED={CN:5,DB:6,SE:7,ML:7,BS:7,ERP:10,CO:5};

let totalChapters=0;
for(const [sub,count] of Object.entries(EXPECTED)){
 const file=path.join(ROOT,'data/courses',sub+'.js');
 assert.ok(fs.existsSync(file),`Missing ${file}`);
 const errors=validateFile(file).filter(x=>x.level==='error');
 assert.strictEqual(errors.length,0,`Validation errors in ${sub}: ${JSON.stringify(errors)}`);
 const def=readCourse(fs.readFileSync(file,'utf8'),file);
 assert.strictEqual(def.units.length,count,`${sub} expected ${count} chapters, got ${def.units.length}`);
 totalChapters+=def.units.length;
}
assert.strictEqual(totalChapters,47,'Total chapters must be 47');

// Incremental canonical JSON import preserves existing chapters & lessons
const seDef=readCourse(fs.readFileSync(path.join(ROOT,'data/courses/SE.js'),'utf8'),'SE.js');
const {def:updatedSe}=importCanonicalJson({
 subject:'SE',
 chapter:2,
 lesson:'2.3',
 videoUrl:'https://www.youtube.com/watch?v=YRnjGeQbsHQ',
 segments:[{title:'COCOMO Estimation',start:'00:05:00',end:'00:12:30'}]
},seDef);
assert.strictEqual(updatedSe.units.length,7);
const targetLesson=updatedSe.units[1].lessons.find(l=>l.title.startsWith('2.3'));
assert.strictEqual(targetLesson.clips.length,1);
assert.strictEqual(targetLesson.clips[0].start,300);
assert.strictEqual(targetLesson.clips[0].end,750);
assert.strictEqual(updatedSe.media[targetLesson.clips[0].asset].provider,'youtube');

console.log('PASS: 47-chapter curriculum & incremental canonical import checks');
