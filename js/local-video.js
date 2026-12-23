// Resolve the current player on each keypress so route changes cannot leave stale handlers.
document.addEventListener('keydown',event=>{
 if(event.defaultPrevented||event.altKey||event.ctrlKey||event.metaKey||event.isComposing)return;
 const target=event.target;
 if(target.isContentEditable||target.closest('input,textarea,select,[role=textbox],dialog')||document.querySelector('dialog[open]'))return;
 const player=document.querySelector('#cn-player');
 if(!player?.getClientRects().length)return;
 const key=event.key.toLowerCase();
 if(target.closest('button,a,summary')&&!player.contains(target))return;
 if(key===' '&&target.closest('button')&&target.matches(':focus-visible'))return;
 const action=({' ':'.cn-toggle',f:'.cn-full',arrowleft:'.cn-back',arrowright:'.cn-forward'})[key];
 if(!action)return;
 const start=player.querySelector('.cn-poster button');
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
 const panel=box.querySelector('.cn-panel');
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
 activeClip.video.pause();
 activeClip.dispose();
 activeClip=null;
}
window.addEventListener('pagehide',()=>activeClip?.save());
document.addEventListener('visibilitychange',()=>{if(document.hidden)activeClip?.save()});
function clipPosition(id,index,{start,end}){
 const record=cnState().playback?.[id+'-'+index];
 return record?.start===start&&record.end===end&&Number.isFinite(record.at)&&record.at>start&&record.at<end?record.at:start;
}
function playCourseClip(lesson,index,restart=false){

 let {id,clips}=lesson,clip=clips[index],{start,end}=clip;
 closeCourseClip();
 const initial=restart?start:clipPosition(id,index,clip);
 const poster=clipPoster(id,index);
 const player=$('#cn-player');
 player.innerHTML=`<div class="cn-local" tabindex="-1" role="group" aria-label="Lesson video" aria-keyshortcuts="Space F ArrowLeft ArrowRight">
  <video playsinline aria-label="Computer Networks lecture"></video>
  <div class="cn-panel">
   <div class="clip-navigation">
    ${['Segment','Lesson','Chapter'].map(level=>`<div>
     <button data-level="${level}" data-step="-1" aria-label="Previous ${level.toLowerCase()}">‹</button>
     <span></span>
     <button data-level="${level}" data-step="1" aria-label="Next ${level.toLowerCase()}">›</button>
    </div>`).join('')}
   </div>
   <input type="range" class="cn-position" aria-label="Segment position" min="0" max="${end-start}" step="0.1" value="0">
   <div class="cn-toolbar">
    <button class="cta cn-toggle">Play</button>
    <button class="cn-back" aria-label="Back ten seconds">−10s</button>
    <button class="cn-forward" aria-label="Forward ten seconds">+10s</button>
    <span class="cn-time"></span>
    <button class="cn-sound">Mute</button>
    <input type="range" aria-label="Volume" class="cn-volume" min="0" max="1" step=".05" value="1">
    <select aria-label="Playback speed">${[0.25,0.5,0.75,1,1.25,1.5,1.75,2].map(rate=>`<option value="${rate}" ${rate===1?'selected':''}>${rate}×</option>`).join('')}</select>
    <button class="cn-full" aria-label="Toggle fullscreen" title="Fullscreen">⛶</button>
   </div>
   <div role="status"></div>
  </div>
 </div>`;
 const box=player.firstElementChild,find=selector=>box.querySelector(selector);
 const video=find('video'),position=find('.cn-position'),volume=find('.cn-volume');
 video.poster=poster;
 box.focus({preventScroll:true});
 box.addEventListener('click',event=>{
  if(event.target.closest('button')&&event.detail)box.focus({preventScroll:true});
 });
 const status=find('[role=status]'),toggle=find('.cn-toggle'),time=find('.cn-time');
 let limit=end,finished=false,loaded=false,lastWrite=0;
 let key=id+'-'+index,boundaryTimer;
 function remember(){
  if(!loaded||activeClip?.video!==video||video.error)return;
  const at=finished?start:Math.max(start,Math.min(limit,video.currentTime));
  const playback={...mapObj(cnState().playback),[key]:{start,end,at,updated:Date.now()}};
  cnSave({playback});
  lastWrite=performance.now();
  const row=document.querySelectorAll('.cn-clip')[index];
  if(row)row.querySelector('progress').value=at-start;
 }
 const disposeOverlay=setupVideoOverlay(box,video);
 let renewal, slowTimer;
 function buffering(){
  if(activeClip?.video!==video || video.paused)return;
  status.textContent='Buffering lecture…';
  toggle.textContent='Loading…';
  clearTimeout(slowTimer);
  slowTimer=setTimeout(()=>{
   if(activeClip?.video===video && !video.paused && video.readyState<3)
    unavailable('The lecture stalled. Check your connection and retry.');
  },30000);
 }
 video.addEventListener('waiting',buffering);
 video.addEventListener('playing',()=>{clearTimeout(slowTimer);status.textContent='';update()});
 video.addEventListener('pause',()=>{clearTimeout(slowTimer);status.textContent=''});
 activeClip={video,save:remember,get index(){return index},dispose(){clearInterval(renewal);clearTimeout(slowTimer);clearTimeout(boundaryTimer);disposeOverlay();video.onerror=null;video.onpause=null;video.removeAttribute("src");video.load()}};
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
  time.textContent=cnTime(Math.floor(elapsed))+' / '+cnTime(Math.floor(limit-start));
  toggle.textContent=finished?'Replay':video.paused?'Play':video.readyState<3?'Loading…':'Pause';
 }
 function finish(advance=false){
  if(finished||activeClip?.video!==video)return;
  clearTimeout(boundaryTimer);
  finished=true;
  remember();
  if(advance&&switchClip('Segment',1))return;
  video.pause();
  if(video.currentTime>limit)video.currentTime=limit;
  update();
  if(advance)showCheckpoint('Video sequence finished','End of course videos','Practice and recall are available in each lesson.',box);
 }
 function destination(level,direction){
  const lessons=CN_COURSE.lessons;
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
  const current={Segment:index+1,Lesson:CN_COURSE.lessons.indexOf(lesson)+1,Chapter:lesson.unit};
  for(const button of jumps){
   const level=button.dataset.level;
   const target=destination(level,Number(button.dataset.step));
   button.disabled=!loaded||!target;
   button.title=button.getAttribute('aria-label')+(target?' · '+CN_COURSE.lessons[target.lessonNumber].title:'');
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
  lesson=CN_COURSE.lessons[lessonNumber];
  index=nextIndex;
  ({id,clips}=lesson);
  clip=clips[index];
  ({start,end}=clip);
  key=id+'-'+index;
  if(previous!==lesson)showPlayingLesson(lesson);
  if(video.duration<=start){unavailable('This video ends before the segment starts');return true}
  limit=Math.min(end,video.duration);
  position.max=limit-start;
  finished=false;
  video.poster=clipPoster(id,index);
  const saved=clipPosition(id,index,clip);
  video.currentTime=saved<limit?saved:start;
  remember();
  highlightSegment(lesson,index);
  refreshNavigation();
  update();
  play();
  const heading=previous.unit!==lesson.unit?'Chapter '+lesson.unit+' · '+CN_UNITS[lesson.unit-1]:'Lesson '+(lessonNumber+1)+' · Segment '+(index+1)+' of '+clips.length;
  showCheckpoint(heading,lesson.title,reading.length?'Reading only: Lesson '+reading.join(', '):'',box);
  return true;
 }
 function seek(seconds){
  if(!video.readyState)return;
  finished=false;
  video.currentTime=Math.max(start,Math.min(limit,seconds));
  if(seconds>=limit)finish(!video.paused);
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
  closeCourseClip();
  box.innerHTML='<div class="cn-cover"><h3>'+esc(message)+'</h3><button class="cta">Retry</button></div>';
  find('button').onclick=()=>playCourseClip(lesson,index,restart);
 }
 video.onerror=()=>unavailable('Playback failed (media error '+(video.error?.code||'unknown')+'). Retry to reconnect.');
 video.onloadedmetadata=()=>{
  if(video.duration<=start)return unavailable('This video ends before the segment starts');
  limit=Math.min(video.duration,end);
  position.max=limit-start;
  video.currentTime=initial<limit?initial:start;
  loaded=true;
  refreshNavigation();
  remember();
  update();
 };
 video.ontimeupdate=()=>{
  if(!finished&&!video.seeking&&!video.paused&&video.currentTime>=limit)finish(true);
  else update();
  if(!video.paused&&performance.now()-lastWrite>=1000)remember();
 };
 video.onseeked=remember;
 video.onended=()=>finish(true);
 video.onplay=update;
 video.onpause=()=>{clearTimeout(boundaryTimer);remember();update()};
 video.onclick=toggle.onclick=()=>{if(video.paused)play();else video.pause()};
 find('.cn-back').onclick=()=>seek(video.currentTime-10);
 find('.cn-forward').onclick=()=>seek(video.currentTime+10);
 position.oninput=()=>seek(start+Number(position.value));
 find('select').onchange=e=>video.playbackRate=Number(e.target.value);
 volume.oninput=()=>{video.volume=Number(volume.value);video.muted=false};
 find('.cn-sound').onclick=()=>{
  if(!video.volume){video.volume=1;video.muted=false}
  else video.muted=!video.muted;
 };
 video.onvolumechange=()=>{
  volume.value=video.muted?0:video.volume;
  find('.cn-sound').textContent=video.muted||!video.volume?'Unmute':'Mute';
 };
 find('.cn-full').onclick=async()=>{
  try{if(document.fullscreenElement)await document.exitFullscreen();else await box.requestFullscreen()}
  catch{status.textContent='Fullscreen is unavailable in this browser.'}
 };
 update();
 // Use our own boundaries: media-fragment end times pause the shared element.
 if(account.isOwner && ['localhost','127.0.0.1'].includes(location.hostname)){
  video.src='assets/videos/cn.mp4#t='+initial;
  play();
  return;
 }
 async function connect(first){
  try {
   const session=await account.videoSession();
   if(activeClip?.video!==video)return;
   if(!session.ok)return unavailable(session.status===503?'Video hosting is not configured.':'Unable to confirm access. Sign in again.');
   if(!first)return;
   renewal=setInterval(()=>connect(false),180000);
   video.src='/api/cn';
   play();
  } catch {unavailable('Connection failed. Check your network and retry.')}
 }
 status.textContent='Connecting to lecture…';
 connect(true);
}
