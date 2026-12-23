/* Where a segment's video comes from. The browser only ever knows a logical asset ID such as
   "cn-lecture". The Drive file behind it is known to the server alone (see docs/MEDIA_SETUP.md). */
const clipAsset=(k,clip)=>clip.asset||k.video;
const clipSourceMeta=(k,m)=>(k.sources||[]).find(s=>s.id===m?.source)||null;
function youtubeEmbedUrl(ref,start=0,end=0){
 if(!/^[\w-]{11}$/.test(ref||''))return '';
 const params=new URLSearchParams({rel:'0',modestbranding:'1',autoplay:'1'});
 if(Number.isFinite(start)&&start>0)params.set('start',String(Math.floor(start)));
 if(Number.isFinite(end)&&end>start)params.set('end',String(Math.ceil(end)));
 return 'https://www.youtube-nocookie.com/embed/'+ref+'?'+params.toString();
}
function mediaEmbedFallback(k,clip){
 const id=clipAsset(k,clip),m=k.media[id],src=clipSourceMeta(k,m);
 if(!m||m.embed===false||src?.embed===false||src?.kind!=='youtube')return null;
 const embedUrl=youtubeEmbedUrl(src.ref,clip.sourceStart??clip.start,clip.sourceEnd??clip.end);
 return embedUrl?{id,provider:'youtube',url:embedUrl,mode:'embedded lecture',start:clip.start,end:clip.end}:null;
}
function mediaSource(k,clip){
 const id=clipAsset(k,clip),m=k.media[id];
 if(!m)return null;
 // 1. Owner-local copy during local development.
 if(m.local&&account.isOwner&&onLocalhost())return {id,provider:'local',url:'assets/videos/'+m.local,mode:'local file'};
 // 2. Authorized hosted MP4 asset.
 if(m.url)return {id,provider:'direct',url:m.url,mode:'direct address'};
 // 3. Explicit permitted YouTube embed provider.
 if(m.provider==='youtube'||m.embed===true){
  return mediaEmbedFallback(k,clip)||{id,provider:'unavailable',mode:'unavailable',unavailableReason:'Embedded playback is not available for this lecture.'};
 }
 // 4. Authenticated Google Drive streaming via /api/video.
 const url='/api/video?asset='+encodeURIComponent(id);
 if(uncut.has(id))return {id,provider:'drive',url,mode:'private stream, whole file',session:true};
 const [from,to]=clipPart(k,clip);
 return {id,provider:'drive',url:url+'&part='+from+'-'+to,mode:'private stream',session:true,part:true};
}
/* A browser downloads the index of the whole file before the first picture: tens of megabytes for a
   ten-hour lecture. So the server sends only the minutes around a segment, with the lecture's own times.
   Segments that follow on in a lesson share one part, and moving between them needs no new request. */
const uncut=new Set(); // Files the server or this browser could not play in parts.
function clipPart(k,clip){
 const id=clipAsset(k,clip),near=(k.lessons.find(l=>l.clips.includes(clip))?.clips||[]).filter(c=>clipAsset(k,c)===id);
 let {start,end}=clip,size;
 do{
  size=end-start;
  for(const c of near)if(c.start<=end+30&&c.end>=start-30){start=Math.min(start,c.start);end=Math.max(end,c.end)}
 }while(end-start>size);
 return [Math.floor(start),Math.ceil(end)];
}

// The access cookie lasts five minutes. Reuse a fresh confirmation instead of asking twice.
let mediaAccess=null;
function openMedia(force=false){
 if(!force&&mediaAccess&&Date.now()-mediaAccess.at<60000)return mediaAccess.promise;
 const access={at:Date.now(),promise:account.videoSession()};
 mediaAccess=access;
 const forget=()=>{if(mediaAccess===access)mediaAccess=null};
 access.promise.then(r=>{if(!r.ok)forget()},forget);
 return access.promise;
}
const saveData=()=>!!navigator.connection?.saveData;
function warmMedia(k,clip){
 const source=clip&&mediaSource(k,clip);
 if(source?.session&&!saveData())openMedia().then(r=>{if(r.ok)warmNext(source)}).catch(()=>{});
}
/* Shortly before a segment ends, have the server prepare the next video if it is a different one. This
   asks for its size only. Responses are never cached, so downloading ahead would waste the student's data. */
const warmedAssets=new Set();
function warmNext(source){
 if(!source?.session||saveData()||warmedAssets.has(source.url))return;
 warmedAssets.add(source.url);
 fetch(source.url,{method:'HEAD'}).catch(()=>{});
}
function resetMedia(){mediaAccess=null;warmedAssets.clear();uncut.clear();mediaLog.length=0}

