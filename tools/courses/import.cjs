/* Turns a spreadsheet into a draft course:  node tools/courses/import.cjs my-course.csv [--force]
   One row per video segment, or one row for a lesson without video. Columns: docs/COURSE_AUTHORING.md
   The result goes to drafts/courses/<SUBJECT>.js. This never publishes anything. */
const fs=require('node:fs'),path=require('node:path');
const {validateFile}=require('./validate.cjs');
const ROOT=path.resolve(__dirname,'../..');
const COLUMNS=['course_id','subject','course_title','unit_number','unit_title','lesson_id','lesson_title','segment_number','segment_title','topics','asset_id','source_type','source_ref','source_title','educator','source_start','source_end','playback_start','playback_end','thumbnail','resource_title','resource_url','resource_page','practice_prompt','practice_answer','notice','publication_status'];
const NEEDED=['course_id','subject','unit_number','unit_title','lesson_title'];

// Excel saves commas or semicolons depending on the computer's region, and quotes cells with line breaks.
function parseCsv(text){
 text=text.replace(/^\uFEFF/,'');
 const first=text.split(/\r?\n/)[0],mark=[',',';','\t'].sort((a,b)=>first.split(b).length-first.split(a).length)[0],rows=[];
 let row=[],cell='',quoted=false,line=1,start=1;
 const endCell=()=>{row.push(cell.trim());cell=''},endRow=()=>{endCell();if(row.some(Boolean))rows.push({line:start,cells:row});row=[]};
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(c==='\n')line++;
  if(quoted){if(c==='"'&&text[i+1]==='"'){cell+='"';i++}else if(c==='"')quoted=false;else if(c!=='\r')cell+=c}
  else if(c==='"'&&!cell.trim()){quoted=true;cell=''}
  else if(c===mark)endCell();
  else if(c==='\n'){endRow();start=line}
  else if(c!=='\r')cell+=c;
 }
 if(quoted)throw Error('Row '+start+': a quoted cell is never closed.');
 if(cell||row.length)endRow();
 return rows;
}
// 95, 1:35 and 00:01:35 all mean 95 seconds.
function seconds(value,where){
 if(!value)return undefined;
 if(/^\d+(\.\d+)?$/.test(value))return Number(value);
 const p=value.match(/^(?:(\d+):)?([0-5]?\d):([0-5]?\d(?:\.\d+)?)$/);
 if(!p)throw Error(where+': "'+value+'" is not a time. Use seconds, mm:ss or hh:mm:ss.');
 return Number(p[1]||0)*3600+Number(p[2])*60+Number(p[3]);
}
const slug=s=>s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');

