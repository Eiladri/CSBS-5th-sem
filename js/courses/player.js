/* The one video player. It plays a segment of any course from any source in media.js, keeps the
   same video element through every automatic move, and saves the place by segment ID. */
// Resolve the current player on each keypress so route changes cannot leave stale handlers.
document.addEventListener('keydown',event=>{
 if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.isComposing)return;
 const target=event.target;
 if(target.isContentEditable||target.closest('input,textarea,select,[role=textbox],dialog')||document.querySelector('dialog[open]'))return;
 const player=document.querySelector('#course-player');
 if(!player?.getClientRects().length)return;
 const key=event.key.toLowerCase();
 if(target.closest('button,a,summary')&&!player.contains(target))return;
 if(key===' '&&target.closest('button')&&target.matches(':focus-visible'))return;
 const action=({' ':'.course-toggle',f:'.course-full',arrowleft:'.course-back',arrowright:'.course-forward'})[key];
 if(!action)return;
 const start=player.querySelector('.course-cover [data-course-clip]');
 if(start&&key!==' '&&key!=='f')return;
 if(!start&&!player.querySelector(action))return;
 event.preventDefault();
 if(event.repeat&&(key===' '||key==='f'))return;
 if(start){
  start.click();
  if(key===' ')return;
 }
 player.querySelector(action)?.click();
});