/* Timings of recent playback, kept in this tab only. The owner sees them in the Creator console. */
const mediaLog=[];
function traceMedia(source,clip){
 const t0=performance.now(),row={asset:source.id,clip,mode:source.mode,at:Date.now(),stalls:0,stalled:0,progressEvents:0,retries:0};
 let stall=0;
 mediaLog.unshift(row);mediaLog.length=Math.min(mediaLog.length,20);
 return {
  mark(name){row[name]??=Math.round(performance.now()-t0)},
  progress(){row.progressEvents++},
  retry(){row.retries++},
  stall(){if(row.playing!==undefined&&!stall){stall=performance.now();row.stalls++}},
  resume(){if(stall){row.stalled+=Math.round(performance.now()-stall);stall=0}},
  fail(reason){row.error=reason}
 };
}

/* Owner check: asks the server for the size of every video and explains any failure. */
const MEDIA_PROBLEMS={401:'Sign in again.',403:'The service account cannot open this Drive file. Share the file with it.',404:'Not in MEDIA_REGISTRY_JSON, or the Drive file is missing.',429:'Google Drive is limiting requests. Try later.',502:'The video service could not reach Drive or Supabase.',503:'Video settings are missing on the server.'};
async function checkMedia(k,id){
 const m=k.media[id],row={course:k.subject,id,title:m.title||id};
 if(m.url)return {...row,ok:true,note:'Direct address. Not checked here.'};
 if(m.provider==='youtube'||m.embed===true){
  const src=clipSourceMeta(k,m);
  const valid=src?.kind==='youtube'&&/^[\w-]{11}$/.test(src.ref||'')&&src.embed!==false&&m.embed!==false;
  return {...row,ok:valid,note:valid?'Embedded YouTube lecture ('+src.ref+').':'Embedded playback disabled or invalid YouTube reference.'};
 }
 const t0=performance.now();
 try{
  const access=await openMedia();
  if(!access.ok)return {...row,note:MEDIA_PROBLEMS[access.status]||'Access check failed ('+access.status+').'};
  const t1=performance.now(),r=await fetch('/api/video?asset='+encodeURIComponent(id),{method:'HEAD'});
  if(!r.ok)return {...row,note:MEDIA_PROBLEMS[r.status]||'Failed ('+r.status+').'};
  // The first lesson, cut out of the file, shows whether lessons can start quickly.
  const clip=k.lessons.flatMap(l=>l.clips).find(c=>clipAsset(k,c)===id),t2=performance.now();
  const part=clip&&await fetch('/api/video?asset='+encodeURIComponent(id)+'&part='+clipPart(k,clip).join('-'),{method:'HEAD'});
  const quick=!part?'':part.ok?` · quick start ready in ${Math.round(performance.now()-t2)} ms`:' · No quick start: this file plays whole, so long lectures start slowly.';
  const size=Number(r.headers.get('content-length')),ownerOnly=r.headers.get('x-media-status')!=='published';
  return {...row,ok:!ownerOnly,note:`${(size/1048576).toFixed(0)} MB · access ${Math.round(t1-t0)} ms · video ${Math.round(t2-t1)} ms${quick}${ownerOnly?' · Owner only: students cannot play this until its status is "published".':''}`,timing:r.headers.get('server-timing')||''};
 }catch{return {...row,note:onLocalhost()?'No video service on this computer. Open the deployed site to check.':'Connection failed.'}}
}
function mediaPanel(){
 const rows=[...loadedCourses.values()].flatMap(k=>Object.keys(k.media).map(id=>({k,id})));
 return `<section class="glass student-section"><h3>Video check</h3><p class="mu">Confirms that every course video can be opened, and how fast.</p>
  <div id="media-rows">${rows.map(({k,id})=>`<div class="ready-row">${tag(k.subject)}<div><strong>${esc(k.media[id].title||id)}</strong><small class="mu" data-media="${esc(k.subject+'/'+id)}">Not checked</small></div></div>`).join('')||'<p class="mu">No course videos yet.</p>'}</div>
  ${rows.length?'<button class="cta" id="media-check">Check videos</button>':''}
  ${mediaLog.length?`<details><summary>Recent playback in this tab</summary>${mediaLog.map(x=>`<p class="mu">${esc(x.clip)} · ${esc(x.mode)} · ${x.error?esc(x.error):x.playing===undefined?'did not start':'first picture '+x.playing+' ms'}${x.stalls?' · '+plural(x.stalls,'stall')+', '+x.stalled+' ms':''}${x.retries?' · '+plural(x.retries,'retry','retries'):''}</p>`).join('')}</details>`:''}</section>`;
}
function mountMediaPanel(){
 const button=$('#media-check');
 if(!button)return;
 button.onclick=async()=>{
  button.disabled=true;
  for(const el of document.querySelectorAll('[data-media]')){
   const [c,id]=el.dataset.media.split('/');
   el.textContent='Checking…';
   const r=await checkMedia(loadedCourses.get(c),id);
   if(!el.isConnected)return;
   el.textContent=(r.ok?'✓ ':'✕ ')+r.note;el.title=r.timing||'';
  }
  button.disabled=false;
 };
}