function importCsv(text){
 if(text.includes('\uFFFD')||text.includes('\0'))throw Error('The file is not UTF-8. In Excel choose Save As > CSV UTF-8 (Comma delimited).');
 const rows=parseCsv(text),head=rows.shift()?.cells.map(h=>h.toLowerCase())||[];
 const missing=NEEDED.filter(c=>!head.includes(c)),unknown=head.filter(h=>h&&!COLUMNS.includes(h));
 if(missing.length)throw Error('Missing columns: '+missing.join(', '));
 if(unknown.length)throw Error('Unknown columns: '+unknown.join(', ')+'. Check the spelling against templates/course/manifest.csv.');
 if(!rows.length)throw Error('There are no rows below the headings.');
 const notes=[],course={schema:1},units=new Map(),lessons=new Map(),educators=new Map(),sources=new Map(),media={},resources={};
 for(const {line,cells} of rows){
  const r=Object.fromEntries(head.map((h,i)=>[h,cells[i]||''])),at=c=>'Row '+line+', '+c;
  if(cells.length>head.length)throw Error('Row '+line+' has more cells than headings. Put quotes around text that contains a comma.');
  // One value for the whole sheet; it may be left empty after the first row.
  for(const [c,key] of [['course_id','id'],['subject','subject'],['course_title','title']])if(r[c]){
   const v=c==='subject'?r[c].toUpperCase():r[c];
   if(course[key]&&course[key]!==v)throw Error(at(c)+': "'+v+'" differs from "'+course[key]+'". One sheet holds one course.');
   course[key]=v;
  }
  if(!course.id||!course.subject)throw Error(at('course_id')+': course_id and subject are needed in the first row.');
  if(r.publication_status&&r.publication_status.toLowerCase()!=='draft')notes.push(at('publication_status')+': "'+r.publication_status+'" was ignored. Imported courses are always drafts. Publish in data/courses/registry.js.');
  const n=Number(r.unit_number);
  if(!Number.isInteger(n)||n<1)throw Error(at('unit_number')+': must be a whole number from 1.');
  let u=units.get(n);
  if(!u)units.set(n,u={id:course.id+'-u'+n,title:r.unit_title,lessons:[]});
  if(!u.title)throw Error(at('unit_title')+': is missing.');
  if(r.unit_title&&r.unit_title!==u.title)throw Error(at('unit_title')+': unit '+n+' was called "'+u.title+'" above.');
  if(!r.lesson_id&&!r.lesson_title)throw Error(at('lesson_title')+': is missing.');
  const key=r.lesson_id||n+'/'+r.lesson_title;
  let l=lessons.get(key);
  if(!l){
   const id=r.lesson_id||course.id+'-l'+String(lessons.size+1).padStart(2,'0');
   lessons.set(key,l={id,title:r.lesson_title,unit:n,topics:[],resources:[],clips:[]});
   if(!r.lesson_id)notes.push('Row '+line+': "'+r.lesson_title+'" got the ID '+id+'. Copy it into lesson_id before publishing, so reordering rows never changes it.');
   u.lessons.push(l);
  }else if(l.unit!==n)throw Error(at('unit_number')+': lesson '+l.id+' is already in unit '+l.unit+'.');
  for(const t of (r.topics||'').split('|').map(x=>x.trim()).filter(Boolean))if(!l.topics.some(x=>x.title===t))l.topics.push({id:l.id+'-t'+(l.topics.length+1),title:t});
  if(r.practice_prompt)l.practice={prompt:r.practice_prompt,...(r.practice_answer&&{solution:r.practice_answer})};
  if(r.notice)l.notice=r.notice;
  if(r.resource_title||r.resource_url){
   const id=slug(r.resource_title);
   if(!id)throw Error(at('resource_title')+': is missing.');
   if(!resources[id]&&!r.resource_url)throw Error(at('resource_url')+': is missing.');
   resources[id]??={title:r.resource_title,label:r.resource_title,[/^https:/.test(r.resource_url)?'url':'file']:r.resource_url.replaceAll('\\','/')};
   if(r.resource_page&&!/^[1-9]\d*$/.test(r.resource_page))throw Error(at('resource_page')+': must be a page number.');
   l.resources.push({to:id,...(r.resource_page&&{page:Number(r.resource_page)})});
  }
  const from=seconds(r.source_start,at('source_start')),to=seconds(r.source_end,at('source_end'));
  let start=seconds(r.playback_start,at('playback_start')),end=seconds(r.playback_end,at('playback_end'));
  if(!r.asset_id){
   if([from,to,start,end].some(x=>x!==undefined))throw Error(at('asset_id')+': is missing, but the row has video times.');
   continue;
  }
  // Without playback times the file is the full lecture, so the original times are used.
  start??=from;end??=to;
  if(start===undefined||end===undefined)throw Error(at('playback_start')+': the segment needs a start and an end.');
  if(r.educator&&!educators.has(r.educator))educators.set(r.educator,{id:slug(r.educator)||'educator-'+(educators.size+1),name:r.educator});
  if(!media[r.asset_id]){
   const m=media[r.asset_id]={title:r.source_title||r.asset_id};
   if(r.source_title){
    const ref=r.source_ref.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)?.[1]||r.source_ref,sourceKey=r.source_type+'|'+(ref||r.source_title);
    if(!sources.has(sourceKey))sources.set(sourceKey,{id:slug(r.source_title)||'source-'+(sources.size+1),kind:r.source_type.toLowerCase()||'other',...(ref&&{ref}),...(r.educator&&{educator:educators.get(r.educator).id}),title:r.source_title});
    m.source=sources.get(sourceKey).id;
    if(r.source_type.toLowerCase()==='youtube')m.provider='youtube';
   }
  }
  const number=r.segment_number?Number(r.segment_number):l.clips.length+1;
  if(!Number.isInteger(number)||number<1)throw Error(at('segment_number')+': must be a whole number from 1.');
  const id=l.id+'-'+(number-1);
  if(l.clips.some(x=>x.id===id))throw Error(at('segment_number')+': lesson '+l.id+' already has segment '+number+'.');
  l.clips.push({id,...(r.segment_title&&{title:r.segment_title}),asset:r.asset_id,start,end,...(from!==undefined&&from!==start&&{sourceStart:from,...(to!==undefined&&{sourceEnd:to})}),...(r.thumbnail&&{thumb:r.thumbnail.replaceAll('\\','/')})});
 }
 const tidy=l=>{const {unit,...x}=l;x.clips.sort((a,b)=>+a.id.split('-').pop()-+b.id.split('-').pop());for(const k of ['topics','resources','clips'])if(!x[k].length)delete x[k];return x};
 const numbers=[...units.keys()].sort((a,b)=>a-b);
 numbers.forEach((n,i)=>{if(n!==i+1)throw Error('unit_number: unit '+(i+1)+' is missing. Units must be 1, 2, 3 and so on.')});
 const {id,subject,title}=course;
 return {notes,def:{schema:1,id,subject,version:'0.1.0',title:title||subject,source:[...educators.values()].map(x=>x.name).join(', ')||'Guided course',educators:[...educators.values()],sources:[...sources.values()],media,resources,units:numbers.map(n=>({...units.get(n),lessons:units.get(n).lessons.map(tidy)}))}};
}
function importCanonicalJson(payload,existingDef){
 const subject=String(payload.subject||'').toUpperCase();
 if(!/^[A-Z]{2,4}$/.test(subject))throw Error('subject: invalid subject code.');
 const ytId=String(payload.videoUrl||'').match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/)?.[1]||( /^[\w-]{11}$/.test(payload.videoUrl||'')?payload.videoUrl:null );
 if(!ytId)throw Error('videoUrl: invalid YouTube URL or video ID.');
 const def=JSON.parse(JSON.stringify(existingDef));
 const chIdx=Number(payload.chapter)-1;
 const unit=def.units?.[chIdx];
 if(!unit)throw Error('chapter: chapter '+payload.chapter+' not found in '+subject+'.');
 const lessonRef=String(payload.lesson||'');
 const lesson=unit.lessons.find(l=>l.id===lessonRef||l.title.startsWith(lessonRef));
 if(!lesson)throw Error('lesson: "'+lessonRef+'" not found in chapter '+payload.chapter+'.');
 def.sources=def.sources||[];
 def.media=def.media||{};
 const srcId=`${def.id}-yt-${ytId}`,assetId=`${def.id}-yt-${ytId}`;
 if(!def.sources.some(s=>s.id===srcId))def.sources.push({id:srcId,kind:'youtube',ref:ytId,title:lesson.title});
 if(!def.media[assetId])def.media[assetId]={title:lesson.title,source:srcId,provider:'youtube'};
 lesson.clips=(payload.segments||[]).map((seg,i)=>{
  const start=seconds(String(seg.start),'segment['+i+'].start');
  const end=seconds(String(seg.end),'segment['+i+'].end');
  if(start===undefined||end===undefined||start<0||end<=start)throw Error('segment['+i+']: invalid start/end.');
  return {id:`${lesson.id}-${i}`,...(seg.title&&{title:seg.title}),asset:assetId,start,end};
 });
 delete lesson.notice;
 return {def,notes:[`Updated ${lesson.id} (${lesson.title}) with ${lesson.clips.length} YouTube segments (${ytId}).`]};
}
const courseFile=(def,from)=>'/* DRAFT made from '+from+'. Students cannot see it. Format: docs/COURSE_SCHEMA.md\n   Check with: node tools/courses/validate.cjs */\ndefineCourse('+JSON.stringify(def,null,1).replace(/</g,'\\u003c')+');\n';
module.exports={importCsv,importCanonicalJson,parseCsv,seconds,courseFile,COLUMNS};
if(require.main===module){
 const args=process.argv.slice(2),input=args.find(a=>!a.startsWith('--')),dryRun=args.includes('--dry-run');
 try{
  if(!input)throw Error('Name the spreadsheet or JSON: node tools/courses/import.cjs my-course.csv [--dry-run] [--force]');
  const raw=fs.readFileSync(input,'utf8');
  let parsed;
  if(input.toLowerCase().endsWith('.json')){
   const j=JSON.parse(raw);
   if(j.segments&&j.chapter&&j.lesson){
    const {readCourse}=require('./validate.cjs');
    const existingPath=fs.existsSync(path.join(ROOT,'data/courses',j.subject+'.js'))?path.join(ROOT,'data/courses',j.subject+'.js'):path.join(ROOT,'drafts/courses',j.subject+'.js');
    parsed=importCanonicalJson(j,readCourse(fs.readFileSync(existingPath,'utf8'),existingPath));
   }else parsed={def:j,notes:[]};
  }else parsed=importCsv(raw);
  const {def,notes}=parsed;
  if(!/^[A-Z]{2,4}$/.test(def.subject))throw Error('subject: "'+def.subject+'" must be a subject code such as DB or SE.');
  const file=path.join(ROOT,'drafts/courses',def.subject+'.js');
  if(!dryRun&&fs.existsSync(file)&&!args.includes('--force'))throw Error('drafts/courses/'+def.subject+'.js already exists. Add --force to replace it.');
  const temp=file+'.new';
  fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(temp,courseFile(def,path.basename(input)));
  const found=validateFile(temp);
  for(const x of found)console.log((x.level==='error'?'ERROR   ':'warning ')+x.where+': '+x.message);
  if(found.some(x=>x.level==='error')){fs.rmSync(temp);throw Error('Nothing was written. Fix the input and run this again.')}
  if(dryRun){fs.rmSync(temp);}else{fs.renameSync(temp,file);}
  for(const x of notes)console.log('note    '+x);
  const all=def.units.flatMap(u=>u.lessons);
  console.log((dryRun?'Dry run valid for ':'Wrote ')+'drafts/courses/'+def.subject+'.js: '+def.units.length+' units, '+all.length+' lessons, '+all.reduce((s,l)=>s+(l.clips?.length||0),0)+' segments.'+(dryRun?'':'\nNext: set '+def.subject+' to status draft in data/courses/registry.js, with file drafts/courses/'+def.subject+'.js'));
 }catch(e){console.error(e.message);process.exitCode=1}
}
