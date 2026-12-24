/* Checks every course before it is published:  node tools/courses/validate.cjs [file.js ...]
   Each problem names the file, the record and the field. Exits with 1 when there is an error. */
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const ROOT=path.resolve(__dirname,'../..');
const STATES=['published','draft','archived','coming-soon'];
const ID=/^[a-z0-9]+(-[a-z0-9]+)*$/;
const isObj=x=>!!x&&typeof x==='object'&&!Array.isArray(x),isText=x=>typeof x==='string'&&!!x.trim();
const read=file=>fs.readFileSync(path.join(ROOT,file),'utf8');

// Runs a course file on its own and returns the object passed to defineCourse().
function readCourse(source,name='course.js'){
 let def;
 vm.runInNewContext(source,{defineCourse:x=>{if(def)throw Error('defineCourse() was called twice');def=x}},{filename:name,timeout:2000});
 if(!def)throw Error('defineCourse() was not called');
 return JSON.parse(JSON.stringify(def));
}
const readConst=(file,name)=>vm.runInNewContext(read(file)+'\n;'+name,{});

/* Returns [{level,where,message}]. exists(path) says whether a file is in the site folder. */
function validateCourse(def,{exists=()=>true,pyqIds}={}){
 const found=[],error=(where,message)=>found.push({level:'error',where,message}),warn=(where,message)=>found.push({level:'warning',where,message});
 const list=(x,where)=>{if(x===undefined)return [];if(!Array.isArray(x)){error(where,'must be a list');return []}return x.map((v,i)=>{if(!isObj(v)){error(where+'['+i+']','must be an object');return {}}return v})};
 const text=(x,key,where)=>{if(!isText(x?.[key]))error(where+'.'+key,'is missing')};
 const url=(x,where)=>{if(!/^https:\/\/\S+$/.test(x))error(where,'must be an https:// address')};
 const file=(x,where)=>{if(!isText(x)||x.startsWith('/')||x.includes('..')||x.includes('\\'))error(where,'must be a path inside the site, such as assets/study-materials/…');else if(!exists(x))error(where,'file not found: '+x)};
 const seen=new Map();
 // IDs become keys of saved progress, so each kind must be unique within the course.
 const id=(x,kind,where,pattern=ID)=>{
  if(!isText(x)||!pattern.test(x))return error(where+'.id',x===undefined?'is missing':'"'+x+'" may use only small letters, numbers and single hyphens');
  const key=kind+':'+x;
  if(seen.has(key))error(where+'.id','"'+x+'" is already used by '+seen.get(key));else seen.set(key,where);
 };
 const known=(kind,x)=>seen.has(kind+':'+x);

 if(!isObj(def)){error('course','must be an object');return found}
 if(def.schema!==1)error('schema','must be 1');
 for(const key of ['id','subject','version','title','source'])text(def,key,'course');
 if(isText(def.id)&&!ID.test(def.id))error('course.id','may use only small letters, numbers and single hyphens');
 if(def.version&&!/^\d+\.\d+\.\d+$/.test(def.version))error('course.version','must look like 1.0.0');

 list(def.educators,'educators').forEach((x,i)=>{id(x.id,'educator','educators['+i+']');text(x,'name','educators['+i+']')});
 list(def.sources,'sources').forEach((x,i)=>{
  const w='sources['+i+']';
  id(x.id,'source',w);text(x,'title',w);
  if(x.educator!==undefined&&!known('educator',x.educator))error(w+'.educator','"'+x.educator+'" is not in educators');
  if(x.kind==='youtube'&&!/^[\w-]{11}$/.test(x.ref||''))error(w+'.ref','must be the 11-character YouTube video ID');
  if(x.url!==undefined)url(x.url,w+'.url');
 });
 const media=isObj(def.media)?def.media:{};
 for(const [key,m] of Object.entries(media)){
  const w='media.'+key;
  if(!/^[a-z0-9][a-z0-9-]{0,63}$/.test(key))error(w,'the name may use only small letters, numbers and hyphens');
  if(!isObj(m)){error(w,'must be an object');continue}
  text(m,'title',w);
  if(m.source!==undefined&&!known('source',m.source))error(w+'.source','"'+m.source+'" is not in sources');
  if(m.duration!==undefined&&!(m.duration>0))error(w+'.duration','must be a number of seconds above 0');
  if(m.url!==undefined)url(m.url,w+'.url');
  if(m.local!==undefined&&!/^[\w-]+\.(mp4|webm)$/.test(m.local))error(w+'.local','must be a plain file name such as db.mp4');
  // Course files are public. A private file ID here would be readable by anyone.
  for(const bad of ['file','fileId','driveId','drive'])if(m[bad]!==undefined)error(w+'.'+bad,'must not be in a course file. Drive file IDs belong in MEDIA_REGISTRY_JSON on the server');
  if(/drive\.google|googleusercontent/.test(JSON.stringify(m)))error(w,'must not contain a Google Drive address');
 }
 if(def.video!==undefined&&!Object.hasOwn(media,def.video))error('course.video','"'+def.video+'" is not in media');

 const resources=isObj(def.resources)?def.resources:{};
 for(const [key,r] of Object.entries(resources)){
  const w='resources.'+key;
  if(!isObj(r)){error(w,'must be an object');continue}
  text(r,'title',w);text(r,'label',w);
  if(r.file!==undefined)file(r.file,w+'.file');else if(r.url!==undefined)url(r.url,w+'.url');else error(w,'needs a file or a url');
 }
 const links=(x,where)=>list(x,where).forEach((l,i)=>link(l,where+'['+i+']'));
 function link(l,w){
  const r=resources[l.to];
  if(l.to!==undefined){
   if(!Object.hasOwn(resources,l.to))error(w+'.to','"'+l.to+'" is not in resources');
   else if(l.page!==undefined&&!(Number.isInteger(l.page)&&l.page>0&&l.page<=(r?.pages||Infinity)))error(w+'.page','page '+l.page+' is outside "'+l.to+'"'+(r?.pages?' ('+r.pages+' pages)':''));
  }else{
   text(l,'label',w);
   if(l.file!==undefined)file(l.file,w+'.file');else if(l.url!==undefined)url(l.url,w+'.url');else error(w,'needs to, file or url');
  }
 }
 if(def.library)links(def.library.links,'library.links');
 if(def.revisionSheet)link(def.revisionSheet,'revisionSheet');

 const lessons=[];
 if(!Array.isArray(def.units)||!def.units.length)error('units','needs at least one unit');
 list(def.units,'units').forEach((u,ui)=>{
  const uw='unit '+(u.id||'#'+(ui+1));
  id(u.id,'unit',uw);text(u,'title',uw);links(u.resources,uw+'.resources');
  list(u.lessons,uw+'.lessons').forEach((l,li)=>{
   const w='lesson '+(l.id||uw+' #'+(li+1));
   id(l.id,'lesson',w);text(l,'title',w);links(l.resources,w+'.resources');
   if(/^(overview|chapters|bank|assessments|mocks|revision|resources|progress|test-.*)$/.test(l.id||''))error(w+'.id','is the name of a course page');
   if(l.minutes!==undefined&&!(l.minutes>0))error(w+'.minutes','must be above 0');
   lessons.push({l,w});
   const clips=list(l.clips,w+'.clips');
   clips.forEach((c,ci)=>{
    const cw='segment '+(c.id||w+' #'+(ci+1)),asset=c.asset??def.video,m=media[asset],{start,end}=c;
    id(c.id,'segment',cw);
    if(!asset)error(cw+'.asset','is missing, and the course has no default video');
    else if(!Object.hasOwn(media,asset))error(cw+'.asset','"'+asset+'" is not in media');
    if(!(Number.isFinite(start)&&start>=0))error(cw+'.start','must be a number of seconds, 0 or more');
    if(c.fullVideo===true&&(end===null||end===undefined)){/* natural end via player metadata */}
    else if(!(Number.isFinite(end)&&end>start))error(cw+'.end','must be later than start ('+start+')');
    else if(m?.duration&&end>m.duration)error(cw+'.end',end+' s is after the end of "'+asset+'" ('+m.duration+' s)');
    if(c.sourceStart!==undefined||c.sourceEnd!==undefined){
     if(!(Number.isFinite(c.sourceStart)&&c.sourceStart>=0))error(cw+'.sourceStart','must be a number of seconds, 0 or more');
     if(c.sourceEnd!==undefined&&!(c.sourceEnd>c.sourceStart))error(cw+'.sourceEnd','must be later than sourceStart');
     else if(c.sourceEnd!==undefined&&Math.abs((c.sourceEnd-c.sourceStart)-(end-start))>2)error(cw+'.sourceEnd','the original part and the playback part differ in length by more than 2 seconds');
    }
    if(c.thumb!==undefined)file(c.thumb,cw+'.thumb');
    clips.slice(0,ci).forEach(o=>{if((o.asset??def.video)===asset&&start<o.end&&end>o.start)warn(cw,'overlaps segment '+o.id)});
   });
   if(!clips.length&&!l.resources?.length&&!l.topics?.some(t=>t?.resources?.length)&&!l.notice)error(w,'has no video, no resource and no notice, so there is nothing to study');
   list(l.topics,w+'.topics').forEach((t,ti)=>{
    const tw='topic '+(t.id||w+' #'+(ti+1));
    id(t.id,'topic',tw);text(t,'title',tw);links(t.resources,tw+'.resources');
    if(t.coverage!==undefined&&!['core','partial','missing'].includes(t.coverage))error(tw+'.coverage','must be core, partial or missing');
    if(t.clips!==undefined&&!Array.isArray(t.clips))error(tw+'.clips','must be a list');
    else for(const x of t.clips||[])if(!clips.some(c=>c.id===x))error(tw+'.clips','"'+x+'" is not a segment of this lesson');
    if(t.quiz!==undefined){
     const o=t.quiz?.options;
     text(t.quiz,'q',tw+'.quiz');text(t.quiz,'why',tw+'.quiz');
     if(!Array.isArray(o)||o.length<2||!o.every(isText))error(tw+'.quiz.options','needs at least two answers');
     else if(!Number.isInteger(t.quiz.correct)||!(t.quiz.correct in o))error(tw+'.quiz.correct','must be the position of an answer, counting from 0');
    }
   });
   if(l.practice!==undefined)text(l.practice,'prompt',w+'.practice');
  });
  if(u.test!==undefined){
   const t=u.test,w='test '+(t?.id||uw);
   id(t?.id,'page',w);id(t?.key??t?.id,'test record',w+'.key');text(t,'title',w);
   if(isText(t?.id)&&!t.id.startsWith('test-'))error(w+'.id','must start with test-');
   const qs=list(t?.questions,w+'.questions'),total=qs.reduce((s,q)=>s+(q.marks||0),0);
   if(!qs.length)error(w+'.questions','needs at least one question');
   qs.forEach((q,i)=>{const qw=w+'.questions['+i+']';text(q,'q',qw);text(q,'a',qw);if(!(q.marks>0))error(qw+'.marks','must be above 0')});
   if(!(t?.pass>0&&t.pass<=total))error(w+'.pass','must be between 1 and the total marks ('+total+')');
  }
 });
 if(!lessons.length)error('units','need at least one lesson');
 const quizTopics=lessons.flatMap(x=>x.l.topics||[]).filter(t=>t?.quiz);

 list(def.questions,'questions').forEach((q,i)=>{
  const w='question '+(q.id||'#'+(i+1));
  id(q.id,'question',w);
  if(known('lesson',String(q.id).replace(/-practice$/,''))&&/-practice$/.test(q.id)||quizTopics.some(t=>q.id===def.id+'-recall-'+t.id))error(w+'.id','is reserved for the question made from a lesson');
  text(q,'q',w);text(q,'kind',w);
  if(!Number.isInteger(q.unit)||q.unit<1||q.unit>(def.units?.length||0))error(w+'.unit','must be a unit number from 1 to '+def.units?.length);
  if(q.source!==undefined)url(q.source,w+'.source');
  // A question may be called a past question only when its paper can be checked.
  if(q.kind==='related')for(const key of ['source','year','ref'])if(!q[key])error(w+'.'+key,'is needed for a past question');
 });
 list(def.mocks,'mocks').forEach((m,i)=>{
  const w='mock '+(m.id||'#'+(i+1)),ids=new Set();
  id(m.id,'page',w);text(m,'title',w);
  if(known('lesson',m.id))error(w+'.id','is also a lesson');
  if(!(m.minutes>0))error(w+'.minutes','must be above 0');
  const groups=list(m.groups,w+'.groups'),total=groups.reduce((s,g)=>s+(g.choose||0)*(g.marks||0),0);
  if(!groups.length)error(w+'.groups','needs at least one group');
  groups.forEach((g,gi)=>{
   const gw=w+'.groups['+gi+']',qs=list(g.questions,gw+'.questions');
   text(g,'title',gw);if(!(g.marks>0))error(gw+'.marks','must be above 0');
   if(!Number.isInteger(g.choose)||g.choose<1||g.choose>qs.length)error(gw+'.choose','must be between 1 and the number of questions ('+qs.length+')');
   qs.forEach((q,qi)=>{const qw=gw+'.questions['+qi+']';text(q,'id',qw);text(q,'q',qw);if(!g.ungraded&&!q.questionOnly)text(q,'a',qw);if(ids.has(q.id))error(qw+'.id','"'+q.id+'" is used twice in this mock');ids.add(q.id)});
  });
  if(!(m.pass>0&&m.pass<=total))error(w+'.pass','must be between 1 and the total marks ('+total+')');
 });
 (Array.isArray(def.sessions)?def.sessions:[]).forEach((x,i)=>{if(x!==null&&!known('lesson',x))error('sessions['+i+']','"'+x+'" is not a lesson')});
 list(def.syllabus?.items,'syllabus.items').forEach((x,i)=>{
  text(x,'title','syllabus.items['+i+']');
  for(const l of x.lessons||[])if(!known('lesson',l))error('syllabus.items['+i+'].lessons','"'+l+'" is not a lesson');
 });
 const taught=new Map();
 lessons.forEach(({l,w},i)=>{const n=l.pyq??i+1;if(taught.has(n))error(w+'.pyq',n+' is already used by '+taught.get(n));taught.set(n,w)});
 for(const [q,clip] of Object.entries(def.pyqClips||{})){
  if(!known('segment',clip))error('pyqClips.'+q,'"'+clip+'" is not a segment');
  if(pyqIds&&!pyqIds.has(q))error('pyqClips.'+q,'is not a question in data/pyq.js');
 }
 return found;
}

