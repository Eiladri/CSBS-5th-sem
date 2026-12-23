const assert=require('node:assert');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const {importCsv,seconds}=require('../../tools/courses/import.cjs');
const {validateFile}=require('../../tools/courses/validate.cjs');

const ROOT=path.resolve(__dirname,'../..');
const mediaCode=fs.readFileSync(path.join(ROOT,'js/courses/media.js'),'utf8');
const ctx={
 account:{isOwner:false},
 onLocalhost:()=>false,
 loadedCourses:new Map(),
 navigator:{},
 performance:{now:()=>0},
 fetch:async()=>({ok:false,status:404,headers:{get:()=>null}}),
 URL,
 Set,
 Map,
 Date
};
vm.runInNewContext(mediaCode,ctx,{filename:'media.js'});

// 1. YouTube URL normalization & validation
assert.strictEqual(ctx.extractYouTubeId('https://www.youtube.com/watch?v=YRnjGeQbsHQ'),'YRnjGeQbsHQ');
assert.strictEqual(ctx.extractYouTubeId('https://youtu.be/YRnjGeQbsHQ?t=140'),'YRnjGeQbsHQ');
assert.strictEqual(ctx.extractYouTubeId('https://www.youtube.com/embed/YRnjGeQbsHQ'),'YRnjGeQbsHQ');
assert.strictEqual(ctx.extractYouTubeId('https://www.youtube.com/shorts/YRnjGeQbsHQ'),'YRnjGeQbsHQ');
assert.strictEqual(ctx.extractYouTubeId('YRnjGeQbsHQ'),'YRnjGeQbsHQ');
assert.strictEqual(ctx.extractYouTubeId('https://example.com/watch?v=YRnjGeQbsHQ'),null);
assert.strictEqual(ctx.extractYouTubeId('not-a-url'),null);

// 2. Media provider selection
const ytCourse={
 subject:'DB',
 video:'db-lecture',
 sources:[{id:'kg-oneshot',kind:'youtube',ref:'YRnjGeQbsHQ',title:'DBMS One Shot'}],
 media:{'db-lecture':{title:'DBMS One Shot',source:'kg-oneshot'}},
 lessons:[{clips:[{id:'db-l01-0',start:140,end:1316}]}]
};
const ytSrc=ctx.mediaSource(ytCourse,ytCourse.lessons[0].clips[0]);
assert.strictEqual(ytSrc.provider,'youtube');
assert.strictEqual(ytSrc.videoId,'YRnjGeQbsHQ');

const cnCourse={
 subject:'CN',
 video:'cn-lecture',
 media:{'cn-lecture':{title:'CN Lecture'}},
 lessons:[{clips:[{id:'cn-l01-0',start:0,end:60}]}]
};
const cnSrc=ctx.mediaSource(cnCourse,cnCourse.lessons[0].clips[0]);
assert.strictEqual(cnSrc.provider,'html5');
assert.strictEqual(cnSrc.session,true);

// 3. Timestamp conversion & rejection
assert.strictEqual(seconds('95','t'),95);
assert.strictEqual(seconds('1:35','t'),95);
assert.strictEqual(seconds('00:01:35','t'),95);
assert.throws(()=>seconds('-5','t'));

// 4. Dry-run importer
const csv=[
 'course_id,subject,course_title,unit_number,unit_title,lesson_id,lesson_title,segment_number,segment_title,asset_id,source_type,source_ref,source_title,playback_start,playback_end',
 'se,SE,Software Engineering,1,Introduction,se-l01,SDLC Models,1,Waterfall,se-lecture,youtube,https://youtu.be/YRnjGeQbsHQ,SE One Shot,00:00:10,00:05:00'
].join('\n');
const {def}=importCsv(csv);
assert.strictEqual(def.subject,'SE');
assert.strictEqual(def.sources[0].kind,'youtube');
assert.strictEqual(def.sources[0].ref,'YRnjGeQbsHQ');

// 5. Validate DB draft & CN published
assert.strictEqual(validateFile(path.join(ROOT,'drafts/courses/DB.js')).filter(x=>x.level==='error').length,0);
assert.strictEqual(validateFile(path.join(ROOT,'data/courses/CN.js')).filter(x=>x.level==='error').length,0);

console.log('PASS: YouTube provider, media abstraction, and importer checks');