let activeClip=null;
function setupVideoOverlay(box,video){
 const panel=box.querySelector('.course-panel');
 let timer,dragging=false,firstTap=false;
 function reveal(){
  clearTimeout(timer);
  box.classList.remove('controls-idle');
  if(video.paused||video.ended)return;
  timer=setTimeout(()=>{
   const menuOpen=CSS.supports('selector(select:open)')&&panel.querySelector('select:open');
   if(!video.paused&&!dragging&&!panel.querySelector(':focus-visible')&&!menuOpen){
    box.classList.add('controls-idle');
   }
  },2000);
 }
 for(const event of ['playing','pause','ended','seeking','seeked','ratechange','volumechange','error']){
  video.addEventListener(event,reveal);
 }
 for(const event of ['pointermove','focusin','focusout','keydown','fullscreenchange']){
  box.addEventListener(event,reveal);
 }
 box.addEventListener('pointerdown',event=>{
  firstTap=event.pointerType==='touch'&&box.classList.contains('controls-idle');
  dragging=event.target.matches('input[type=range]');
  reveal();
 });
 for(const event of ['pointerup','pointercancel','lostpointercapture']){
  box.addEventListener(event,()=>{dragging=false;reveal()});
 }
 video.addEventListener('click',event=>{
  if(firstTap){event.stopImmediatePropagation();firstTap=false}
 },true);
 // Return focus after mouse/touch adjustments so arrow shortcuts work again.
 panel.addEventListener('pointerup',event=>{
  if(event.target.matches('input[type=range]'))box.focus({preventScroll:true});
 });
 panel.addEventListener('change',event=>{
  if(event.target.matches('select'))box.focus({preventScroll:true});
 });
 return ()=>clearTimeout(timer);
}
function closeCourseClip(){
 if(!activeClip)return;
 activeClip.save();
 activeClip.video?.pause?.();
 activeClip.dispose();
 activeClip=null;
}
window.addEventListener('pagehide',()=>activeClip?.save());
document.addEventListener('visibilitychange',()=>{if(document.hidden)activeClip?.save()});
function playCourseClip(k,lesson,index,restart=false){
 let {clips}=lesson,clip=clips[index],{start,end}=clip,source=mediaSource(k,clip);
 closeCourseClip();
 let wanted=restart?start:clipPosition(k,clip); // Where to begin once the file is ready.
 const player=$('#course-player');
 if(source?.provider==='unavailable'){
  player.innerHTML='<div class="course-cover"><h3>'+esc(source.unavailableReason||'Lecture video is not available yet.')+'</h3></div>';
  return;
 }
 if(source?.provider==='youtube'){
  return mountEmbedPlayer(k,lesson,index,source,player);
 }
 player.innerHTML=`<div class="course-local" tabindex="-1" role="group" aria-label="Lesson video" aria-keyshortcuts="Space F ArrowLeft ArrowRight">
  <video playsinline preload="metadata" aria-label="${esc(S[k.subject][0])} lecture"></video>
  <div class="course-panel">
   <div class="clip-navigation">
    ${['Segment','Lesson','Chapter'].map(level=>`<div>
     <button data-level="${level}" data-step="-1" aria-label="Previous ${level.toLowerCase()}">‹</button>
     <span></span>
     <button data-level="${level}" data-step="1" aria-label="Next ${level.toLowerCase()}">›</button>
    </div>`).join('')}
   </div>
   <input type="range" class="course-position" aria-label="Segment position" min="0" max="${end-start}" step="0.1" value="0">
   <div class="course-toolbar">
    <button class="cta course-toggle">Play</button>
    <button class="course-back" aria-label="Back ten seconds">−10s</button>
    <button class="course-forward" aria-label="Forward ten seconds">+10s</button>
    <span class="course-time"></span>
    <button class="course-sound">Mute</button>
    <input type="range" aria-label="Volume" class="course-volume" min="0" max="1" step=".05" value="1">
    <select aria-label="Playback speed">${[0.25,0.5,0.75,1,1.25,1.5,1.75,2].map(rate=>`<option value="${rate}" ${rate===1?'selected':''}>${rate}×</option>`).join('')}</select>
    <button class="course-full" aria-label="Toggle fullscreen" title="Fullscreen">⛶</button>
   </div>
   <div role="status"></div>
  </div>
 </div>`;
 const box=player.firstElementChild,find=selector=>box.querySelector(selector);
 const video=find('video'),position=find('.course-position'),volume=find('.course-volume');
 video.poster=clip.thumb||'';
 box.focus({preventScroll:true});
 box.addEventListener('click',event=>{
  if(event.target.closest('button')&&event.detail)box.focus({preventScroll:true});
 });
 const status=find('[role=status]'),toggle=find('.course-toggle'),time=find('.course-time');
 let limit=end,finished=false,loaded=false,warmed=false,lastWrite=0;
 let boundaryTimer,playedToEnd=false,trace;
 function remember(){
  if(!loaded||activeClip?.video!==video||video.error)return;
  const at=finished?start:Math.max(start,Math.min(limit,video.currentTime));
  const {playback}=courseState(k.subject),record={start,end,at,updated:Date.now()};
  // Time in the original lecture, so the place survives a later change of file.
  if(clip.sourceStart!==undefined)record.src=clip.sourceStart+at-start;
  if(playedToEnd||playback[clip.id]?.watched)record.watched=true;
  courseSave(k.subject,{playback:{...playback,[clip.id]:record}});
  restart=false; // A retry after an error continues from here.
  lastWrite=performance.now();
  const row=document.querySelectorAll('.course-clip')[index];
  if(row)row.querySelector('progress').value=at-start;
 }
 const disposeOverlay=setupVideoOverlay(box,video);
 const STALL_INACTIVITY_MS=30000,MAX_BUFFER_WAIT_MS=150000;
 let renewal,slowTimer,retry,autoRetryTimer,renewing=false,autoRetried=false;
 let lastProgressAt=performance.now(),lastBuffered=0,lastMediaTime=-1,waitStartedAt=0;
 function bufferedTotal(){
  let total=0;
  try{for(let i=0;i<video.buffered.length;i++)total+=video.buffered.end(i)-video.buffered.start(i)}catch{}
  return total;
 }
 function noteProgress(){
  lastProgressAt=performance.now();
  if(waitStartedAt&&video.readyState<3&&!video.paused){
   status.textContent=loaded?'Downloading lecture data…':'Loading lecture data…';
  }
 }
 function clearWatchdog(){
  clearInterval(slowTimer);slowTimer=null;waitStartedAt=0;
 }
 function armWatchdog(){
  if(activeClip?.video!==video||video.paused)return;
  if(!waitStartedAt)waitStartedAt=performance.now();
  if(slowTimer)return;
  slowTimer=setInterval(()=>{
   if(activeClip?.video!==video||video.paused){clearWatchdog();return}
   if(video.readyState>=3&&!video.seeking){clearWatchdog();return}
   const now=performance.now(),idleFor=now-lastProgressAt,waitedFor=now-waitStartedAt;
   // Active byte transfer keeps idleFor low, so healthy large-file downloads are not falsely killed.
   if(idleFor<6000)status.textContent=loaded?'Downloading lecture data…':'Loading lecture data…';
   else status.textContent='Buffering lecture…';
   if(idleFor>=STALL_INACTIVITY_MS){
    clearWatchdog();
    unavailable('The lecture stalled. Check your connection and retry.');
   }else if(waitedFor>=MAX_BUFFER_WAIT_MS){
    clearWatchdog();
    unavailable('Loading is taking too long on this connection. Retry or try again later.');
   }
  },3000);
 }
 function buffering(){
  if(activeClip?.video!==video||video.paused)return;
  trace?.stall();
  const active=performance.now()-lastProgressAt<6000;
  status.textContent=active?'Downloading lecture data…':'Buffering lecture…';
  toggle.textContent='Loading…';
  armWatchdog();
 }
 function onProgress(){
  if(activeClip?.video!==video)return;
  const current=bufferedTotal();
  // Before metadata arrives buffered ranges are empty, so TCP progress events still prove data is flowing.
  if(video.readyState<1||current>lastBuffered+0.01){
   lastBuffered=current;
   trace?.progress();
   noteProgress();
  }
 }
 video.addEventListener('seeking',()=>{lastBuffered=bufferedTotal()});
 for(const event of ['loadedmetadata','loadeddata','canplay','canplaythrough','seeked'])video.addEventListener(event,noteProgress);
 video.addEventListener('progress',onProgress);
 video.addEventListener('stalled',buffering);
 video.addEventListener('waiting',buffering);
 video.addEventListener('playing',()=>{autoRetried=false;trace?.resume();trace?.mark('playing');noteProgress();clearWatchdog();status.textContent='';update()});
 video.addEventListener('pause',()=>{clearWatchdog();status.textContent=''});
 activeClip={video,save:remember,subject:k.subject,get index(){return index},get clip(){return clip.id},dispose(){clearInterval(renewal);clearTimeout(retry);clearTimeout(autoRetryTimer);clearTimeout(boundaryTimer);clearWatchdog();disposeOverlay();video.onerror=video.onpause=video.onloadedmetadata=null;video.removeAttribute("src");video.load()}};
 function scheduleBoundary(){
  clearTimeout(boundaryTimer);
  if(!loaded||finished||video.paused||video.seeking||activeClip?.video!==video)return;
  const remaining=(limit-video.currentTime)/video.playbackRate;
  boundaryTimer=setTimeout(()=>{
   if(video.paused||video.seeking||activeClip?.video!==video)return;
   if(video.currentTime>=limit-0.015)finish(true);
   else scheduleBoundary();
  },Math.max(30,remaining*1000));
 }
 for(const event of ['playing','seeked','ratechange'])video.addEventListener(event,scheduleBoundary);
 function update(){
  const elapsed=Math.max(0,Math.min(limit-start,video.currentTime-start));
  position.value=elapsed;
  time.textContent=clockTime(Math.floor(elapsed))+' / '+clockTime(Math.floor(limit-start));
  toggle.textContent=finished?'Replay':video.paused?'Play':video.readyState<3?'Loading…':'Pause';
 }
 function finish(advance=false,natural=advance){
  if(finished||activeClip?.video!==video)return;
  clearTimeout(boundaryTimer);
  finished=true;
  playedToEnd=natural;
  remember();
  playedToEnd=false;
  if(advance&&switchClip('Segment',1))return;
  video.pause();
  if(video.currentTime>limit)video.currentTime=limit;
  update();
  if(advance)showCheckpoint('Video sequence finished','End of course videos','Practice and recall are available in each lesson.',box);
 }
 function destination(level,direction){
  const lessons=k.lessons;
  let lessonNumber=lessons.indexOf(lesson);
  const reading=[];
  if(level==='Segment'&&clips[index+direction]){
   return {lessonNumber,nextIndex:index+direction,reading};
  }
  if(level==='Chapter'){
   const units=[...new Set(lessons.filter(l=>l.clips.length).map(l=>l.unit))];
   const target=units[units.indexOf(lesson.unit)+direction];
   lessonNumber=lessons.findIndex(l=>l.unit===target&&l.clips.length);
  }else{
   lessonNumber+=direction;
   while(lessons[lessonNumber]&&!lessons[lessonNumber].clips.length){
    reading.push(lessonNumber+1);
    lessonNumber+=direction;
   }
  }
  if(!lessons[lessonNumber])return null;
  const nextIndex=level==='Segment'&&direction<0?lessons[lessonNumber].clips.length-1:0;
  return {lessonNumber,nextIndex,reading};
 }
 const jumps=box.querySelectorAll('[data-level]');
 function refreshNavigation(){
  const current={Segment:index+1,Lesson:k.lessons.indexOf(lesson)+1,Chapter:lesson.unit};
  for(const button of jumps){
   const level=button.dataset.level;
   const target=destination(level,Number(button.dataset.step));
   button.disabled=!loaded||!target;
   button.title=button.getAttribute('aria-label')+(target?' · '+k.lessons[target.lessonNumber].title:'');
   button.parentElement.querySelector('span').textContent=level+' '+current[level];
  }
 }
 for(const button of jumps)button.onclick=()=>switchClip(button.dataset.level,Number(button.dataset.step));
 refreshNavigation();
 function switchClip(level,direction){
  const target=destination(level,direction);
  if(!target||!loaded)return false;
  const {lessonNumber,nextIndex,reading}=target,previous=lesson;
  clearTimeout(boundaryTimer);
  if(!finished)remember();
  lesson=k.lessons[lessonNumber];
  index=nextIndex;
  ({clips}=lesson);
  clip=clips[index];
  ({start,end}=clip);
  const next=mediaSource(k,clip),sameFile=next?.url===source?.url;
  if(previous!==lesson)showPlayingLesson(k,lesson);
  if(sameFile&&video.duration<=start){unavailable('This video ends before the segment starts');return true}
  finished=false;
  video.poster=clip.thumb||'';
  wanted=clipPosition(k,clip);
  if(sameFile){
   clearWatchdog();
   noteProgress();
   prepare();
   remember();
  }else{
   // Silence and release the old file first, so two lessons are never heard together.
   loaded=false;
   video.pause();
   video.removeAttribute('src');
   video.load();
   source=next;
   limit=end;
   position.max=limit-start;
  }
  highlightSegment(k,lesson,index);
  refreshNavigation();
  update();
  if(sameFile)play();else open();
  const heading=previous.unit!==lesson.unit?'Chapter '+lesson.unit+' · '+k.units[lesson.unit-1].title:'Lesson '+(lessonNumber+1)+' · Segment '+(index+1)+' of '+clips.length;
  showCheckpoint(heading,lesson.title,reading.length?'Reading only: Lesson '+reading.join(', '):'',box);
  return true;
 }
  // Fit the segment to the real length of the file and move to the wanted time.
 function prepare(){
  limit=Math.min(video.duration,end);
  position.max=limit-start;
  const target=wanted<limit?wanted:start;
  if(Math.abs(video.currentTime-target)>2&&!video.paused)status.textContent='Seeking to segment…';
  video.currentTime=target;
 }
 function seek(seconds){
  if(!video.readyState)return;
  finished=false;
  video.currentTime=Math.max(start,Math.min(limit,seconds));
  if(seconds>=limit)finish(!video.paused,false);
  else update();
 }
 function play(){
  if(finished||video.currentTime<start||video.currentTime>=limit)seek(start);
  status.textContent='';
  video.play().catch(err=>{
   if(!video.error&&err.name!=='AbortError')status.textContent='Press Play to start the segment.';
  });
 }
 function unavailable(message){
  if(activeClip?.video!==video)return;
  trace?.fail(message);
  uncut.delete(source?.id); // Retry starts with the quick way again.
  closeCourseClip();
  box.innerHTML='<div class="course-cover"><h3>'+esc(message)+'</h3><button class="cta">Retry</button></div>';
  find('button').onclick=()=>playCourseClip(k,lesson,index,restart);
 }
 video.onerror=()=>{
  if(activeClip?.video!==video)return;
  // Retry once automatically on transient network drop (e.g. mid-chunk reset) while keeping the viewer's place.
  if(video.error?.code===2&&!autoRetried&&navigator.onLine!==false&&source.session){
   autoRetried=true;
   if(loaded)wanted=Math.max(start,Math.min(limit,video.currentTime));
   trace?.retry();
   status.textContent='Connection interrupted. Reconnecting…';
   clearWatchdog();
   clearTimeout(autoRetryTimer);
   autoRetryTimer=setTimeout(async()=>{
    if(activeClip?.video!==video)return;
    try{
     const session=await openMedia(true);
     if(activeClip?.video!==video)return;
     if(!session.ok)return unavailable('Unable to confirm access. Sign in again.');
     lastBuffered=0;noteProgress();
     video.src=source.url;
     play();
    }catch{
     if(activeClip?.video===video)unavailable('Connection failed. Check your network and retry.');
    }
   },800);
   return;
  }
  // Some files cannot be cut. Those still play whole, only with a slower start.
  if(source.part&&video.error?.code>2){
   trace?.fail('Playing the whole file instead');
   wanted=loaded?video.currentTime:wanted;
   uncut.add(source.id);
   loaded=false;
   source=mediaSource(k,clip);
   return open();
  }
  const embed=source.provider==='drive'&&mediaEmbedFallback(k,clip);
  if(embed){
   closeCourseClip();
   return mountEmbedPlayer(k,lesson,index,embed,player);
  }
  unavailable(source.mode==='local file'?'The file '+source.url+' is missing or cannot be played.':'Playback failed (media error '+(video.error?.code||'unknown')+'). Retry to reconnect.');
 };
 video.onloadedmetadata=()=>{
  if(video.duration<=start)return unavailable('This video ends before the segment starts');
  trace?.mark('metadata');
  prepare();
  loaded=true;
  refreshNavigation();
  remember();
  update();
 };
 video.ontimeupdate=()=>{
  if(Math.abs(video.currentTime-lastMediaTime)>0.05){
   lastMediaTime=video.currentTime;
   noteProgress();
  }
  if(!finished&&!video.seeking&&!video.paused&&video.currentTime>=limit)finish(true);
  else update();
  if(!warmed&&!video.paused&&limit-video.currentTime<20){warmed=true;warmUpcoming()}
  if(!video.paused&&performance.now()-lastWrite>=1000)remember();
 };
 video.onseeked=remember;
 video.onended=()=>finish(true);
 video.onplay=update;
 video.onpause=()=>{clearTimeout(boundaryTimer);remember();update()};
 video.onclick=toggle.onclick=()=>{if(video.paused)play();else video.pause()};
 find('.course-back').onclick=()=>seek(video.currentTime-10);
 find('.course-forward').onclick=()=>seek(video.currentTime+10);
 position.oninput=()=>seek(start+Number(position.value));
 find('select').onchange=e=>video.playbackRate=video.defaultPlaybackRate=Number(e.target.value); // The default survives a change of file.
 volume.oninput=()=>{video.volume=Number(volume.value);video.muted=false};
 find('.course-sound').onclick=()=>{
  if(!video.volume){video.volume=1;video.muted=false}
  else video.muted=!video.muted;
 };
 video.onvolumechange=()=>{
  volume.value=video.muted?0:video.volume;
  find('.course-sound').textContent=video.muted||!video.volume?'Unmute':'Mute';
 };
 find('.course-full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await box.requestFullscreen()}
  catch{status.textContent='Fullscreen is unavailable in this browser.'}
 };
 update();
 function warmUpcoming(){
  const target=destination('Segment',1),next=target&&k.lessons[target.lessonNumber].clips[target.nextIndex];
  if(!next)return;
  if(next.thumb)new Image().src=next.thumb;
  const upcoming=mediaSource(k,next);
  if(upcoming?.url!==source.url)warmNext(upcoming);
 }
 // Opens the current source. Setting src cancels whatever the element was downloading before.
 let request=0;
 async function open(){
  const mine=++request,current=()=>activeClip?.video===video&&mine===request;
  clearInterval(renewal);
  clearTimeout(autoRetryTimer);
  clearWatchdog();
  lastBuffered=0;lastMediaTime=-1;autoRetried=false;noteProgress();
  warmed=false;
  if(!source)return unavailable('This segment has no video yet.');
  trace=traceMedia(source,clip.id);
  // Our own boundaries end a segment: end times in the address would pause the shared element.
  if(!source.session){
   video.src=source.url+(source.mode==='local file'?'#t='+wanted:'');
   play();
   return;
  }
  status.textContent='Connecting to lecture…';
  try{
   const session=await openMedia();
   if(!current())return;
   if(!session.ok)return unavailable(session.status===503?'Video hosting is not configured.':onLocalhost()&&![401,403].includes(session.status)?'This computer has no copy of the video. Open the deployed site instead.':'Unable to confirm access. Sign in again.');
   trace.mark('access');
   renewal=setInterval(renew,180000);
   video.src=source.url;
   play();
  }catch{if(current())unavailable('Connection failed. Check your network and retry.')}
 }
 async function renew(){
  if(renewing||activeClip?.video!==video)return;
  renewing=true;
  try{
   const session=await openMedia(true);
   if(activeClip?.video===video&&!session.ok)unavailable('Unable to confirm access. Sign in again.');
  }catch{
   // The cookie has two minutes left, so a short network drop need not stop the lecture.
   clearTimeout(retry);
   retry=setTimeout(()=>{if(activeClip?.video===video)renew()},30000);
  }finally{
   renewing=false;
  }
 }
 open();
}
function mountEmbedPlayer(k,lesson,index,source,player){
 const clip=lesson.clips[index],{start,end}=clip;
 const trace=traceMedia(source,clip.id);
 trace.mark('playing');
 player.innerHTML=`<div class="course-local" tabindex="-1" role="group" aria-label="Embedded lesson video">
  <iframe src="${esc(source.url)}" title="${esc(clip.title||lesson.title)}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
  <p class="course-online mu">Playing embedded segment · ${esc(clockTime(clip.sourceStart??start))} – ${esc(clockTime(clip.sourceEnd??end))} · ${esc(S[k.subject][0])}</p>
 </div>`;
 const iframe=player.querySelector('iframe');
 activeClip={
  video:null,
  subject:k.subject,
  get index(){return index},
  get clip(){return clip.id},
  save(){
   const {playback}=courseState(k.subject);
   courseSave(k.subject,{playback:{...playback,[clip.id]:{start,end,at:start,updated:Date.now(),watched:true}}});
  },
  dispose(){
   if(iframe){iframe.removeAttribute('src');iframe.remove()}
  }
 };
 activeClip.save();
}