// The registry, index.html and the deployment settings must agree with each other.
function validateSite(){
 const found=[],error=(file,where,message)=>found.push({level:'error',file,where,message}),registry='data/courses/registry.js';
 const entries=readConst(registry,'COURSE_REGISTRY'),pages=read('index.html').replace(/<!--[\s\S]*?-->/g,'');
 const pyq=readConst('data/pyq.js','PYQ_DATA'),theory=['DB','CN','SE','ML','BS','ERP','CO'];
 for(const c of theory)if(entries.filter(x=>x.subject===c).length!==1)error(registry,c,'needs exactly one line');
 for(const x of entries){
  if(!theory.includes(x.subject))error(registry,x.subject,'is not a theory subject');
  if(!STATES.includes(x.status))error(registry,x.subject+'.status','must be one of '+STATES.join(', '));
  const loaded=x.file&&pages.includes('src="'+x.file+'"');
  if(x.status==='coming-soon'){if(x.file)error(registry,x.subject+'.file','remove it or change the status');continue}
  if(!x.file||!fs.existsSync(path.join(ROOT,x.file))){error(registry,x.subject+'.file','file not found: '+x.file);continue}
  if(x.status==='published'){
   if(!x.file.startsWith('data/courses/'))error(registry,x.subject+'.file','a published course must be in data/courses/');
   if(!loaded)error('index.html',x.subject,'add <script src="'+x.file+'"></script> after js/courses/registry.js');
  }else if(loaded)error('index.html',x.subject,'remove the script line: the course is not published');
  if(x.status==='draft'&&!x.file.startsWith('drafts/'))error(registry,x.subject+'.file','a draft must be in drafts/, because data/ is public');
  found.push(...validateFile(x.file,{subject:x.subject,pyqIds:new Set((pyq[x.subject]?.questions||[]).map(q=>q.id))}));
 }
 if(!read('.vercelignore').split(/\r?\n/).includes('drafts'))error('.vercelignore','drafts','must be listed, or drafts become public');
 return found;
}
function validateFile(file,{subject,pyqIds}={}){
 try{
  const def=readCourse(fs.readFileSync(path.resolve(ROOT,file),'utf8'),file);
  const found=validateCourse(def,{pyqIds,exists:x=>fs.existsSync(path.join(ROOT,x))});
  if(subject&&def.subject!==subject)found.push({level:'error',where:'course.subject',message:'is "'+def.subject+'" but the registry says "'+subject+'"'});
  return found.map(x=>({file,...x}));
 }catch(e){return [{file,level:'error',where:'file',message:'cannot be read: '+e.message}]}
}
module.exports={readCourse,readConst,validateCourse,validateFile,validateSite};
if(require.main===module){
 const files=process.argv.slice(2).map(f=>path.resolve(f)),found=files.length?files.flatMap(f=>validateFile(f)):validateSite();
 for(const x of found)console.log((x.level==='error'?'ERROR   ':'warning ')+x.file+' · '+x.where+': '+x.message);
 const errors=found.filter(x=>x.level==='error').length;
 console.log(errors?errors+' error'+(errors===1?'':'s')+' to fix.':'Courses are valid.'+(found.length?' '+found.length+' warning(s).':''));
 process.exitCode=errors?1:0;
}
